// const fs = require('fs');
const fs = require('fs').promises;

// 예외처리를 try-catch로 해도 됨. readFile에 에러코드 리턴받을 수 있음.
// fs.readFile('./readme.txt', (err, data) => {
//     if(err){
//         throw err;
//     }
//     console.log(data);
//     console.log(data.toString());
// });

// 좀 더 깔끔한 방식(프로미스 사용)
fs.readFile('./readme.txt')
    .then((data) => {
        console.log(data);
        console.log(data.toString());
    })
    .catch((err) => {
        console.error(err);
    });