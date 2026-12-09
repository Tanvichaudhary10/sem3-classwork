import EventEmitter from "node:events";
const emitter=new EventEmitter();
//event registration
emitter.on("orderplaced",(ordername)=>{
    console.log(`order ${ordername} and price:${order price}placed successfully`);
});
//emitter.emit("order placed","pintola","1200");
//notification create
emitter.on("orderplaced",()=>{
    console.log("email send");
});
emitter.on("orderplaced",()=>{
    console.log('inventory updated');
});
emitter.emit("order placed","pintola","1200");