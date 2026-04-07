import BotaoConclui from "./componentes/concluirTarefa.js";
import BotaoExcluir from "./componentes/excluirTarefa.js";

const criarTarefa = (evento) => {
    const tarefa = document.createElement('li');
    tarefa.classList.add('task'); 

    evento.preventDefault();
    
    const lista = document.querySelector('[data-list]')
    const input = document.querySelector('[data-form-input]')
    const valor = input.value;

    const texto = document.createElement('p');
    texto.classList.add('content')
    texto.innerHTML = valor;
    tarefa.appendChild(texto)
    
    tarefa.appendChild(BotaoConclui());
    tarefa.appendChild(BotaoExcluir());
    lista.appendChild(tarefa);
    input.value = '';
        
}
const novaTarefa = document.querySelector('[data-form-button]');
novaTarefa.addEventListener('click', criarTarefa);
