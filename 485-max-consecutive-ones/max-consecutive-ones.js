/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaxConsecutiveOnes = function(nums) {
    let maxCount = 0, count = 0;

   for(let i = 0; i < nums.length; i++){
         if(nums[i] === 1) {
            count++;
            maxCount = Math.max(count, maxCount);
        } else {
            count = 0;
        }
    }
    return Math.max(count,maxCount);
};