const puppeteer = require('puppeteer');
const fs = require('fs');

async function checkCSS() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Открываем локальный HTML файл
  await page.goto('file:' + __dirname + '/index.html');
  
  // Проверяем базовый цвет текста
  const baseColor = await page.evaluate(() => {
    return window.getComputedStyle(document.body).color;
  });
  
  // Проверяем цвет элементов с классом selected
  const selectedColor = await page.evaluate(() => {
    return window.getComputedStyle(document.querySelector('.selected')).color;
  });
  
  // Проверяем цвет span внутри selected
  const spanColor = await page.evaluate(() => {
    return window.getComputedStyle(document.querySelector('.selected span')).color;
  });
  
  // Проверяем размер шрифта
  const fontSize = await page.evaluate(() => {
    return window.getComputedStyle(document.body).fontSize;
  });
  
  let feedback = '';
  
  // Проверка базового цвета
  if (baseColor !== 'rgba(127, 140, 141, 1)') {
    feedback += '❌ Ошибка: Неверный базовый цвет текста\n';
  }
  
  // Проверка цвета selected
  if (selectedColor !== 'rgba(231, 76, 60, 1)') {
    feedback += '❌ Ошибка: Неверный цвет для класса selected\n';
  }
  
  // Проверка цвета span
  if (spanColor !== 'rgba(52, 152, 219, 1)') {
    feedback += '❌ Ошибка: Неверный цвет для span внутри selected\n';
  }
  
  // Проверка размера шрифта
  if (fontSize !== '12px') {
    feedback += '❌ Ошибка: Неверный размер шрифта\n';
  }
  
  if (feedback === '') {
    feedback = '✅ Все стили применены корректно';
  }
  
  fs.writeFileSync('feedback.md', feedback);
  
  await browser.close();
}

checkCSS();
