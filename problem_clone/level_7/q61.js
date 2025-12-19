var array = [10,4,3,56,43];
var newArr = [];

function doubleAll(array) {
    for (let i = 0; i < array.length; i++) {
        array[i] = array[i]*2;
        newArr.push(array[i]);  // For pushing the value of array[i] we are using the newArr.push(array[i]) which pushed the element at the end. //
    }    
    console.log(newArr);
}
doubleAll(array);