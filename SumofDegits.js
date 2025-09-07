let num = 1234;
let sum = 0;
while (num > 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}
console.log(sum);

let num2 = 1234;
let multi = 1;

while (num2 > 0) {
  multi *= num2 % 10;
  num2 = Math.floor(num2 / 10);
}
console.log(multi);
  