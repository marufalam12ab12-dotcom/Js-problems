// function oddEven(numbers){
//     let odd = 0;
//     let len = numbers.length;
//     for( let number of numbers){
//         if(number % 2 === 1){
//             console.log(number);
//             odd = odd + number;
//             avg = odd /len;
//         }
//     }
//     return [odd, avg];
// }
// const num = [2,3,4,5,6,7,8,9,11,12];
// const result = oddEven(num);
// console.log(result);
 
function oddEven (numbers){
    let odds = [];
    for(const number of numbers){
        odds.push(number);
    }
    let sum = 0;
    let len = odds.length;
    for(const number of odds){
       if(number %2 === 1){
        sum = sum + number;
        avg= sum / len;
       }
    }
    return avg;
}

const num = [20,21,23,14,25,23,4,5];
const average = oddEven(num);
console.log(average);
