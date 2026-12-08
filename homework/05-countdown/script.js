// Task 5: countdown (Medium)
// Write a function that counts down and stops at zero.
//
// - makeCountdown(start) returns a function.
// - Every call lowers the number by 1 and returns it.
// - The number never goes below 0.
// - Create a countdown from 2. Call it three times and log every result.
//
// Expected result:
// 1
// 0
// 0

// your code
function makeCountdown(start){
    let num=start;
    return function(){
     if(num > 0)
        return --num;
    else {return 0;}
    }
}

const countdown = makeCountdown(2);
console.log(countdown(2));
console.log(countdown(2));
console.log(countdown(2));