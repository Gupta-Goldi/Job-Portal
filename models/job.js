import { v4 as uuidv4 } from "uuid";

const jobs = [];

export function attachJobsToRecruiter(recruiterId) {
  jobs.forEach(job => {
    if (!job.recruiterId) {
      job.recruiterId = recruiterId;
    }
  });
}

/* CREATE JOB */
export function createJob({
  Jobcategory,
  jobdesignation,
  Joblocation,
  companyname,
  salary,
  applyby,
  skillsrequired = [],
  numberofopenings = 1,
  recruiterId,
  logo
}) {
  const job = {
    id: uuidv4(),
    Jobcategory,
    jobdesignation,
    Joblocation,
    companyname,
    salary,
    applyby: applyby ? new Date(applyby) : null,
    skillsrequired: Array.isArray(skillsrequired)
      ? skillsrequired
      : typeof skillsrequired === "string"
        ? skillsrequired.split(",").map(s => s.trim())
        : [],
    numberofopenings,
    experience: "",
    companyfounded: "",
    employees: "",
    logo: logo || null, 
    jobposted: new Date(),
    recruiterId,
    applicants: []
  };

  jobs.push(job);
  return job;
}

/* GET ALL JOBS */
export function getAllJobs({ page = 1, limit = 10, q } = {}) {
  let filtered = [...jobs];

  if (q) {
    const term = q.toLowerCase();
    filtered = filtered.filter(j =>
      (j.jobdesignation && j.jobdesignation.toLowerCase().includes(term)) ||
      (j.companyname && j.companyname.toLowerCase().includes(term)) ||
      (j.Joblocation && j.Joblocation.toLowerCase().includes(term)) ||
      (Array.isArray(j.skillsrequired) &&
        j.skillsrequired.join(" ").toLowerCase().includes(term))
    );
  }

  const total = filtered.length;
  const start = (page - 1) * limit;

  return {
    data: filtered.slice(start, start + limit),
    total
  };
}

/* FIND ONE JOB */
export function findJobById(id) {
  return jobs.find(j => j.id === id);
}

/* UPDATE JOB */
export function updateJob(id, updates) {
  const job = findJobById(id);
  if (!job) return null;

  const fields = [
    "Jobcategory",
    "jobdesignation",
    "Joblocation",
    "companyname",
    "salary",
    "applyby",
    "skillsrequired",
    "numberofopenings",
    "experience",
    "employees",
    "companyfounded"
  ];

  fields.forEach(f => {
    if (updates[f] !== undefined) {
      job[f] = f === "applyby"
        ? (updates[f] ? new Date(updates[f]) : null)
        : updates[f];

      if (f === "skillsrequired" && typeof updates[f] === "string") {
        job[f] = updates[f].split(",").map(s => s.trim());
      }
    }
  });

  return job;
}

/* DELETE JOB */
export function deleteJob(id) {
  const idx = jobs.findIndex(j => j.id === id);
  if (idx === -1) return false;
  jobs.splice(idx, 1);
  return true;
}

/* ADD APPLICANT */
export function addApplicant(jobId, { name, email, contact, resumePath, coverLetter }) {
  const job = findJobById(jobId);
  if (!job) throw new Error("Job not found");

  const applicant = {
    applicantid: uuidv4(),
    name,
    email,
    contact,
    resumePath,
    coverLetter,
    dateApplied: new Date()
  };

  job.applicants.push(applicant);
  return applicant;
}

/* GET APPLICANTS */
export function getApplicants(jobId, { page = 1, limit = 10 } = {}) {
  const job = findJobById(jobId);
  if (!job) return { data: [], total: 0 };

  const total = job.applicants.length;
  const start = (page - 1) * limit;

  return {
    data: job.applicants.slice(start, start + limit),
    total
  };
}

/* FIND APPLICANT */
export function findApplicant(jobId, applicantid) {
  const job = findJobById(jobId);
  if (!job) return null;
  return job.applicants.find(a => a.applicantid === applicantid);
}

/* UPDATE APPLICANT */
export function updateApplicant(jobId, applicantid, updates) {
  const app = findApplicant(jobId, applicantid);
  if (!app) return null;

  const fields = ["name", "email", "contact", "resumePath", "coverLetter"];

  fields.forEach(f => {
    if (updates[f] !== undefined) {
      app[f] = updates[f];
    }
  });

  return app;
}

/* DELETE APPLICANT */
export function deleteApplicant(jobId, applicantid) {
  const job = findJobById(jobId);
  if (!job) return false;

  const idx = job.applicants.findIndex(a => a.applicantid === applicantid);
  if (idx === -1) return false;

  job.applicants.splice(idx, 1);
  return true;
}
