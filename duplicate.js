// function duplicate(names){
//     let dup = [];
//     for(let item of names){
//         if (dup.includes(item) === false) {
//             dup.push(item);
//         }
//     }
//     return dup;
// }

// const names = ['abul', 'babul', 'kabul', 'abul', 'cabul', 'cabul'];
// const result = duplicate(names);
// console.log(result);

function dupli(numbers){
    let items =[];
    for(const number of numbers){
        if(items.includes(number) === false){
            items.push(number);
        }
    }
    return items;
}

const numbers = [1,2,3,1,4,2,4,3,5,6,7,7];
const result = dupli(numbers);
console.log(result);

