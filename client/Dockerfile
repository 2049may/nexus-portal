FROM node:20-slim

WORKDIR /app/client

RUN apt-get update -y \
&& apt-get install -y openssl

COPY package.json package-lock.json ./

RUN npm ci --include=dev

RUN npm install -g @angular/cli

CMD ["sh", "-c", "npm install --include=dev && ng serve --host 0.0.0.0 --port 4200"]