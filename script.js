document.addEventListener('DOMContentLoaded', () => {
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    const amountInput = document.getElementById('amount');
    const fromText = document.getElementById('from-text');
    const toText = document.getElementById('to-text');
    const fromIcon = document.getElementById('from-icon');
    const toIcon = document.getElementById('to-icon');

    const rates = {
        BRL: { USD: 0.20, EUR: 0.18, GBP: 0.15, BTC: 0.000002, BRL: 1 },
        USD: { BRL: 5, EUR: 0.9, GBP: 0.78, BTC: 0.00001, USD: 1 },
        EUR: { BRL: 5.5, USD: 1.1, GBP: 0.86, BTC: 0.000011, EUR: 1 },
        GBP: { BRL: 6.5, USD: 1.3, EUR: 1.16, BTC: 0.000012, GBP: 1 },
        BTC: { BRL: 500000, USD: 100000, EUR: 90000, GBP: 80000, BTC: 1 }
    };

    const icons = {
        BRL: 'assets/brasil 2-1.png',
        USD: 'assets/estados-unidos (1) 1.png',
        EUR: 'assets/Design sem nome 3.png',
        GBP: 'assets/libra.png',
        BTC: 'assets/bitcoin 1.png'
    };

    function convert() {
        const from = fromCurrency.value;
        const to = toCurrency.value;
        const amount = parseFloat(amountInput.value) || 0;

        if (!amount) {
            fromText.textContent = '';
            toText.textContent = '';
            return;
        }

        const result = (amount * rates[from][to]).toLocaleString('pt-BR', { minimumFractionDigits: 2 });
        const formattedAmount = amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 });

        fromIcon.src = icons[from];
        toIcon.src = icons[to];
        fromText.textContent = `${getSymbol(from)} ${formattedAmount}`;
        toText.textContent = `${getSymbol(to)} ${result}`;
    }

    function getSymbol(currency) {
        const symbols = { BRL: 'R$', USD: 'US$', EUR: '€', GBP: '£', BTC: '₿' };
        return symbols[currency] || '';
    }

    // Atualiza tudo automaticamente ao mudar moedas, valor ou clicar no botão
    [fromCurrency, toCurrency, amountInput].forEach(el => el.addEventListener('input', convert));
    document.getElementById('convert-btn').addEventListener('click', convert);

    convert(); // inicializa a primeira conversão
});
