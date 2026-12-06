const totalIntegers = function(objOrArr) {
    if (typeof objOrArr !== 'object' || objOrArr === null) {
        return undefined
    }
    let total = 0
    for (let val of Object.values(objOrArr)) {
        if (typeof val === 'object' && val !== null) {
            total += totalIntegers(val)
        } else if (Number.isInteger(val)) {
            total++
        }
    }
    return total
};
  
// Do not edit below this line
module.exports = totalIntegers;
