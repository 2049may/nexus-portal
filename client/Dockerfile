FROM node:20-slim

WORKDIR /client

RUN apt-get update -y \
&& apt-get install -y openssl

COPY package.json package-lock.json ./

RUN npm ci

RUN npm install -g @angular/cli

COPY . .

CMD ["sh", "-c", "ng serve --host 0.0.0.0 --port 4200"]