const fs = require('fs/promises');

async function getData() {
    try {
        const data = await fs.readFile('students.txt', 'utf-8');
        console.log(data);
    } catch (error) {
        console.log('Error:', error.message);
    }
}

getData();