// Square Each Element

var array = [2,3,6,7,8,12,19];
var newArr = []

function squareElement(array) {
    for (let i = 0; i < array.length; i++) {
        array[i] = array[i]*array[i];
        newArr.push(array[i]);
    } 
    console.log(newArr)
}
squareElement(array);