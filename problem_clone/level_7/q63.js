// Reverse Array into New Array

var array = [10,20,30,40,50,60,70];
var newArr = [];

function reverseArray(array) {
    for (let i = array.length-1; i >= 0; i--) {
        newArr.push(array[i])
    }
    console.log(newArr)
}
reverseArray(array)