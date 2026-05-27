// grades.service.ts
import { parse } from 'csv-parse/sync';
import prisma from '../../client';

interface ImportParams {
  fileBuffer: Buffer;
  promotionId: number;
  semesterId: number;
}

const IGNORED_HEADER_NORMALIZED = new Set([
  'n° etudiant',
  'nom',
  'prénom',
  'prenom',
  'email',
  'bac',
  'groupe',
  'abs',
  'moy',
  'ptb',
  'rg',
]);

function normalizeHeader(h?: string) {
  if (!h) return '';
  return h
    .toString()
    .trim()
    .replace(/\s+/g, ' ')
    .toLowerCase();
}

function extractModuleCode(header: string): string | null {
  // Try to extract code after last '-' which often is like '-A6BRS111'
  const m = header.match(/-\s*([A-Za-z0-9]+)\s*$/);
  if (m) return m[1];
  // Fallback: take last token after last dash or space
  const parts = header.split('-').map(p => p.trim()).filter(Boolean);
  if (parts.length > 1) return parts[parts.length - 1];
  return null;
}

export const importGrades = async ({ fileBuffer, promotionId, semesterId }: ImportParams): Promise<void> => {
  // Parse as array of arrays so we can handle duplicate header names reliably
  const records: string[][] = parse(fileBuffer, {
    bom: true,
    skip_empty_lines: true,
    delimiter: ';',
    relax_column_count: true,
  });

  if (!records || records.length < 2) return;

  const rawHeader = records[0];
  const headers = rawHeader.map(h => (h ? h.toString().trim() : ''));
  const normalized = headers.map(h => normalizeHeader(h));

  // Find index of student code column
  const studentIdx = normalized.findIndex(h => h.includes('n°') || h.includes('n° etudiant') || h.includes('etudiant') || h.includes('student'));
  if (studentIdx === -1) return;

  // Load modules and students once
  const modules = await prisma.module.findMany({ select: { id: true, code: true, apogee_code: true } });
  const moduleByCode = new Map<string, number>();
  for (const m of modules) {
    if (m.apogee_code) moduleByCode.set(m.apogee_code.toString(), m.id);
    if (m.code) moduleByCode.set(m.code.toString(), m.id);
  }

  const students = await prisma.student.findMany({
    where: {
      user: {
        student: {
          studentHalfGroups: {
            some: {
              semester: { promotion_id: promotionId },
            },
          },
        },
      },
    },
    select: { id: true, student_code: true },
  });
  const studentByCode = new Map(students.map(s => [s.student_code, s.id]));

  // Determine which header indices correspond to module columns
  const moduleColumns: { idx: number; code: string }[] = [];
  for (let i = 0; i < headers.length; i++) {
    const norm = normalized[i];
    if (!norm) continue;
    if (IGNORED_HEADER_NORMALIZED.has(norm)) continue;
    // ignore columns that look like final summary columns
    if (['moy', 'ptb', 'rg'].includes(norm)) continue;

    const extracted = extractModuleCode(headers[i]);
    if (!extracted) continue;
    const code = extracted.toString();
    if (moduleByCode.has(code)) {
      moduleColumns.push({ idx: i, code });
    }
  }

  // Iterate over data rows (skip header)
  for (let r = 1; r < records.length; r++) {
    const row = records[r];
    if (!row || row.length === 0) continue;

    const studentCodeRaw = row[studentIdx] ? row[studentIdx].toString().trim() : undefined;
    if (!studentCodeRaw) continue;
    const studentId = studentByCode.get(studentCodeRaw);
    if (!studentId) continue;

    for (const col of moduleColumns) {
      const rawValue = row[col.idx];
      if (!rawValue) continue;
      const valueStr = rawValue.toString().trim();
      if (valueStr === '') continue;
      const value = parseFloat(valueStr.replace(',', '.'));
      if (isNaN(value)) continue;

      const moduleId = moduleByCode.get(col.code);
      if (!moduleId) continue;

      await prisma.averageMark.upsert({
        where: { student_id_module_id: { student_id: studentId, module_id: moduleId } },
        update: { value },
        create: { value, student_id: studentId, module_id: moduleId },
      });
    }
  }
};