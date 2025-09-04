import { useState, useEffect } from 'react';

function UrlShortener() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrls, setShortUrls] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('shortUrls');
    if (stored) {
      setShortUrls(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    // Check for hash in URL for redirect
    const hash = window.location.hash.substring(1); // Remove the '#'
    if (hash) {
      const stored = localStorage.getItem('shortUrls');
      if (stored) {
        const urls = JSON.parse(stored);
        const found = urls.find(item => item.shortCode === hash);
        if (found) {
          window.location.href = found.longUrl;
        }
      }
    }
  }, []);

  const generateShortUrl = () => {
    if (!longUrl.trim()) return;
    let fullUrl = longUrl.trim();
    if (!fullUrl.startsWith('http://') && !fullUrl.startsWith('https://')) {
      fullUrl = 'https://' + fullUrl;
    }
    const shortCode = Math.random().toString(36).substr(2, 9);
    const shortUrl = `${window.location.origin}/#${shortCode}`;
    const newShortUrl = { longUrl: fullUrl, shortUrl, shortCode };
    const updated = [...shortUrls, newShortUrl];
    setShortUrls(updated);
    localStorage.setItem('shortUrls', JSON.stringify(updated));
    setLongUrl('');
  };

  return (
    <div className="url-shortener">
      <h1>URL Shortener</h1>
      <div className="input-section">
        <input
          type="url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          placeholder="Enter long URL here"
          className="url-input"
        />
        <button onClick={generateShortUrl} className="shorten-btn">Shorten URL</button>
      </div>
      <div className="urls-list">
        <h2>Shortened URLs</h2>
        {shortUrls.length === 0 ? (
          <p>No shortened URLs yet.</p>
        ) : (
          shortUrls.map((item, index) => (
            <div key={index} className="url-item">
              <p><strong>Original:</strong> {item.longUrl}</p>
              <p><strong>Short:</strong> <a href={item.shortUrl} target="_blank" rel="noopener noreferrer">{item.shortUrl}</a></p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UrlShortener;
