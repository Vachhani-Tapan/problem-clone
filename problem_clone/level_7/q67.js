// Frequency of a Value

var arr = [1,4,3,4,5,6,7,8,4,4,2,5,32];
var value = 4;
var count = 0;

// function countFreq(array) {
//     for (let i = 0; i < array.length; i++) {
//         if(array[i] === value)
//         {
//             count++;
//         }
//     }
//     console.log(count);
// }
// countFreq(array);


let obj = {};
for (let i = 0; i < arr.length; i++) {
    if(obj[arr[i]] != undefined)
    {
        obj[arr[i]]++;
    }
    else{
        obj[arr[i]] = 1;
    }
}
console.log(obj[value]);