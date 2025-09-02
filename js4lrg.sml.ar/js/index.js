function findMaxMin(arr) {
  let max = Math.max(...arr);
  let min = Math.min(...arr);
  return { max, min };
}

document.getElementById('findBtn').addEventListener('click', () => {
  let numbers = [23, 5, 87, 12, 56];
  let result = findMaxMin(numbers);
  document.getElementById('result').innerText =
    'Largest: ' + result.max + ' | Smallest: ' + result.min;
});
