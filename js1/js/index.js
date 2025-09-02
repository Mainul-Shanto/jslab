function generateRandom() {
  let min = parseInt(document.getElementById('min').value);
  let max = parseInt(document.getElementById('max').value);

  if (isNaN(min) || isNaN(max) || min > max) {
    document.getElementById('result').innerText = 'Please enter a valid range!';
    return;
  }

  let randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
  document.getElementById('result').innerText = 'Random Number: ' + randomNum;
}

// Attach event listener to button
document
  .getElementById('generateBtn')
  .addEventListener('click', generateRandom);
