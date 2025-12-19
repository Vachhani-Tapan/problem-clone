var array = [1,234,3,45,6755,33,76,65,5];

let max = 0;
let smax = 0;

// method - 01 using two loops
// for (let i = 0; i < array.length; i++) {
//     if(array[i] > max)
//     {
//         max = array[i];
//     }
// }
// for (let j = 0; j < array.length; j++) {
//     if(array[j] > smax && array[j] < max)
//     {
//         smax = array[j]
//     }
// }
// console.log(smax);


// method - 02 using singe for loop
for (let i = 0; i < array.length; i++) {
    if(array[i] > max){
        
            smax = max;
            
            max = array[i];
    }
    else if(array[i]>smax && array[i]<max)
    {
        smax = array[i];
    }
}
console.log(smax);