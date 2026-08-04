const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Sua jornada na suinocultura começa. Qual é o seu primeiro passo no planejamento da granja?",
        alternativas: [
            {
                texto: "Escolher a estrutura das instalações e o manejo dos chiqueiros.",
                afirmacao: "Sua jornada começou garantindo um ambiente limpo, ventilado e confortável para os animais."
            },
            {
                texto: "Definir a ração equilibrada para cada fase de crescimento.",
                afirmacao: "Sua jornada começou com foco na nutrição de qualidade, garantindo o desenvolvimento saudável do plantel."
            }
        ]
    },
    {
        enunciado: "Chegou o momento de cuidar da reprodução e da maternidade. O que precisa de atenção especial?",
        alternativas: [
            {
                texto: "O acompanhamento no parto das matrizes e os cuidados com os leitões recém-nascidos.",
                afirmacao: "Na maternidade, você acompanhou de perto o nascimento dos leitões, garantindo aquecimento e colostro nas primeiras horas."
            },
            {
                texto: "A seleção genética das matrizes e reprodutores.",
                afirmacao: "Você focou no aprimoramento genético, selecionando os melhores animais para a produção."
            }
        ]
    },
    {
        enunciado: "Os leitões cresceram e entraram na fase de creche. Qual é a prioridade no manejo diário?",
        alternativas: [
            {
                texto: "A transição alimentar suave para evitar problemas digestivos.",
                afirmacao: "Na creche, você garantiu a adaptação gradual dos leitões à ração seca, promovendo um ganho de peso constante."
            },
            {
                texto: "O controle rigoroso de vacinação e vermifugação.",
                afirmacao: "Com o protocolo sanitário em dia, você protegeu a saúde do lote contra as principais doenças da fase."
            }
        ]
    },
    {
        enunciado: "Os animais chegaram à fase de terminação (engorda). Como você otimiza esse período final?",
        alternativas: [
            {
                texto: "Ajustando o consumo diário de ração para um ganho de peso eficiente.",
                afirmacao: "Na engorda, seu controle preciso da alimentação garantiu um ótimo rendimento de carcaça."
            },
            {
                texto: "Monitorando o bem-estar animal e o suprimento contínuo de água limpa.",
                afirmacao: "Ao priorizar o bem-estar e a hidratação, os animais atingiram o peso ideal de forma saudável e sem estresse."
            }
        ]
    },
    {
        enunciado: "A etapa final do ciclo foi concluída com sucesso. Qual lição se destaca na sua gestão da granja?",
        alternativas: [
            {
                texto: "A importância da biossegurança e higiene constante.",
                afirmacao: "Ao encerramento da jornada, ficou claro que a biossegurança é a chave para a sustentabilidade da criação."
            },
            {
                texto: "A eficiência no manejo e o respeito ao bem-estar animal.",
                afirmacao: "Ao encerramento da jornada, você provou que o respeito ao manejo correto gera os melhores resultados na suinocultura."
            }
        ]
    }
]; 

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "A sua história na criação de porcos:";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();