// // Calculate the average buy and sell price from an array of quotes
// function calculateAverages(quotes) {
//   const totalBuy = quotes.reduce((sum, quote) => sum + quote.buyprice, 0);
//   const totalSell = quotes.reduce((sum, quote) => sum + quote.sellprice, 0);
//   const count = quotes.length;

//   return {
//     averagebuyprice: totalBuy / count,
//     averagesellprice: totalSell / count,
//   };
// }

// // Calculate slippage percentage comparing source price with average price
// function calculateSlippage(sourcePrice, averagePrice) {
//   return ((sourcePrice - averagePrice) / averagePrice) * 100;
// }

// module.exports = { calculateAverages, calculateSlippage };




function calculateAverages(quotes) {
  const count = quotes.length;
  const totalBuy = quotes.reduce((sum, q) => sum + q.buyprice, 0);
  const totalSell = quotes.reduce((sum, q) => sum + q.sellprice, 0);

  return {
    averagebuyprice: totalBuy / count,
    averagesellprice: totalSell / count
  };
}

function calculateSlippage(sourcePrice, averagePrice) {
  return ((sourcePrice - averagePrice) / averagePrice) * 100;
}

module.exports = { calculateAverages, calculateSlippage };
