const http = require('http');
const students = [{ id: 1, name: 'chetan' }, { id: 2, name: 'kunal' }, { id: 3, name: 'sachin' }];
const server = http.createServer((req, res) => {
    console.log('URL:', req.url);
    console.log('Method:', req.method);
    if (req.url === '/students' && req.method === 'GET') {
        res.writeHead(200, { 'Content-type': 'application/json' });
        res.end(JSON.stringify(students));
    } else if (req.method === 'GET' && req.url.startsWith('/students/')) {
        const studentId = Number(req.url.split('/')[2]);
        const student = students.find(s => s.id === studentId);
        if (student) {
            res.writeHead(200, { 'Content-type': 'application/json' });
            return res.end(JSON.stringify(student));
        } else {
             res.writeHead(404, { 'Content-type': 'application/json' });
            return res.end(JSON.stringify({ message: 'Student not found' }));
        } 
    }else if (req.url === '/students' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk)=> {
            body += chunk.toString();
        });
        req.on('end', () => {
            const newStudent = JSON.parse(body);
            students.push(newStudent);
            newStudent.id = students.length+1;
            students.push(newStudent);
            res.writeHead(201, { 'Content-type': 'application/json' });
            res.end(JSON.stringify({message: 'Student added successfully', student: newStudent}));
        })
        return;
    }


});
server.listen(3000, () => {
    console.log('Server is listening on port 3000');
})