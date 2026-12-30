/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    if(x<0) return false;

    const num = x;
    let revNum = 0;

    while(x>0){
        const reminder = x % 10;
         revNum = (revNum * 10) + reminder;
         x = Math.floor(x/10);
    }

    return num === revNum;
};