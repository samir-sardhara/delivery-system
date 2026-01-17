const express = require('express');
const bodyParser = require('body-parser');

const orderRoutes = require('./routes/orderRoutes');
const courierRoutes = require('./routes/courierRoutes');

const app = express();
app.use(bodyParser.json());

app.use('/orders', orderRoutes);
app.use('/couries', courierRoutes);



module.exports = app;