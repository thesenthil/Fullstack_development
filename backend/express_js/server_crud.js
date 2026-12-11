
const http = require('http');

// Student data (temporary database using an array)
const students = [
    { id: 1, name: 'chetan', age: 20, course: 'B.Tech' },
    { id: 2, name: 'kunal', age: 21, course: 'BCA' },
    { id: 3, name: 'sachin', age: 22, course: 'B.Tech' }
];

// Creating HTTP server
const server = http.createServer((req, res) => {

    // Display request URL and HTTP method
    console.log('URL:', req.url);
    console.log('Method:', req.method);


    // ==========================================
    // 1. GET - Fetch all students
    // Status Code: 200 OK
    // ==========================================

    if (req.url === '/students' && req.method === 'GET') {

        res.writeHead(200, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify(students));
    }


    // ==========================================
    // 2. GET - Fetch student by ID
    // Status Code: 200 OK
    // Status Code: 404 Not Found
    // ==========================================

    else if (req.url.startsWith('/students/') && req.method === 'GET') {

        const studentId = Number(req.url.split('/')[2]);

        // Find student using ID
        const student = students.find(s => s.id === studentId);

        if (student) {

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify(student));

        } else {

            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }
    }


    // ==========================================
    // 3. POST - Add new student
    // Status Code: 201 Created
    // Status Code: 400 Bad Request
    // ==========================================

    else if (req.url === '/students' && req.method === 'POST') {

        let body = '';

        // Receive request body in chunks
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        // Execute when complete body is received
        req.on('end', () => {

            try {

                const newStudent = JSON.parse(body);

                // Validate student name
                if (!newStudent.name) {
                    res.writeHead(400, {
                        'Content-Type': 'application/json'
                    });

                    return res.end(JSON.stringify({
                        message: 'Student name is required'
                    }));
                }

                // Generate next student ID
                newStudent.id = Math.max(
                    0,
                    ...students.map(s => s.id)
                ) + 1;

                // Add student to array
                students.push(newStudent);

                res.writeHead(201, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Student added successfully',
                    student: newStudent
                }));

            } catch (error) {

                // Invalid JSON
                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Invalid JSON'
                }));
            }
        });

        return;
    }


    // ==========================================
    // 4. PATCH - Update selected student details
    // Status Code: 200 OK
    // Status Code: 400 Bad Request
    // Status Code: 404 Not Found
    // ==========================================

    else if (req.url.startsWith('/students/') && req.method === 'PATCH') {

        const studentId = Number(req.url.split('/')[2]);

        // Find student using ID
        const student = students.find(s => s.id === studentId);

        if (!student) {

            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            return res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }

        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {

            try {

                const updatedData = JSON.parse(body);

                // Update only the properties provided
                if (updatedData.name !== undefined) {
                    student.name = updatedData.name;
                }

                if (updatedData.course !== undefined) {
                    student.course = updatedData.course;
                }

                if (updatedData.age !== undefined) {
                    student.age = updatedData.age;
                }

                res.writeHead(200, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Student updated successfully',
                    student: student
                }));

            } catch (error) {

                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: 'Invalid JSON'
                }));
            }
        });

        return;
    }


    // ==========================================
    // 5. DELETE - Delete student using ID
    // Status Code: 200 OK
    // Status Code: 404 Not Found
    // ==========================================

    else if (req.url.startsWith('/students/') && req.method === 'DELETE') {

        const studentId = Number(req.url.split('/')[2]);

        // Find index of student
        const index = students.findIndex(s => s.id === studentId);

        if (index !== -1) {

            // Remove student from array
            const deletedStudent = students.splice(index, 1);

            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'Student deleted successfully',
                student: deletedStudent[0]
            }));

        } else {

            res.writeHead(404, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }
    }


    // ==========================================
    // 6. If route does not exist
    // Status Code: 404 Not Found
    // ==========================================

    else {

        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }

});


// ==========================================
// Start server on port 3000
// ==========================================

server.listen(3000, () => {
    console.log('Server is listening on port 3000');
});
