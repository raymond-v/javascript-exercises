const pascal = function(n) {

    if (n === 1) {
        return [1]
    }

    let row = pascal(n - 1)
    let zeroRow = [0, ...row, 0]
    let newRow = []

    for (let i = 0; i < zeroRow.length - 1; i++) {
        newRow.push(zeroRow[i] + zeroRow[i + 1])
    }
    return newRow
};
  
// Do not edit below this line
module.exports = pascal;
