import session from "express-session";
import dotenv from "dotenv";
dotenv.config();
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || "devsecret",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
});
export default sessionMiddleware;
