/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let maxCount = 0, count = 0;

    for(num of nums){
        if(num !== 0){
            count++;
        } else {
            maxCount = Math.max(count,maxCount);
            count = 0;
        }
    }
    return Math.max(count,maxCount);
};