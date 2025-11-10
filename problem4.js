const inventory = require("./inventory");

function findAllYears(){
    return inventory.map(carYear => carYear.car_year);
}


module.exports = findAllYears();