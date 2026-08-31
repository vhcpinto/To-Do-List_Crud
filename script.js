let listadeTarefas = [];
let index = 0;

function salvarDados() {
    let entrada = document.getElementById("entrada").value;
    if (entrada.trim() === "") return;
    
    let entradaObjeto = {
        id: index,
        tarefa: entrada
    };
    
    index++;
    listadeTarefas.push(entradaObjeto);
    document.getElementById("entrada").value = "";
    mostrarDados();
}

function mostrarDados() {
    let ul = document.getElementById("listaDeTarefas");
    let html = "";
    
    listadeTarefas.forEach((tarefa) => {
        html += `<li>
                    <span class="tarefa-texto">${tarefa.tarefa}</span>
                    <div>
                        <button class="btn-secundario" onclick="editarDados(${tarefa.id})">Editar</button>
                        <button class="btn-secundario btn-deletar" onclick="deletarDados(${tarefa.id})">Deletar</button>
                    </div>
                 </li>`;
    });
    
    ul.innerHTML = html;
}

function editarDados(id) {
    let tarefaEncontrada = listadeTarefas.find((tarefa) => tarefa.id === id);
    
    let html = `<input type="text" id="entradaEditar" value="${tarefaEncontrada.tarefa}">
                <button onclick="editarTarefa(${id})" id="botaoEditar">Atualizar</button>`;
    
    let editarDiv = document.getElementById("editar");
    editarDiv.innerHTML = html;
    document.getElementById("entradaEditar").focus();
}

function editarTarefa(id) {
    let entradaEditar = document.getElementById("entradaEditar").value;
    if (entradaEditar.trim() === "") return;

    let tarefa = listadeTarefas.find((tarefa) => tarefa.id === id);
    tarefa.tarefa = entradaEditar;
    
    mostrarDados();
    document.getElementById("editar").innerHTML = "";
}

function deletarDados(id) {
    listadeTarefas = listadeTarefas.filter((tarefa) => tarefa.id !== id);
    mostrarDados();
    document.getElementById("editar").innerHTML = "";
}