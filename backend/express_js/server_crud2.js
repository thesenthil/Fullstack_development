
// ==========================================
// PATCH - Update student details
// Status Code: 200 OK
// Status Code: 400 Bad Request
// Status Code: 404 Not Found
// ==========================================

if (req.url.startsWith('/students/') && req.method === 'PATCH') {

    // Extract student ID from URL
    const studentId = Number(req.url.split('/')[2]);

    // Find student using ID
    const student = students.find(s => s.id === studentId);

    // Check if student exists
    if (!student) {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        return res.end(JSON.stringify({
            message: 'Student not found'
        }));
    }

    // Store incoming request body
    let body = '';

    // Receive request data in chunks
    req.on('data', (chunk) => {
        body += chunk.toString();
    });

    // Execute after receiving complete request body
    req.on('end', () => {

        try {

            // Convert JSON string into JavaScript object
            const updatedData = JSON.parse(body);

            // Check data types
            console.log(
                typeof updatedData.age,
                typeof updatedData.age !== 'number',
                typeof updatedData.course !== 'string',
                typeof updatedData.name !== 'string'
            );

            // Validate incoming data types
            if (
                (updatedData.name !== undefined && typeof updatedData.name !== 'string') ||
                (updatedData.course !== undefined && typeof updatedData.course !== 'string') ||
                (updatedData.age !== undefined && typeof updatedData.age !== 'number')
            ) {

                console.log('Invalid data types');

                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                return res.end(JSON.stringify({
                    message: 'Invalid data types'
                }));
            }

            console.log('Updating student with data:', updatedData);

            // Update name if provided
            if (updatedData.name !== undefined) {
                console.log('Updating name');
                student.name = updatedData.name;
            }

            // Update course if provided
            if (updatedData.course !== undefined) {
                console.log('Updating course');
                student.course = updatedData.course;
            }

            // Update age if provided
            if (updatedData.age !== undefined) {
                console.log('Updating age');
                student.age = updatedData.age;
            }

            // Send successful response
            res.writeHead(200, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'Student updated successfully',
                student: student
            }));

        } catch (error) {

            // Handle invalid JSON format
            res.writeHead(400, {
                'Content-Type': 'application/json'
            });

            res.end(JSON.stringify({
                message: 'Invalid JSON format'
            }));
        }
    });

    return;
}
