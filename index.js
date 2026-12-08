const stallName = "Ama Akos Kitchen";

const price = 25;
let qty = 2;

qty = 5;

const subtotal = price * qty;
const sum = price + qty;
const overallTotal = subtotal + sum;
console.log(sum) 


qty = 5;

const messsage = `${qty} plates for GHC${subtotal}`
console.log(messsage)


// datatypes
// 1. String
// 2. Number
// 3. Boolean
// 4. Undefined
// 5. Null
// 6. NAN
// 7. Array
// 8. Object
// 9. Float

// Conditions and loops...
let delivery = 10;
if (subtotal >= 100){
    delivery = 0;
} else if (subtotal >= 50){
    delivery = 5
}


const total = subtotal + delivery;

console.log(total)

let Delivery = [];
let place = {
    accra: 0,
    kumasi: 200,
    tamale: 300,
}

if (subtotal >= 100 && place.accra){
    console.log(`Order total ${subtotal} and location accra qualifies for ${place.accra}`)
    // subtotal is 125
} else if (subtotal >= 100 && place.accra){}