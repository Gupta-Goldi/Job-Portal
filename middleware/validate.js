export function validateRegister(req, res, next) {
  const { name, email, password } = req.body;
  const errors = [];
  if (!name || name.trim().length < 2) errors.push("Name is required (min 2 chars)");
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email required");
  if (!password || password.length < 6) errors.push("Password must be at least 6 characters");
  if (errors.length) { req.flash('error', errors.join(', ')); return res.redirect(req.get('Referer') || '/register'); }
  next();
}
export function validateJob(req, res, next) {
  const { job_designation, company_name, job_location } = req.body; const errors = [];
  if (!job_designation || job_designation.trim().length < 2) errors.push("Job designation required");
  if (!company_name || company_name.trim().length < 2) errors.push("Company name required");
  if (!job_location || job_location.trim().length < 2) errors.push("Location required");
  if (errors.length) { req.flash('error', errors.join(', ')); return res.redirect(req.get('Referer') || '/jobs/new'); }
  next();
}
export function validateApplicant(req, res, next) {
  const { name, email } = req.body; const errors = [];
  if (!name || name.trim().length < 2) errors.push("Name required");
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email required");
  if (errors.length) { req.flash('error', errors.join(', ')); return res.redirect(req.get('Referer') || '/jobs'); }
  next();
}
