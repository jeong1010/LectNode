// var.js에서 odd, even 가져오기
const {odd, even} = require('./var'); // 이름 다르게 받아도 되나?


function checkOddOrEven(num) {
    if(num % 2) {
        return odd;
    }
    return even;
}

module.exports = checkOddOrEven;