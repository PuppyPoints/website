import { Request, Response } from 'express';
import { query } from '../utils/SQL';
import { getAccount } from '../utils/AccountManager';

export async function setupOwnerRoute(req: Request, res: Response): Promise<void> {
  try {
    switch (req.method.toUpperCase()) {
      case 'PUT': {
        const account = await getAccount(req.cookies.sessionId);
        if (!account) {
          console.warn('could not find account');
          res.sendStatus(401);
          break;
        }

        await query('update users set setup = true where id = ?', account.id);
        res.sendStatus(200);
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
