let a = 2;
let b = 3;
console.log(a,b);

const temp = a;

a = b;
b = temp;
console.log(a,b);

let x = 4;
let y = 5;
console.log(x,y);
[x,y] = [y,x];
console.log(x,y);


