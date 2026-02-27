const telaInicial = document.getElementById('telaInicial')
const telaResultado = document.getElementById('telaResultado')

const quantidade = document.getElementById('number')
const de = document.getElementById('of')
const ate = document.getElementById('until')
const repeat = document.getElementById('repeat')

const sortear = document.getElementById('sortear')
const sortearNovamente = document.getElementById('sortearNovamente')
const voltar = document.getElementById('voltar')
const result = document.querySelector('.result')

function executarSorteio() {
  const qtd = Number(quantidade.value)
  const min = Number(de.value)
  const max = Number(ate.value)
  const naoRepetir = repeat.checked

  if (min > max) {
    alert('O valor de "de" deve ser menor que o valor de "até"')
    return
  }

  const intervalo = max - min + 1

  if (naoRepetir && qtd > intervalo) {
    alert('Não é possivel gerar essa quantidade sem repetir números')
    return
  }

  let numeros = []

 while (numeros.length < qtd) {
  let numero = Math.floor(Math.random() * (max - min + 1)) + min

  if (naoRepetir) {
    if (!numeros.includes(numero)) {
      numeros.push(numero)
    }
  } else {
    numeros.push(numero)
  }
}

  result.textContent = numeros.join(' ')

  telaInicial.classList.add('hidden')
  telaResultado.classList.remove('hidden')
}

sortear.addEventListener('click', executarSorteio)
sortearNovamente.addEventListener('click', executarSorteio)

voltar.addEventListener('click', () => {
  telaResultado.classList.add('hidden')
  telaInicial.classList.remove('hidden')
})