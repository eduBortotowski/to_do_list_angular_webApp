FROM node:latest as builder

WORKDIR /app

COPY package*.json ./

RUN npm ci --legacy-peer-deps

RUN npm install -g @angular/cli

COPY . .

RUN npm run build -- --configuration=production --base-href=/to-do-list/

FROM nginx:latest

COPY ./nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=builder /app/dist/to-do-list/browser /usr/share/nginx/html

EXPOSE 4220
