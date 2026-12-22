import express from 'express';
import path from 'path';
import cookieParser from 'cookie-parser';

async function buildServer(): Promise<express.Express | null> {
  try {
    const app = express();

    app.set('trust proxy', true);
    app.set('views', path.join(__dirname, './front-end'));
    app.set('view engine', 'ejs');
    // app.set('view cache', true);

    app.use(express.urlencoded({ extended: false }));
    app.use(express.json());
    app.use(express.static('./src/resources'));
    app.use(cookieParser());

    return app;
  } catch (e) {
    console.error(e);
  }

  return null;
}

export default buildServer;
