import { databaseConfig } from "./config/db";
import { imaGeoEconomicsModel } from "./models/ImaGeoEkonomics";

async function initializeDatabase() {
  try {
    await databaseConfig.authenticate();
    console.log('Database connection established successfully.');

    console.log(`Database name is: ${databaseConfig.config.database}`);
    console.log('Database initialization completed!');
  } catch (error) {
    console.error('Unable to initialize database:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  initializeDatabase().then(() => {
    process.exit(0);
  });
}

export default initializeDatabase;