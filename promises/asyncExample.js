

function fetchData(resolve, reject){
    setTimeout(() => {
        let success = true;

        if (success){
            resolve("Data fetched from server");
        } else {
            reject("Error fetching data");
        }
    }, 2000);
}

new Promise(fetchData)
    .then(res => console.log(res))
    .catch(err => console.log(err));