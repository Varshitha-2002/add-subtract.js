 const subFun= require("./subtract") //here constsnt name can be any thing dosen't need to be sub.
  console.log("This is a Module");
 const add=(a,b) => {
    return a+b;
} 
const sum= add(3,4);
console.log("The addition of two numbers is",sum)
const diff= subFun(18,3); 
console.log ("The difference between two numbers",diff);

const diff2= subFun(22,15);    //we can call function any number of times.
console.log ("The difference between two numbers ",diff2)