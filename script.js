const button = document.querySelector('button')
const tirar = document.querySelector('#tirar')

function gerarTabuada(){
    
    resultado.innerText = "";

    for (let i = 0; i <=10; i++) {
        const tabuada= Number(document.querySelector('#tabuada').value);
       let mult= i * tabuada;
        document.querySelector('#resultado').innerText += tabuada + "X" + i + "=" + mult + "\n"
        
        // '${tabuada} X ${i} = ${mult}\n'

// let ta = document.getElementById('resultado')
        // ta.innerText = tabuada + "X" + i + "=" + mult

        // DOM - Puchae elemento do HTML
// let nomeP = document.getElementById('nome')

// mostrar no html
// nomeP.textContent = nome
    }
 
    tirar.style.display='none';

}

button.addEventListener('click', gerarTabuada);