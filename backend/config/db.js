const fs = require("fs");
const path = require("path");

const dataDir = path.join(__dirname, "../data");
const dbPath = path.join(dataDir, "db.json");

function createDatabase() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, {
      recursive: true
    });
  }

  if (!fs.existsSync(dbPath)) {
    const initialDB = {
      users: [],
      challenges: []
    };

    fs.writeFileSync(
      dbPath,
      JSON.stringify(initialDB, null, 2)
    );
  }
}

function readDB() {
  createDatabase();

  const data = fs.readFileSync(
    dbPath,
    "utf-8"
  );

  if (!data.trim()) {
    const emptyDB = {
      users: [],
      challenges: []
    };

    fs.writeFileSync(
      dbPath,
      JSON.stringify(emptyDB, null, 2)
    );

    return emptyDB;
  }

  return JSON.parse(data);
}

function writeDB(data) {
  createDatabase();

  const tempPath = `${dbPath}.tmp`;

  fs.writeFileSync(
    tempPath,
    JSON.stringify(data, null, 2)
  );

  fs.renameSync(
    tempPath,
    dbPath
  );
}

module.exports = {
  readDB,
  writeDB
};