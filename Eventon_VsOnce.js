import EventEmitter from "node:events";
const emitter=new EventEmitter()
emitter.on("login",()=>{
    console.log("user logged in using on()method")
})
emitter.Once("login",()=>{
    console.log("user logged in using Once()method")
})
console.log("first login");
emitter.emit("login");
console.log("second login");
emitter.emit("login");
console.log("third login");
emitter.emit("login");
//user singeup -->add to the database--->notification of welcome msg-->send email
emitter.on("signup", (user) => {
    console.log("User added to database");

    emitter.emit("welcome", user);
});

emitter.on("welcome", (user) => {
    console.log(`Welcome ${user.name}!`);

    emitter.emit("email", user);
});



