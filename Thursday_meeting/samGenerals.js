const name = “John Doe”;
console.log(Hello, ${name}! Welcome to the application.);

// function addTwoNumbers (a,b) {
//     // scope of the function or where we write our code is called function scope
//     let sum = a + b
//     console.log(sum)

// }
// // calling the function
// addTwoNumbers(10,50)

// arrow function
const greetings =(name)=>{
console.log(Good Morning ${name})
}

greetings(“Joe”)

//  function that divides two numbers

// function dividesTwoNumbers () {
//     let num1 = 60
//     let num2 = 10
//     let answer = num1 / num2
//     console.log(The Answer is ${answer})
// }
// dividesTwoNumbers()

function divideTwoNumbers (num1, num2) {
let result = num1 / num2;
console.log(The Results Of num1 and num2 is: ${result})
}

divideTwoNumbers(30, 3);

const divThree =(x,y,z)=>{
let divOf3 = x / y / z
console.log(the division of three numbers are ${divOf3})
}
divThree(100,2,2)