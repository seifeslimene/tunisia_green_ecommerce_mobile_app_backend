const express = require('express');

const router = express.Router();

const { upload, resize } = require('../middlewares/upload');

const productController = require('../controllers/controller.product');

router.get('/', productController.productGet);

router.post(
  '/post',
  upload.single('imageUrl'),
  resize,
  productController.productPost
);

router.patch(
  '/:id',
  upload.single('imageUrl'),
  resize,
  productController.productUpdate
);

router.delete('/:id', productController.productDelete);

module.exports = router;
