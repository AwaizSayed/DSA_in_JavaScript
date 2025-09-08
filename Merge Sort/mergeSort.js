//merge Sort

function mergeSort(arr) {
  if (arr.length == 0) {
    return "No elements to sort";
  }

  if (arr.length <= 1) {
    return arr;
  }

  let mid = parseInt((0 + arr.length) / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  let arr = [];
  while (left.length && right.length) {
    if (left[0] > right[0]) {
      arr.push(right.shift());
    } else {
      arr.push(left.shift());
    }
  }

  return [...arr, ...left, ...right];
}

let arr = [64, 3, 46, 56, 86, 4, 5, 24, 6, 86, 4];
// let mid = parseInt((0+(arr.length-1))/2);
// console.log(mid);
console.log(mergeSort([2, 1]));
