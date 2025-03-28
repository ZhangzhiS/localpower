import Database from "@tauri-apps/plugin-sql";

class DBConnection {
  private db: Database | null = null;

  async init(): Promise<Database> {
    if (!this.db) {
      try {
        this.db = await Database.load("sqlite:localPower.db");
        console.log("Database connected");
      } catch (error) {
        console.error("Database connection failed:", error);
        throw error;
      }
    }
    return this.db;
  }

  getInstance(): Database {
    if (!this.db) {
      throw new Error("Database not initialized. Call init() first.");
    }
    return this.db;
  }
}

export default new DBConnection();
