// This function recursively reverses a given string
function reverseString(str){
    if(str.length <= 1){ // Base case
        return str;
    }
    return str[str.length-1]+ reverseString(str.slice(0,-1)); // Recursive case 
}

console.log(reverseString("Hello")); // output = "olleH"
console.log(reverseString("recursion")); // output = "noisrucer"
console.log(reverseString("a")); // output = "a"
console.log(reverseString(""));  // output = ""
console.log(reverseString("Malayalam")); // output = "malayalaM" -> this is a pallindrome
console.log(reverseString("123")); // output = "321"