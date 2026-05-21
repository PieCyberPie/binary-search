// const { binarySearch } = require("./binarySearch");
const { binarySearch } = require("./binarySearchRecursive");
describe("binarySearch", () => {
  const list = [1, 3, 5, 7, 9];

  const bigList = [];
  for (let i = 0; i < 1000000; i++) {
    bigList.push(i);
  }

  const duplicatesList = [1, 1, 1, 1, 1];

  test("should find the index of an existing element", () => {
    expect(binarySearch(list, 3)).toBe(1);
    expect(binarySearch(list, 7)).toBe(3);
    expect(binarySearch(list, 1)).toBe(0);
    expect(binarySearch(list, 9)).toBe(4);
  });

  test("should return null for an element not in the list", () => {
    expect(binarySearch(list, 2)).toBe(null);
    expect(binarySearch(list, 10)).toBe(null);
  });

  test("should return null for an empty list", () => {
    expect(binarySearch([], 1)).toBe(null);
  });

  test("should work even with big list and be fast enough", () => {
    expect(binarySearch(bigList, 1)).toBe(1);
  });

  test("should work with duplicates in list", () => {
    expect(binarySearch(duplicatesList, 1)).toBe(2);
  });
});
