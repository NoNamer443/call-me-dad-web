"use strict";

const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const texts = ["爸爸", "不叫"];

btn1.textContent = texts[0];
btn2.textContent = texts[1];

btn1.addEventListener("mouseenter", () => {
    btn1.textContent = texts[0];
    btn2.textContent = texts[1];
});
btn2.addEventListener("mouseenter", () => {
    btn1.textContent = texts[1];
    btn2.textContent = texts[0];
});

function onclick() {
    this.textContent = texts[0];
    if (this === btn1) {
        btn2.textContent = texts[1];
    } else {
        btn1.textContent = texts[1];
    }
    alert("乖儿子！");
    location.href = "about:blank";
};

btn1.addEventListener("click", onclick);
btn2.addEventListener("click", onclick);
