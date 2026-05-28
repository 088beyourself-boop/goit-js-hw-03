function slugify(title) {
  // 1. Переводимо весь рядок у нижній регістр
  // 2. Розбиваємо рядок по пробілах у масив слів
  // 3. Зшиваємо масив назад у рядок, використовуючи тире замість пробілів
  return title.toLowerCase().split(' ').join('-');
}

// Для перевірки
console.log(slugify('Arrays for beginners'));
console.log(slugify('English for developer'));
console.log(slugify('Ten secrets of JavaScript'));
console.log(slugify('How to become a JUNIOR developer in TWO WEEKS'));
