const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Agar frontend bisa akses backend

app.get('/api/transactions', (req, res) => {
  res.json([
    { id: 1, from: "0x123...", to: "0xabc...", amount: "0.5 ETH" },
    { id: 2, from: "0x456...", to: "0xdef...", amount: "1.2 ETH" }
  ]);
});

app.listen(5000, () => console.log("Backend jalan di port 5000"));