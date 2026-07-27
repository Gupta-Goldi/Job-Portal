import express from "express";
import cookieParser from 'cookie-parser';
import lastVisit from './middleware/lastVisit.js';
import confirmationEmail from './middleware/confirmationEmail.js';
import recruiterRoutes from './routes/recruiterRoutes.js';
import route404 from './routes/404.js';
import ejs from "ejs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import expressLayouts from "express-ejs-layouts";

import sessionMiddleware from "./middleware/session.js";
import flash from "connect-flash";

import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import { seedJobs } from "./seed.js";

dotenv.config();


if (process.env.NODE_ENV !== 'production') {
  seedJobs();
}


const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// View Engine FIRST
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));



// Layout MUST be applied immediately after view engine
app.use(expressLayouts);
app.set("layout", "layouts/main");

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(sessionMiddleware);
app.use(flash());

app.locals.BASE_URL = process.env.BASE_URL;

// Global template variables
app.use((req, res, next) => {
  res.locals.currentUser = req.session.user || null;
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");

  const lastVisit = req.cookies.lastVisit;
  res.locals.lastVisit = lastVisit ? new Date(lastVisit) : null;
  res.cookie("lastVisit", new Date().toISOString(), {
    maxAge: 1000 * 60 * 60 * 24 * 30,
  });

  next();
});

// Routes AFTER layout setup
app.get("/", (req, res) => {
  res.render("auth/register");
});

// Use auth routes for both /login and /register paths
app.use("/", authRoutes);
app.use("/jobs", jobRoutes);

app.use((req, res) => {
  res.status(404).render("404");
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server running http://localhost:${PORT}`));

export default app;
// Added recruiter routes and 404 handler
app.use('/recruiter', recruiterRoutes);
app.use(route404);