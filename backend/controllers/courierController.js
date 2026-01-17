const courierServices = require('../services/courierService');

async function add(req,res){
    const courier = await courierServices.addCourier(req.body.name, req.body.location);
    res.json(courier);
}
module.exports = {add};