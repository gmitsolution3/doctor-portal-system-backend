import "dotenv/config";

export default {
  port: process.env.PORT || 9000,
  mongoURI: process.env.MONGO_URI as string,
  jwtSecret: process.env.JWT_SECRET as string,
  saltRounds: Number(process.env.SALT_ROUND || 10),
  databaseConfig: {
    user: process.env.DB_USERNAME || process.env.DB_USERNANE,
    pass: process.env.DB_PASSWORD,
  },
};
