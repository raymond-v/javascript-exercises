const factorial = function(nn) {
    if (!Number.isInteger(nn) || nn < 0) {
        return undefined
    }
    if (nn == 0) {
        return 1
    }
    let sum = nn * factorial(nn - 1)
    return sum
};

// Do not edit below this line
module.exports = factorial;