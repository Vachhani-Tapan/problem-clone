// Count Odd Numbers in Array

var array = [1,21,3,31,5,6,7,81,90,10];
var count = 0;

function printAll(array) {
    for (let i = 0; i < array.length; i++) {
        if(array[i]%2!=0){
            count++;
        }
    }
    console.log(count);
}
printAll(array)