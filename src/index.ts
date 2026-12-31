import dotenv from 'dotenv'; dotenv.config();
import server from './server';
import register from './pages/register';
import login from './pages/login';
import { createDatabaseConnection } from './utils/SQL';
import { getAccount } from './utils/AccountManager';
import { setupOwnerRoute } from './pages/setup';

bootServer();

if (!process.env.DB_USER) throw new Error(`Missing required env variable: DB_USER!`);
if (!process.env.DB_PASSWORD) throw new Error(`Missing required env variable: DB_PASSWORD!`);
if (!process.env.SECRET?.trim().length) throw new Error(`Missing required env variable: SECRET!`);

async function bootServer() {
  try {
    try {
      await createDatabaseConnection();
    } catch (e) {
      console.error('ERROR: Could not connect to mysql database');
    }

    const app = await server();
    if (!app) throw new Error('Could not build server');

    app.get('/', async function (req, res) {
      if ((req.query.q?.toString() || '') === 'owner') {
        res.render('owner-dashboard', { pets: [], error: null, success: null });
      } else if ((req.query.q?.toString() || '') === 'pet') {
        res.render('pet-dashboard', { pets: [], error: null, success: null });
      } else {
        const account = await getAccount(req.cookies.sessionId?.toString().trim() || null);
        if (account === null) return res.redirect('/login');
        if (!account.setup) {
          res.render('auth-landing/setup', {
            account,
          });
        } else {
          res.render('owner-dashboard', {
            account,
            error: null,
            pets: [],
          });
        }
      }
    });

    app.all('/register', register);
    app.all('/login', login);
    app.all('/setup/owner', setupOwnerRoute);

    app.listen(parseInt(process.env.PORT?.toString().trim() || '8080'), () => console.log('PuppyPoints server is online'));
  } catch (e) {
    console.error(e);
  }
}
