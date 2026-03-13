import fs from 'fs/promises';
import path from 'path';

const dbPath = path.join(process.cwd(), '../data/database.json');

export const readDB = async () => {
  try {
    const data = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { customers: [], tasks: [], deals: [], payments: [], notes: [], users: [], events: [], services: [] };
  }
};

export const writeDB = async (data) => {
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing database:', error);
    return false;
  }
};
