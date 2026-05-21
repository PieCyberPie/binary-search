/**
 * Recursive implementation of Binary Search.
 *
 * @param {Array} list - Sorted array to search in
 * @param {number} item - Target item to find
 * @param {number} low - Current lower bound index
 * @param {number} high - Current upper bound index
 * @returns {number|null} - Index of the item or null if not found
 */
function binarySearch(list, item, low = 0, high = list.length - 1) {
  if (low > high) {
    return null;
  }

  let mid = low + Math.floor((high - low) / 2);
  let guess = list[mid];

  if (guess === item) {
    return mid;
  }

  if (guess > item) {
    return binarySearch(list, item, low, mid - 1);
  } else if (guess < item) {
    return binarySearch(list, item, mid + 1, high);
  }
}

module.exports = { binarySearch };
