// controllers/jobController.js
import { createApplicant, findByJob } from '../models/applicant.js';

export function applyToJob(req, res) {
  const jobId = req.params.id || req.body.jobId;
  const userId = req.session && req.session.userId ? req.session.userId : (req.body.userId || 'guest');
  const resume = req.file ? req.file.filename : req.body.resume || null;
  const applicant = createApplicant({ jobId, userId, resume });
  // Simple flash-like message: store in locals for view
  res.locals.message = 'Application submitted successfully.';
  // redirect to job page or recruiter page
  return res.redirect('/jobs/' + jobId);
}

export function recruiterDashboard(req, res) {
  const jobId = req.params.jobId;
  const applicants = jobId ? findByJob(jobId) : null;
  return res.render('recruiter/dashboard', { applicants, jobId });
}
