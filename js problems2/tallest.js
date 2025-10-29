// function tallest (numbers){
//     let max = numbers[0];
//     for(number of numbers){
//         if (number> max) {
//             max = number;
//         }
//     }
//     return max;
// }
// const numbers = [50,60,55,68,76,58];
// const result = tallest(numbers);
// console.log(result);

function minimum(numbers){
    let mi = numbers[0];
    for(number of numbers){
        if(number < mi){
            mi = number;
        }
    }
    return mi;
}
const numbers = [78,45,60,50,61];
const result = minimum(numbers);
console.log(result);

