// Task 8: createCounter (Medium)
// Write a function that returns an object with three functions.
//
// - createCounter(start) returns an object with increment(), decrement() and getValue().
// - The value is a variable inside createCounter, not a property of the object.
// - Create a counter that starts at 5, call increment() twice and decrement() once, then log getValue().
// - Create a second counter that starts at 0 and log its getValue().
//
// Expected result:
// 6
// 0

// your code
function createCounter(start) {
    let value = start;
    return {
        increment: () => value++,
        decrement: () => value--,
        getValue:  () => value,
    };
}

const counter1 = createCounter(100);
const counter2 = createCounter();
const counter3 = createCounter(-100);

console.log(counter1.increment(5));
console.log(counter1.increment());
console.log(counter1.decrement());
console.log(counter1.getValue());






// function createCounter1(start = 0) {
//     return {
//         increment: () => start++,
//         decrement: () => start--,
//         getValue:  () => start,
//     };
// }
