function divide(arr, n) {
  let result = [];
  let chunk = [];
  let sum = 0;

  for (let i = 0; i < arr.length; i++) {
    if (sum + arr[i] > n) {
      result.push(chunk);
      chunk = [];
      sum = 0;
    }

    chunk.push(arr[i]);
    sum += arr[i];
  }

  if (chunk.length > 0) {
    result.push(chunk);
  }

  return result;
}

const n = Number(prompt("Enter n: "));
const arr = JSON.parse(prompt("Enter array: "));

alert(JSON.stringify(divide(arr, n)));