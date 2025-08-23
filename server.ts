import bodyParser from 'body-parser';
import express from 'express';
import router from './routes/routes';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import swaggerSetup from './swagger'
import initializeDatabase from './initDb';

const app = express();

app.use(cors());
app.use(cookieParser());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.urlencoded({extended: false}));
app.use(express.json());
app.use(express.static('assets'));

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const ip = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent');
  
  console.log(`[${timestamp}] ${method} ${url} - IP: ${ip} - User-Agent: ${userAgent}`);
  next();
});

swaggerSetup(app);

initializeDatabase().catch(error => {
  console.error('Database initialization failed:', error);
  process.exit(1);
});

const port = process.env.PORT || 3000;
app.use('/api/v1', router);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});