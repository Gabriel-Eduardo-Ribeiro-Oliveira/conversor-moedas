document.addEventListener('DOMContentLoaded', function() {
    const fromCurrency = document.getElementById('from-currency');
    const toCurrency = document.getElementById('to-currency');
    const amountInput = document.getElementById('amount');
    const convertBtn = document.getElementById('convert-btn');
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

    function updateIcons() {
        fromIcon.src = icons[fromCurrency.value];
        toIcon.src = icons[toCurrency.value];
    }

    function convert() {
        const from = fromCurrency.value;
        const to = toCurrency.value;
        const amount = parseFloat(amountInput.value);

        if (isNaN(amount) || amount <= 0) {
            alert('Insira um valor válido.');
            return;
        }

        const result = amount * rates[from][to];

        fromText.textContent = `${fromCurrency.options[fromCurrency.selectedIndex].text.split(' ')[0]} ${amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        toText.textContent = `${toCurrency.options[toCurrency.selectedIndex].text.split(' ')[0]} ${result.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }

    convertBtn.addEventListener('click', convert);
    fromCurrency.addEventListener('change', updateIcons);
    toCurrency.addEventListener('change', updateIcons);

    updateIcons();
});
