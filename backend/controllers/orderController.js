const orderServices = require('../services/orderService');

async function create(req,res) {
    try{
        const result = await orderServices.createOrder(req.body);
        res.status(201).json(result);
    }catch(e){
        res.status(400).json({message : "order not created"});
    }
}

function getById(req,res){
    const order = orderServices.getOrderById(req.params.id);
    res.json(order);
}

function updateState(req,res){
    try{
        const order = orderServices.updateState(req.params.id, req.body.state);
        res.json(order);
    }catch(e){
        res.status(400).json({error : e.message});
    }
}

module.exports = {create,updateState,getById};