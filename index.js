const express = require('express');
const axios = require('axios');
const cheerio = require('cheerio');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({ message: "Lilyeyes Scraper Online, Babi!" });
});

app.get('/latest', async (req, res) => {
    try {
        const { data } = await axios.get('https://otakudesu.best/', {
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });
        const $ = cheerio.load(data);
        const results = [];
        $('.venz ul li').each((i, el) => {
            results.push({
                title: $(el).find('h2').text().trim(),
                url: $(el).find('a').attr('href')
            });
        });
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: "Gagal nembus Otakudesu!" });
    }
});

app.listen(PORT, () => console.log(`Server jalan di port ${PORT}`));