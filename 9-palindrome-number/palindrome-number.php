class Solution {

    /**
     * @param Integer $x
     * @return Boolean
     */
    function isPalindrome($x) {
        if($x<0) { 
            return false;
        }
        $original = (int)$x;
    $reversed = 0;
        while($x>0){
            $rem = $x%10;
            $reversed = ($reversed*10)+$rem;
            $x = (int)($x/10);
        }
        echo $original . "==" . $reversed;
        return $original == $reversed;
    }
}