#nama: adif fadilatul yusuf
#nim: 241111028

#langkah-langkah membuat Pengembangan Full-Stack dengan Integrasi Blockchain
#ini adalah langkah-langkah untuk membuat Pengembangan Full-Stack dengan Integrasi Blockchain
#1. membuat folder baru dalam finder dengan nama"uas praktikum"
#2. kemudian buka aplikasi vs code lalu buka folder yang telah dibuat tadi
#3. kemudian buka terminal dalam vs code lalu masukan kode ini"mkdir backend
cd backend
npm init -y
npm install express cors"
#4. lalu setelah itu buka folder backend buat file baru dengan nama"server.js"

#5. setelah itu masukan kode ini
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.get('/api/transactions', (req, res) => {
  res.json([
    { id: 1, from: "0xabA25...", to: "0x123...", amount: "0.5 ETH" },
    { id: 2, from: "0xabA25...", to: "0x456...", amount: "1.2 ETH" }
  ]);
});

app.listen(5000, () => console.log("Backend jalan di port 5000"));
#6. setelah itu kita akan membuat frontend dengan buka terminal baru lalu masukan kode ini
cd ..
npx create-react-app frontend"\
#7. lalu setelah itu buka folder src/app.js lalu hapus kode di dalam nya lalu masukan kode di bawah ini
import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");

  // 1. Fungsi Hubungkan ke MetaMask
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const provider = new ethers.BrowserProvider(window.ethereum);
        const balance = await provider.getBalance(accounts[0]);
        
        setAccount(accounts[0]);
        setBalance(ethers.formatEther(balance));
        setError("");
      } catch (err) {
        setError("Koneksi ditolak atau gagal.");
      }
    } else {
      setError("Instal MetaMask dulu!");
    }
  };

  // 2. Ambil Data dari API Backend (Soal 2b)
  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error("Gagal ambil data backend", err));
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1>UAS Web3 Dashboard</h1>
      
      {error && <p style={{ color: 'red' }}>{error}</p>}

      {!account ? (
        <button onClick={connectWallet} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Connect MetaMask
        </button>
      ) : (
        <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', width: '100%', maxWidth: '400px' }}>
          <p><strong>Wallet:</strong> {account.substring(0,6)}...{account.substring(38)}</p>
          <p><strong>Saldo:</strong> {balance} ETH (Sepolia)</p>
        </div>
      )}

      <h2 style={{ marginTop: '40px' }}>Daftar Transaksi (Dari API Backend)</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
        {transactions.map(tx => (
          <div key={tx.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '5px', width: '250px' }}>
            <p>ID: {tx.id}</p>
            <p>Amount: <strong>{tx.amount}</strong></p>
            <small>To: {tx.to}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
#8. lalu jika sudah kita running semua pertama kita running backendnya dulu buka terminal baru masukan kode ini
cd backend
node server.js
#9' jika sudah buka lagi terminal baru lalu masukan kode ini
cd frontend
npm start.


##adapun maslah maslah atau kendala saya dalam menghubungkan nya adalah 
1.harus menulis alamat "localhost:3000" secara manual di chrome karna safari tidak mendukung
2.lupa kata sandi metamask jadi harus membuat akun baru dengan menghapus ekstensi di chrome lalu download lagi dan login dengan gmail yang berbeda
3. ketika saya di awal ada beberapa masalah memasukan perintah di terminal yang berbeda sehingga terjadi error