let deptrai = `Quý, Nam, Lan, Hùng`;

let studentNames = deptrai.split(`, `);
console.log(studentNames);

studentNames.reverse();
console.log(studentNames);
// Có thay đổi chuỗi gốc

let isExist = studentNames.includes(`Lan`);
if (isExist) console.log(`Lan có`);
else console.log(`Lan không`);

let where = studentNames.indexOf(`Nam`);
console.log(`Nam ở vị trí ${where}`);
