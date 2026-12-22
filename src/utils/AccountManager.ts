import { query } from "./SQL";

export type Account = {
  id: number,
  uid: string,
  dname: string,
  pname: string,
  pronouns: string | null,
  species: string | null,
  email: string,
  password: string,
  setup: boolean,
  dob: Date,
};

export async function checkIfNameExists(display_name: string): Promise<boolean> {
  try {
    const account = await query(`select * from users where dname = ?;`, display_name);
    if (!account) return false;

    return account.length > 0;
  } catch (e) {
    console.error(e);
    return false;
  }
}

export async function createUser(display_name: string, profile_name: string, pronouns: string, species: string, email: string, password: string, dob: Date): Promise<boolean> {
  try {
    const uid = crypto.randomUUID().replace(/-/g, '');
    const result = await query(`insert into users (uid, dname, pname, pronouns, species, email, password, dob) values (?, ?, ?, ?, ?, ?, ?, ?)`, [
      uid,
      display_name,
      profile_name,
      pronouns,
      species,
      email,
      password,
      dob,
    ]);

    return result !== null;
  } catch (e) {
    console.error(e);
  }

  return false;
}

export async function getAccount(sessioncookie: string): Promise<Account | null> {
  try {
    const session = await query('select * from sessions where token = ?', [sessioncookie]);
    if (!session || !session.length) return null;
    const account = await query('select * from users where id = ?', [session[0].accId]);
    return account?.[0] as Account || null;
  } catch (e) {
    console.error(e);
    return null;
  }
}

/**
 * A helper to login to the account and return sessionId
 * @returns {string|null} the session token if the account exists
 */
export async function loginToAccount(email: string, password: string): Promise<string | null> {
  try {
    const account = (await query('select * from users where email = ? and password = ?', [email, password]))?.[0] as Account || null;
    if (account === null) return null;
    const sessionId = crypto.randomUUID().replace(/-/g, '');
    await query('insert into sessions (token, accId) values (?, ?)', [sessionId, account.id]);
    return sessionId;
  } catch (e) {
    console.error(e);
    return null;
  }
}
