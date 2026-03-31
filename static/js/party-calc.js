// party-calc.js - Calculadora de Festa para index.html

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('partyCalcForm');
    const resultDiv = document.getElementById('partyCalcResult');
    // Removido botão WhatsApp

    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Coleta os dados do formulário
        const convidados = parseInt(form.elements['convidados']?.value || 0);
        const criancas = parseInt(form.elements['criancas']?.value || 0);
        const adultos = convidados - criancas;
        if (isNaN(convidados) || convidados <= 0) {
            resultDiv.innerHTML = '<span style="color:red">Informe o número de convidados.</span>';
            return;
        }
        // Lógica simples de sugestão
        const docinhos = Math.ceil(convidados * 6);
        // Se quiser separar, pode dividir docinhos por tipo, exemplo:
        const Beijinhos = Math.ceil(docinhos / 2);
        const Brigadeiro = docinhos - Beijinhos;
        const bolo = Math.ceil(convidados * 100 / 1000 * 1.2 * 100) / 100; // kg
        let texto = `<b>Sugestão para ${convidados} convidados:</b><br>` +
            `• Beijinho: <b>${Beijinhos}</b><br>` +
            `• Brigadeiro: <b>${Brigadeiro}</b><br>` +
            `• Bolo: <b>${bolo.toFixed(2)} kg</b>`;
        resultDiv.innerHTML = texto;
    });
});
