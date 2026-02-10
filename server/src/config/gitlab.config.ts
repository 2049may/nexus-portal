// server/src/config/gitlab.config.ts
export const GITLAB_CONFIG = {
  baseUrl: 'https://forge.univ-lyon1.fr',
  clientId: process.env.GITLAB_APPLICATION_ID!,
  clientSecret: process.env.GITLAB_SECRET!,
  redirectUri: 'http://localhost:3000/auth/gitlab/callback',
} as const;
