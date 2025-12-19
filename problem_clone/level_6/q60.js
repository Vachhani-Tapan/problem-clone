// Print Only Positive Numbers

var array = [1,2,3,4,5,6,7,8,9,10];
var sum = 0;
var average = 0;

function printAll(array) {
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
        average = sum/array.length;
    }
    console.log(average);
}
printAll(array);