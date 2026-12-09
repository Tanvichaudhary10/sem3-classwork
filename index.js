 console.log("Heloo World");

 let age = 20;

 if (age >= 18) {
         console.log("Eligible");
    
  } else {

    console.log("Not Eligible");
 }
    Nested loop
     let graduate = "YES";

   let branch = "CSE";

if (graduate == "YES" && branch == "EE") {


    console.log("Master");

} else {
         console.log("Not ");
    
 }

For loop
 for (let i = 1; i <= 3; i++) {
         console.log(i);
    
 }


for(Nested Loop) : 

for (let i = 0; i <= 3; i++) {

    let row = " ";

row += "*";

}
          console.log(row);

    }


 function

function greet() {
        console.log("Hello");
 }

 greet()

arrow function
var vote = (age) => {
    if (age >= 18) {
       return "Eligible";
     } else {
        return "Not Eligible";
     }
 }

 console.log(vote(20));

//homework : 
 // Array
let arr = [1, 2, 3, 4, 5];

// 1. forEach()
// Used to perform an operation on every element

arr.forEach((value) => {
    console.log(value);
});


// 2. map()
// Used to create a new array by changing every element

let square = arr.map((value) => {
    return value * value;
});

console.log(square);


// 3. filter()
// Used to create a new array by selecting elements
// that satisfy a condition

let even = arr.filter((value) => {
    return value % 2 == 0;
});

console.log(even);


// 4. reduce()
// Used to reduce all elements into a single value

let sum = arr.reduce((total, value) => {
    return total + value;
}, 0);

console.log(sum);