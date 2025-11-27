// ==========================================
// 1. DADOS (SIMULAÇÃO DE BANCO DE DADOS)
// ==========================================
const produtos = [
    { id: 1, nome: "Camiseta Future", preco: 49.90, imagem: "data:image/jpeg;base64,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" },
    { id: 2, nome: "Camiseta Minimal", preco: 59.90, imagem: "data:image/jpeg;base64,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" },
    { id: 3, nome: "Camiseta Code", preco: 45.00, imagem: "data:image/jpeg;base64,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" },
    { id: 4, nome: "Camiseta Urban", preco: 65.00, imagem: "data:image/jpeg;base64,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WempsbR3u/8AVZvpqe3bIpUKSgoUoghERAUq94o2vmx+InFG182PxPkgolKveKNr5sfifJOKVr5sfifJBRIr3ila+bH4nyTila+bH4nyQcPpfEHWUk6o5InnqxBp9jitW8LjicwGLExwoQ0MqwjpzPeu0vzQe3TWeWJjYsbwAMUtB5wOunQqi6dA74haGubZ3sbqH1ihHRiLDlmcqblTG9MWduOnsj42EmP8za0HQVUxRCSeFmZD5owQTUYcWfsX2R2h1scKGOM1GeKYGncM1zF0fRdeUdpilkEGCPE7KapJwkAUpvPsXsyjzxqyRXvFK182PxPknFK182PxFJR8w07hLZIZRliY6IkbCDVv8zu5al3XY+ePGMLWkkGjS4kjXQal9F0l0AttpgwMbDja9j24paDLI503Eqtun6Pr1ga5hjgc1xB5NpwkGlDnhzGQVZl0xZ25X+wsg2XFgzPlDhPZ8lsaGwMjtFsYwkta2zZnXnjJXVO0FvOhIs9nx0NK2rFnsryfcsein0d3nZ32h84gLpuDPJmxZgvr6I5wXlvT3XbMoV9xStfNj8T5JxStfNj8T5KbShUK+4o2vmx+J8k4o2vmx+J8kFCivuKNr5sfiKEH0VERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERB//9k=" }
];

let corAtual = ""; 

// ==========================================
// 2. FUNÇÕES GERAIS E AUXILIARES
// ==========================================

function atualizarContador() {
    const carrinho = JSON.parse(localStorage.getItem('cart')) || [];
    const contador = document.getElementById('cart-count');
    if (contador) contador.innerText = carrinho.length;
}

function selecionarCor(cor) {
    corAtual = cor;
    const spanCor = document.getElementById('cor-selecionada');
    if (spanCor) spanCor.innerText = cor;
}

// ==========================================
// 3. FUNÇÕES DE EXIBIÇÃO (CARREGAMENTO DAS PÁGINAS)
// ==========================================

function carregarHome() {
    const container = document.getElementById('product-grid');
    if (!container) return; 

    produtos.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="product-image">
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <a href="produto.html?id=${produto.id}"><button>Ver Detalhes</button></a>
        `;
        container.appendChild(card);
    });
}

function carregarDetalhes() {
    const nomeEl = document.getElementById('nome-produto');
    if (!nomeEl) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const produto = produtos.find(p => p.id === id);

    if (produto) {
        document.getElementById('img-principal').src = produto.imagem;
        nomeEl.innerText = produto.nome;
        document.getElementById('preco-produto').innerText = "R$ " + produto.preco.toFixed(2).replace('.', ',');
    } else {
        nomeEl.innerText = "Produto não encontrado";
    }
}

function carregarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    if (!lista) return;

    const carrinho = JSON.parse(localStorage.getItem('cart')) || [];

    if (carrinho.length === 0) {
        lista.innerHTML = `
            <h2>Minha Sacola</h2>
            <p style="margin-top: 20px;">Sua sacola está vazia.</p>
        `;
        calcularTotal();
        return;
    } 
    
    lista.innerHTML = '<h2>Minha Sacola</h2>'; 

    carrinho.forEach((item, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="item-details">
                <h3>${item.nome}</h3>
                <p>Tamanho: ${item.tamanho} | Cor: ${item.cor}</p>
                <p><strong>R$ ${item.preco.toFixed(2).replace('.', ',')}</strong></p>
            </div>
            <button class="btn-remove" onclick="removerItem(${index})">Remover</button>
        `;
        lista.appendChild(itemDiv);
    });

    calcularTotal();
}

function carregarConfirmacao() {
    const numeroPedidoEl = document.getElementById('numero-pedido');
    if (!numeroPedidoEl) return;

    const numeroAleatorio = Math.floor(Math.random() * 9000) + 1000;
    numeroPedidoEl.innerText = "#" + numeroAleatorio;

    localStorage.removeItem('cart');
    atualizarContador();
}

function carregarMinhaConta() {
    const infoDiv = document.getElementById('usuario-info');
    if (!infoDiv) return;

    const usuarioLogado = JSON.parse(localStorage.getItem('usuarioLogado'));

    if (usuarioLogado) {
        infoDiv.innerHTML = `
            <h1>Olá, ${usuarioLogado.nome}!</h1>
            <div class="account-data">
                <p><strong>Nome:</strong> ${usuarioLogado.nome}</p>
                <p><strong>E-mail:</strong> ${usuarioLogado.email}</p>
                <p><strong>Status:</strong> Cliente VIP</p>
            </div>
            <button class="btn-logout" onclick="fazerLogout()">SAIR DA CONTA</button>
        `;
    } else {
        infoDiv.innerHTML = `
            <h1>Você não está logado.</h1>
            <p>Faça login para ver os seus dados.</p>
            <a href="login.html"><button class="btn-buy" style="margin-top:20px;">ENTRAR AGORA</button></a>
        `;
    }
}

// ==========================================
// 4. FUNÇÕES GLOBAIS DE AÇÃO (CLIQUES)
// ==========================================

// --- NOVO: Função para o Menu Institucional ---
window.mostrarTexto = function(id) {
    // 1. Esconde todas as seções
    const secoes = document.querySelectorAll('.text-section');
    secoes.forEach(div => {
        div.style.display = 'none';
    });

    // 2. Mostra apenas a escolhida
    const alvo = document.getElementById(id);
    if (alvo) {
        alvo.style.display = 'block';
    } else {
        console.error("Não encontrei a seção com ID:", id);
    }
};

window.removerItem = function(index) {
    let carrinho = JSON.parse(localStorage.getItem('cart')) || [];
    carrinho.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(carrinho));
    carregarCarrinho();
    atualizarContador();
};

function alternarAba(aba) {
    const formLogin = document.getElementById('form-login');
    const formCadastro = document.getElementById('form-cadastro');
    const btnLogin = document.getElementById('tab-login');
    const btnCadastro = document.getElementById('tab-cadastro');

    if (aba === 'login') {
        formLogin.style.display = 'block';
        formCadastro.style.display = 'none';
        btnLogin.classList.add('active');
        btnCadastro.classList.remove('active');
    } else {
        formLogin.style.display = 'none';
        formCadastro.style.display = 'block';
        btnLogin.classList.remove('active');
        btnCadastro.classList.add('active');
    }
}

function criarConta() {
    const nome = document.getElementById('cad-nome').value;
    const email = document.getElementById('cad-email').value;
    const senha = document.getElementById('cad-senha').value;
    const confirma = document.getElementById('cad-confirma').value;
    
    if (!nome || !email || !senha || !confirma) {
        alert("Por favor, preencha todos os campos.");
        return;
    }
    if (senha.length < 8) {
        alert("A senha deve ter no mínimo 8 caracteres.");
        return;
    }
    if (senha !== confirma) {
        alert("As senhas não coincidem.");
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioExistente = usuarios.find(user => user.email === email);
    if (usuarioExistente) {
        alert("Este e-mail já está cadastrado.");
        return;
    }

    const novoUsuario = { nome, email, senha };
    usuarios.push(novoUsuario);
    localStorage.setItem('usuarios', JSON.stringify(usuarios)); 

    alert("Conta criada com sucesso! Faça login para continuar.");
    alternarAba('login');
}

function fazerLogin() {
    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    if (!email || !senha) {
        alert("Preencha e-mail e senha.");
        return;
    }

    const usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
    const usuarioValido = usuarios.find(user => user.email === email && user.senha === senha);

    if (usuarioValido) {
        alert("Bem-vindo(a), " + usuarioValido.nome + "!");
        localStorage.setItem('usuarioLogado', JSON.stringify(usuarioValido));
        window.location.href = "minhaconta.html"; 
    } else {
        alert("E-mail ou senha incorretos."); 
    }
}

function fazerLogout() {
    localStorage.removeItem('usuarioLogado');
    alert("Você saiu da conta.");
    location.reload();
}

function adicionarSacola() {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));
    const produto = produtos.find(p => p.id === id);
    const tamanho = document.getElementById('tamanho-select').value;

    if (!tamanho || !corAtual) {
        alert("Por favor, selecione cor e tamanho.");
        return;
    }

    const item = {
        id: produto.id,
        nome: produto.nome,
        preco: produto.preco,
        imagem: produto.imagem,
        tamanho: tamanho,
        cor: corAtual
    };

    let carrinho = JSON.parse(localStorage.getItem('cart')) || [];
    carrinho.push(item);
    localStorage.setItem('cart', JSON.stringify(carrinho));

    alert("Produto adicionado à sacola!");
    atualizarContador();
}

function calcularTotal() {
    const carrinho = JSON.parse(localStorage.getItem('cart')) || [];
    let subtotal = 0;

    carrinho.forEach(item => {
        subtotal += item.preco;
    });

    const opcoesFrete = document.getElementsByName('frete');
    let frete = 0;
    for (const opcao of opcoesFrete) {
        if (opcao.checked) {
            frete = parseFloat(opcao.value);
            break;
        }
    }

    const total = subtotal + frete;

    const subVal = document.getElementById('subtotal-val');
    const totVal = document.getElementById('total-val');

    if(subVal) subVal.innerText = "R$ " + subtotal.toFixed(2).replace('.', ',');
    if(totVal) totVal.innerText = "R$ " + total.toFixed(2).replace('.', ',');
}

function finalizarCompra() {
    const carrinho = JSON.parse(localStorage.getItem('cart')) || [];
    if (carrinho.length === 0) {
        alert("Sua sacola está vazia!");
        return;
    }
    window.location.href = "confirmacao.html";
}
// --- FUNÇÃO DE PESQUISA (BUSCA) ---
window.pesquisarProdutos = function() {
    // 1. Verifica se estamos na página Home (onde tem a grade de produtos)
    const container = document.getElementById('product-grid');
    if (!container) return; // Se não estiver na home, não faz nada

    // 2. Pega o texto digitado e transforma em minúsculas (para facilitar a busca)
    const termo = document.getElementById('search-input').value.toLowerCase();

    // 3. Filtra a lista original de produtos
    const produtosFiltrados = produtos.filter(produto => 
        produto.nome.toLowerCase().includes(termo)
    );

    // 4. Limpa a tela atual
    container.innerHTML = '';

    // 5. Se não achou nada, mostra mensagem
    if (produtosFiltrados.length === 0) {
        container.innerHTML = '<p>Nenhum produto encontrado.</p>';
        return;
    }

    // 6. Desenha os produtos encontrados
    produtosFiltrados.forEach(produto => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" class="product-image">
            <h3>${produto.nome}</h3>
            <p>R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
            <a href="produto.html?id=${produto.id}"><button>Ver Detalhes</button></a>
        `;
        container.appendChild(card);
    });
};
// ==========================================
// 7. INTEGRAÇÃO COM API (VIACEP)
// ==========================================

function buscarEndereco() {
    // 1. Pega o valor que foi digitado no CEP
    const cepInput = document.getElementById('cad-cep').value;
    const enderecoInput = document.getElementById('cad-endereco');

    // 2. Limpa o CEP (deixa apenas números, tirando traços ou espaços)
    const cepLimpo = cepInput.replace(/\D/g, '');

    // 3. Verifica se tem 8 dígitos (tamanho padrão de um CEP brasileiro)
    if (cepLimpo.length !== 8) {
        alert("CEP inválido. Digite 8 números.");
        return;
    }

    // 4. Define o endereço da API (A URL para onde vamos ligar)
    const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

    // 5. Faz o pedido à internet
    fetch(url)
        .then(resposta => resposta.json()) // Transforma a resposta "bruta" em dados legíveis (JSON)
        .then(dados => {
            // Verifica se a API retornou um erro (ex: CEP inexistente)
            if (dados.erro) {
                alert("CEP não encontrado!");
                enderecoInput.value = "";
            } else {
                // SUCESSO! Preenche o campo de endereço
                enderecoInput.value = `${dados.logradouro}, ${dados.bairro} - ${dados.localidade}/${dados.uf}`;
            }
        })
        .catch(erro => {
            console.error("Houve um problema com a conexão:", erro);
            alert("Erro ao buscar endereço. Verifique sua conexão.");
        });
}

// ==========================================
// 5. INICIALIZAÇÃO INTELIGENTE (ROUTER)
// ==========================================
window.onload = function() {
    atualizarContador();

    if (document.getElementById('product-grid')) {
        carregarHome();
    } else if (document.getElementById('nome-produto')) {
        carregarDetalhes();
    } else if (document.getElementById('lista-carrinho')) {
        carregarCarrinho();
        
        const opcoesFrete = document.getElementsByName('frete');
        opcoesFrete.forEach(opcao => {
            opcao.addEventListener('change', calcularTotal);
        });

    } else if (document.getElementById('numero-pedido')) {
        carregarConfirmacao();
    } else if (document.getElementById('usuario-info')) {
        carregarMinhaConta();
    }
    // Não precisa de carregar nada especial para a página institucional,
    // pois a função window.mostrarTexto já está pronta para usar.
};
// --- CONSUMO DE API REAL (VIACEP) ---
function buscarEndereco() {
    const cep = document.getElementById('cad-cep').value;
    const enderecoCampo = document.getElementById('cad-endereco');

    // Remove caracteres que não sejam números
    const cepLimpo = cep.replace(/\D/g, '');

    // Verifica se tem 8 dígitos
    if (cepLimpo.length !== 8) {
        return; // Não faz nada se o CEP estiver incompleto
    }

    // A MÁGICA DA API ACONTECE AQUI:
    const url = `https://viacep.com.br/ws/${cepLimpo}/json/`;

    fetch(url) // 1. Vai buscar dados na internet
        .then(resposta => resposta.json()) // 2. Transforma a resposta em dados legíveis
        .then(dados => {
            if (!dados.erro) {
                // 3. Preenche o campo automaticamente
                enderecoCampo.value = `${dados.logradouro}, ${dados.bairro} - ${dados.localidade}/${dados.uf}`;
            } else {
                alert("CEP não encontrado.");
            }
        })
        .catch(error => {
            console.error("Erro na API:", error);
        });
}