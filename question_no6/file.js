const fs=require('fs');

fs.writeFileSync('student.txt', 'Student Activity Log\n');
fs.appendFileSync('student.txt', 'Rachit logged in\n');
const data = fs.readFileSync('student.txt', 'utf8');
console.log(data);

// Delete file
// fs.unlinkSync('student.txt');
