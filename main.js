// Função para obter o valor de um campo de input e garantir que seja um número (ou 0 se for inválido)
function getNota(id) {
    const value = parseFloat(document.getElementById(id).value);
    // Retorna o valor se for um número válido, caso contrário retorna 0
    return isNaN(value) ? 0 : value;
}

// Função principal que calcula todas as médias
function calcularMedias() {
    // Array para armazenar as médias bimestrais
    const mediasBimestrais = [];

    // Loop para processar os 4 bimestres
    for (let i = 1; i <= 4; i++) {
        const nota1 = getNota(`b${i}n1`); // Ex: b1n1, b2n1...
        const nota2 = getNota(`b${i}n2`); // Ex: b1n2, b2n2...
        
        // 1. CÁLCULO DA MÉDIA BIMESTRAL: (Nota 1 + Nota 2) / 2
        const mediaBimestral = (nota1 + nota2) / 2;
        
        // Adiciona a média ao array
        mediasBimestrais.push(mediaBimestral);
        
        // Exibe a Média Bimestral na tela (com 2 casas decimais)
        document.getElementById(`mb${i}`).textContent = mediaBimestral.toFixed(2);
    }
    
    // Calcula a soma de todas as médias bimestrais
    const somaMedias = mediasBimestrais.reduce((total, media) => total + media, 0);
    
    // 2. CÁLCULO DA MÉDIA ANUAL: Soma das 4 médias / 4
    const mediaAnual = somaMedias / 4;
    
    // Exibe a Média Anual na tela (com 2 casas decimais)
    document.getElementById('media-anual').textContent = mediaAnual.toFixed(2);

    // Avalia a situação do aluno (Exemplo: Aprovado >= 7)
    let situacaoTexto;
    const situacaoElement = document.getElementById('situacao');
    
    // Remove classes anteriores
    situacaoElement.classList.remove('aprovado', 'reprovado');

    if (mediaAnual >= 7.0) {
        situacaoTexto = "APROVADO";
        situacaoElement.classList.add('aprovado');
    } else {
        situacaoTexto = "REPROVADO";
        situacaoElement.classList.add('reprovado');
    }
    
    situacaoElement.textContent = situacaoTexto;
}

// Opcional: Adiciona um listener para recalcular automaticamente ao mudar qualquer nota
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', calcularMedias);
    });
    // Executa o cálculo inicial
    calcularMedias(); 
});