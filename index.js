require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dns = require('dns');
const urlparser = require('url');
const {MongoClient} = require('mongodb');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/public', express.static(`${process.cwd()}/public`));

app.get('/', (req, res) => {
  res.sendFile(process.cwd() + '/views/index.html');
});

let db;
let urls;

async function connectDB() {
  try {
    const client = new MongoClient(process.env.DB_URL);
    await client.connect();
    db = client.db('shorturl');
    urls = db.collection('urls');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    console.error('Please check your DB_URL in secrets');
  }
}

connectDB();

app.post('/api/shorturl', async function(req, res){
  try {
    console.log(req.body);
    const url = req.body.url;
    
    if (!urls) {
      return res.json({error: 'Database not connected'});
    }
    
    const dnslookup = dns.lookup(urlparser.parse(url).hostname, async (err, address) => {
      if(!address){
        res.json({error:'invalid URL'})
      } else {
        try {
          const urlCount = await urls.countDocuments({})
          const urlDoc = {
            url,
            short_url: urlCount
          }
          const result = await urls.insertOne(urlDoc)
          console.log(result)
          res.json({original_url: url, short_url: urlCount})
        } catch (dbError) {
          console.error('Database error:', dbError);
          res.json({error: 'Database operation failed'});
        }
      }
    })
  } catch (error) {
    console.error('Error:', error);
    res.json({error: 'Server error'});
  }
});
app.get('/api/shorturl/:short_url', async (req, res) => {
  try {
    const shortUrl = req.params.short_url;

    // Find the document that matches the short URL
    const urlDoc = await urls.findOne({ short_url: parseInt(shortUrl) });

    // Check if a URL was found
    if (urlDoc) {
      // If found, redirect to the original URL
      res.redirect(urlDoc.url);
    } else {
      // If not found, send a JSON error message
      res.json({ error: 'No short URL found for the given input' });
    }
  } catch (err) {
    console.error(err);
    res.json({ error: 'Server error' });
  }
});
app.get('/api/hello', (req, res) => {
  res.json({ greeting: 'hello API' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Listening on port ${port}`);
});
