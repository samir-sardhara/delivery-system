const store = require('../data/store');
const Courier = require('../models/Courier');
const {v4 : uuid} = require('uuid');

function addCourier(name, location){
    const courier = new Courier(uuid(), name, location);
    store.couriers.push(courier);
    return courier;
}

function getAvaiableCouriers(){
    return store.couriers.filter(c >= c.available);
}

module.exports = {addCourier , getAvaiableCouriers};