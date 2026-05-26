import { Component, inject, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { HttpEventType } from '@angular/common/http';
import { UserService, ImportResult } from '../../../../core/services/user/user-service';

type ModalStep = 'upload' | 'review' | 'importing' | 'done';

interface CsvRow {
  first_name: string;
  last_name: string;
  username: string;
  school_email: string;
  personal_email: string;
  type: string;
  student_code: string;
  _errors: string[];
}

const VALID_TYPES = ['Student', 'Teacher', 'RespPeda', 'Secretariat', 'Admin', 'Direction'];

@Component({
  selector: 'app-import-users-modal',
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './import-users-modal.html',
})
export class ImportUsersModal {
  isOpen = input<boolean>(false);
  close = output<void>();
  imported = output<void>();

  private readonly userService = inject(UserService);

  step = signal<ModalStep>('upload');
  isDragOver = signal(false);
  parsedRows = signal<CsvRow[]>([]);
  uploadProgress = signal(0);
  isProcessing = signal(false);
  importResult = signal<ImportResult | null>(null);
  importError = signal<string | null>(null);
  parseError = signal<string | null>(null);

  private originalFile: File | null = null;

  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  onDragLeave() {
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.isDragOver.set(false);
    const file = event.dataTransfer?.files[0];
    if (file) this.processFile(file);
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) this.processFile(file);
    input.value = '';
  }

  private parseCSVLine(line: string): string[] {
    const result: string[] = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(current.trim());
        current = '';
      } else {
        current += char;
      }
    }
    result.push(current.trim());
    return result;
  }

  private processFile(file: File) {
    if (!file.name.endsWith('.csv') && file.type !== 'text/csv') {
      this.parseError.set('Le fichier doit être au format CSV.');
      return;
    }

    this.originalFile = file;
    this.parseError.set(null);

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = (e.target?.result as string) ?? '';
      const lines = content.split('\n').map(l => l.trim()).filter(Boolean);

      if (lines.length < 2) {
        this.parseError.set('Le fichier CSV doit contenir un en-tête et au moins une ligne de données.');
        return;
      }

      const headers = this.parseCSVLine(lines[0]);
      const required = ['first_name', 'last_name', 'username', 'school_email', 'type'];
      const missing = required.filter(h => !headers.includes(h));

      if (missing.length > 0) {
        this.parseError.set(`Colonnes manquantes : ${missing.join(', ')}`);
        return;
      }

      const rows: CsvRow[] = [];
      for (let i = 1; i < lines.length; i++) {
        const values = this.parseCSVLine(lines[i]);
        const get = (col: string) => (values[headers.indexOf(col)] ?? '').trim();
        const row: CsvRow = {
          first_name: get('first_name'),
          last_name: get('last_name'),
          username: get('username'),
          school_email: get('school_email'),
          personal_email: get('personal_email'),
          type: get('type'),
          student_code: get('student_code'),
          _errors: [],
        };

        if (!row.first_name) row._errors.push('first_name requis');
        if (!row.last_name) row._errors.push('last_name requis');
        if (!row.username) row._errors.push('username requis');
        if (!row.school_email) row._errors.push('school_email requis');
        const types = row.type.split('|').map(t => t.trim()).filter(Boolean);
        if (types.length === 0) {
          row._errors.push('type requis');
        } else {
          const invalidTypes = types.filter(t => !VALID_TYPES.includes(t));
          if (invalidTypes.length > 0) row._errors.push(`type(s) invalide(s) : ${invalidTypes.join(', ')}`);
        }
        if (types.includes('Student') && !row.student_code) row._errors.push('student_code requis pour Student');

        rows.push(row);
      }

      this.parsedRows.set(rows);
      this.step.set('review');
    };
    reader.readAsText(file);
  }

  deleteRow(index: number) {
    const rows = [...this.parsedRows()];
    rows.splice(index, 1);
    this.parsedRows.set(rows);
  }

  get validRowCount(): number {
    return this.parsedRows().filter(r => r._errors.length === 0).length;
  }

  get invalidRowCount(): number {
    return this.parsedRows().filter(r => r._errors.length > 0).length;
  }

  import() {
    const rows = this.parsedRows();
    if (rows.length === 0) return;

    const csvLines = [
      'first_name,last_name,username,school_email,personal_email,type,student_code',
      ...rows.map(r =>
        [r.first_name, r.last_name, r.username, r.school_email, r.personal_email, r.type, r.student_code]
          .map(v => `"${(v ?? '').replace(/"/g, '""')}"`)
          .join(',')
      ),
    ];
    const csvBlob = new Blob([csvLines.join('\n')], { type: 'text/csv' });
    const file = new File([csvBlob], this.originalFile?.name ?? 'import.csv', { type: 'text/csv' });

    this.step.set('importing');
    this.uploadProgress.set(0);
    this.isProcessing.set(false);
    this.importError.set(null);

    this.userService.importUsers(file).subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress) {
          const total = event.total ?? event.loaded;
          this.uploadProgress.set(Math.round(100 * event.loaded / total));
          if (event.loaded >= total) this.isProcessing.set(true);
        } else if (event.type === HttpEventType.Response) {
          this.isProcessing.set(false);
          this.importResult.set(event.body);
          this.step.set('done');
          if ((event.body?.success ?? 0) > 0) {
            this.imported.emit();
          }
        }
      },
      error: (err) => {
        this.isProcessing.set(false);
        this.importError.set(err.error?.message ?? 'Une erreur est survenue lors de l\'import.');
        this.step.set('done');
      },
    });
  }

  reset() {
    this.step.set('upload');
    this.parsedRows.set([]);
    this.uploadProgress.set(0);
    this.isProcessing.set(false);
    this.importResult.set(null);
    this.importError.set(null);
    this.parseError.set(null);
    this.originalFile = null;
  }

  onClose() {
    this.reset();
    this.close.emit();
  }
}
