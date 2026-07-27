import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure uploads folder exists
const uploadDir = "uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

/* ------------------------ LOGO STORAGE ------------------------ */
const logoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, "logo_" + Date.now() + ext);
  }
});

// Allow only image files
function logoFilter(req, file, cb) {
  const allowed = ["image/png", "image/jpg", "image/jpeg", "image/gif"];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only image files allowed"), false);
  }
  cb(null, true);
}

export const uploadLogo = multer({
  storage: logoStorage,
  fileFilter: logoFilter
});

/* ------------------------ RESUME STORAGE ------------------------ */
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, "resume_" + Date.now() + ext);
  }
});

// Allow PDF, DOC, DOCX
function resumeFilter(req, file, cb) {
  const allowed = [
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ];
  if (!allowed.includes(file.mimetype)) {
    return cb(new Error("Only Resume files allowed (PDF/DOC/DOCX)"), false);
  }
  cb(null, true);
}

export const uploadResume = multer({
  storage: resumeStorage,
  fileFilter: resumeFilter
});
