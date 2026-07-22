// Question: Given a string containing just the characters '(' and ')', return the length of the longest valid (well-formed) parentheses substring.
// Example 1:Input: s = "(()"Output: 2Explanation: The longest valid parentheses substring is "()".
// Example 2:Input: s = ")()())"Output: 4Explanation: The longest valid parentheses substring is "()()".
// Example 3:Input: s = ""Output: 0
// Constraints:
// 0 <= s.length <= 3 * 104
// s[i] is '(', or ')'.


// this can be solve using two first approach is stack and this question is similar to the valid parenthesis question
// it just that now we have to find the length of the parenthesis as well and store the length in a variable maxLength


// Complexity Analysis
// space complexity: O(n) for stack
// time complexity: o(n) because we are visiting at least once

function longestParenthesisUsingStack(s){

    if (typeof s !== 'string') {
        throw new TypeError(`Expected a string, but received ${typeof s}`);
    }

    let maxLength = 0;
    let stk = [-1]; //stores the length of the starting index because we will subtract this index to get the longest length at start we have nothing so -1;

    for(let i =0; i<s.length; i++){
        if(s[i] == '('){
            // here instead of pushing the "(" we will push index because we want the length;
            stk.push(i);
        }
        else{
            let idx = stk.pop();
            if(stk.length === 0){
                stk.push(i);
            }
            else{

                // length is the current index - the length of the stack
                const currLen = i - stk[stk.length -1]; 
                maxLength = Math.max(currLen, maxLength);
            }
        }
    }

    return maxLength;
}



// longest valid parenthesis with two pointer approach

// Complexity Analysis
// space complexity: O(1) for stack
// time complexity: o(n) because we are visiting at least once


function longestParenthesisUsingTwoPointer(s){

    if (typeof s !== 'string') {
        throw new TypeError(`Expected a string, but received ${typeof s}`);
    }

    let maxLen =0;
    let left = 0;
    let right =0;
    
    // left pass
    // "(()"

    for(let i= 0; i<s.length; i++){
        if(s[i] == "("){
            left++;
        }
        else{
            right++;
        }

        // if left === right then the answer is twice of right
        if(left === right){
            maxLen = Math.max(maxLen, 2 * right);
        }else if(right > left){
            left = 0;
            right = 0;
        }
    }

    // reverse pass
    // )()())

    left = 0;
    right = 0;

    for(let i =s.length -1; i>=0; i--){
        if(s[i] === "("){
            left++;
        }else{
            right++;
        }


        if (left === right) {
            maxLen = Math.max(maxLen, 2 * left);
        } else if (left > right) {
            left = 0;
            right = 0;
        }
    }

    return maxLen;
}

console.log(longestParenthesisUsingStack("(((((()))))"));

console.log(longestParenthesisUsingTwoPointer("(()"));    // Output: 2
console.log(longestParenthesisUsingTwoPointer(")()())")); // Output: 4
console.log(longestParenthesisUsingTwoPointer(""));       // Output: 0
