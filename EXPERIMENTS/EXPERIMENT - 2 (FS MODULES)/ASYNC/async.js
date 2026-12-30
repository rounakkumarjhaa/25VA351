const fs = require('fs');
const path = require('path');

const sampleFile = path.join(__dirname, 'sample.txt');
const exampleFile = path.join(__dirname, 'example.txt');

// 1. Create / Write
fs.writeFile(sampleFile, 'Welcome to Full Stack Dev workshop - 2', (err) => {
    if (err) {
        return console.log('Error creating file:', err);
    }
    console.log('1. File created successfully');

    // 2. Read
    fs.readFile(sampleFile, 'utf8', (err, data) => {
        if (err) {
            return console.log('Error reading file:', err);
        }
        console.log('2. File Content:', data);

        // 3. Update / Append
        fs.appendFile(sampleFile, '\nSemester : 3', (err) => {
            if (err) {
                return console.log('Error updating file:', err);
            }
            console.log('3. File updated successfully');

            // 4. Create temporary file and Delete
            fs.writeFile(exampleFile, 'Temporary file for deletion', (err) => {
                if (err) {
                    return console.log('Error creating temp file:', err);
                }
                fs.unlink(exampleFile, (err) => {
                    if (err) {
                        return console.error('Error deleting file:', err);
                    }
                    console.log('4. Temporary file deleted successfully!');
                });
            });
        });
    });
});
