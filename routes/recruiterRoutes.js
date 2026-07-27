import express from 'express';
import { recruiterDashboard, applyToJob } from '../controllers/jobController.js';
import multer from 'multer';
const router = express.Router();

const upload = multer({ dest: 'uploads/' });

// recruiter dashboard (protected middleware in app.js should guard this in real app)
router.get('/dashboard', recruiterDashboard);
router.get('/dashboard/job/:jobId', recruiterDashboard);

// apply to job (file upload optional)
router.post('/apply/:id', upload.single('resume'), applyToJob);

export default router;
