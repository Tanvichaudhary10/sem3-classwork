console.log("Hello Shivii..... ")


for (let i = 0; i < 10; i++) {
    console.log(i);
}

console.log("ASync start");
setTimeout(() => {
    console.log("SetTimeout");
}, 2000)
console.log("ASync end");