let arr = [3, 6, 2, 8, 1, 4];

let n = arr.length;

for (let i = 0; i < n - 1; i++) {
  let m = i;
  for (let j = i + 1; j < n; j++) {
    if (arr[j] < arr[m]) {
      m = j;
    }
  }
  [arr[m], arr[i]] = [arr[i], arr[m]];
}
console.log("Ascending", arr);
let revArr = [];
for (let i = n - 1; i >= 0; i--) {
  revArr.push(arr[i]);
}
console.log("Descending", revArr);
