const contains = function(obj, target) {
    for(let val of Object.values(obj)) {
        if (Object.is(val, target)) {
            return true
        } else if (typeof val === "object" && val != null) {
            if (contains(val, target)) {
                return true
            }
        } 
    }
    return false
};
  
// Do not edit below this line
module.exports = contains;
