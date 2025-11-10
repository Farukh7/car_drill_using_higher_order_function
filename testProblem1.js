const getCarById = require("./problem1");

const carId = 22; // or any other ID
const showcar = getCarById(carId);

if (showcar) {
  console.log(`Car ${carId} is a ${showcar.car_year} ${showcar.car_make} ${showcar.car_model}`);
} else {
  console.log(`Car with ID ${carId} not found.`);
}
