const http = require('http');

const students = [
    { id: 1, name: 'senthil' },
    { id: 2, name: 'sk' },
    { id: 3, name: 'jeevan' }
];

const server = http.createServer((req, res) => {

    console.log('URL:', req.url);
    console.log('Method:', req.method);

    // GET - All students
    if (req.url === '/students' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(students));
    }

    // GET - Student by ID
    else if (req.method === 'GET' && req.url.startsWith('/students/')) {
        const studentId = Number(req.url.split('/')[2]);
        const student = students.find(s => s.id === studentId);

        if (student) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify(student));
        } else {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ message: 'Student not found' }));
        }
    }

    // POST - Add new student
    else if (req.url === '/students' && req.method === 'POST') {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const newStudent = JSON.parse(body);
            newStudent.id = students.length + 1;
            students.push(newStudent);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: 'Student added successfully',
                student: newStudent
            }));
        });

        return;
    }

    // PATCH - Update student
    else if (req.url.startsWith('/students/') && req.method === 'PATCH') {
        const studentId = Number(req.url.split('/')[2]);
        const student = students.find(s => s.id === studentId);

        if (!student) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ message: 'Student not found' }));
        }

        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const updatedData = JSON.parse(body);

            if (updatedData.name != undefined) {
                student.name = updatedData.name;
            }

            if (updatedData.course != undefined) {
                student.course = updatedData.course;
            }

            if (updatedData.age != undefined) {
                student.age = updatedData.age;
            }

            res.writeHead(200, { 'Content-Type': 'application/json' });

            res.end(JSON.stringify({
                message: 'Student updated successfully',
                student: student
            }));
        });

        return;
    }

});

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});