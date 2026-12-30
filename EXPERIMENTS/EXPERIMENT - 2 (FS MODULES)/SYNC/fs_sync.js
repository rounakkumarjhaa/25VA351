const fs = require('fs');
const path = require('path');

const exampleFile = path.join(__dirname, 'example.txt');
const studentFile = path.join(__dirname, 'student.txt');
const studentDir = path.join(__dirname, 'STUDENT');

// 1. Create / Write
fs.writeFileSync(exampleFile, 'This is experiment 2 in FSD workshop', 'utf8');
fs.writeFileSync(studentFile, 'This is experiment 2 in FSD workshop', 'utf8');
console.log('1. Files created successfully');

// 2. Read
const data = fs.readFileSync(exampleFile, 'utf8');
console.log('2. File content is:', data);

// 3. Update / Append
fs.appendFileSync(exampleFile, '\n This is a new line');
console.log('3. Updated content in example.txt');

// 4. Delete file
fs.unlinkSync(studentFile);
console.log('4. student.txt file deleted');

// 5. Create directory (safe if already exists)
if (!fs.existsSync(studentDir)) {
    fs.mkdirSync(studentDir);
    console.log('5. STUDENT directory created successfully');
} else {
    console.log('5. STUDENT directory already exists');
}

// 6. Check existence
if (fs.existsSync(exampleFile)) {
    console.log('6. example.txt exists');
} else {
    console.log('6. example.txt does not exist');
}
