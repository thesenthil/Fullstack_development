const http = require('http');
const students = [{ id: 1, name: 'sk' }, { id: 2, name: 'rathore' }, { id: 3, name: 'sathish' }];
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
    } else if (req.url === '/students' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const newStudent = JSON.parse(body)
            newStudent.id = students.length + 1;
            students.push(newStudent);
            res.writeHead(201,{ 'Content-type': 'application/json' });
            res.end(JSON.stringify({message: "student added successfully", student: newStudent }));
        })
        return;
    } else if(req.url.startsWith('/students/') && req.method === 'PUT') {
        const studentId = parseInt(req.url.split('/')[2]);
        const student = students.find(s => s.id === studentId);
        if(!student){
            res.writeHead(404,{'Content-type': 'application/json'});
            return res.end(JSON.stringify({message: 'student not found'}));
        }
        let body = '';
        req.on('data', (chunk)=> {
            body += chunk.toString();
        });
        req.on('end', () => {
            const updatedData = JSON.parse(body);
            student.name = updatedData.name || student.name;
            res.writeHead(200,{'Content-type': "application/json"});
            res.end(JSON.stringify({message: "student updated suceesfully", student: student}))

        })
        return;
    } else if(req.url.startsWith('/students/') && req.method === 'DELETE'){
        const studentId = Number(req.url.split('/')[2]);
        const studentIndex = students.findIndex(s => s.id === studentId);
        if(studentIndex === -1){
            res.writeHead(404,{'Content-type': 'application/json'});
            return res.end(JSON.stringify({message: 'student not found'}));
        }
        students.splice(studentIndex, 1);
        res.writeHead(200,{'Content-type': 'application/json'});
        res.end(JSON.stringify({message: 'student deleted successfully', students: students}));
    }
});
server.listen(3000, () => {
    console.log('Server is listening on port 3000');
})