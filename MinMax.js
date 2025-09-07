let arr = [2, 5, 3, 0, 9, 1, 4];

const maxNum = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    let max = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[max]) {
        max = j;
      }
    }
    [arr[i], arr[max]] = [arr[max], arr[i]];
  }

  console.log("max", arr[arr.length - 1]);
  console.log("min", arr[0]);
};

// maxNum(arr);

const maxNum2 = (arr) => {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  console.log(max);
};

maxNum2(arr);

const minNum2 = (arr) => {
  let min = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
  }
  console.log(min);
};

minNum2(arr);
