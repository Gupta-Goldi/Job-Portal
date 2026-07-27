import express from "express";
import { createUser, validateUser } from "../models/user.js";
import { validateRegister } from "../middleware/validate.js";
import { attachJobsToRecruiter } from "../models/job.js";
const router = express.Router();

// Register routes
router.get("/register", (req, res) => {
  if (req.session.user) return res.redirect("/jobs");
  res.render("auth/register");
});

router.post("/register", validateRegister, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await createUser({ name, email, password, role });
    req.flash("success", "Registration successful! Please login to continue.");
    res.redirect("/login");
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/register");
  }
});

// Login routes
router.get("/login", (req, res) => {
  if (req.session.user) return res.redirect("/jobs");
  res.render("auth/login");
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await validateUser(email, password);
    if (!user) { 
      req.flash("error", "Invalid credentials"); 
      return res.redirect("/login"); 
    }
    req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };

    attachJobsToRecruiter(user.id);
    req.flash("success", "Logged in");
    res.redirect("/jobs");
  } catch (err) {
    req.flash("error", "Login failed");
    res.redirect("/login");
  }
});

// Logout route
router.post("/logout", (req, res) => {
  req.session.destroy(() => res.redirect("/"));
});

export default router;