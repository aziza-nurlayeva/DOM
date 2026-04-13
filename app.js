// DOM - document object model
// js yordamida html elementlariga ulanish

//  id yordamida ulanish
// const title = document.getElementById("myTitle"); // 1 dona element

// class yordamida ulanish
// const titleClass = document.getElementsByClassName("title"); // 1 yoki bir nechta element
// console.log(titleClass);

// html teg yordamida ulanish
// const titleHTML = document.getElementsByTagName('h2');
// console.log(titleHTML);

// querySelector yordamida ulanish
// const title = document.querySelector("h2"); // 1 dona element
// console.log(title);

// const titleAll = document.querySelectorAll(".title"); // 1 yoki bir nechta element
// console.log(titleAll);

// JS yordamida html teg yaratish

const body = document.querySelector("body");
console.log(body);

const url = 'https://fantlab.ru/blogarticle60558'

const img = document.createElement("img");
img.setAttribute('src', url);
img.setAttribute('alt', 'rasm');
body.append(img);