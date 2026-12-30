// CRUD operations on files using fs module (Experiment 2)
const fs = require('fs');

// 1. Create (write) a file
fs.writeFileSync('SecAstudent.txt', 'Hello there ! This is experiment no. 2 of FSD-1 workshop', 'utf-8');
console.log('File is written / created successfully');
fs.writeFileSync('sample.txt', 'Hello', 'utf-8');

// 2. Read a file
const data = fs.readFileSync('SecAstudent.txt', 'utf-8');
console.log('File content is given as :', data);

// 3. Update (append) a file
fs.appendFileSync('SecAstudent.txt', '\n This is a new line', 'utf-8');
console.log('File is updated successfully');

// 4. Delete a file
fs.unlinkSync('sample.txt');
console.log('File is deleted successfully');

// CRUD operations on folders
// 5. Create a folder ({ recursive: true } avoids error on re-run)
fs.mkdirSync('Sample Folder', { recursive: true });
fs.mkdirSync('Sample Folder/Second Folder', { recursive: true });
console.log('New Folder is created successfully');

// 6. Delete a folder
fs.rmdirSync('Sample Folder/Second Folder');
console.log('Folder is deleted successfully');

// 7. Check existence of a file
if (fs.existsSync('SecAstudent.txt')) {
    console.log('File exists');
} else {
    console.log('File does not exist . Create the file first');
}
