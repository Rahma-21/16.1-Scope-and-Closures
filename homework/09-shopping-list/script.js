// Task 9: shoppingList (Hard)
// Keep a list that only your functions can change.
//
// - makeList() returns an object with add(item), count() and getAll().
// - The array is a variable inside makeList.
// - getAll() returns a copy of the array. Use slice().
// - Add "Milk" and "Bread". Log count().
// - Take a copy with getAll(), push "Eggs" into the copy, then log count() again and log getAll().
//
// Expected result:
// 2
// 2
// ["Milk", "Bread"]

// your code
function makeList() {
    let arr =[];
    return {
        add: (item)=> arr.push(item), 
        count: ()=> arr.length,
        getAll: ()=> {
            const copyArray = arr.slice();
             return copyArray;
        },
    }
}

const listOfArray = makeList();
listOfArray.add("Milk")
listOfArray.add("Bread")
console.log(listOfArray.count());
const copy2 = listOfArray.getAll();
copy2.push("Eggs");
console.log(listOfArray.count());
console.log(listOfArray.getAll());


