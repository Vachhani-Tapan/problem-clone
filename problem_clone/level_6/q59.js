// Print Only Positive Numbers

var array = [1,12,3,4,5,26,7,81,90,10];

function printAll(array) {
    for (let i = 0; i < array.length; i++) {
        if(array[i]>10){
            console.log(array[i]);
        }
    }
}
printAll(array)