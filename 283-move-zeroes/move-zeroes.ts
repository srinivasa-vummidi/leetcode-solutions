/**
 Do not return anything, modify nums in-place instead.
 */
function moveZeroes(nums: number[]): void {
    let p = 0;

    for(let i = 0;i<nums.length;i++){
        if(nums[i] !== 0){
            const temp = nums[p];
            nums[p] = nums[i];
            nums[i] = temp;
            p++;
        }
    }
};