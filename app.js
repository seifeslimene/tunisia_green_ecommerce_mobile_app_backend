const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

const app = express();

require('dotenv/config');

const productRoute = require('./routes/product');
const cartRoute = require('./routes/cart');
const orderRoute = require('./routes/order');
const favoriteRoute = require('./routes/favorite');
const authRoute = require('./routes/auth');
const notification = require('./middlewares/pushNotification');

const dbUri = process.env.DB_CONNECTION;

function createDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true }, (err) => {
      if (err) {
        console.error('createDir Error:', err);
      }
    });
  }
}

mongoose.connect(
  dbUri,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false,
    useCreateIndex: true,
  },
  () => {
    const port = Number(process.env.PORT) || 8081;
    // Listen on all interfaces so Expo Go / emulators can reach the API (not only 127.0.0.1).
    app.listen(port, '0.0.0.0');

    let dirPath = path.join(
      __dirname,
      'public/api/static/images/productPictures'
    );

    createDir(dirPath);

    let dirPathUser = path.join(
      __dirname,
      'public/api/static/images/userprofile'
    );

    createDir(dirPathUser);

    console.log('Connected to DB');
    console.log(`API: http://0.0.0.0:${port} (use your LAN IP from a device)`);
  }
);

app.use(morgan('dev'));

app.use('/public', express.static(path.join(__dirname, 'public')));

app.use(cors());

app.use(express.json());

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: false, limit: '10mb' }));

// Reset Password
app.get('/expo', (req, res) => {
  const id = req.query.userid;
  const token = req.query.token;

  res.writeHead(301, {
    Location: `exp://192.168.1.20:19000/--/ResetPw?userid=${id}&token=${token}`,
  });

  res.end();
});

// Product
app.use(`/api/${process.env.VERSION}/product`, productRoute);
// Cart
app.use(`/api/${process.env.VERSION}/cart`, cartRoute);
// Order
app.use(`/api/${process.env.VERSION}/order`, orderRoute);
// Favorite
app.use(`/api/${process.env.VERSION}/favoritelist`, favoriteRoute);
// Auth
app.use(`/api/${process.env.VERSION}/user`, authRoute);
// Notification
app.use(`/api/notification`, notification);
