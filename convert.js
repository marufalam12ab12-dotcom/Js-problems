function inchToFeet(inch){
    const feet= inch /12;
    console.log(feet);
}
const nafisHeight = inchToFeet(76);

// 6fit 3inc//
function inchToFeet(inch){
    const feetFraction = inch /12;
    const feetNumber = parseInt(feetFraction);
    const inchRemaining = inch % 12;
    const result = feetNumber + 'fit' +'    ' + inchRemaining +'inc';
    return result;
}
const afifHeight = inchToFeet(75);
console.log(afifHeight);

// tk to dollar
function tkToDollar(tk){
    const dollar = tk * 0.0082;
    const result = dollar + 'Dollar';
    return result;
}
const tks = tkToDollar(150)
console.log(tks);


