function calculateSum() {
  const input = document.getElementById('arrayInput').value;
  if (!input) {
    document.getElementById('result').textContent =
      'Please enter some numbers.';
    return;
  }

  const numbers = input.split(',').map(num => parseFloat(num.trim()));
  if (numbers.some(isNaN)) {
    document.getElementById('result').textContent =
      'Please enter valid numbers only.';
    return;
  }

  const sum = numbers.reduce((acc, curr) => acc + curr, 0);
  document.getElementById(
    'result'
  ).textContent = `Sum of array elements: ${sum}`;
}
