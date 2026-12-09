const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Public catalog & collection routes
router.get('/', productController.getAllProducts);
router.get('/collections', productController.getCollections);
router.get('/:slug', productController.getProductBySlug);

module.exports = router;
