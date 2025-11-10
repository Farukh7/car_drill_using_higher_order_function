const findAllYears = require("./problem4");

function findCarBefore2000(year){
    const carBefore2000 = findAllYears.filter(carYear => carYear< year);
    return carBefore2000
}

module.exports = findCarBefore2000;