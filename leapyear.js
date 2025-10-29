// function isleapYear(year){
//     if(year % 2 ===0){
//         return true;
//     }
//     else {
//         return false;
//     }
// }
// const lipi =isleapYear(2000);
// console.log(lipi)

function isleapYear2 (years){
    if(years % 100 !== 0 && years % 2 ===0 ){
        return true;
    }
    else if (years % 100 === 0 && years % 400 === 0){
        return true;
    }
    else{
        return false;
    }
}
const year = isleapYear2(2390);
const e = isleapYear2(2300);
const r = isleapYear2(2380);
const yer = isleapYear2(2370);
const ye = isleapYear2(2360);
const ya = isleapYear2(2340);
const y = isleapYear2(2320);
console.log(year,e,r,yer,ye,ya,y);
