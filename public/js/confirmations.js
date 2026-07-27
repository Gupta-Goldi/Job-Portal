document.addEventListener('click', function (e) {
  const el = e.target;
  if (el.matches('.confirm-delete')) {
    if (!confirm('Are you sure you want to delete this? This action cannot be undone.')) { e.preventDefault(); return false; }
  }
  if (el.matches('.confirm-update')) {
    if (!confirm('Are you sure you want to save these changes?')) { e.preventDefault(); return false; }
  }
});