const promise1 = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve({
            id: 1,
            name: "Shivani",
            age: 20
        });
    } else {
        reject("Operation failed");
    }
});

const promise2 = new Promise((resolve, reject) => {
    let order = false;

    if (order) {
        resolve({
            orderId: 10,
            location: "Mohali",
            status: "completed"
        });
    } else {
        reject("Order is not placed");
    }
});

Promise.allSettled([promise1, promise2])
    .then((result) => {
        console.log(result);
    })
    .finally(() => {
        console.log("Finally block");
    });