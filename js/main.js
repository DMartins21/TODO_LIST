function adicionaTarefa(){
    const texto = adicionarTarefa.value.trim()

    if(texto === '') return

    const novoItem = document.createElement('li')
    novoItem.textContent = texto

    const remover = document.createElement('button')
    remover.classList.add('remover')
    remover.textContent = "remover"
    
    novoItem.appendChild(remover)
    listaTarefa.appendChild(novoItem)

    const itens = document.querySelectorAll('.lista li')
    const tarefas = Array.from(itens).map(li => li.firstChild.textContent)
    localStorage.setItem('tarefas', JSON.stringify(tarefas))
    
    adicionarTarefa.value = ''

}

const listaTarefa = document.querySelector('.lista')
const adicionarTarefa = document.querySelector('.adicionarTarefa')

document.addEventListener('click',function(event){
    const e = event.target

    if(e.classList.contains('adicionar')){
        adicionaTarefa()
    }

    if(e.classList.contains('remover')){
        e.parentElement.remove()
        const itens = document.querySelectorAll('.lista li')
        const tarefas = Array.from(itens).map(li => li.firstChild.textContent)
        localStorage.setItem('tarefas', JSON.stringify(tarefas))
    }
})

document.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        adicionaTarefa()
    }
})

const tarefas = JSON.parse(localStorage.getItem('tarefas')) || []
tarefas.forEach(function(texto){ listaTarefa.innerHTML += `<li>${texto} <button class="remover">remover</button></li>`})