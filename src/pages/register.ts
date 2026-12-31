import { Request, Response } from 'express';
import { checkIfNameExists, createUser } from '../utils/AccountManager';

export default async function register(req: Request, res: Response): Promise<void> {
  try {
    switch (req.method.toUpperCase()) {
      case 'GET':
        res.render('auth-landing/register', { error: null, });
        break;
      case 'POST': {
        console.debug('Starting process to create user account');
        const { email, password, dob, dname, pname, pronouns, species } = req.body;
        if (!email || !password || !dob || !dname || !pname) {
          const errormessage = `Missing required fields:${!email ? ' email' : ''}${!password ? ' password' : ''}${!dob ? ' date of birth' : ''}${!dname ? ' display name' : ''}${!pname ? ' profile name' : ''}`;
          console.debug(errormessage);
          return res.status(400).render('register', { error: errormessage });
        }

        if (await checkIfNameExists(pname)) {
          console.debug('Profile name already exists');
          return res.status(403).render('register', { error: 'Profile name already exists' });
        }

        const result = await createUser(dname, pname, pronouns, species, email, password, new Date(dob));
        if (!result) {
          res.status(500).send('Could not create profile');
          break;
        }

        res.redirect('/login');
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
