function factorial(n) {
  if (n < 0) return undefined;
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

function calculateFactorial() {
  const num = parseInt(document.getElementById('numberInput').value);
  if (isNaN(num)) {
    document.getElementById('result').textContent =
      'Please enter a valid number.';
    return;
  }
  const result = factorial(num);
  if (result === undefined) {
    document.getElementById('result').textContent =
      'Factorial is not defined for negative numbers.';
  } else {
    document.getElementById(
      'result'
    ).textContent = `Factorial of ${num} is ${result}`;
  }
}
