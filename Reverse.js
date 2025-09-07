let arr = ["a", "p", "p", "l", "e"];
let str = "apple";
let num = 123;

let revNum = 0;
let revStr = "";
let revArr = [];

while (num > 0) {
  revNum = revNum * 10 + (num % 10);
  num = Math.floor(num / 10);
}

for (let s = str.length - 1; s >= 0; s--) {
  revStr += str[s];
}

for (let a = arr.length - 1; a >= 0; a--) {
  revArr.push(arr[a]);
}
console.log(revNum);
console.log(revStr);
console.log(revArr);
