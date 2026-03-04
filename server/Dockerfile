FROM node:slim

WORKDIR /app

RUN apt-get update -y \
&& apt-get install -y openssl curl

COPY package.json package-lock.json ./

RUN npm ci

CMD ["sh", "-c", "npx prisma generate && npm run dev"]
