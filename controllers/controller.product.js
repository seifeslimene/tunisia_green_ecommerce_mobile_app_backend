const Product = require('../models/product');

const productGet = (request, response) => {
  let page = parseInt(request.query.page) || 0;
  let limit = parseInt(request.query.limit) || 0;
  Product.find()
    .sort({ update_at: -1 })
    .skip(page * limit)
    .limit(limit)
    .exec((error, data) => {
      if (error) {
        return response.status(500).send({
          status: 'ERR_SERVER',
          message: error.message,
          content: null,
        });
      }

      Product.countDocuments().exec((countError, count) => {
        if (countError) {
          return response.json(countError);
        }
        return response.json({
          total: count,
          page: page,
          pageSize: data.length,
          content: data,
        });
      });
    });
};

const productPost = (request, response) => {
  const body = JSON.parse(request.body.data);

  const host = process.env.HOST_NAME;

  const filename = body.filename.replace(/ +/g, '');

  if (!body || !request.file) {
    return response.status(400).send({
      status: 'ERR_REQUEST',
      message: 'Please check your request! Missing body or file.',
      content: null,
    });
  }

  const imageUrl =
    host + '/public/api/static/images/productPictures/' + filename + '.jpg';

  const resizeUrl =
    host +
    '/public/api/static/images/productPictures/' +
    '256x144-' +
    filename +
    '.jpg';

  const product = new Product({
    filename: body.filename,
    price: body.price,
    color: body.color,
    origin: body.origin,
    standard: body.standard,
    description: body.description,
    url: imageUrl,
    thumb: resizeUrl,
    type: body.type,
  });

  return product
    .save()
    .then((data) => {
      return response.status(200).send({
        status: 'OK',
        message: 'Added Product Successfully',
        content: data,
      });
    })
    .catch((error) => {
      return response.status(500).send({
        status: 'ERR_SERVER',
        message: error.message,
        content: null,
      });
    });
};

const productUpdate = async (request, response) => {
  const id = request.params.id;
  const host = process.env.HOST_NAME;

  let filename = '';
  let imageUrl = '';
  let resizeUrl = '';

  if (!request.params.id || !request.body) {
    return response.status(400).send({
      status: 'ERR_REQUEST',
      message: 'Please check your ID request',
      content: null,
    });
  }

  if (request.file) {
    filename = await request.body.filename.replace(/ +/g, '');
    imageUrl =
      host + '/public/api/static/images/productPictures/' + filename + '.jpg';
    resizeUrl =
      host +
      '/public/api/static/images/productPictures/' +
      '256x144-' +
      filename +
      '.jpg';
  }

  const product = request.file
    ? {
        filename: request.body.filename,
        price: request.body.price,
        color: request.body.color,
        origin: request.body.origin,
        standard: request.body.standard,
        description: request.body.description,
        url: imageUrl,
        thumb: resizeUrl,
        type: request.body.type,
      }
    : request.body;

  Product.findByIdAndUpdate(id, product)
    .then((data) => {
      return response.status(200).send({
        status: 'OK',
        message: 'Updated Product Successfully',
        content: data,
      });
    })
    .catch((error) => {
      return response.status(500).send({
        status: 'ERR_SERVER',
        message: error.message,
        content: null,
      });
    });
};

const productDelete = (request, response) => {
  const id = request.params.id;

  Product.findByIdAndDelete(id)
    .then((data) => {
      return response.status(200).send({
        status: 'OK',
        message: 'Deleted Product Successfully',
        content: data,
      });
    })
    .catch((error) => {
      return response.status(500).send({
        status: 'ERR_SERVER',
        message: error.message,
        content: null,
      });
    });
};

module.exports = {
  productGet,
  productPost,
  productUpdate,
  productDelete,
};
