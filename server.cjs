const express = require('express');
const app = express();
const PORT = 3000;
app.get('/', (req, res) => { res.send('GastroFlow Server laeuft!'); });
app.listen(PORT, () => { console.log('Server gestartet auf http://localhost:3000'); });
