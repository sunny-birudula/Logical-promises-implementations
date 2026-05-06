let Store = {
    laptop: 5,
    mobile: 0,
    tablet: 12
};

function checkStock(resolve, reject){
    if (Store.mobile > 0){
        resolve("Product is in stock");
    } else {
        reject("Out of stock");
    }
}

const stock = new Promise(checkStock);

stock
    .then(res => console.log(res))
    .catch(err => console.log(err));