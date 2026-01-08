// let namesurnameValid = /^[A-Z]+ [A-Z]+$/;

let frontcard = document.querySelector('.frontcard');
let backcard = document.querySelector('.backcard');

namesurname.oninput = function() {
        this.value = this.value.toUpperCase().replace(/[^A-Z ]/g, '');
        namesurnamReal.value = this.value; 
}

cardnumber.oninput = function() {
    this.value = this.value.toUpperCase().replace(/[^0-9]/g, '');
    this.value = this.value.replace(/(\d{4})(?=\d)/g, '$1 ');
    cardnumberReal.value = this.value;
}

namesurname.onfocus = () => {
    frontcard.style.transform = null;
    backcard.style.transform = null;
}

cardnumber.onfocus = () => {
    frontcard.style.transform = null;
    backcard.style.transform = null;
}

for(let i = 24; i <= 30; i++) {
    let option = document.createElement('option');
    month.append(option);
    option.innerText = i;
}
for(let i = 1; i <= 12; i++) {
    let option = document.createElement('option');
    year.append(option);
    option.innerText = i < 10 ? '0' + i : i
}

month.onchange = () => {
    monthReal.innerText = month.value;
    frontcard.style.transform = null;
    backcard.style.transform = null;
}
year.onchange = () => {
    yearReal.innerText = year.value;
    frontcard.style.transform = null;
    backcard.style.transform = null;
}

cvv.onfocus = () => {
    frontcard.style.transform = 'rotateY(180deg)';
    backcard.style.transform = 'rotateY(360deg)';
}

cvv.oninput = function() {
    this.value = this.value.toUpperCase().replace(/[^0-9]/g, '');
    cvvReal.value = this.value;
}