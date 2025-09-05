/*
Polyfill for Array.prototype.map

- The `map()` method creates a new array populated with the results 
  of calling a provided callback function on every element in the array.
- It does not change the original array.
- Syntax: arr.map(callback(element, index, array), thisArg)
- Parameters:
    1. callback -> function to execute on each element.
       Receives three arguments:
         - current element
         - current index
         - the entire array
    2. thisArg -> optional value to use as 'this' inside callback.
- Returns:
    A new array with transformed values.

Example with original map:
    const arr = [1,2,3];
    const result = arr.map((value, index, array) => value + index + array.length);
    console.log(result);   // [5, 7, 9]

In this polyfill:
- I implement `newMap` method on Array.prototype
- Behaves like the real `map`
- Supports `thisArg`
- Throws an error if callback is not a function

Complexity Analysis:
- Time Complexity: O(n)   -> iterate through array once
- Space Complexity: O(n)  -> result array of same length
*/



// ===== Polyfill Implementation =====
Array.prototype.newMap = function(callback, thisArg) {            
    if (typeof callback !== "function") {                         
        throw new TypeError(callback + " is not a function");      
    }

    const result = [];  

    for (let i = 0; i < this.length; ++i) {                       
        result.push(                                               
            callback.call(thisArg, this[i], i, this)               
        );
    }

    return result;                                                
};


// ===== Example Usage =====
const arr = [1, 2, 3, 4, 5];                               
const mapped = arr.newMap((value, index, array) => value + index + array.length); 
console.log(mapped);      // [6, 8, 10, 12, 14]
