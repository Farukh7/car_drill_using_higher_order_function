const inventory = require("./inventory");

function findLastCar(){
    const lastCar = inventory.reduce((_,current) => current);
    return lastCar;
}

module.exports = findLastCar();