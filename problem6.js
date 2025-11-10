const inventory = require("./inventory");

function findBMWandAudi(){
    const BMWAndAudi =  inventory.filter(carMake => carMake.car_make === "Audi" || carMake.car_make === "BMW")
    return BMWAndAudi;
}

module.exports = findBMWandAudi();