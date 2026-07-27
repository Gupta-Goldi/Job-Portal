// models/applicant.js
// Simple in-memory Applicant model
const applicants = []; // { id, jobId, userId, resume, appliedAt }

export function createApplicant({ jobId, userId, resume }) {
  const id = applicants.length + 1;
  const rec = { id, jobId, userId, resume: resume || null, appliedAt: new Date().toISOString() };
  applicants.push(rec);
  return rec;
}

export function findByJob(jobId) {
  return applicants.filter(a => String(a.jobId) === String(jobId));
}

export function findByUser(userId) {
  return applicants.filter(a => String(a.userId) === String(userId));
}

export function allApplicants() {
  return applicants;
}
