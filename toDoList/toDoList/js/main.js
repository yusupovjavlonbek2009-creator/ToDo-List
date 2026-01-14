let btn = document.querySelector("#btn"),
    input = document.querySelector("#input"),
    butn = document.querySelector("#butn"),
    lists = document.querySelector("ul");

let bozorlik = [];
let bozorlu = [];

butn.addEventListener("click", () => {
    if (!input.value) return;

    let lowerCase = input.value.toLowerCase();
    if (bozorlu.indexOf(lowerCase) == -1) {
        let li = document.createElement("li"),
            span = document.createElement("span"),
            button = document.createElement("button");

        bozorlu.unshift(lowerCase);
        console.log(bozorlu);

        bozorlu.forEach((item, k) => { })

        span.textContent = input.value;
        button.textContent = "X";
        li.append(span, button);
        lists.append(li);
        lists.prepend(li); // 👈 RO‘YXAT TEPASIGA QO‘SHADI

        button.addEventListener("click", () => {
            const idx = bozorlu.indexOf(lowerCase);
            if (idx > -1) bozorlu.splice(idx, 1);
            li.remove();
            console.log(bozorlu);

        });

        input.value = ""
        input.focus()
    } else {
        alert("Bunday mahsulot ro'yxatda bor");
    }
});

btn.addEventListener("click", () => {



    if (!input.value) return;

    let lowerCase = input.value.toLowerCase();
    if (bozorlik.indexOf(lowerCase) == -1) {
        let li = document.createElement("li"),
            span = document.createElement("span"),
            button = document.createElement("button");

        bozorlik.push(lowerCase);
        console.log(bozorlik);

        bozorlik.forEach((item, i) => { })

        span.textContent = input.value;
        button.textContent = "X";
        li.append(span, button);
        lists.append(li);

        button.addEventListener("click", () => {
            const idx = bozorlik.indexOf(lowerCase);
            if (idx > -1) bozorlik.splice(idx, 1);
            li.remove();
            console.log(bozorlik);

        });

        input.value = ""
        input.focus()
    } else {
        alert("Bunday mahsulot ro'yxatda bor");
    }
});