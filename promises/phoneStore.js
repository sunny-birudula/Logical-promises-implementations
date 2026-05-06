function checkPhoneStore(resolve, reject){
    let PhoneStore = {
        samsung: 10,
        vivo: 19,
        Jio: 43
    };

    if (PhoneStore.Jio > 0){
        resolve("Jio phones available");
    } else {
        reject("Jio phones not available");
    }
}

new Promise(checkPhoneStore)
    .then(res => console.log(res))
    .catch(err => console.log(err));