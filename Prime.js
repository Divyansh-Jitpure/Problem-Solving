const prime = (n) => {
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
};

console.log(prime(31) ? "Prime" : "Not Prime");
