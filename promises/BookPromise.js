let BookStore={
    Nodejs:450,
    JavaSpring:439,
    PythonWorld:659,
    SqlKing:332,
    MernStackOk:659
}
function promise(resolve, reject){
    if(BookStore.Nodejs>550){
        return resolve('avilable');
    }
    else{
        return reject("not available");
    }
}
const store=new Promise(promise);
console.log(store);
