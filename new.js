const price = 25
const qty = 5
const city = “accra” // “accra”, “kumasi” or “tamale”

const deliveryRates = { accra: 20, kumasi: 200, tamale: 300 }

const subTotal = price * qty                  // * multiply
const normalFee = deliveryRates[city]
let deliveryFee

if (!(city in deliveryRates)) {               // ! NOT
console.log(“Sorry, we don’t deliver there.”)
} else {
if (city === “accra” && subTotal >= 100) {    // && AND
deliveryFee = 0
} else if (qty >= 10 || subTotal >= 500) {    // || OR
deliveryFee = normalFee / 2               // / divide
} else {
deliveryFee = normalFee
}

const total = subTotal + deliveryFee          // + add
const saved = normalFee - deliveryFee         // - subtract
const freeDrinks = (qty - (qty % 3)) / 3      // % remainder

console.log(`Subtotal: GHC ${subTotal}`)
console.log(`Delivery: GHC ${deliveryFee} (you saved GHC ${saved})`)
console.log(`Total: GHC ${total}`)
console.log(`Free drinks: ${freeDrinks}`)

}