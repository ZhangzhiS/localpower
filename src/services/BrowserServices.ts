import { Browser } from "@/types/browser";
import dbConnection from "../db";

class browserervice {
  private readonly TABLE_NAME = "browsers";

  async init(): Promise<void> {
    const db = await dbConnection.init();
    await db.execute(
      `CREATE TABLE IF NOT EXISTS ${this.TABLE_NAME} (id INTEGER PRIMARY KEY, name TEXT, age INTEGER)`,
    );
  }

  async addBrowser(name: string, age: number): Promise<void> {
    const db = dbConnection.getInstance();
    await db.execute(`INSERT INTO ${this.TABLE_NAME} (name, age) VALUES (?, ?)`, [
      name,
      age,
    ]);
  }

  async getBrowser(): Promise<Browser[]> {
    const db = dbConnection.getInstance();
    return await db.select<Browser[]>(`SELECT * FROM ${this.TABLE_NAME}`);
  }

  async deleteBrowser(id: number): Promise<void> {
    const db = dbConnection.getInstance();
    await db.execute(`DELETE FROM ${this.TABLE_NAME} WHERE id = ?`, [id]);
  }
}

export default new browserervice();
