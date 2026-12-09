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
    let order = true;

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

Promise.all([promise1, promise2])
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Finally block");
    });