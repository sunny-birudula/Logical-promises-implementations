function checkLogin(resolve, reject){
    let User = {
        username: "arun",
        password: "1234"
    };

    if (User.password === "1234"){
        resolve("Login successful");
    } else {
        reject("Invalid credentials");
    }
}

new Promise(checkLogin)
    .then(res => console.log(res))
    .catch(err => console.log(err));