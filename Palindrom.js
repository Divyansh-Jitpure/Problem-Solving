let str = "racecar";

let num = 121121;

const strPal = (str) => {
  let revStr = "";
  for (let i = str.length - 1; i >= 0; i--) {
    revStr += str[i];
  }

  if (revStr === str) {
    console.log("Str Pal");
  } else console.log("No Str Pal");
};

strPal(str);

const numPal = (num) => {
  let tempNum = num;
  let revNum = 0;
  while (tempNum > 0) {
    revNum = revNum * 10 + (tempNum % 10);
    tempNum = Math.floor(tempNum / 10);
  }

  if (revNum === num) {
    console.log("Num Pal");
  } else console.log("No Num Pal");
};

numPal(num);

function isStrPalindrome(str) {
  let i = 0,
    j = str.length - 1;
  while (i < j) {
    if (str[i] !== str[j]) return false;
    i++;
    j--;
  }
  return true;
}

console.log(isStrPalindrome("asa"));
