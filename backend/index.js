const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
dotenv.config();

const app = express();
app.use(cors());
const PORT = process.env.PORT || 5000;

app.get('/health', (req, res) => {
    res.status(200).json({message: 'Server is healthy'});
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});