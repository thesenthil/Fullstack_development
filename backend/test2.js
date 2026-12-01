//micro task queue
console.log('hello world');
Promise.resolve().then(() => {
  console.log('promise resolved');
});
console.log('end of script');

//macro task queue
console.log("hello world");
setTimeout(() =>{
   console.log('i am in setTimeout'); 
},0)
console.log('i am after setTimeout');
  
//

console.log("hello world");
setTimeout(() =>{
   console.log('i am in setTimeout'); 
},0);
Promise.resolve().then(()=>{
   console.log('i am in promise');
});
console.log('i am after setTimeout')

//callback function
let names = ["Alice", "Bob", "Charlie", "David", "Eve"];

function getNames(){
    console.log("i am in getNames function");
    setTimeout(() => {
        console.log("i am in getNames function settimeout");
     names.forEach(name =>{
        console.log(name);
     })
    },2000);
}

function createName(name, cb) {
    console.log("i am in createName function");
    setTimeout(() => {
        console.log("i am in createName function settimeout");
        names.push(name);
        console.log(names);
        cb();
    }, 3000)
}

createName("Frank", getNames);