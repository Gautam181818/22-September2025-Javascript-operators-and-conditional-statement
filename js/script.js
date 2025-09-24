//Arithmetic Operators

let a = 5;
let b = 4;

console.log("a =", a , "& b =", b) 
console.log("a + b =", a + b);     //Addition
console.log("a - b =", a - b);     //Subtraction
console.log("a * b =", a * b);     //Multiplication
console.log("a / b =", a / b);     //Division
console.log("a % b =", a % b);     //Modulus => it gives the remainder of the division
console.log("a ** b =", a ** b);     //Exponentiation => it gives power that is 5^4

//Unary Operators 
//1. Increment Operator
//2. Decrement Operator

a ++;
console.log(a);

b --;
console.log(b);

//Assignment Operators
let c = 5;
let d = 5;
let e = 5;
let f = 5;

c +=4;
d -=4;
e *=4;
f /=4;

console.log(c)
console.log(d)
console.log(e)
console.log(f)

//Comparision Operators

let g = 5;
let h = 4;
console.log("5 == 4", g == h);
console.log("5 != 4", g != h);

console.log("5 == 4", g === h);
console.log("5 != 4", g !== h);


//Logical Operators
//1.Logical AND operator  ==> both condition need to be true

let i = 5;
let j = 4;

let condition1 = i > j;
let condition2 = i === 5;

console.log("condition1 && condition2 =", condition1 && condition2);

let condition3 = i > j;
let condition4 = i < j;

console.log("condition3 && condition4 =", condition3 && condition4);

//2.Logical OR Operator  ==> only one condition need to be true

let k = 5;
let l = 4;

let condition5 = k > l;
let condition6 = k === l;

console.log("condition5 || condition6 =", condition5 || condition6);

//3.Logical NOT Operator  ==>  it always give the opposite value

let m = 5;
let n = 4;

let condition7 = m > n;
//let condition8 = m === n;

console.log("condition7 ! condition8 =", !condition7);


//Conditional Statement

let age = 23;
if(age > 18){
    console.log("you can vote");
}
else{
    console.log("you can't vote");
};

let mode = "dark";
let color ;

if(mode === "dark"){
    color = "black";
}
if(mode === "light"){
    color = "white";
};

console.log(color);

let number = 10;

if(number%2 ===0){
    console.log("number is even");
}
else{
    console.log("number is odd");
}

//Ternary Operator
//Condition ? True Block : False Block

let age1 = 90;

let result1 = age1 >= 60 ? "Old" : "Young";
let result2 = age1 >= 96 ? "Old" : "Young";

console.log(result1);
console.log(result2);

let num = prompt("Enter a number");

console.log(num)

if(num % 5 === 0){
    console.log("Number is divisible by 5");
}
else{
    console.log("Number is not divisible by 5");
}

let score = prompt("Enter your score to check your grade");
console.log(score);

if(score >= 90 && score <= 100){
    console.log("Grade = A");
}
else if(score >= 70 && score <= 89){
    console.log("Grade = B");
}
else if(score >= 60 && score <= 69){
    console.log("Grade = C");
}
else if(score >= 50 && score <= 59){
    console.log("Grade = D");
}
else if(score >= 0 && score <= 49){
    console.log("Grade = F");
}
else{
    console.log("No Grade");
}
