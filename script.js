function contar() {
    // pega os dados digitados nos espaços
    let inicio = document.getElementById('textoInicio')
    let fim = document.getElementById('textoFim')
    let passo = document.getElementById('textoPasso')
    let resultado = document.getElementById('resultado')

    //verifica se foi digitado dados nos espaços
    if ( inicio.value.length == 0 || fim.value.length == 0 || passo.value.length == 0 ){
        window.alert('ERROR = dados inesistentes!')
    } else{
        //quando é digitado os dados corretamente esse else será executado
        resultado.innerHTML = 'contando... <br>'
        let i = Number(inicio.value);
        let f = Number(fim.value);
        let p = Number(passo.value)
        if (p <= 0){
            window.alert('[ERROR] passo invalido! considerando passo 1!')
            p = 1;
        }
        if (1 < f) {
            //contagem crescente
          for(let contador = i; contador <= f; contador += p) {
            resultado.innerHTML += `${contador} - `
            }  
        } else{
            //contagem regressiva
            for (let contador = i; contador >= f; contador -= p)
                resultado.innerHTML += `${contador} - `
        }
        
        resultado.innerHTML += 'fim! \u{1FAE0}'
    }
}