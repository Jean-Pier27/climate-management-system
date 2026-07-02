import * as http from 'http';
import * as fs from 'fs';
import * as path from 'path';

import climateRoutes from './routes/climateRoutes';
import logger from './middleware/logger';

const server = http.createServer(
  (req: http.IncomingMessage, res: http.ServerResponse) => {
    logger(req);

     res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    // API
    if (req.url?.startsWith('/api')) {
      const routeHandled = climateRoutes(req, res);

      if (!routeHandled) {
        res.writeHead(404, {
          'Content-Type': 'application/json',
        });

        res.end(
          JSON.stringify({
            message: 'Ruta no encontrada',
          })
        );
      }

      return;
    }

    // HTML principal
    if (req.url === '/') {
      const filePath = path.join(__dirname, '../public/index.html');

      console.log(filePath);

      fs.readFile(
        filePath,
        (err: NodeJS.ErrnoException | null, data: Buffer) => {
          if (err) {
            res.writeHead(500);
            return res.end('Error cargando index.html');
          }

          res.writeHead(200, {
            'Content-Type': 'text/html',
          });

          res.end(data);
        }
      );

      return;
    }

    // CSS
    if (req.url === '/styles.css') {
      const filePath = path.join(__dirname, '../public/styles.css');

      fs.readFile(
        filePath,
        (err: NodeJS.ErrnoException | null, data: Buffer) => {
          if (err) {
            res.writeHead(404);
            return res.end();
          }

          res.writeHead(200, {
            'Content-Type': 'text/css',
          });

          res.end(data);
        }
      );

      return;
    }

    // JS
    if (req.url === '/app.js') {
      const filePath = path.join(__dirname, '../public/app.js');

      fs.readFile(
        filePath,
        (err: NodeJS.ErrnoException | null, data: Buffer) => {
          if (err) {
            res.writeHead(404);
            return res.end();
          }

          res.writeHead(200, {
            'Content-Type': 'application/javascript',
          });

          res.end(data);
        }
      );

      return;
    }

    res.writeHead(404);
    res.end('Página no encontrada');
  }
);

server.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});
