function getFirstItem<T>(arr: T[]): T | null {
  if (arr.length === 0) {
    return null;
  }
  return arr[0];
}

const numbers = [1, 2, 3];
const firstNumber = getFirstItem(numbers);
console.log(firstNumber);