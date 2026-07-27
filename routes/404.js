import express from 'express';
const router = express.Router();
router.use((req, res) => {
  res.status(404);
  // try to render 404 view if present
  if (res.render) {
    return res.render('404', { url: req.originalUrl });
  }
  res.send('404 Not Found');
});
export default router;
