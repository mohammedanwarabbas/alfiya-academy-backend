const express = require('express');

const router = express.Router();

router.use('/auth', require('./auth/auth.routes'));
router.use('/admin', require('./admin/admin.routes'));
router.use('/content', require('./content/content.routes'));
router.use('/payment', require('./payment/payment.routes'));
router.use('/progress', require('./progress/progress.routes'));
router.use('/certificate', require('./certificate/certificate.routes'));
router.use('/video', require('./video/video.routes'));

module.exports = router;