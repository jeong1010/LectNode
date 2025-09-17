const url = require('url');

const {URL} = url;

const myURL = new URL("https://www.smu.ac.kr/kor/life/notice.do?mode=list&srCategoryId1=&srCampus=&srSearchKey=&srSearchVal=text");
console.log('new URL(): ', myURL);
console.log('url.format(): ', url.format(myURL));
console.log('-----------------------------------');
const parsedUrl = url.parse('https://www.smu.ac.kr/kor/life/notice.do?mode=list&srCategoryId1=&srCampus=&srSearchKey=&srSearchVal=text');
console.log('url.parse(): ',parsedUrl);
console.log('url.format(): ', url.format(parsedUrl));