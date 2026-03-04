FROM node:slim

RUN apt-get update -y \
&& apt-get install -y openssl curl

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

CMD ["sh", "-c", "npx prisma generate && npm run dev"]
