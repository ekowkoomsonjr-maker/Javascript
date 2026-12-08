
const price = 25
const qty = 5
const city = "accra" // "accra", "kumasi" or "tamale"

const deliveryRates = { accra: 20, kumasi: 200, tamale: 300 }

const subTotal = price * qty
const normalFee = deliveryRates[city]
let deliveryFee

if (!(city in deliveryRates)) {
    console.log("Sorry, we don't deliver there.")
} else {
    if (city === "accra" && subTotal >= 100) {
        deliveryFee = 0
    } else if (qty >= 10 || subTotal >= 500) {
        deliveryFee = normalFee / 2
    } else {
        deliveryFee = normalFee
    }

    const total = subTotal + deliveryFee
    const saved = normalFee - deliveryFee
    const freeDrinks = (qty - (qty % 3)) / 3

    console.log(`Subtotal: GHC ${subTotal}`)
    console.log(`Delivery: GHC ${deliveryFee} (you saved GHC ${saved})`)
    console.log(`Total: GHC ${total}`)
    console.log(`Free drinks: ${freeDrinks}`)
}
