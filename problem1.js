const inventory = require("./inventory");

function getCarById(carId) {
  return inventory.find(car => car.id === carId);
}

module.exports = getCarById;
