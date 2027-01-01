# RecursionProof

A proof that recursion is defined wrong in Comp Sci - it does not return the value from previous function calls and in dynamic languages, it's most likely in the same call stack frame.

recursion2.js demonstrates how the code needs to be in order for it to return the value from each function call. It seems likely that return functions as a break statement instead of the way it is currently described.
