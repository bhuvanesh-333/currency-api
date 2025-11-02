// require('dotenv').config();
// const express = require('express');
// const apiRoutes = require('./routes/api');

// const app = express();

// app.use('/api', apiRoutes);
// app.use(express.static('public'));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



// require('dotenv').config();
// const express = require('express');
// const apiRoutes = require('./routes/api');

// const app = express();

// app.use('/api', apiRoutes);
// app.use(express.static('public'));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });


// const apiRoutes = require('./routes/api');
// const express = require('express');
// const app = express();

// app.use('/api', apiRoutes); // Note: '/api' as base route
// app.use(express.static('public'));

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });



require('dotenv').config();
const express = require('express');
const apiRoutes = require('./routes/api');   // <-- includes api.js

const app = express();

app.use('/api', apiRoutes);         // <-- mounts the api routes on /api
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
