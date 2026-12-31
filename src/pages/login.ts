import { Request, Response } from 'express';
import { loginToAccount } from '../utils/AccountManager';

export default async function login(req: Request, res: Response): Promise<void> {
  try {
    switch (req.method.toUpperCase()) {
      case 'GET':
        res.render('auth-landing/login', { error: null, });
        break;
      case 'POST': {
        const { email, password } = req.body;
        if (!email || !email.length) {
          res.status(400).send('invalid email');
          break;
        }

        if (!password || !password.length) {
          res.status(400).send('invalid password');
          break;
        }

        const sessionId = await loginToAccount(email, password);
        if (!sessionId) {
          res.status(403).render('login', { error: 'Invalid Email or Password' });
          break;
        }

        // max age is 48 hours
        res.cookie('sessionId', sessionId, { maxAge: ((1000 * 60) * 60) * 48 });
        res.redirect('/');
        break;
      }
      default:
        res.sendStatus(405); // method not found
        break;
    }
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
  }
}
