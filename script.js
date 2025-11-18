// Atualizar exibição do cartão em tempo real
function atualizarCartao() {
    const numero = document.getElementById('numero').value || '0000 0000 0000 0000';
    const titular = document.getElementById('titular').value || 'NOME DO TITULAR';
    const mes = document.getElementById('mes').value || 'MM';
    const ano = document.getElementById('ano').value || 'AA';

    // Atualizar números do cartão com formatação
    let numeroFormatado = numero.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    document.getElementById('numeroDisplay').textContent = numeroFormatado;
    document.getElementById('titularDisplay').textContent = titular;
    document.getElementById('mesDisplay').textContent = mes;
    document.getElementById('anoDisplay').textContent = ano;

    // Mostrar indicadores baseado no que foi preenchido
    mostrarIndicadores();
}

function mostrarIndicadores() {
    const numero = document.getElementById('numero').value;
    const titular = document.getElementById('titular').value;
    const mes = document.getElementById('mes').value;
    const ano = document.getElementById('ano').value;
    const cvv = document.getElementById('cvv').value;

    // Limpar todos os indicadores
    document.getElementById('indNumero').style.display = 'none';
    document.getElementById('indTitular').style.display = 'none';
    document.getElementById('indData').style.display = 'none';
    document.getElementById('indCVV').style.display = 'none';

    // Mostrar indicadores conforme o preenchimento
    if (numero && numero.length > 5) {
        document.getElementById('indNumero').style.display = 'flex';
    }
    if (titular && titular.length > 2) {
        document.getElementById('indTitular').style.display = 'flex';
    }
    if (mes && ano) {
        document.getElementById('indData').style.display = 'flex';
    }
    if (cvv && cvv.length === 3) {
        document.getElementById('indCVV').style.display = 'flex';
    }
}

// Função para verificar "roubo"
function verificarRobo() {
    const numero = document.getElementById('numero').value;
    const titular = document.getElementById('titular').value;
    const mes = document.getElementById('mes').value;
    const ano = document.getElementById('ano').value;
    const cvv = document.getElementById('cvv').value;
    const resultado = document.getElementById('resultado');

    // Validação
    if (!numero || !titular || !mes || !ano || !cvv) {
        resultado.className = 'resultado-alerta erro';
        resultado.textContent = '❌ Preencha todos os campos primeiro!';
        return;
    }

    if (numero.replace(/\s/g, '').length < 16) {
        resultado.className = 'resultado-alerta erro';
        resultado.textContent = '❌ Número do cartão inválido! (Precisa ter 16 dígitos)';
        return;
    }

    if (cvv.length !== 3) {
        resultado.className = 'resultado-alerta erro';
        resultado.textContent = '❌ CVV inválido! (Precisa ter 3 dígitos)';
        return;
    }

    // Animação do cartão
    animarCartao();

    // Simular verificação (resultado aleatório para brincadeira)
    const roubado = Math.random() > 0.4; // 60% de chance de estar "roubado"

    setTimeout(() => {
        if (roubado) {
            resultado.className = 'resultado-alerta erro';
            resultado.textContent = '🚨 ALERTA! Seu cartão foi roubado! 🚨\n\n' +
                                  '⚠️ Seus dados foram acessados de forma não autorizada!\n' +
                                  '😈 Dinheiro em risco! Ligue para seu banco AGORA!\n\n' +
                                  '(É claro que é brincadeira... mas ficou realista né? 😏)';
        } else {
            resultado.className = 'resultado-alerta sucesso';
            resultado.textContent = '✅ Seu cartão está SEGURO!\n\n' +
                                  '✨ Nenhum roubo detectado...\n' +
                                  '(Dessa vez você se livrou! 😄)';
        }
    }, 600);
}

// Animar o cartão
function animarCartao() {
    const cartao = document.getElementById('cartaoDisplay');
    cartao.style.animation = 'none';
    
    // Trigger reflow
    void cartao.offsetWidth;
    
    cartao.style.animation = 'shake 0.5s ease-in-out';
}

// Adicionar animação de shake ao CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0) rotateZ(0deg); }
        25% { transform: translateX(-8px) rotateZ(-1deg); }
        50% { transform: translateX(8px) rotateZ(1deg); }
        75% { transform: translateX(-8px) rotateZ(-1deg); }
    }
`;
document.head.appendChild(style);

// Permitir Enter para calcular
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                verificarRobo();
            }
        });
    });

    // Formatar número do cartão automaticamente
    document.getElementById('numero').addEventListener('input', (e) => {
        let valor = e.target.value.replace(/\s/g, '');
        let formatado = '';
        for (let i = 0; i < valor.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formatado += ' ';
            }
            formatado += valor[i];
        }
        e.target.value = formatado;
        atualizarCartao();
    });
});
