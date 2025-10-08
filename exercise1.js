// Exercise 1:
function executeCallback(callback) {
    return callback();
}
function sayHello() {
    return "Hello, World!";
}

function addNumbers() {
    return 5 + 3;
}
console.log(executeCallback(sayHello));
console.log(executeCallback(addNumbers)); 
function multiplyNumbers() {
    return 4 * 7;
}

console.log(executeCallback(multiplyNumbers));

// Explanation: executeCallback takes a function and runs it. Gumamit po ako ng executeCallBack na nagtake ng function and runs it

