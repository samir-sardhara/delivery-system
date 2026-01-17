const store = require('../data/store');
const Order = require('../models/Order');
const { v4: uuid } = require('uuid');
const assignmentService = require('../services/assignmentService');

const allowedTransitions = {
    CREATED: ['ASSIGNED', 'CANCELLED'],
    ASSIGNED: ['PICKED_UP', 'CANCELLED'],
    PICKED_UP: ['IN_TRANSIT'],
    IN_TRANSIT: ['DELIVERED'],
    DELIVERED: [],
    CANCELLED: []
}

async function createOrder(data) {
    const order = new Order(uuid(), data.pickup, data.drop, data.type, data.details);
    store.orders.push(order);

    const result = await assignmentService.assignCourier(order);

    return {order, assignment : result};
}

function getOrderById(id){
    const order = store.orders.find(o => o.id === id);
    if(!order){
        throw new Error("order not found");
    }
    return order;
}

 function updateState(orderId, newState) {
    const order = store.orders.find(o => o.id === orderId);

    if(!order){
        throw new Error("Order not found");
    }

    const valid =  allowedTransitions[order.state].includes(newState);

    if(!valid){
        throw new Error("Invalid state transition");
    }

    order.state = newState;
    return order;
}

module.exports = {createOrder,updateState,getOrderById};