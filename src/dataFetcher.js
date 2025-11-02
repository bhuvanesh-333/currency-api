// const axios = require('axios');

// const sources = [
//   { url: 'https://www.ambito.com/contenidos/dolar.html', name: 'Ambito' },
//   { url: 'https://www.dolarhoy.com', name: 'DolarHoy' },
//   { url: 'https://www.cronista.com/MercadosOnline/moneda.html?id=ARS', name: 'Cronista' }
// ];

// // Mock fetchQuotes function that returns dummy data for demo
// async function fetchQuotes() {
//   // In a real app, you would fetch and parse data from the above URLs
//   // For now, return sample fixed values or random values for demonstration
//   return sources.map(source => ({
//     source: source.name,
//     buyprice: parseFloat((Math.random() * 150 + 50).toFixed(2)),
//     sellprice: parseFloat((Math.random() * 150 + 50).toFixed(2)),
//   }));
// }

// module.exports = { fetchQuotes };


const sources = [
  { url: 'https://www.ambito.com/contenidos/dolar.html', name: 'Ambito' },
  { url: 'https://www.dolarhoy.com', name: 'DolarHoy' },
  { url: 'https://www.cronista.com/MercadosOnline/moneda.html?id=ARS', name: 'Cronista' }
];

// Provide demo/mock data for frontend display
async function fetchQuotes() {
  // Replace this mock with real fetching later
  return [
    { source: 'Ambito', buyprice: 150.2, sellprice: 155.1 },
    { source: 'DolarHoy', buyprice: 151.5, sellprice: 156.3 },
    { source: 'Cronista', buyprice: 154.8, sellprice: 159.7 }
  ];
}

module.exports = { fetchQuotes };
