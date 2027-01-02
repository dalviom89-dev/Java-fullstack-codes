
var x = 10;
{
    var x = 20;
    {
        var x = 30;
        console.log(x);
    }
    console.log(x);
}
console.log(x);
// 30 30 30  This is called Variable Shadoing 


let x = 10;
{
    let x = 20;
    {
        let x = 30;
        console.log(x);
    }
    console.log(x);
}
console.log(x);
//30 20 10


const x = 10;
{
    const x = 20;
    {
        const x = 30;
        console.log(x);
    }
    console.log(x);
}
console.log(x);
//30 20 10
