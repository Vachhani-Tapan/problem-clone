// Check if Array Contains a Value

var array = [1,2,3,4,5,6,7,8,9,10];
var value = 5;

// function checkValue(array) {
//     for (let i = 0; i < array.length; i++) {
//         if(array[i] === value)
//         {
//             console.log("True")
//             return;
//         }
//     }
//     console.log("False");
// }
// checkValue(array)


// Method - 02

let result = array.indexOf(value);
console.log("Index of given ",result);