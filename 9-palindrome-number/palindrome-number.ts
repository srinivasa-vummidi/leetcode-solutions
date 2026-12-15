function isPalindrome(x: number): boolean {
    if(x<0) return false;

    let num = x, reverse = 0;

    while(x > 0){
        let rem = x % 10;
        reverse = (reverse * 10) + rem;
        x = Math.floor(x/10);
    }

    return num === reverse;
};