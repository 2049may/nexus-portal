import 'dotenv/config'
import express from 'express';
import routes from './app/routes';
import cors from 'cors';
import axios from 'axios';

const app = express();

app.use(cors({
  origin: 'http://localhost:4200',
}));
app.use(express.json())
app.use(routes);

const GITLAB_BASE_URL="https://forge.univ-lyon1.fr/"
const CLIENT_ID = process.env.GITLAB_APPLICATION_ID!;
const CLIENT_SECRET = process.env.GITLAB_SECRET!;
const REDIRECT_URI = "http://localhost:3000/auth/gitlab/callback"

app.get('/auth/gitlab', (_req, res) => {
  const params = new URLSearchParams({
    client_id: CLIENT_ID,
    redirect_uri: REDIRECT_URI,
    response_type: 'code',
    scope: 'read_user',          
    state: 'random_csrf_token', 
  });

  res.redirect(`${GITLAB_BASE_URL}/oauth/authorize?${params.toString()}`);
});

app.get('/auth/gitlab/callback', async (req, res) => {
  const { code } = req.query;

  if (!code) {
    return res.status(400).send('Missing code');
  }

  try {
    const tokenResponse = await axios.post(
      `${GITLAB_BASE_URL}/oauth/token`,
      new URLSearchParams({
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        code: code as string,
        grant_type: 'authorization_code',
        redirect_uri: REDIRECT_URI,
      }),
      { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
    );

    const { access_token } = tokenResponse.data;

    // Exemple : récupérer le profil utilisateur GitLab
    const userResponse = await axios.get(`${GITLAB_BASE_URL}/api/v4/user`, {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    const gitlabUser = userResponse.data;

    // TODO: créer une session ou un JWT pr l'app
    // par ex. res.cookie('jwt', token, { httpOnly: true, secure: true });

    // placeholder : renvoyer l'user
    res.json({ user: gitlabUser, access_token });
  } catch (err) {
    console.error(err);
    res.status(500).send('GitLab OAuth error');
  }
});


app.get('/', (req: express.Request, res: express.Response) => {
  res.json({ status: 'API is running on /api' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.info(`server up on port ${PORT}`);
});