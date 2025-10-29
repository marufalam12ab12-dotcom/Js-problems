const productList = [
    {name: 'shampo', price: 300, quantity : 4},
    {name: 'churuni', price: 100 , quantity : 3},
    {name: 'saban', price: 400, quantity :1},
    {name: 'cake', price: 500, quantity:2}
]
function productsSum (products){
    let sum = 0;
    for(const product of products){
        console.log(product);
        
        sum = sum + product.price * product.quantity; 
    }
    return sum;
}
const products = productsSum (productList);
console.log(products);
