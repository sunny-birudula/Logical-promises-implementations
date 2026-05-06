let companies = {
    google: 2000000,
    amazon: 2300000,
    wipro: 430000,
    zoho: 320000,
    conquerors: 50000
};

function checkHiring(resolve, reject){
    let hiringLimit = 500000; // company size requirement

    if (companies.google >= hiringLimit){
        resolve("Google is actively hiring");
    } else {
        reject("Google is not hiring currently");
    }
}

const result = new Promise(checkHiring);

result
    .then(res => console.log(res))
    .catch(err => console.log(err));