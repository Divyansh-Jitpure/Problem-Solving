let arr = [1, 1, 2, 2, 2, 3, 3, 3, 3];
let str = "apple";

const frequency = (arr) => {
  let freq = {};
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[j] === arr[i]) {
        count++;
      }
      freq[arr[i]] = count;
    }
  }
  return freq;
};

console.log(frequency(arr));
console.log(frequency(str));
