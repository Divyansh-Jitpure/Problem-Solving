let n = 153;

const isArmstrong = (n) => {
  let numStr = n.toString();
  let sum = 0;
  for (let i = 0; i < numStr.length; i++) {
    sum += numStr[i] ** numStr.length;
  }
  console.log(sum === n ? "Yes" : "No");
};

isArmstrong(n);
