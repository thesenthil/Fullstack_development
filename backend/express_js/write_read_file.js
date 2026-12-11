const fs = require('fs');

// Write file
fs.writeFile('students.txt', 'Hello, this is test file', (err) => {
    if (err) {
        console.log('Error in writing file');
    } else {
        console.log('File written successfully');
    }
});

// Read file
fs.readFile('students.txt', 'utf-8', (err, data) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log(data);
});