
/**
 * @param {number} n
 * @param {number} index
 * @param {number} maxSum
 * @return {number}
 */
 /** Brute Force */
/* var maxValue = function(n, index, maxSum) {
    
    let p = 1;
    while(cost(n, index,p+1) <=maxSum) p++;
    return p;
}; */

var maxValue = function(n, index, maxSum){
    function side(p, len){
        const stairs = p - 1;
        if(len <= stairs){
            const first = p -1;
            const last = p - len;
            return (first+last) * len / 2;
        }
        return stairs * (stairs + 1) / 2 + (len - stairs);
    }

    function cost(p){
        return p + side(p,index) + side(p,n-index-1)
    }
    let low = 1, high = maxSum;
    while(low < high){
        const mid = Math.floor((low + high+1)/2);
        if(cost(mid) <= maxSum) low = mid;
        else high = mid - 1;
    }
    return low;
}