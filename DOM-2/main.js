// cattura elementi

let titolo = document.querySelector('input');
let paragrafo = document.querySelector('textarea');
let btn = document.querySelector('button');
let container = document.querySelector('.container');

// metodo input
btn.addEventListener('click', ()=>{
    if(titolo.value == '' && paragrafo.value == ''){
        alert('scrivi qualcosa se no non creo niente');
    }else{
        let article = document.createElement('article')
        article.innerHTML = `<h1>${titolo.value}</h1> <p>${paragrafo.value}</p>`
        container.appendChild(article);
        titolo.value = '';
        paragrafo.value = '';
    }
})