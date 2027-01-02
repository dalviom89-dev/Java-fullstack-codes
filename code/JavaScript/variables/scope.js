//1. Block Scope
//2. Function Scope

//. Block Scope

{
    var x = 60;
    console.log(x);
}
console.log(x);
// //op: 60 , 60



var x = 30;
{
    var x = 60;
    console.log(x);
}
console.log(x);
//op: 60 60 : because it redeclare the x as a 60 because it is var variable



{
    let x = 10;
    console.log(x);
}
console.log(x);
//op: ReferenceError: x is not defined
//when we use the let variable so at that time we cannot access it outside the block



{
    const x = 10;
    console.log(x);
}
console.log(x);
//op: ReferenceError: x is not defined
//when we use the const variable so at that time we cannot access it outside the block



const a = 10;
{
    console.log(a);
    const a = 20;
}
//op: ReferenceError: Cannot access 'a' before initialization



// let y = 30;
// {
//     console.log(y);
//     let y =90;
// }
// console.log(y);
//op :ReferenceError: Cannot access 'y' before initialization


let y = 30;
{
    let y =90;
    console.log(y);
   
}
console.log(y);
//op : 90 30



var z = 10;
{
    console.log(z);
    var z = 40;
    console.log(z);
}
console.log(z);

//op : 10 40 40
// var is ignore the block Scope



// 2. Function Scope

// var is not ignore the function Scope

function demo() {
    var x = 10;
    console.log(x);
}
demo();
console.log(x);
// ReferenceError: x is not defined



var x = 20;
function demo() {
    var x = 10;
    console.log(x);
}
demo();
console.log(x);
// op : 10 20



let x = 20;
function demo() {
    let x = 10;
    console.log(x);
}
demo();
console.log(x);
// op: 10 20



var x = 20;
function demo() {
    console.log(x);
}
demo();
console.log(x);
// op : 20 20



const x = 20;
function demo() {
    console.log(x);
}
demo();
console.log(x);




function demo() {
    console.log(x);
}
const x = 20;
demo();
console.log(x);
// 20 20



function demo() {
    console.log(x);
}
demo();
const x = 20;
console.log(x);
//ReferenceError: Cannot access 'x' before initialization