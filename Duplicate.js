let arr = [1, 2, 3, 1, 5, 5, 6, 2];
let n = arr.length;

let dup = [];

for (let i = 0; i < n; i++) {
  for (let j = i + 1; j < n; j++) {
    if (arr[j] === arr[i]) {
      dup.push(arr[j]);
    }
  }
}

console.log(dup);
