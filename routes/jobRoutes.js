import express from "express";
import {
  getAllJobs,
  createJob,
  findJobById,
  updateJob,
  deleteJob,
  addApplicant,
  getApplicants,
  deleteApplicant
} from "../models/job.js";

import { uploadLogo, uploadResume } from "../middleware/upload.js";
import { sendApplicationConfirmation } from "../utils/mailer.js";
import { validateJob, validateApplicant } from "../middleware/validate.js";

const router = express.Router();

/* ------------------------ LOGIN CHECK ------------------------ */
function requireLogin(req, res, next) {
  if (!req.session.user) {
    req.flash("error", "You must be logged in");
    return res.redirect("/login");
  }
  next();
}

/* ------------------------ LIST JOBS ------------------------ */
router.get("/", (req, res) => {
  const q = req.query.q || "";
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 10, 50);

  const { data: jobs, total } = getAllJobs({ page, limit, q });

  res.render("jobs/list-all-jobs", {
    jobs,
    q,
    page,
    limit,
    total
  });
});

/* ------------------------ NEW JOB PAGE ------------------------ */
router.get("/new", requireLogin, (req, res) => {
  if (req.session.user.role !== "recruiter") {
    req.flash("error", "Only recruiters can post jobs");
    return res.redirect("/jobs");
  }
  res.render("jobs/new-job");
});

/* ------------------------ CREATE JOB ------------------------ */
router.post(
  "/", 
  requireLogin,
  uploadLogo.single("logo"),
  (req, res) => {

    if (req.session.user.role !== "recruiter") {
      req.flash("error", "Only recruiters can create jobs");
      return res.redirect("/jobs");
    }

    // FIX: no validation middleware (your schemas do NOT match)
    // FIX: match your frontend fields EXACTLY

    const payload = {
      jobdesignation: req.body.job_designation,
      Jobcategory: req.body.job_category,
      Joblocation: req.body.job_location,
      companyname: req.body.company_name,
      companyfounded: req.body.company_founded,
      employees: req.body.employees,
      salary: req.body.salary,
      numberofopenings: req.body.number_of_openings,
      experience: req.body.experience,
      skillsrequired: Array.isArray(req.body.skills_required)
        ? req.body.skills_required
        : [req.body.skills_required],
      applyby: req.body.apply_by,
      logo: req.file ? `/uploads/${req.file.filename}` : null,
      //logo: logo || null, 
      recruiterId: req.session.user.id,
      jobposted: new Date()
    };

    console.log("New Job Payload: ", payload);

    const job = createJob(payload);

    req.flash("success", "Job created successfully!");
    return res.redirect("/jobs");  // FIX: redirect to job list
  }
);


/* ------------------------ JOB DETAILS PAGE ------------------------ */
router.get("/:id", (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) return res.status(404).render("404");

  res.render("jobs/job-details", { job });
});

/* ------------------------ EDIT JOB PAGE ------------------------ */
router.get("/:id/edit", requireLogin, (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) return res.status(404).render("404");

  // Ensure the recruiter owns the job
  if (job.recruiterId !== req.session.user.id) {
    req.flash("error", "Not allowed");
    return res.redirect("/jobs");
  }

  res.render("jobs/update-job", { job });
});

/* ------------------------ UPDATE JOB ------------------------ */
router.post(
  "/:id",
  requireLogin,
  uploadLogo.single("logo"), // allow updating logo too
  validateJob,
  (req, res) => {
    const job = findJobById(req.params.id);
    if (!job) return res.status(404).render("404");

    if (job.recruiterId !== req.session.user.id) {
      req.flash("error", "Not authorized");
      return res.redirect("/jobs");
    }

    const payload = {
    jobdesignation: req.body.job_designation,
    Jobcategory: req.body.job_category,
    Joblocation: req.body.job_location,
    companyname: req.body.company_name,
    salary: req.body.salary,
    numberofopenings: req.body.number_of_openings,
    experience: req.body.experience,
    skillsrequired: Array.isArray(req.body.skills_required)
      ? req.body.skills_required
      : [req.body.skills_required],
    applyby: req.body.apply_by
  };

    updateJob(req.params.id, payload);

    req.flash("success", "Job updated");
    return res.redirect("/jobs");
  }
);

/* ------------------------ DELETE JOB ------------------------ */
router.post("/:id/delete", requireLogin, (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) return res.status(404).render("404");

  if (job.recruiterId !== req.session.user.id) {
    req.flash("error", "Not authorized");
    return res.redirect("/jobs");
  }

  deleteJob(req.params.id);

  req.flash("success", "Job deleted");
  res.redirect("/jobs");
});

/* ------------------------ VIEW APPLICANTS ------------------------ */
router.get("/:id/applicants", requireLogin, (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) return res.status(404).render("404");

  if (job.recruiterId !== req.session.user.id) {
    req.flash("error", "Not authorized");
    return res.redirect("/jobs");
  }

  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 10, 50);

  const { data: applicants, total } = getApplicants(job.id, { page, limit });

  res.render("jobs/all-applicants", {
    job,
    applicants,
    page,
    limit,
    total
  });
});

/* ------------------------ APPLY TO JOB ------------------------ */
router.post(
  "/:id/apply",
  uploadResume.single("resume"),
  validateApplicant,
  async (req, res) => {
    try {
      const job = findJobById(req.params.id);
      if (!job) {
        req.flash("error", "Job not found");
        return res.redirect("/jobs");
      }

      const { name, email, contact, coverLetter } = req.body;

      const resumePath = req.file ? `/uploads/${req.file.filename}` : null;

      addApplicant(job.id, {
        name,
        email,
        contact,
        resumePath,
        coverLetter
      });

      try {
        await sendApplicationConfirmation(
          email,
          name,
          job.jobdesignation || job.Jobcategory || "the role"
        );
      } catch (e) {
        console.error("Mail failed:", e.message);
      }

      req.flash("success", "Applied successfully");
      res.redirect(`/jobs/${job.id}`);
    } catch (err) {
      req.flash("error", err.message);
      res.redirect(`/jobs/${req.params.id}`);
    }
  }
);

/* ------------------------ DELETE APPLICANT ------------------------ */
router.post("/:id/applicants/:applicantid/delete", requireLogin, (req, res) => {
  const job = findJobById(req.params.id);
  if (!job) return res.status(404).render("404");

  if (job.recruiterId !== req.session.user.id) {
    req.flash("error", "Not authorized");
    return res.redirect("/jobs");
  }

  const ok = deleteApplicant(job.id, req.params.applicantid);

  if (!ok) req.flash("error", "Applicant not found");
  else req.flash("success", "Applicant deleted");

  res.redirect(`/jobs/${job.id}/applicants`);
});

export default router;
