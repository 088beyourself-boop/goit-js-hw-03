function makeArray(firstArray, secondArray, maxLength) {
  // 1. Об'єднуємо два масиви в один новий за допомогою методу concat
  const combinedArray = firstArray.concat(secondArray);

  // 2. Перевіряємо, чи перевищує довжина нового масиву maxLength
  if (combinedArray.length > maxLength) {
    // Якщо так — повертаємо обрізану копію від індексу 0 до maxLength
    return combinedArray.slice(0, maxLength);
  }

  // 3. В іншому випадку повертаємо весь об'єднаний масив
  return combinedArray;
}

//Для перевірки
console.log(makeArray(['Mango', 'Poly'], ['Ajax', 'Chelsea'], 3));
console.log(makeArray(['Mango', 'Poly', 'Houston'], ['Ajax', 'Chelsea'], 4));
console.log(makeArray(['Mango'], ['Ajax', 'Chelsea', 'Poly', 'Houston'], 3));
console.log(makeArray(['Earth', 'Jupiter'], ['Neptune', 'Uranus'], 2));
console.log(makeArray(['Earth', 'Jupiter'], ['Neptune', 'Uranus'], 4));
console.log(makeArray(['Earth', 'Jupiter'], ['Neptune', 'Uranus', 'Venus'], 0));
