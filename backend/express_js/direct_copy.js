const obj = {
    name: 'senthil',
    age: 22,
    city: 'AYODHYA',
    location: {
        lat: 18.5204,
        long: 73.8567
    }//101
} // 100
console.log('line no 6',obj.name)

// const obj1 = Object.assign({}, obj);// shallow copy 
// const obj1 = {...obj}
const obj1 = JSON.parse(JSON.stringify(obj)); // deep copy
obj1.location.lat = 19.0760;
console.log('line no 10',obj.location.lat);
console.log('line no 11',obj1.location.lat);