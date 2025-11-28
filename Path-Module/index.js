import path from 'path';

// Example usage of path module
// const filePath = '/users/john/documents/report.txt';
// const dirName = path.dirname(filePath);
// const baseName = path.basename(filePath);
// const extName = path.extname(filePath);
// const joinedPath = path.join('/users/john', 'pictures', 'photo.jpg');

// console.log('Directory Name:', dirName); // Output: /users/john/documents
// console.log('Base Name:', baseName);       // Output: report.txt
// console.log('Extension Name:', extName);   // Output: .txt
// console.log('Joined Path:', joinedPath);   // Output: /users/john/pictures/photo.jpg

const pathname = "/desctop/programming/node/path-module/indx.js"
console.log(path.basename(pathname))
console.log(path.dirname(pathname));
console.log(path.join('/home/products' , '212' , 'pitcher.jpg'))