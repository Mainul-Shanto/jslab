function isPrime(num) {
  if (num <= 1) return false;
  if (num === 2) return true;

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function checkPrime() {
  const num = parseInt(document.getElementById('numberInput').value);
  if (isNaN(num)) {
    document.getElementById('result').textContent =
      'Please enter a valid number.';
    return;
  }

  const result = isPrime(num)
    ? `${num} is a prime number.`
    : `${num} is not a prime number.`;
  document.getElementById('result').textContent = result;
}
