const listaTarefa = document.querySelector('.lista')
const adicionarTarefa = document.querySelector('.adicionarTarefa')

function criarLi()
{
    const li = document.createElement('li')
    return li
}

function deleteButton(li)
{
    const btn = document.createElement('button')
    btn.innerText = 'Deletar'
    btn.setAttribute('class', 'deletar')
    li.appendChild(btn)
}

function adicionaTarefa(texto){
    const li = criarLi()
    const textoTarefa = texto || adicionarTarefa.value.trim()

    if(textoTarefa === '') return

    li.innerText = textoTarefa
    listaTarefa.appendChild(li)

    deleteButton(li)
    salvar()
    
    adicionarTarefa.value = ''
}

document.addEventListener('click',function(event){
    const e = event.target

    if(e.classList.contains('adicionar')){
        adicionaTarefa()
    }

    if(e.classList.contains('deletar')){
        e.parentElement.remove()
        salvar()
    }
})

document.addEventListener('keypress', function(e){
    if(e.key === 'Enter'){
        adicionaTarefa()
    }
})

function salvar()
{
    const liTarefas = listaTarefa.querySelectorAll('li')
    const listaDeTarefasSalvas = []

    for(let tarefa of liTarefas)
    {
        let textoTarefa = tarefa.textContent.replace('Deletar', '').trim()
        listaDeTarefasSalvas.push(textoTarefa)
    }

    localStorage.setItem('adicionarTarefa', JSON.stringify(listaDeTarefasSalvas))
}

function adicionaTarefasSalvas() {
  const tarefas = JSON.parse(localStorage.getItem('adicionarTarefa'))

  for(let tarefa of tarefas)
  {
    adicionaTarefa(tarefa);
  }
}

adicionaTarefasSalvas()