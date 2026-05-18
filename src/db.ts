import mysql from "mysql2/promise";

class Database {

  // static instance property
  private static instance: Database;

  // connection
  private connection;

  // private constructor
  private constructor() {

    this.connection = mysql.createPool({
      host: "localhost",
      user: "root",
      password: "",
      database: "typescript",
    });

    console.log("MySQL Connected");
  }

  // static method
  public static getInstance(): Database {

    if (!Database.instance) {
      Database.instance = new Database();
    }

    return Database.instance;
  }

  // get connection
  public getConnection() {
    return this.connection;
  }
}

export default Database;