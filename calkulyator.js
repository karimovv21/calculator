const input = document.querySelector("#input");
const btns = document.querySelector("#btns");
const equals = document.querySelector("#equal");
const clear = document.querySelector("#clear");
const remove = document.querySelector("#remove");

function handleClickBtn() {
    btns.addEventListener("click", (e) => {
        let value = e.target.dataset.value;

        if (value === "C" || value === "=" || value === undefined) {
            return;
        }

        input.value += value;
    });
}
handleClickBtn();

function handleEqualsBtn() {
    equals.addEventListener("click", () => {
        if (input.value === "") {
            alert("Input qiymat mavjud emas");
        } else {
            input.value = eval(input.value);
        }
    });
}
handleEqualsBtn();

function handleClearBtn() {
    clear.addEventListener("click", () => {
        input.value = "";
    });
}
handleClearBtn();

function handleRemoveBtn() {
    remove.addEventListener("click", () => {
        input.value = input.value.slice(0, -1);
    });
}
handleRemoveBtn();