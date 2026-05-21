function binarySearch(list, item) {
  let low = 0;
  let high = list.length - 1;

  while (low <= high) {
    let mid = low + Math.floor((high - low) / 2);
    if (list[mid] > item) {
      high = mid - 1;
    } else if (list[mid] < item) {
      low = mid + 1;
    } else {
      return mid;
    }
  }

  return null;
}

module.exports = { binarySearch };
