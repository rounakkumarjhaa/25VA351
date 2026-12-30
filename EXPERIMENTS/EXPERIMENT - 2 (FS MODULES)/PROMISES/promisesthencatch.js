const fs = require('fs').promises;
const path = require('path');

const filePath = path.join(__dirname, 'promises.txt');
const renamedPath = path.join(__dirname, 'promises_new.txt');

async function runCrud() {
    try {
        // 1. Create / Write
        await fs.writeFile(filePath, 'Hello Students!');
        console.log('1. File created and data written successfully');

        // 2. Read
        const data = await fs.readFile(filePath, 'utf8');
        console.log('2. File Content:', data);

        // 3. Rename
        await fs.rename(filePath, renamedPath);
        console.log('3. File renamed to promises_new.txt successfully');

        // 4. Update / Append
        await fs.appendFile(renamedPath, '\n Welcome to FSD training');
        console.log('4. File appended successfully');

        // 5. Read final content
        const updatedData = await fs.readFile(renamedPath, 'utf8');
        console.log('5. Updated Content:\n' + updatedData);
    } catch (error) {
        console.log('Error:', error);
    }
}

runCrud();
