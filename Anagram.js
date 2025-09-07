function isAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let freq = {};
  for (let ch of str1) count[ch] = (count[ch] || 0) + 1;

  for (let i = 0; i < str1.length; i++) {
    let count = 0;
    for (let j = 0; j < str1.length; j++) {
      if (str1[j] === str1[i]) {
        count++;
      }
      freq[str1[i]] = count;
    }
  }

  for (let ch of str2) {
    if (!count[ch]) return false;
    count[ch]--;
  }
  return true;
}

console.log(isAnagram("cab", "abc"));
