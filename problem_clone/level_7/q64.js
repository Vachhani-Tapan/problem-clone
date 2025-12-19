// Copy Array


// Method - 01 using for loop
var array = [1,2,3,4,5,6,7,8,9,10];
// var copyArr = [];

// function copyArray(array) {
//     for (let i = 0; i < array.length; i++) {
//         copyArr.push(array[i]);
//     }
//     console.log("Original Array is : "+array);
//     console.log("Copied Array is : "+copyArr);
// }
// copyArray(array);


// Method - 02 using MAP
var newArr = array.map((data)=>data)
console.log("New Array is : ",newArr);