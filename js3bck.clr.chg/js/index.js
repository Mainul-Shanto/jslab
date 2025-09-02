function getRandomColor() {
  return '#' + Math.floor(Math.random() * 16777215).toString(16);
}

document.getElementById('colorBtn').addEventListener('click', () => {
  document.body.style.backgroundColor = getRandomColor();
});
