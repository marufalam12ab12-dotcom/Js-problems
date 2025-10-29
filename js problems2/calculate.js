function calculate(pant,shirt,shoe){
    const pantPrices = 300;
    const shirtPrices = 500;
    const shoePrices = 900;

    const pantTotalPrice = pantPrices * pant;
    const shirtTotalPrice = shirtPrices * shirt;
    const shoeTotalPrice = shoePrices * shoe;
    
    const total = pantTotalPrice + shirtTotalPrice + shoeTotalPrice;

    return total;
}

const price = calculate(2,3,4);
console.log(price);
