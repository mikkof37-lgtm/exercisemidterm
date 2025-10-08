// Exercise 2
function createGreeter(name) {
    return function() {
        console.log("Hello, " + name + "!");
    }
}
const greetJohn = createGreeter("John");
greetJohn();

const greetMary = createGreeter("Mary");
greetMary();

const greetLuna = createGreeter("Luna");
greetLuna();

// Explanation: createGreeter() makes a function that "remembers" the name passed to it.
