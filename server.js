require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const leadsRouter = require('./src/routes/leads');
app.use('/api/leads', leadsRouter);

app.get('/', (req, res) => {
    res.send('Jarvis Enterprise Estate Agency Platform Backend Running!');
});

app.listen(PORT, () => {
    console.log('Server running on port ' + PORT);
});
