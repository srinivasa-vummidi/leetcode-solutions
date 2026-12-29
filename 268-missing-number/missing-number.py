class Solution(object):
    def missingNumber(self, nums):
        """
        :type nums: List[int]
        :rtype: int
        """
        # [3,0,1] -> 4

        # 3 x (3+1) / 2 -> 12/2 -> 6   

        # 6 - 4 = 2

        n = len(nums)

        totalSum = n * (n+1) / 2

        partialSum = 0

        for i in range(0,n):
            partialSum += nums[i]
        
        return totalSum - partialSum