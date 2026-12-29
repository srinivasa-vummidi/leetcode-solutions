/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    const n = nums.length;
    let totalSum = n * (n+1) / 2, partialSum = 0;
    for(let i = 0;i<n;i++){
        partialSum += nums[i];
    }

    return totalSum - partialSum;
};