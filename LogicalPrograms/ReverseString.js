function ReverseString(str){
    return str.split('').reverse().join('');
}
console.log(ReverseString("apple"));



2)PalindromeChecck:
+++++++++++++++++++

function PalindromeCheck(str){
    let rev = str.split('').reverse().join('');
    if(rev== str){
        console.log("palindrome");
    }
    else{
        console.log("not Palindrome");
    }
    
}
PalindromeCheck("ammaa")