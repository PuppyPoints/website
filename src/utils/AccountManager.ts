import { query } from "./SQL";

export async function checkIfNameExists(display_name: string): Promise<boolean> {
  try {
    const account = await query(`select * from users where dname = ?;`, display_name);
    if (!account) return false;

    return account.length > 0;
  } catch (e) {
    console.error(e)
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
    console.error(e)
  }

  return false;
}