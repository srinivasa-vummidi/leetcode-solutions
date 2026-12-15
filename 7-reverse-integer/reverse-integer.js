/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
    let num = x, limit = Math.pow(2, 31), rev = 0;
    x = Math.abs(x);
    while (x > 0) {
        let lastDigit = x % 10;
        if (
            rev > limit / 10 ||
            (rev == limit / 10 && lastDigit > 7)
        )
            return 0;
        if (
            rev < -limit / 10 ||
            (rev == -limit / 10 && lastDigit < -8)
        )
            return 0;
        rev = (rev * 10) + lastDigit;
        x = Math.floor(x / 10);
    }
    rev = num < 0 ? -rev : rev;

    if (rev < -limit || rev > limit - 1) { return 0; }
    return rev;
};