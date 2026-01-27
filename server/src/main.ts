import express from 'express';
import routes from './app/routes';
import cors from 'cors';

const app = express();

app.use(cors({
  origin: 'http://localhost:4200',
}));
app.use(express.json())
app.use(routes);

app.get('/', (req: express.Request, res: express.Response) => {
  res.json({ status: 'API is running on /api' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.info(`server up on port ${PORT}`);
});