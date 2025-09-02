function checkPalindrome() {
  const text = document.getElementById('textInput').value;
  if (!text) {
    document.getElementById('result').textContent = 'Please enter a string.';
    return;
  }

  const normalizedText = text.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  const reversedText = normalizedText.split('').reverse().join('');

  const result =
    normalizedText === reversedText
      ? `"${text}" is a palindrome.`
      : `"${text}" is not a palindrome.`;

  document.getElementById('result').textContent = result;
}
