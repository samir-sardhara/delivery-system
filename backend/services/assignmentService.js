const distance = require('../utils/distance');
const store = require('../data/store');
const lock = require('../utils/lock');

const EXPRESS_LIMIT = 10;

async function assignCourier(order){
    await lock.acquire();

    try{
        let eligible = store.couriers.filter(c => c.available);

        if(eligible.length === 0){
            return {success : false , reason : 'No couriers avaiable'};
        }

        let nearest = null;
        let bestDistance = Infinity;

        for(let courier of eligible){
            const d = distance(courier.location, order.pickup);

            if(order.type === 'EXPRESS' && d > EXPRESS_LIMIT){
                continue;
            }

            if(d < bestDistance){
                bestDistance = d;
                nearest = courier;
            }
        }

        if(!nearest){
            return {success : false, reason: 'No courier within express range'};
        }

        nearest.available = false;
        nearest.o = order.id;

        order.courierId = nearest.id
        order.status = 'ASSIGNED';

        return {success : true, courier : nearest};

    }finally{
        lock.release();
    }
}

module.exports = {assignCourier};