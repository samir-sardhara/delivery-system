const store = require('../data/store');

function moveCouriers(){
    for(let courier of store.couriers){
        if(!courier.activeOrder){
            continue;
        }

        const order = store.orders.find(o => o.id === courier.activeOrder);
        if(!order){
            continue;
        }

        let target = order.state === 'ASSIGEN' ? order.pickup : order.drop;

        if(courier.location.x < target.x){
            courier.location.x++;
        }else if(courier.location.x > target.x){
            courier.location.x--;
        }

        if(courier.location.y < target.y){
            courier.location.y++;
        }else if(courier.location.y > target.y){
            courier.location.y--;
        }

        if(courier.location.x === target.x && courier.location.y === target.y){
            if(order.state === 'ASSIGEN'){
                order.state = 'PICKED_UP'
            }else if(order.state === 'PICKED_UP'){
                order.state = 'IN_TRANSIT';
            }else if(order.state === 'IN_TRANSIT'){
                order.state = 'DELIVERED';
                courier.available = true;
                courier.activeOrder = null;
            }
        }
    }
}

setInterval(moveCouriers,2000);

module.exports = {moveCouriers};