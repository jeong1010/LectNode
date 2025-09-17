const fs = require('fs').promises;

// 파일안만들고 실행하면 만들어짐
fs.writeFile('./writeme.txt', '읽었습니다')
    .then(() => {
        return fs.readFile('./writeme.txt'); // 다시 프로미스 호출하니 프로미스체이닝 해야함 (then 사용)
    })
    .then((data) => {
        console.log(data.toString());
    })
    .catch((err) => {
        console.error(err);
    });