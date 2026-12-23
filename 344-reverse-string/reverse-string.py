class Solution(object):
    def reverseString(self, s):
        """
        :type s: List[str]
        :rtype: None Do not return anything, modify s in-place instead.
        """
        n = len(s)
        rg = n/2
        for i in range(0,rg):
            temp = s[i]
            s[i] = s[n-1-i]
            s[n-i-1] = temp
        
        return s
        