// Task 3: makeCounter (Medium)
// Write a function that returns a counter.
//
// - makeCounter() returns a function.
// - Every call of that function returns the next number: 1, 2, 3.
// - Create one counter, call it three times and log every result.
//
// Expected result:
// 1
// 2
// 3

// your code
function makeCounter(){
    let counter=0;

      return function () {
        counter++;
        return counter;
      };
    
}
const a =makeCounter();
console.log(a());


// function makeCounter() {
//   let count = 0;

//   return () => {
//     count++;
//     return count;
//   };
// }