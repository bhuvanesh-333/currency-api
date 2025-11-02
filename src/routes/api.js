// const express = require('express');
// const router = express.Router();

// router.get('/', (req, res) => {
//   res.send('API is working');
// });

// module.exports = router;



// const express = require('express');
// const { fetchQuotes } = require('../dataFetcher');
// const { calculateAverages, calculateSlippage } = require('../utils');

// const router = express.Router();

// router.get('/quotes', async (req, res) => {
//   const quotes = await fetchQuotes();
//   res.json(quotes);
// });

// router.get('/average', async (req, res) => {
//   const quotes = await fetchQuotes();
//   const averages = calculateAverages(quotes);
//   res.json(averages);
// });

// router.get('/slippage', async (req, res) => {
//   const quotes = await fetchQuotes();
//   const averages = calculateAverages(quotes);

//   const slippages = quotes.map(q => ({
//     source: q.source,
//     buypriceslippage: parseFloat(calculateSlippage(q.buyprice, averages.averagebuyprice).toFixed(2)),
//     sellpriceslippage: parseFloat(calculateSlippage(q.sellprice, averages.averagesellprice).toFixed(2))
//   }));
//   res.json(slippages);
// });

// module.exports = router;



// const express = require('express');
// const { fetchQuotes } = require('../dataFetcher');
// const { calculateAverages, calculateSlippage } = require('../utils');
// const router = express.Router();

// router.get('/quotes', async (req, res) => {
//   const quotes = await fetchQuotes();
//   res.json(quotes);
// });

// router.get('/average', async (req, res) => {
//   const quotes = await fetchQuotes();
//   const averages = calculateAverages(quotes);
//   res.json(averages);
// });

// router.get('/slippage', async (req, res) => {
//   const quotes = await fetchQuotes();
//   const averages = calculateAverages(quotes);
//   const slippages = quotes.map(q => ({
//     source: q.source,
//     buypriceslippage: parseFloat(calculateSlippage(q.buyprice, averages.averagebuyprice).toFixed(2)),
//     sellpriceslippage: parseFloat(calculateSlippage(q.sellprice, averages.averagesellprice).toFixed(2))
//   }));
//   res.json(slippages);
// });

// module.exports = router;



const express = require('express');
const { fetchQuotes } = require('../dataFetcher');
const { calculateAverages, calculateSlippage } = require('../utils');
const router = express.Router();

router.get('/quotes', async (req, res) => {
  const quotes = await fetchQuotes();
  res.json(quotes);
});

router.get('/average', async (req, res) => {
  const quotes = await fetchQuotes();
  const averages = calculateAverages(quotes);
  res.json(averages);
});

router.get('/slippage', async (req, res) => {
  const quotes = await fetchQuotes();
  const averages = calculateAverages(quotes);
  const slippages = quotes.map(q => ({
    source: q.source,
    buypriceslippage: parseFloat(calculateSlippage(q.buyprice, averages.averagebuyprice).toFixed(2)),
    sellpriceslippage: parseFloat(calculateSlippage(q.sellprice, averages.averagesellprice).toFixed(2))
  }));
  res.json(slippages);
});

module.exports = router;
