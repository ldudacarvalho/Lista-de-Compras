const undraw = document.querySelector(".undraw");
const main = document.querySelector("main");

const listaContainer = document.createElement("div");
listaContainer.classList.add("lista-itens");
main.appendChild(listaContainer);

const totalDiv = document.createElement("div");
totalDiv.classList.add("total-compra");
totalDiv.innerHTML = `<img src="imagens/money.svg" alt="Dinheiro"> Total: R$ 0`;
document.body.appendChild(totalDiv);

let totalCompra = 0;

function digitarItem(event) {
    event.preventDefault();
    const nomeDoItem = document.getElementById("nome").value.trim();

    if (nomeDoItem !== "") {
        criarCaixa(nomeDoItem);
        document.getElementById("nome").value = "";
    }
}

function criarCaixa(nomeDoItem) {
    const overlay = document.createElement("div");
    overlay.classList.add("overlay");
    document.body.appendChild(overlay);

    const caixa = document.createElement("div");
    caixa.classList.add("caixa");

    caixa.innerHTML = `
        <h2>Adicione quantidade e preço para: ${nomeDoItem}</h2>
        <input type="number" id="quantidade" placeholder="Quantidade" min="1">
        <input type="number" id="preco" placeholder="Preço" min="0" step="0.01">
        <button id="confirmar">Confirmar</button>
        <button id="cancelar">Cancelar</button>
    `;

    document.body.appendChild(caixa);

    caixa.querySelector("#confirmar").addEventListener("click", () => {
        const quantidade = Number(caixa.querySelector("#quantidade").value);
        const preco = Number(caixa.querySelector("#preco").value);

        if (quantidade && preco) {
            adicionarNaLista(nomeDoItem, quantidade, preco);
            atualizarTotal(quantidade * preco);
            salvarLista();
            caixa.remove();
            overlay.remove();
        }
    });

    caixa.querySelector("#cancelar").addEventListener("click", () => {
        caixa.remove();
        overlay.remove();
    });
}

function adicionarNaLista(nome, quantidade, preco) {
    const item = document.createElement("div");
    item.classList.add("item");

    item.innerHTML = `
    <input type="checkbox" class="checkbox-item">
    <span class="nome-item">${nome}</span>
    <span class="quantidade-item">Qtd: ${quantidade}</span>
    <span class="preco-item">R$: ${preco.toFixed(2)}</span>
    <button class="editar">
        <img src="imagens/edit.svg" alt="Editar" width="20" height="20">
    </button>
    <button class="excluir">
        <img src="imagens/close.svg" alt="Excluir" width="20" height="20">
    </button>
    `;

    undraw.style.display = "none";

    item.querySelector(".editar").addEventListener("click", () => {
        criarCaixa(nome);
        atualizarTotal(-(quantidade * preco));
        item.remove();
        salvarLista();
    });

    item.querySelector(".excluir").addEventListener("click", () => {
        atualizarTotal(-(quantidade * preco));
        item.remove();
        salvarLista();
        if (listaContainer.children.length === 0) {
            undraw.style.display = "flex";
        }
    });

    listaContainer.appendChild(item);
}

function atualizarTotal(valor) {
    totalCompra += Number(valor);
    totalDiv.innerHTML = `<img src="imagens/money.svg" alt="Dinheiro"> Total: R$ ${totalCompra.toFixed(2)}`;
}

function salvarLista() {
    const lista = [];
    document.querySelectorAll(".item").forEach(item => {
        const nome = item.querySelector(".nome-item").textContent;
        const quantidade = Number(item.querySelector(".quantidade-item").textContent.replace("Qtd: ", ""));
        const preco = Number(item.querySelector(".preco-item").textContent.replace("R$: ", ""));
        lista.push({ nome, quantidade, preco });
    });
    localStorage.setItem("listaCompra", JSON.stringify(lista));
    localStorage.setItem("totalCompra", totalCompra);
}

function carregarLista() {
    const lista = JSON.parse(localStorage.getItem("listaCompra") || "[]");
    totalCompra = Number(localStorage.getItem("totalCompra") || 0);

    lista.forEach(item => {
        adicionarNaLista(item.nome, item.quantidade, item.preco);
    });

    totalDiv.innerHTML = `<img src="imagens/money.svg" alt="Dinheiro"> Total: R$ ${totalCompra.toFixed(2)}`;

    if (lista.length > 0) {
        undraw.style.display = "none";
    }
}

window.addEventListener("load", carregarLista);

window.addEventListener("load", () => {
    const loading = document.getElementById("carregamento");
    loading.style.opacity = "1";
    setTimeout(() => {
        loading.style.transition = "opacity 0.5s ease";
        loading.style.opacity = "0";
        setTimeout(() => {
            loading.remove();
        }, 500);
    }, 3000); 
});



