// middleware/lastVisit.js
// Tracks user's last visit in a cookie
export default function lastVisit(req, res, next) {
  try {
    const last = req.cookies && req.cookies.lastvisit;
    if (last) {
      res.locals.lastVisit = last;
    } else {
      res.locals.lastVisit = null;
    }
    // set/update cookie to now
    const now = new Date().toLocaleString();
    res.cookie('lastvisit', now, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
  } catch (e) {
    // fail-safe: don't break app
    console.error('lastVisit middleware error:', e);
  }
  next();
}
