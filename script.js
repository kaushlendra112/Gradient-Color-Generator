let btn1 = document.getElementById("myButton");
let btn2 = document.getElementById("myButton2");
let copyDiv = document.querySelector(".copyCode");

const hexValues = () => {
    let myHexValues = "0123456789abcdef";
    let colors = "#";
    for(let i=1; i<=6; i++){
        let k = Math.floor(Math.random()*16); // b/w 0 to 15
        colors = colors + myHexValues[k];
    }
    return colors;
};

//default value
let rgb1 = "#004773"; // #004773 = rgb(92, 145, 229)
let rgb2 = "#54d542"; // #54d542 = rgb(152, 63, 198)

const handleButton1 = () => {
    rgb1 = hexValues(); //function call
    console.log(rgb1);
    btn1.innerText = rgb1;
    document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`; //Change CSS
    copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`; //Change copy code
};
const handleButton2 = () => {
    rgb2 = hexValues(); //update
    console.log(rgb2);
    btn2.innerText = rgb2;
    document.body.style.backgroundImage = `linear-gradient(to right, ${rgb1}, ${rgb2})`; //Change CSS
    copyDiv.innerHTML = `background-image: linear-gradient(to right, ${rgb1}, ${rgb2})`; //Change copy code
};

btn1.addEventListener("click", handleButton1);
btn2.addEventListener("click", handleButton2);

//for copy code
copyDiv.addEventListener("click", () => {
    navigator.clipboard.writeText(copyDiv.innerHTML);
    alert("Copied code");
})