FROM node:slim

WORKDIR /app/server

RUN apt-get update -y \
&& apt-get install -y openssl curl

COPY package.json package-lock.json ./

RUN npm install --include=dev

CMD ["sh", "-c", "npm install --include=dev && npx prisma generate && npm run dev"]
