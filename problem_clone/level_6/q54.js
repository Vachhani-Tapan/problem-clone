// Minimum Of All Elements of an Array

var array = [1,-2,3,4,5,6,7,81,9,10];
var min = array[0];

function printAll(array) {
    for (let i = 0; i < array.length; i++) {
        if(min > array[i]){
            min = array[i]
        }
    }
    console.log(min);
}
printAll(array)