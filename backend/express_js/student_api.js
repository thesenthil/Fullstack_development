
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, 'students.json');

// GET STUDENTS
async function getStudents() {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data);
}

// SAVE STUDENTS
async function saveStudents(students) {
    await fs.writeFile(filePath, JSON.stringify(students, null, 2));
}

// READ REQUEST BODY
function reqBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            }
            catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// SEND RESPONSE
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-type': 'application/json'
    });

    res.end(JSON.stringify(data));
}

// CREATE SERVER
const server = http.createServer(async (req, res) => {

    const url = new URL(req.url, 'http://localhost:3000');
    const pathName = url.pathname;
    const parts = pathName.split('/');

    try {

        // GET - Get all students
        if (req.method === 'GET' && pathName === '/students') {

            const students = await getStudents();

            return sendResponse(res, 200, students);
        }

        // POST - Add new student
        else if (req.method === 'POST' && pathName === '/students') {

            const data = await reqBody(req);

            if (
                !data ||
                typeof data !== 'object' ||
                Array.isArray(data) ||
                typeof data.name !== 'string' ||
                !data.name.trim() ||
                typeof data.age !== 'number' ||
                !Number.isFinite(data.age) ||
                data.age < 0 ||
                typeof data.course !== 'string'
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid student data'
                });
            }

            const students = await getStudents();

            const id = students.length
                ? Math.max(...students.map(s => s.id)) + 1
                : 1;

            const newStudent = {
                id,
                name: data.name.trim(),
                age: data.age,
                course: data.course
            };

            students.push(newStudent);

            await saveStudents(students);

            return sendResponse(res, 201, {
                message: 'Student saved successfully',
                student: newStudent
            });
        }

        // PUT - Complete student update
        else if (
            req.method === 'PUT' &&
            parts.length === 3 &&
            parts[1] === 'students'
        ) {

            const id = Number(parts[2]);

            const students = await getStudents();

            const student = students.find(s => s.id === id);

            if (!student) {
                return sendResponse(res, 404, {
                    message: 'Student not found'
                });
            }

            const data = await reqBody(req);

            if (
                !data ||
                typeof data !== 'object' ||
                Array.isArray(data) ||
                typeof data.name !== 'string' ||
                !data.name.trim() ||
                typeof data.age !== 'number' ||
                !Number.isFinite(data.age) ||
                data.age < 0 ||
                typeof data.course !== 'string'
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid student data'
                });
            }

            student.name = data.name.trim();
            student.age = data.age;
            student.course = data.course;

            await saveStudents(students);

            return sendResponse(res, 200, {
                message: 'Student updated successfully',
                student: student
            });
        }

        // PATCH - Partial student update
        else if (
            req.method === 'PATCH' &&
            parts.length === 3 &&
            parts[1] === 'students'
        ) {

            const id = Number(parts[2]);

            const students = await getStudents();

            const student = students.find(s => s.id === id);

            if (!student) {
                return sendResponse(res, 404, {
                    message: 'Student not found'
                });
            }

            const data = await reqBody(req);

            if (
                !data ||
                typeof data !== 'object' ||
                Array.isArray(data) ||
                Object.keys(data).length === 0 ||
                Object.keys(data).some(
                    field => !['name', 'age'].includes(field)
                )
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid Fields'
                });
            }

            // Validate name
            if (
                data.name !== undefined &&
                (
                    typeof data.name !== 'string' ||
                    !data.name.trim()
                )
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid name'
                });
            }

            // Validate age (0 is allowed)
            if (
                data.age !== undefined &&
                (
                    !Number.isFinite(data.age) ||
                    data.age < 0
                )
            ) {
                return sendResponse(res, 400, {
                    message: 'Invalid age'
                });
            }

            // Update only provided fields
            if (data.name !== undefined) {
                student.name = data.name.trim();
            }

            if (data.age !== undefined) {
                student.age = data.age;
            }

            await saveStudents(students);

            return sendResponse(res, 200, {
                message: 'Student partially updated',
                student: student
            });
        }

        // ROUTE NOT FOUND
        else {
            return sendResponse(res, 404, {
                message: 'Route not found'
            });
        }

    } catch (error) {

        if (error instanceof SyntaxError) {
            return sendResponse(res, 400, {
                message: 'Invalid JSON'
            });
        }

        console.log(error);

        return sendResponse(res, 500, {
            message: 'Internal server error'
        });
    }
});

// START SERVER
server.listen(3000, () => {
    console.log('Server started on port 3000');
});
