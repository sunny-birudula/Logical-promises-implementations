function AverageArray(arr){
    var sum=0;
    for(var i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    
    var avg=sum/arr.length;
    return avg;
}
console.log(AverageArray([2,1,3,4]));