function filterArray(numbers, value) {
  // 1. Створюємо порожній масив для чисел, які пройдуть наш фільтр
  const matchingNumbers = [];

  // 2. Запускаємо цикл for...of для перебору кожного числа з масиву numbers
  for (const number of numbers) {
    // 3. Перевіряємо, чи поточне число більше за задане значення value
    if (number > value) {
      // Якщо так — додаємо його в наш новий масив
      matchingNumbers.push(number);
    }
  }

  // 4. Повертаємо заповнений масив як результат роботи функції
  return matchingNumbers;
}

//Для перевірки
console.log(filterArray([1, 2, 3, 4, 5], 3));
console.log(filterArray([1, 2, 3, 4, 5], 4));
console.log(filterArray([1, 2, 3, 4, 5], 5));
console.log(filterArray([12, 24, 8, 41, 76], 38));
console.log(filterArray([12, 24, 8, 41, 76], 20));
