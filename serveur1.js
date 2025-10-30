const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
  fs.readFile('message.txt', 'utf8', (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end('<h1>Erreur 404</h1><p>Fichier non trouvé</p>');
      return;
    }

    const html = `
      <!DOCTYPE html>
      <html>
        <head><title>Mon Serveur Node</title></head>
        <body>
          <h1>Bienvenue sur mon serveur Node.js</h1>
          <p>${data}</p>
          <footer>Créé par Malek Setti - TP Node.js</footer>
        </body>
      </html>
    `;

    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('Serveur mis à jour sans redémarrage manuel');
  });
});

server.listen(8080, () => {
  console.log('Serveur en écoute sur http://localhost:8080');
});