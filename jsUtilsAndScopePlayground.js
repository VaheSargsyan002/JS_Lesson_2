function oddNumber(n) { // this is an odinary function declaration
    if(n % 2 !=0)
        return "Odd";
    else
        return "Even";
} 

const isPalindrome = str => str === str.split('').reverse().join(''); //this is an example of Arrow function

function reverseString(str) { //again function declaration
  let reversed = "";

  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

   return reversed;
 }

 function findMax(arr) { /// function declaration
   let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }

  return max;
 }

 function factorial(n) {  //function declaration
   let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i;
  }

  return result;
}

const findDuplicates = function(arr) { //function exressiion
  let duplicates = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }

  return duplicates;
};

const numbers = [16, 27, 14, 71, 2,14];

// Test Calls

// Test odd/even function
console.log("Odd/Even Tests:");
console.log(oddNumber(7));// Odd
console.log(oddNumber(12));// Even
console.log(oddNumber(101));// Odd

// Test palindrome function
console.log("\nPalindrome Tests:");
console.log(isPalindrome("abba"));     // true
console.log(isPalindrome("madam"));    // true
console.log(isPalindrome("hello"));    // false

// Test reverse string
console.log("\nReverse String Tests:");
console.log(reverseString("Calculator")); // rotaluclaC
console.log(reverseString("JavaScript")); // tpircSavaJ

// Test findMax function
console.log("\nFind Max Tests:");
const numbers1 = [16, 27, 14, 171, 2, 14];
const numbers2 = [3, 9, 1, 44, 12];

console.log(findMax(numbers1)); // 71
console.log(findMax(numbers2)); // 44

// Test factorial function
console.log("\nFactorial Tests:");
console.log(factorial(5)); // 120
console.log(factorial(6)); // 720
console.log(factorial(3)); // 6

// Test duplicate finder
console.log("\nDuplicate Tests:");
const numbers3 = [26, 2, 4, 70, 22, 14];
const numbers4 = [4, 18, 4, 15, 13, 18];

console.log(findDuplicates(numbers3)); // [14]
console.log(findDuplicates(numbers4)); // [4, 8]


//------------------------------------------------------------------

// Part B: Scope Simulation & Analysis
// Global variable
// This variable is declared outside all functions,
// so it can be accessed both outside and inside functions.
let globalVar = "Global variable";
console.log("Outside function - globalVar:", globalVar); // Accessible because it is global

function outerFunc() {

  // Function-scoped variable
  // 'var' is accessible anywhere inside outerFunc,
  // including inside nested blocks and nested functions.
  var x = 25;
  console.log("Inside outerFunc - x:", x); // Accessible
  console.log("Inside outerFunc - globalVar:", globalVar); // Accessible

  if (true) {

    // Block-scoped variables
    // 'let' and 'const' only exist inside this if block.
    let y = 11;
    const message = "Inside if block";

    console.log("Inside block - message:", message); // Accessible
    console.log("Inside block - y:", y); // Accessible
    console.log("Inside block - x:", x); // Accessible
    console.log("Inside block - globalVar:", globalVar); // Accessible

    function innerFunc() {

      // This variable is local to innerFunc only
      let z = y ** 2;

      // innerFunc can access:
      // 1. globalVar because it is global
      // 2. x as it is function-scoped in outerFunc
      // 3. y and message because innerFunc is defined inside the if block
      // 4. z as it is declared inside innerFunc

      console.log("Inside innerFunc - z:", z); // Accessible
      console.log("Inside innerFunc - globalVar:", globalVar); // Accessible
      console.log("Inside innerFunc - x:", x); // Accessible
      console.log("Inside innerFunc - y:", y); // Accessible
      console.log("Inside innerFunc - message:", message); // Accessible
    }

    innerFunc();
  }

  // Outside the if block

  // x is still accessible because var is function-scoped
  console.log("After block - x is still accessible:", x);

  // The following lines would fail if uncommented,
  // as y and message were declared inside the if block,
  // so they are block-scoped and do not exist here.

  //console.log(y);       // Error: y is not defined
  // console.log(message); // Error: message is not defined
}

outerFunc();

console.log("Outside again - globalVar:", globalVar); // Accessible as it is global
// The following line would fail if uncommented,
// as x was declared inside outerFunc,
// so it is not accessible outside that function.

// console.log(x); // Error: x is not defined



//----------------------------------------------------------------------------------------

// Part C: Hoisting & TDZ Debugger
// Simulating how hoisting and the Temporal Dead Zone work


// Case 1: var hoisting
function varHoistingExample() {
  console.log("Case 1 - var before declaration:", myVar);
  // Output: undefined
  // Explanation:
  // 'var' is hoisted to the top of the function scope
  // and initialized with undefined.

  var myVar = 15;

  console.log("Case 1 - var after declaration:", myVar);
  // Output: 15
}

varHoistingExample();


// Case 2: let hoisting and TDZ
function letHoistingExample() {
  console.log("Case 2 - let before declaration:", myLet);
  // ReferenceError
  // Explanation:
  // 'let' is hoisted, but it stays in the Temporal Dead Zone
  // from the start of the block until the declaration line is reached.

  let myLet = 20;

  console.log("Case 2 - let after declaration:", myLet);
  // Output: 20
}

letHoistingExample();


// Case 3: const hoisting and TDZ
function constHoistingExample() {
  console.log("Case 3 - const before declaration:", myConst);
  // ReferenceError
  // Explanation:
  // 'const' is hoisted, but it is not initialized before
  // its declaration, so accessing it early causes a ReferenceError.

  const myConst = 30;

  console.log("Case 3 - const after declaration:", myConst);
  // Output: 30
}

constHoistingExample();


// Case 4: function declaration hoisting
functionDeclarationExample();

function functionDeclarationExample() {
  console.log("Case 4 - function declaration before definition:", sayHello());
  // Output: Hello
  // Explanation:
  // Function declarations are fully hoisted,
  // so they can be called before their definition appears in the code.
}

function sayHello() {
  return "Hello";
}


// Case 5: function expression with var
function functionExpressionExample() {
  console.log("Case 5 - function expression before assignment:", multiply(2, 3));
  // TypeError
  // Explanation:
  // 'multiply' is declared with var, so the variable name is hoisted
  // and initialized with undefined.
  // The function itself is assigned later.
  // Calling undefined as a function causes a TypeError.

  var multiply = function (a, b) {
    return a * b;
  };

  console.log("Case 5 - function expression after assignment:", multiply(2, 3));
  Output: 6
}

functionExpressionExample();

// Case 6: Arrow function hoisting

function arrowFunctionExample() {

  // console.log("Case 6 - arrow function before declaration:", add(3, 4));
  // ReferenceError
  // Explanation:
  // Arrow functions are usually assigned to variables using let or const.
  // The variable is hoisted but remains in the TDZ
  // until the declaration line is reached.
  // Accessing it before initialization causes a ReferenceError.

  const add = (a, b) => a + b;

  console.log("Case 6 - arrow function after declaration:", add(3, 4));
  // Output: 7
}

arrowFunctionExample();


