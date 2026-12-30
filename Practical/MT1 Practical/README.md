# MT1 Practical — Experiment 2 (FSD Workshop-I / 25VA351)

Perform **CRUD (Create, Read, Update, Delete)** operations on files and folders using Node.js built-in **`fs` (File System)** module.

## Files
- `sync.js` — Performs file & folder CRUD operations using synchronous `fs` methods
- `package.json` — `"start": "node sync.js"` (no external `npm` packages required)
- `.vscode/launch.json` — Press **F5** in VS Code to run `sync.js`

## Run Locally
```bash
node sync.js
```

## Operations Covered
| Operation | Method | Action |
| --- | --- | --- |
| Create (File) | `fs.writeFileSync()` | Creates `SecAstudent.txt` and `sample.txt` |
| Read | `fs.readFileSync()` | Reads and prints `SecAstudent.txt` |
| Update | `fs.appendFileSync()` | Appends a new line to `SecAstudent.txt` |
| Delete (File) | `fs.unlinkSync()` | Deletes `sample.txt` |
| Create (Folder) | `fs.mkdirSync(..., { recursive: true })` | Creates `Sample Folder` and `Sample Folder/Second Folder` |
| Delete (Folder) | `fs.rmdirSync()` | Deletes `Sample Folder/Second Folder` |
| Check Exists | `fs.existsSync()` | Verifies `SecAstudent.txt` exists |
