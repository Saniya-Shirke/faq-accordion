let buttons = document.querySelectorAll('button');
buttons.forEach((btn) => {
   btn.addEventListener('click', () => {
    let answer = btn.parentElement.nextElementSibling;
    
    answer.classList.toggle("show");

    if (btn.innerText === "+"){
        btn.innerText = "-";
    }
    else {
        btn.innerText="+";
    }
}) 
})

