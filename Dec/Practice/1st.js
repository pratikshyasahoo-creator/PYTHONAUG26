//Nullish Coalescing Operator (??) and Optional Chaining (?.) are two useful features in JavaScript that help handle null or undefined values more gracefully.
// let name = null;
// console.log(name??"Default Name"); // This will log 'Default Name' since 'name' is null, but it won't throw an error due to optional chaining

//
// let details = {
//     name: "John Doe",
//     age: 30,
//     email: "john.doe@example.com"
// };
// console.log(details.age);
// console.log(details.address); // This will log 'undefined' since 'address' is not defined in the object
// console.log(details.name); // This will log 'John Doe'
// console.log(details.name?.phone); // This will log 'undefined' since 'phone' is not defined in the object, but it won't throw an error due to optional chaining


//spread operator (...) is a feature in JavaScript that allows you to expand an iterable (like an array or string) into individual elements. It can be used in various contexts, such as function calls, array literals, and object literals.
// let a = [1, 2, 3];
// let b = [4, 5, 6];
// let c = [...a, ...b]; // This will create a new array with all elements from both 'a' and 'b'

//console.log(c); // This will log [1, 2, 3, 4, 5, 6]

// let obj1 = { name: "Pratikshya", age: 25 };
// let obj2 = { email: "pratikshya@example.com" };
// let obj3 = { ...obj1, ...obj2 , country: "India" }; // This will create a new object with all properties from both 'obj1' and 'obj2'
// let obj4 = { ...obj3, city: "New York" }; // This will create a new object with all properties from both 'obj1' and 'obj2', but the 'age' property will be overwritten to 30
//console.log(obj3); // This will log { name: "Pratikshya", age: 25, email: "pratikshya@example.com", country: "India" }
//console.log(obj4); // This will log { name: "Pratikshya", age: 30, email: "pratikshya@example.com", country: "India", city: "New York" }

//rest operator (...) is a feature in JavaScript that allows you to represent an indefinite number of arguments as an array. It can be used in function parameters to collect all remaining arguments into a single array.

function a(c,v,...b) {
    console.log(b);
    console.log(c); // This will log the first argument passed to the function
    console.log(v); // This will log the second argument passed to the function
}
a(1, 2, 3, 4, 5); // This will log [3, 4, 5]


// function sum(...numbers) {
//     return numbers.reduce((acc, curr) => acc + curr, 0); // This will sum all the numbers passed to the function
// }
// console.log(sum(1, 2, 3, 4, 5)); // This will return 15