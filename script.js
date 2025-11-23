const cardcontainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("#input-busca");

// Dados dos canais movidos para cá para evitar problemas com 'fetch'
const todosOsDados = [
    {
        "nome": "Descomplica",
        "descrição": "Canal com aulas ao vivo e gravadas sobre todas as matérias para ENEM e vestibulares.",
        "link": "https://www.youtube.com/@descomplica",
        "materias": ["todas", "matemática", "física", "química", "história", "geografia", "português", "redação"],
    },
    {
        "nome": "Brasil Escola",
        "descrição": "O maior portal de educação do Brasil, com conteúdo de todas as disciplinas, dicas para o Enem e vestibulares.",
        "link": "https://www.youtube.com/@brasilescola",
        "materias": ["todas", "matemática", "física", "química", "história", "geografia", "português", "redação", "atualidades"],
    },
    {
        "nome": "Professor Ferretto",
        "descrição": "Especializado em matemática para ensino médio, vestibulares e concursos. Aulas aprofundadas e didáticas.",
        "link": "https://www.youtube.com/@professorferretto",
        "materias": ["matemática"],
    },
    {
        "nome": "Débora Aladim",
        "descrição": "Aulas de história e redação de forma clara e objetiva, com dicas valiosas para o ENEM.",
        "link": "https://www.youtube.com/@DeboraAladim",
        "materias": ["história", "redação"],
    },
    {
        "nome": "Física Total com Professor Ivys",
        "descrição": "Canal dedicado ao ensino de física, do básico ao avançado, com resoluções de exercícios com o Professor Ivys.",
        "link": "https://www.youtube.com/@FisicaTotal",
        "materias": ["física"],
    },
    {
        "nome": "Professor Noslen",
        "descrição": "Aulas de língua portuguesa, gramática, literatura e redação com um dos maiores professores do YouTube.",
        "link": "https://www.youtube.com/@ProfessorNoslen",
        "materias": ["português", "gramática", "literatura", "redação"],
    },
    {
        "nome": "Casa do Saber",
        "descrição": "Plataforma de conhecimento com aulas e cursos sobre filosofia, história, arte, ciência e atualidades.",
        "link": "https://www.youtube.com/@CasadoSaber",
        "materias": ["filosofia", "sociologia", "história", "arte", "ciência", "atualidades"],
    },
    {
        "nome": "Geografia Irada com Prof. Marcelo",
        "descrição": "Aulas de geografia de forma descontraída e divertida, cobrindo temas de vestibulares e do ensino médio.",
        "link": "https://www.youtube.com/@GeografiaIrada",
        "materias": ["geografia"],
    },
    {
        "nome": "English in Brazil by Carina Fragozo",
        "descrição": "Dicas de pronúncia, gramática, vocabulário e cultura para quem quer aprender inglês de verdade.",
        "link": "https://www.youtube.com/@CarinaFragozo",
        "materias": ["inglês", "english"],
    },
];

function iniciarBusca() {
    const termoBuscado = inputBusca.value.toLowerCase();

    const dadosFiltrados = todosOsDados.filter(dado => {
        const nome = dado.nome.toLowerCase();
        const descricao = dado["descrição"].toLowerCase(); // Correção aqui
        const materias = dado.materias.join(" ").toLowerCase(); // Junta as matérias em uma string
        return nome.includes(termoBuscado) || descricao.includes(termoBuscado) || materias.includes(termoBuscado);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dadosParaRenderizar) {
    cardcontainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    if (dadosParaRenderizar.length === 0) {
        cardcontainer.innerHTML = "<p>Nenhum resultado encontrado para a sua busca.</p>";
        return;
    }

    for (const dado of dadosParaRenderizar) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descrição}</p>
        <a href="${dado.link}" target="_blank" rel="noopener noreferrer" class="botao-canal">Acessar Canal</a>
        `;
        cardcontainer.appendChild(article);
    }
}

// Exibe todos os cards assim que a página carrega
renderizarCards(todosOsDados);
