function max3 (num1,num2,num3){
    if(num1 > num2 && num1 > num3){
        console.log('num1 is the boss'); 
        return ('num3 is the king'); 
    }
    else if (num2 > num1 && num2 > num3 ) {
        console.log('num2 is the boss');
        return ('num2 is the king'); 
    }
    else{
        console.log('num3 is the boss');
        return ('I am the king'); 
    }

}
const numbers = [100,200,300];
const result = max3(numbers);
console.log(result);


const number = (1,2,3,4,5,6,7,8,9,10);
const max = Math.max(number);
console.log(max);

