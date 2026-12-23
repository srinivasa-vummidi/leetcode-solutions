class Solution:
    def reverseString(self, s: list[str]) -> None:
        """
        Do not return anything, modify s in-place instead.
        """

        n = len(s)
        rg = n/2

        for i in range(0,round(rg)):
            temp = s[i]
            s[i] = s[n-1-i]
            s[n-1-i] = temp

        return s
        
        