const BotaoExcluir = () => {
    const botaoExcluir = document.createElement('button');

    botaoExcluir.classList.add('delete-button');
    botaoExcluir.innerText = 'excluir';

    botaoExcluir.addEventListener('click', deletarTarefa);

    return botaoExcluir;
}

const deletarTarefa = (evento) => {
    const botaoExclui = evento.target;
    const tarefaCompleta = botaoExclui.parentElement;

    tarefaCompleta.remove();

    return botaoExclui;

}

export default BotaoExcluir;
