import dotenv from 'dotenv'; dotenv.config();
import server from './server';
import register from './pages/register';

bootServer();

async function bootServer() {
  try {
    const app = await server();
    if (!app) throw new Error('Could not build server');

    app.get('/', async function (req, res) {
      res.sendStatus(200);
    });

    app.all('/register', register);

    app.listen(parseInt(process.env.PORT?.toString().trim() || '8080'), () => console.log('PuppyPoints server is online'))
  } catch (e) {
    console.error(e);
  }
}
