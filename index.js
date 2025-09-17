const {odd, even} = require('./var'); // require: 모듈 가져온다.
const checkNumber = require('./func');

console.log(checkNumber(9999));

function checkStringOddOrEven(str) {
    if (str.length % 2) {
        return odd;
    }
    return even;
}

console.log(checkNumber(10));
console.log(checkStringOddOrEven('hello'));