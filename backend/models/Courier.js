class Courier{
    constructor(id, name, location){
        this.id = id;
        this.name = name;
        this.location = location;
        this.available = true;
        this.activeOrder = null;
    }
}
module.exports = Courier;