
class Personagem {
    constructor(nome, nivel, classeNome) {
        if (this.constructor === Personagem) {
            throw new Error("A classe abstrata 'Personagem' não pode ser instanciada diretamente.");
        }
        this.nome = nome;
        this.nivel = nivel;
        this.classeNome = classeNome; 
    }

    atacar() {
        throw new Error("O método atacar() deve ser implementado nas classes herdeiras.");
    }
}


class Guerreiro extends Personagem {
    constructor(nome, nivel, armaPrincipal) {
        super(nome, nivel, "Guerreiro");
        this.armaPrincipal = armaPrincipal;
    }

    atacar() {
        return `⚔️ [CRÍTICO] ${this.nome} desferiu um golpe devastador com sua ${this.armaPrincipal}!`;
    }
}

class Mago extends Personagem {
    constructor(nome, nivel, elementoMagico) {
        super(nome, nivel, "Mago");
        this.elementoMagico = elementoMagico;
    }

    atacar() {
        return `🔥 [MAGIA] ${this.nome} conjurou uma tempestade apocalíptica de ${this.elementoMagico}!`;
    }
}

class Assassino extends Personagem {
    constructor(nome, nivel, furtividade) {
        super(nome, nivel, "Assassino");
        this.furtividade = furtividade;
    }

    atacar() {
        return `🥷 [FALHA DO ALVO] ${this.nome} surgiu das sombras com ${this.furtividade}% de furtividade ativa!`;
    }
}


const herois = [
    new Guerreiro("Dovahkiin", 50, "Espada Larga de Aço"),
    new Mago("Gandalf", 99, "Fogo Arcano"),
    new Assassino("Ezio", 45, 95)
];


document.addEventListener('DOMContentLoaded', () => {
    const partyContainer = document.getElementById('party-container');
    const combatLog = document.getElementById('combat-log');

  
    function registrarEvento(mensagem) {
        const placeholder = combatLog.querySelector('.log-placeholder');
        if (placeholder) placeholder.remove();

        const timestamp = new Date().toLocaleTimeString();
        const linhaLog = document.createElement('p');
        linhaLog.className = 'log-entry';
        linhaLog.innerHTML = `<span>[${timestamp}]</span> ${mensagem}`;
        
        combatLog.appendChild(linhaLog);
        combatLog.scrollTop = combatLog.scrollHeight; // 
    }

   
    herois.forEach(heroi => {
        const card = document.createElement('div');
        card.className = 'hero-card';

        
        let subAtributo = '';
        if (heroi instanceof Guerreiro) subAtributo = `Equipamento: ${heroi.armaPrincipal}`;
        if (heroi instanceof Mago) subAtributo = `Arcano: ${heroi.elementoMagico}`;
        if (heroi instanceof Assassino) subAtributo = `Furtividade: ${heroi.furtividade}%`;

        
        card.innerHTML = `
            <div>
                <div class="hero-card__type">${heroi.classeNome}</div>
                <h2 class="hero-card__name">${heroi.nome}</h2>
                <div class="hero-card__level">Nível ${heroi.nivel}</div>
                <div class="hero-card__stat">${subAtributo}</div>
            </div>
            <button class="btn-attack">Gatilho de Ataque</button>
        `;

       
        const botao = card.querySelector('.btn-attack');
        botao.addEventListener('click', () => {
            const acao = heroi.atacar(); 
            registrarEvento(acao);
        });

        partyContainer.appendChild(card);
    });
});