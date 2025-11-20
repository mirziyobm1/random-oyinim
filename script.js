let result = document.getElementById("inp-number");
let text = document.getElementById("h1");
let plus = document.getElementById("btn");
let check = document.querySelector(".check1");

let rs = 0;

function rnd(){
    let items = ["+", "-", "*", "/"];
    return items[Math.floor(Math.random() * items.length)];
}

function createExample() {
    let a = Math.ceil(Math.random() * 100);
    let b = Math.ceil(Math.random() * 100);
    let c = rnd();

    text.textContent = `${a} ${c} ${b}`;

    if (c === '*') rs = a * b;
    else if (c === '/') rs = Math.floor(a / b);
    else if (c === '+') rs = a + b;
    else if (c === '-') rs = a - b;
}

createExample();

plus.addEventListener('click', () => {
    createExample();
});

check.addEventListener('click', () => {
    if (Number(result.value) === rs) {
        alert("Siz misolni to'g'ri topdingiz!");
    } else {
        alert(`Xato! To'g'ri javob: ${rs}`);
    }
    result.value=""
    createExample()
});
