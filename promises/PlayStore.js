let PlayStore={
    gameApps:45,
    docs:4,
    browse:6,
    security:3,
    orders:5
}
function promise(resolve,reject){
    if(PlayStore.gameApps>76){
        return resolve("available");
    }
    else{
        return reject("not avilable");
    }
}
const store= new Promise(promise)
.then((res)=>{console.log(res)})
.catch((rej)=>{console.log(rej)})