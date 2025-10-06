const exchangeRates = {
    "USD": 1.0,
    "EUR": 0.85,
    "GBP": 0.75,
    "JPY": 110.0,
    "AUD": 1.35,
    "CAD": 1.25,
    "CHF": 0.92,
    "CNY": 6.45,
    "INR": 74.0,
    "BRL": 5.25,
    "RUB": 73.5,

};

const currencySymbols = {
    "USD": "$",
    "EUR": "€",
    "GBP": "£",
    "JPY": "¥",
    "AUD": "A$",
    "CAD": "C$",
    "CHF": "Fr",
    "CNY": "¥",
    "INR": "₹",
    "BRL": "R$",
    "RUB": "₽",

};

const fromAmountInput = document.getElementById('fromAmount');
const toAmountInput = document.getElementById('toAmount');
const fromCurrencySelect = document.getElementById('fromCurrency');
const toCurrencySelect = document.getElementById('toCurrency');
const exchangeRateDisplay = document.getElementById('exchangeRate');
const conversionResultDisplay = document.getElementById('conversionResult');
const popularGrid = document.getElementByID('popularGrid');


document.addEventListener('DOMContentLoaded', function() {
    setupEventListeners();
    convertCurrency();
    populatePopularConversions();

})

function setupEventListeners() {
    fromAmountInput.addEventListener('input', convertCurrency);

    fromCurrencySelect.addEventListener('change', convertCurrency);
    toCurrencySelect.addEventListener('change', convertCurrency);

    fromAmountInput.addEventListener('blur', formatAmountInput);

    fromAmountInput.addEventListener('input', validateInput);

}

function validateInput() {
    const value = parseFloat (fromAmountInput.value);
    if (value < 0){
        fromAmountInput.value = '0';
        convertCurrency();
    }
}

function formatAmountInput() {
    const value = parseFloat(fromAmountInput.value);
    if (!isNaN(value)) {
        fromAmountInput.value = value.toFixed(2);
    }
}

function convertCurrency() {
    const amount = parseFloat(fromAmountInput.value) || 0;
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;

    const fromRate = exchangeRates [fromCurrency];
    const toRate = exchangeRates[toCurrency];

    const usdAmount = amount / fromRate;
    const convertedAmount = usdAmount * toRate;

    toAmountInput.value = convertedAmount.toFixed(2);

    const rate = toRate/fromRate;
    exchangeRateDisplay.textContent = `1 ${fromCurrency} = ${toRate.toFixed(4)} ${toCurrency}`;
    
    const fromSymbol = currencySymbols[fromCurrency];
    const toSymbol = currencySymbols[toCurrency];
    conversionResultDisplay.textContent = `${fromSymbol}${amount.toFixed(2)} = ${toSymbol}${convertedAmount.toFixed(2)}`;

}

function animateResult() {
    conversionResultDisplay.style.transform = 'scale(1.05)';
    setTimeout(() => {
        conversionResultDisplay.style.transform = 'scale(1)';

    }, 200);
}

function swapCurrencies() {
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    const fromAmount = fromAmountInput.value;
    const toAmount = toAmountInput.value;

    fromCurrencySelect.value = toCurrency;
    toCurrencySelect.value = fromCurrency;

    fromAmountInput.value = toAmount;

    convertCurrency();

    const swapBtn = document.querySelector('.swap-btn');
    swapBtn.style.transform = 'rotate(180deg) scale(1.1)';
    setTimeout(() => {
        swapBtn.style.transform = '';
    }, 300);
}

function setAmount(amount) {
    fromAmountInput.value = amount.toFixed(2);
    convertCurrency();

    fromAmountInput.style.background = '#e3f2fd';
    setTimeout(() => {
        fromAmountInput.style.background = 'white';
    }, 500);

}

function populatePopularConversions() {
    const popularPairs = [
        {from: 'USD', to: 'EUR'},
        {from: 'USD', to: 'GBP'},
        {from: 'EUR', to: 'USD'},
        {from: 'GBP', to: 'USD'},
        {from: 'USD', to: 'JPY'},
        {from: 'USD', to: 'AUD'},
        {from: 'USD', to: 'CAD'},
        {from: 'USD', to: 'CHF'},
        {from: 'USD', to: 'CNY'},
        {from: 'USD', to: 'INR'},
        {from: 'USD', to: 'BRL'},
        {from: 'USD', to: 'RUB'}
    ]

    popularGrid.innerHTML = '';

    popularPairs.forEach(pair => {
        const rate = exchangeRates[pair.to] / exchangeRates[pair.from];
        const popularItem = createPopularItem(pair.from, pair.to, rate);
        popularGrid.appendChild(popularItem);
    });

}

function createPopularItem(fromCurrency, toCurrency, rate) {
    const item = document.createElement('div');
    item.className = 'popular-item';
    item.onclick = () => selectCurrencyPair(fromCurrency, toCurrency);

    const fromSymbol = currencySymbols[fromCurrency];
    const toSymbol = currencySymbols[toCurrency];

    item.innerHTML = `
        <div class="conversion">${fromCurrency} → ${toCurrency}</div>
        <div class="rate">${fromSymbol}1 = ${toSymbol}${rate.toFixed(3)}</div>
    `;

    return item;

}

function selectCurrencyPair(fromCurrency, toCurrency) {
    fromCurrencySelect.value = fromCurrency;
    toCurrencySelect.value = toCurrency;

    if (!fromAmountInput.value || fromAmountInput.value === '0'){
        fromAmountInput.value = '1.00';
    }
    convertCurrency();

    document.querySelector('.converter-card').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    })
}

function formatCurrency(amount, currency){
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits:2,
        maximumFractionDigits:2
    }).format(amount);
}

function getExchangeRate(fromCurrency, toCurrency) {
    const fromRate = exchangeRates[fromCurrency];
    const toRate = exchangeRates[toCurrency];
    return toRate / fromRate;
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;

    const existingErrors = document.querySelectorAll('.error-message');
    existingErrors.forEach(err => err.remove());

    fromAmountInput.parentNode.appendChild(errorDiv);
    fromAmountInput.classList.add('error');

    setTimeout(() => {
        errorDiv.remove();
        fromAmountInput.classList.remove('error');
    }, 3000);
}



document.addEventListener('keydown', function(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();

        swapCurrencies();
    }

    if (event.key === 'Escape') {
        fromAmountInput.value = '';
        fromAmountInput.focus();
        convertCurrency();
    }
});



function updateTimestamp() {
    const now = new Date();
    const timestamp = now.toLocaleString();

    const timestampDiv = document.createElement('div');
    timestampDiv.style.textAlign = 'center';
    timestampDiv.style.color = '#666';
    timestampDiv.style.fontSize = '0.9rem';
    timestampDiv.style.marginTop = '20px';
    timestampDiv.textContent = `Exchange rates last updated: ${timestamp}`;

    document.querySelector('.converter-card').appendChild(timestampDiv);
}

document.addEventListener('DOMContentLoaded', updateTimestamp);



if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        convertCurrency,
        getExchangeRate,
        formatCurrency,
        exchangeRates
    };
}

