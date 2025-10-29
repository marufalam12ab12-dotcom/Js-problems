// const mobiles = [
//     {name : 'samsung', price : 50000, camera : '12mp'},
//     {name : 'poco', price : 20000, camera : '12mp'},
//     {name : 'Realmi', price : 60000, camera : '12mp'},
//     {name : 'Walton', price : 90000, camera : '12mp'},
//     {name : 'Xaomi', price : 10000, camera : '12mp'},
//     {name : 'Iphone', price : 100000, camera : '12mp'},
// ]
// function getCheapestPhone (phones){
//         let cheap = phones[0];
//         for(phone of phones){
//             if(phone.price < cheap.price){
//                 cheap = phone;
//             }
//         }
//         return cheap;
// }
// const phones = getCheapestPhone(mobiles);
// console.log(phones);

const bikeNames = [
    {name : 'Yamaha', version:3, price:200000},
    {name : 'FZ', version:3, price:300000},
    {name : 'Honda', version:3, price:100000},
    {name : 'bazaz', version:3, price:120000},
    {name : 'royal', version:3, price:400000},
]

function valuableBike(bikes) {
    let value = bikes[0];
    for(let bk of bikes){
        if(bk.price > value.price){
            value = bk;
        }
    }
    return value;
}

const bikes = valuableBike(bikeNames);
console.log(bikes);


