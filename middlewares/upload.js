const multer = require('multer');
const sharp = require('sharp');

const storage = multer.diskStorage({
  destination: (request, file, callback) => {
    callback(null, './public/api/static/images/productPictures');
  },
  filename: function (request, file, callback) {
    const body = JSON.parse(request.body.data);
    callback(null, body.filename.replace(/ +/g, '') + '.jpg');
  },
});

const fileFilter = (request, file, callback) => {
  if (
    file.mimetype === 'image/jpg' ||
    file.mimetype === 'image/jpeg' ||
    file.mimetype === 'image/png'
  ) {
    callback(null, true);
  } else {
    callback(
      new Error('Image uploaded is not of type jpg/jpeg  or png'),
      false
    );
  }
};

const resize = async (request, response, next) => {
  const body = JSON.parse(request.body.data);

  if (!request.file) return next();

  await sharp(request.file.path)
    .resize(256, 144)
    .toFile(
      './public/api/static/images/productPictures/' +
        '256x144-' +
        body.filename.replace(/ +/g, '') +
        '.jpg',
      (error) => {
        if (error) {
          console.error('sharp Error:', error);
        }
        console.log('Resize Is Done Successfully');
      }
    );

  next();
};

const upload = multer({ storage, fileFilter });

module.exports = { upload, resize };
