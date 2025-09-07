const factorial = (n) => {
  let count = 1;
  for (let i = 2; i <= n; i++) {
    count *= i;
  }
  console.log(count);
};

factorial(4);
