function checkBalance(resolve, reject){
    let Account = {
        name: "Arun",
        balance: 1500
    };

    if (Account.balance >= 1000){
        resolve("Sufficient balance");
    } else {
        reject("Insufficient balance");
    }
}

new Promise(checkBalance)
    .then(res => console.log(res))
    .catch(err => console.log(err));