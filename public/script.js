// const apiBase = 'http://localhost:3000/api';

// async function fetchData() {
//   // Fetch quotes
//   const quotesRes = await fetch(`${apiBase}/quotes`);
//   const quotes = await quotesRes.json();

//   // Fetch average
//   const averageRes = await fetch(`${apiBase}/average`);
//   const averages = await averageRes.json();

//   // Fetch slippage
//   const slippageRes = await fetch(`${apiBase}/slippage`);
//   const slippages = await slippageRes.json();

//   // Update UI
//   updateQuotes(quotes);
//   updateAverage(averages);
//   updateSlippage(slippages);
// }

// function updateQuotes(quotes) {
//   const list = document.getElementById('quotes-list');
//   list.innerHTML = '';
//   quotes.forEach(q => {
//     list.innerHTML += `<li><strong>${q.source}:</strong> Buy: $${q.buyprice.toFixed(2)} | Sell: $${q.sellprice.toFixed(2)}</li>`;
//   });
// }

// function updateAverage(averages) {
//   document.getElementById('average-rate').innerText =
//     `Average Buy: $${averages.averagebuyprice.toFixed(2)} | Sell: $${averages.averagesellprice.toFixed(2)}`;
// }

// function updateSlippage(slippages) {
//   const list = document.getElementById('slippage-list');
//   list.innerHTML = '';
//   slippages.forEach(s => {
//     list.innerHTML += `<li>
//       <strong>${s.source}:</strong> Buy: ${s.buypriceslippage.toFixed(2)}% | Sell: ${s.sellpriceslippage.toFixed(2)}%
//     </li>`;
//   });
// }

// // Auto fetch data on load
// window.onload = fetchData;



// const apiBase = '/api';

// async function fetchData() {
//   try {
//     // Quotes
//     const quotesRes = await fetch(`${apiBase}/quotes`);
//     const quotes = await quotesRes.json();

//     // Average
//     const averageRes = await fetch(`${apiBase}/average`);
//     const averages = await averageRes.json();

//     // Slippage
//     const slippageRes = await fetch(`${apiBase}/slippage`);
//     const slippages = await slippageRes.json();

//     // Update UI
//     updateQuotes(quotes);
//     updateAverage(averages);
//     updateSlippage(slippages);
//   } catch (err) {
//     console.error('Error fetching data:', err);
//   }
// }

// function updateQuotes(quotes) {
//   const list = document.getElementById('quotes-list');
//   list.innerHTML = '';
//   quotes.forEach(q => {
//     list.innerHTML += `<li><strong>${q.source}:</strong> Buy: $${q.buyprice} | Sell: $${q.sellprice}</li>`;
//   });
// }

// function updateAverage(averages) {
//   document.getElementById('average-rate').innerText =
//     `Average Buy: $${averages.averagebuyprice.toFixed(2)} | Sell: $${averages.averagesellprice.toFixed(2)}`;
// }

// function updateSlippage(slippages) {
//   const list = document.getElementById('slippage-list');
//   list.innerHTML = '';
//   slippages.forEach(s => {
//     list.innerHTML += `<li>
//       <strong>${s.source}:</strong> Buy: ${s.buypriceslippage}% | Sell: ${s.sellpriceslippage}%
//     </li>`;
//   });
// }

// // Initial automatic fetch
// window.onload = fetchData;




// const apiBase = '/api';

// async function fetchData() {
//   try {
//     // Quotes
//     const quotesRes = await fetch(`${apiBase}/quotes`);
//     const quotes = await quotesRes.json();

//     // Average
//     const averageRes = await fetch(`${apiBase}/average`);
//     const averages = await averageRes.json();

//     // Slippage
//     const slippageRes = await fetch(`${apiBase}/slippage`);
//     const slippages = await slippageRes.json();

//     // Update UI
//     updateQuotes(quotes);
//     updateAverage(averages);
//     updateSlippage(slippages);
//   } catch (err) {
//     console.error('Error fetching data:', err);
//   }
// }

// function updateQuotes(quotes) {
//   const list = document.getElementById('quotes-list');
//   list.innerHTML = '';
//   quotes.forEach(q => {
//     list.innerHTML += `<li><strong>${q.source}:</strong> Buy: $${q.buyprice} | Sell: $${q.sellprice}</li>`;
//   });
// }

// function updateAverage(averages) {
//   document.getElementById('average-rate').innerText =
//     `Average Buy: $${averages.averagebuyprice.toFixed(2)} | Sell: $${averages.averagesellprice.toFixed(2)}`;
// }

// function updateSlippage(slippages) {
//   const list = document.getElementById('slippage-list');
//   list.innerHTML = '';
//   slippages.forEach(s => {
//     list.innerHTML += `<li>
//       <strong>${s.source}:</strong> Buy: ${s.buypriceslippage}% | Sell: ${s.sellpriceslippage}%
//     </li>`;
//   });
// }

// // Initial automatic fetch
// window.onload = fetchData;

// // INR to USD Conversion
// async function convertINRtoUSD() {
//   const inr = parseFloat(document.getElementById('inr-amount').value);
//   if (isNaN(inr) || inr <= 0) {
//     document.getElementById('usd-output').innerText = 'Enter a valid INR amount';
//     return;
//   }
//   // Static value, can be replaced by API call for real rates
//   const usdInrRate = 83.0;
//   const usd = inr / usdInrRate;
//   document.getElementById('usd-output').innerText =
//     `₹${inr} = $${usd.toFixed(2)} USD (at 1 USD = ₹${usdInrRate})`;
// }



const apiBase = '/api';

const currencyRates = {
  "USD": 1,
  "INR": 83.0,
  "EUR": 0.93,
  "GBP": 0.82,
  "JPY": 151.84,
  "CAD": 1.37,
  "AUD": 1.56,
  "SGD": 1.35,
  "CNY": 7.29,
};

const currencyNames = {
  "USD": "US Dollar",
  "INR": "Indian Rupee",
  "EUR": "Euro",
  "GBP": "British Pound",
  "JPY": "Japanese Yen",
  "CAD": "Canadian Dollar",
  "AUD": "Australian Dollar",
  "SGD": "Singapore Dollar",
  "CNY": "Chinese Yuan",
};

function populateCurrencyOptions() {
  const from = document.getElementById('from-currency');
  const to = document.getElementById('to-currency');
  from.innerHTML = to.innerHTML = '';
  Object.keys(currencyRates).forEach(cur => {
    from.innerHTML += `<option value="${cur}">${cur} - ${currencyNames[cur]}</option>`;
    to.innerHTML += `<option value="${cur}">${cur} - ${currencyNames[cur]}</option>`;
  });
  from.value = "INR";
  to.value = "USD";
}
populateCurrencyOptions();

function swapCurrency() {
  const from = document.getElementById('from-currency');
  const to = document.getElementById('to-currency');
  const tmp = from.value;
  from.value = to.value;
  to.value = tmp;
}

function convert() {
  const amount = parseFloat(document.getElementById('amount').value);
  const from = document.getElementById('from-currency').value;
  const to = document.getElementById('to-currency').value;
  const output = document.getElementById('conv-output');

  if (isNaN(amount) || amount <= 0) {
    output.innerText = "Please enter a valid amount.";
    return;
  }
  if (from === to) {
    output.innerText = "Choose different currencies to convert.";
    return;
  }
  // Convert to USD first, then to target
  const inUSD = amount / currencyRates[from];
  const result = inUSD * currencyRates[to];
  output.innerHTML = `<span>${amount} ${from} = <strong>${result.toFixed(2)} ${to}</strong></span>
    <br>
    <small style="color:#6c63ff;">(1 ${from} = ${(currencyRates[to] / currencyRates[from]).toFixed(4)} ${to})</small>`;
}

async function fetchData() {
  try {
    // Quotes
    const quotesRes = await fetch(`${apiBase}/quotes`);
    const quotes = await quotesRes.json();

    // Average
    const averageRes = await fetch(`${apiBase}/average`);
    const averages = await averageRes.json();

    // Slippage
    const slippageRes = await fetch(`${apiBase}/slippage`);
    const slippages = await slippageRes.json();

    // Update UI
    updateQuotes(quotes);
    updateAverage(averages);
    updateSlippage(slippages);
  } catch (err) {
    console.error('Error fetching data:', err);
  }
}

function updateQuotes(quotes) {
  const list = document.getElementById('quotes-list');
  list.innerHTML = '';
  quotes.forEach(q => {
    list.innerHTML += `<li><strong>${q.source}:</strong> Buy: $${q.buyprice} | Sell: $${q.sellprice}</li>`;
  });
}

function updateAverage(averages) {
  document.getElementById('average-rate').innerText =
    `Average Buy: $${averages.averagebuyprice.toFixed(2)} | Sell: $${averages.averagesellprice.toFixed(2)}`;
}

function updateSlippage(slippages) {
  const list = document.getElementById('slippage-list');
  list.innerHTML = '';
  slippages.forEach(s => {
    list.innerHTML += `<li>
      <strong>${s.source}:</strong> Buy: ${s.buypriceslippage}% | Sell: ${s.sellpriceslippage}%
    </li>`;
  });
}

window.onload = fetchData;
