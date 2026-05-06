function checkProductStock(resolve, reject){
    let ProductStore = {
        mobiles: 10,
        headsets: 90
    };

    if (ProductStore.mobiles > 0){
        resolve("Mobiles available");
    } else {
        reject("Mobiles not available");
    }
}

new Promise(checkProductStock)
    .then(res => console.log(res))
    .catch(err => console.log(err));