import { Router } from 'express';
import { importGrades } from './grade.service';
import multer from 'multer';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/grades/import', upload.single('file'), async (req, res) => {
  try {
    const { promotionId, semesterId } = req.body;

    if (!req.file || !promotionId || !semesterId) {
      return res.status(400).json({ error: 'Fichier, promotion et semestre requis.' });
    }

    await importGrades({
      fileBuffer: req.file.buffer,
      promotionId: parseInt(promotionId, 10),
      semesterId: parseInt(semesterId, 10),
    });

    return res.status(200).json({ message: 'Import réussi.' });
  } catch (error) {
    console.error('Erreur lors de l\'import des résultats:', error);
    return res.status(500).json({ error: 'Erreur lors de l\'import des résultats.' });
  }
});

export default router;