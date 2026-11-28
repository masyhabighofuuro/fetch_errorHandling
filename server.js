require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.static('public')); // folder berisi index.html, script.js

app.get('/api/movies', async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ error: 'keyword wajib diisi' });
    }

    const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${encodeURIComponent(keyword)}`;
    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data' });
  }
});

app.get('/api/movie-detail', async (req, res) => {
  try {
    const { imdbid } = req.query;
    if (!imdbid) {
      return res.status(400).json({ error: 'imdbid wajib diisi' });
    }

    const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${encodeURIComponent(imdbid)}`;
    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil detail film' });
  }
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server jalan di http://localhost:${PORT}`));