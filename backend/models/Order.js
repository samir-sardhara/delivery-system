class Order{
    constructor(id, pickup, drop, type, details){
        this.id = id;
        this.pickup = pickup;
        this.drop = drop;
        this.type = type;
        this.details = details;
        this.state = 'CREATED';
        this.courierId = null;
    }
}
module.exports = Order;