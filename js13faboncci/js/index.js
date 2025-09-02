
function generateFibonacci() {
  const n = parseInt(document.getElementById('termsInput').value);
  if (isNaN(n) || n <= 0) {
    document.getElementById('result').textContent =
      'Please enter a positive number.';
    return;
  }

  const fibonacci = [];
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      fibonacci.push(0);
    } else if (i === 1) {
      fibonacci.push(1);
    } else {
      fibonacci.push(fibonacci[i - 1] + fibonacci[i - 2]);
    }
  }

  document.getElementById(
    'result'
  ).textContent = `First ${n} terms: ${fibonacci.join(', ')}`;
}
