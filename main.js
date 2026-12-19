"use strict";

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const texts = ["爸爸", "不叫"];
Object.freeze(texts);
const showText = "乖儿子！";

btn1.textContent = texts[0];
btn2.textContent = texts[1];

function onMouseEnter(enteredBtn, otherBtn) {
    enteredBtn.textContent = texts[0];
    otherBtn.textContent = texts[1];
}

btn1.addEventListener("mouseenter", () => {
    onMouseEnter(btn1, btn2);
});
btn2.addEventListener("mouseenter", () => {
    onMouseEnter(btn2, btn1);
});

function onClick(clickedBtn, otherBtn) {
    onMouseEnter(clickedBtn, otherBtn);
    setTimeout(() => {  // 以便在弹窗之前刷新文本
        alert(showText);
        location.replace("https://www.bilibili.com/video/BV1GJ411x7h7/");
    }, 0);
}

btn1.addEventListener("click", () => {
    onClick(btn1, btn2);
});
btn2.addEventListener("click", () => {
    onClick(btn2, btn1);
});
