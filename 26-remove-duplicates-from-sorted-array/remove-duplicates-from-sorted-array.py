class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        x: int = 0
        for i in range(len(nums)):
            if(nums[i] > nums[x]):
                x += 1
                nums[x] = nums[i]
        return x + 1