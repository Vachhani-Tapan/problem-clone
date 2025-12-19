// Print Only Positive Numbers

var array = [1,-2,3,-4,5,-6,7,-81,90,10];
var result = [];

function printAll(array) {
    for (let i = 0; i < array.length; i++) {
        if(array[i]>0){
            // console.log(array[i]);
            result.push(array[i]);
        }
    }
    return result.join(" ");
}
console.log(printAll(array))