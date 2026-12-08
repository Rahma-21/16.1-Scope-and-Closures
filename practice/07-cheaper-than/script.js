// Task 7: cheaperThan (Medium)
// Write a function that creates a filter callback.
//
// - cheaperThan(limit) returns a function that takes a product and returns true when its price is below the limit.
// - Use it with filter and map to log the names of the products cheaper than 10, then cheaper than 20.
//
// Expected result:
// ["Mouse", "Cable"]
// ["Keyboard", "Mouse", "Cable"]

const products = [
  { name: "Keyboard", price: 12 },
  { name: "Mouse", price: 5 },
  { name: "Monitor", price: 60 },
  { name: "Cable", price: 3 },
];

// your code
function cheaperThan(limit) {
  return function (product){
    return product.price < limit;
  }
  


}
const res = products.filter(cheaperThan(10)).map.map((p) => p.name);
const res1 = products.filter(cheaperThan(20)).map.map((p) => p.name);

console.log(res());
console.log(res1());


// const cho = (limit) => (product) => product.price < limit;


