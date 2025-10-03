function AdicionarTarefa() {
    let valorDoInput = document.querySelector("input").value; // Obtém o valor do campo de entrada

    let li  = document.createElement("li"); // Cria um novo elemento de lista
    li.innerHTML = valorDoInput + "<span onclick=\"RemoverTarefa(this)\">❌</span>"; // Define o conteúdo HTML do elemento de lista

    document.querySelector("ul").appendChild(li); // Adiciona o novo elemento de lista à lista existente

    document.querySelector("input").value = ""; // Limpa o campo de entrada
}

function RemoverTarefa(li) {
    li.parentElement.remove(); // Remove o elemento de lista pai
}   