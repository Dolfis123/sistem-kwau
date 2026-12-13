const router = require('express').Router();
const ctrl = require('../controllers/galeriVideo.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

// Publik
router.get('/', ctrl.listPublik);

// Admin Konten (Wisata) — cukup tautan YouTube, tanpa upload file
router.get('/admin/semua', auth, role('admin_konten'), ctrl.listAdmin);
router.post('/', auth, role('admin_konten'), ctrl.create);
router.put('/:id', auth, role('admin_konten'), ctrl.update);
router.delete('/:id', auth, role('admin_konten'), ctrl.remove);

module.exports = router;
