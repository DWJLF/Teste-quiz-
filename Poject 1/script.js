// Banco de dados com 5 perguntas históricas
const bancoPerguntas = [
    {
        enunciado: "Qual povo indígena foi o verdadeiro descobridor e primeiro consumidor da erva-mate?",
        alternativas: ["Incas", "Guaranis e Kaingangs", "Astecas", "Tupinambás"],
        correta: 1,
        curiosidade: "Os indígenas utilizavam a erva para dar energia, afastar o cansaço e até como remédio. Eles bebiam usando uma taquara para filtrar as folhas."
    },
    {
        enunciado: "No século XVII, a Igreja Católica (Jesuítas) tentou proibir o chimarrão. Como eles chamavam a bebida?",
        alternativas: ["Chá dos Deuses", "Água Suja", "Erva do Diabo ou do Demônio", "Suco de Mato"],
        correta: 2,
        curiosidade: "Os padres achavam que o hábito causava vício e feitiçaria. Mas a proibição falhou, e mais tarde os próprios jesuítas criaram grandes plantações de erva-mate."
    },
    {
        enunciado: "De onde vem a palavra 'Chimarrão'?",
        alternativas: ["Do nome de uma tribo indígena", "Do termo espanhol 'cimarrón', que significava algo selvagem ou bruto", "Do nome do rio onde a erva foi achada", "De uma ferramenta usada para colher a erva"],
        correta: 1,
        curiosidade: "No Rio da Prata, 'cimarrón' era usado para o gado que fugia para o mato e ficava selvagem. A palavra foi adaptada para a bebida porque ela era tomada pura e amarga, sem açúcar."
    },
    {
        enunciado: "Qual era a principal utilidade da erva-mate para os soldados na Guerra do Paraguai?",
        alternativas: ["Fazer curativos em feridas", "Trocar por armas com outros países", "Combater o cansaço, a fome e manter a energia", "Alimentar os cavalos"],
        correta: 2,
        curiosidade: "A erva-mate foi um item estratégico militar essencial. As propriedades estimulantes da cafeína ajudavam os soldados a aguentar as longas e exaustivas marchas."
    },
    {
        enunciado: "Historicamente, qual é o material tradicional mais usado para fazer a cuia do chimarrão no Sul do Brasil?",
        alternativas: ["Argila cozida", "Porongo (uma planta da família das abóboras)", "Madeira de pinheiro", "Vidro soprado"],
        correta: 1,
        curiosidade: "O porongo é limpo, seco e seco ao sol até ficar rígido. Até hoje é o material mais tradicional porque mantém o calor e o sabor característico da bebida."
    }
];

let indiceAtual = 0;
let pontuacao = 0;

function iniciarQuiz() {
    indiceAtual = 0;
    pontuacao = 0;
    mostrarPergunta();
}

function mostrarPergunta() {
    // Esconde a caixinha de feedback da pergunta anterior
    document.getElementById("caixa-feedback").classList.add("escondido");

    if (indiceAtual >= bancoPerguntas.length) {
        mostrarResultadoFinal();
        return;
    }

    let perguntaAtual = bancoPerguntas[indiceAtual];
    
    // Atualiza o texto do progresso e o enunciado
    document.getElementById("progresso").innerText = `Pergunta ${indiceAtual + 1} de ${bancoPerguntas.length}`;
    document.getElementById("enunciado-pergunta").innerText = perguntaAtual.enunciado;

    // Gera os botões das alternativas
    let containerBotoes = document.getElementById("botoes-alternativas");
    containerBotoes.innerHTML = "";

    perguntaAtual.alternativas.forEach((alternativa, index) => {
        let botao = document.createElement("button");
        botao.type = "button";
        botao.innerText = alternativa;
        botao.onclick = () => verificarResposta(index);
        containerBotoes.appendChild(botao);
    });

    // Move o foco para a primeira alternativa, ajudando quem navega por teclado/leitor de tela
    let primeiroBotao = containerBotoes.querySelector("button");
    if (primeiroBotao) primeiroBotao.focus();
}

function verificarResposta(indiceSelecionado) {
    let perguntaAtual = bancoPerguntas[indiceAtual];
    let textoFeedback = document.getElementById("texto-feedback");
    let textoCuriosidade = document.getElementById("texto-curiosidade");

    // Desativa os botões para o usuário não clicar de novo
    let botoes = document.querySelectorAll("#botoes-alternativas button");
    botoes.forEach(b => b.disabled = true);

    if (indiceSelecionado === perguntaAtual.correta) {
        textoFeedback.innerHTML = "<strong>✅ Resposta Correta!</strong>";
        pontuacao++;
    } else {
        let respostaCertaTexto = perguntaAtual.alternativas[perguntaAtual.correta];
        textoFeedback.innerHTML = `<strong>❌ Que pena!</strong> A resposta certa era: <em>${respostaCertaTexto}</em>.`;
    }

    // Mostra a explicação histórica
    textoCuriosidade.innerHTML = `<strong>Fato Histórico:</strong> ${perguntaAtual.curiosidade}`;
    
    // Revela a caixinha com as respostas e o botão de avançar
    document.getElementById("caixa-feedback").classList.remove("escondido");
}

function proximaPergunta() {
    indiceAtual++;
    mostrarPergunta();
}

function mostrarResultadoFinal() {
    let conteudo = document.getElementById("conteudo-quiz");
    document.getElementById("progresso").innerText = "Fim do Quiz!";
    
    conteudo.innerHTML = `
        <div style="padding: 20px 0;">
            <h2>Quiz Concluído! 🧉</h2>
            <p>Você acertou <strong>${pontuacao}</strong> de <strong>${bancoPerguntas.length}</strong> perguntas.</p>
            <p>${pontuacao >= 4 ? "Você é um verdadeiro mestre do mate!" : "Bom trabalho! Que tal tomar um chimarrão e ler mais sobre essa história?"}</p>
            <button id="btn-reiniciar" type="button" onclick="location.reload()" style="float:none; margin: 20px auto; display:block;">Jogar Novamente</button>
        </div>
    `;
}

// Inicializa o site assim que abre
iniciarQuiz();