const express = require('express');
const router = express.Router();

const { getProperties, getPropertyById, createProperty } = require('../controllers/propertyController');
const upload = require('../controllers/cloudinary');

router.get('/', getProperties);
router.get('/:id', getPropertyById);
router.post('/', upload.array('images', 5), createProperty); // সর্বোচ্চ ৫টি ছবি আপলোড করা যাবে

module.exports = router;