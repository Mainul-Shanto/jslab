function reverseString() {
  const text = document.getElementById('textInput').value;
  const reversed = text.split('').reverse().join('');
  document.getElementById('result').innerText = `Reversed string: ${reversed}`;
}
