// console.log(x);
// var x = 50;
// console.log(x);

// //undefined
// // 50



// console.log(x);
// let x = 50;
// console.log(x);

// // ReferenceError: Cannot access 'x' before initialization

let x = 10;
{
    console.log(x);
    let x = 50;
}
console.log(x);