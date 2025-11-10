const inventory = require("./inventory");

function sortCar() {
  return inventory
    .map((car) => car.car_model)
    .sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase())); // Compare lowercase, keep original case
}

module.exports = sortCar();
