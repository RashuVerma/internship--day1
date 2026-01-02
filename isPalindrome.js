const isPalindrome = (str) =>{
    let left = 0;
    let right = 0;

    while(str[right] !== undefined){
        right++;
    }
    right--;

    while(left < right){
        //spaces from left
        if(str[left] === ' '){
            left ++;
            continue;
        }
        //spaces from right
        if(str[right] === ' '){
            right--;
            continue;
        }

    //convert to lower case
    let leftChar = str[left];
    let rightChar = str[right];

    if(leftChar >= 'A' && leftChar <= 'Z'){
        leftChar = String.fromCharCode(leftChar.charCodeAt(0) + 32);
    }

    if(rightChar >= 'A' && rightChar <= 'Z'){
        rightChar = String.fromCharCode(rightChar.charCodeAt(0) + 32);
    }

    if(leftChar != rightChar){
        return false;
    }

    left++;
    right--;

    } 

    return true;
}

console.log(isPalindrome("Hello"));
console.log(isPalindrome("Race Car"));




