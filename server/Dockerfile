FROM node:slim

RUN apt-get update -y \
&& apt-get install -y openssl

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

CMD ["sh", "-c", "npm run dev"]