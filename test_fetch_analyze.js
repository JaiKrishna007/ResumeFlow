fetch('http://localhost:3000/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileContent: "test", mimeType: "text/plain" })
}).then(r => r.text()).then(console.log);
