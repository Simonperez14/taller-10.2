

document.addEventListener('DOMContentLoaded', () => {

    let data = document.getElementById("data");
    const item = localStorage.getItem('item');
    data.innerText = item;
});