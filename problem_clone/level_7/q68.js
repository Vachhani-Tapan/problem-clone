// Check if Array is Sorted (Increasing)

var array = [1,1,3,4,4,5,6,7];
var count = 0;

function sortArray(array) {
    // method - 01
    for (let i = 0; i < array.length; i++) {
        if(array[i] > array[i+1]){
            console.log("Not Sorted");
            return;
        }
    }
    // method - 02
    // for (let i = 0; i < array.length-1; i++) {
    //     if(array[i+1] - array[i] <= 0){
    //         console.log("Not Sorted");
    //         return;
    //     }
    // }
    console.log("Sorted");

}
sortArray(array)