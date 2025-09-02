function sortNumbers() {
  const input = document.getElementById('numbersInput').value;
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

  numbers.sort((a, b) => a - b);

  document.getElementById(
    'result'
  ).textContent = `Sorted Numbers: ${numbers.join(', ')}`;
}
