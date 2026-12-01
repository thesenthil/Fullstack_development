function myFunction() {
    console.log("Hello, i am in myFunction");
    myFunction2();
    console.log("Hello, myFunction end");
}
function myFunction2() {
    console.log("Hello, i am in myFunction2");
    myFunction3();
    console.log("Hello, myFunction2 end");
}
function myFunction3() {
    console.log("Hello, i am in myFunction3");
    console.log("Hello, myFunction3 end");
}
myFunction();
function myFunction4() {
    console.log("Hello, i am in myFunction4");
}
myFunction();