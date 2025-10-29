// const math = Math.min(1,2,3,77,4,56,7,8)
// const math2 = Math.max(1,2,3,77,4,56,7,8)
// console.log(math);
// console.log(math2);
// console.log(Math.PI);
// console.log(Math.abs(-22));
// console.log(Math.abs(-23));
// console.log(Math.abs(10-60));
// console.log(Math.round(9.2));
// console.log(Math.floor(3.3333));
// console.log(Math.ceil(3.1));
// const rand = Math.round(Math.random()*10);
// console.log(rand);


function lottery(peoples){
    const len = peoples.length;
    const ran = Math.round (Math.random()*len);
    return peoples[ran];
}
const peoples = ['abul','cabul','kabul','bulbul','jobbar','kasem'];
const result = lottery(peoples);
console.log(result);








