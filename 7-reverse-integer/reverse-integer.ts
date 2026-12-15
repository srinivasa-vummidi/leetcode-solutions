function reverse(x: number): number {
    let original = x, reverse = 0, limit = Math.pow(2,31);
    x = Math.abs(x);

    while(x>0){
        const rem = x%10;
        if (
            reverse > limit / 10 ||
            (reverse == limit / 10 && rem > 7)
        )
            return 0;
        if (
            reverse < -limit / 10 ||
            (reverse == -limit / 10 && rem < -8)
        )
            return 0;
        reverse = (reverse*10)+rem;
        x = Math.floor(x/10);
    }
     if (reverse < -limit || reverse > limit - 1) { return 0; }
    return original > 0 ? reverse : -reverse;
};