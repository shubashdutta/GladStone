# Stage Build  
FROM node:lts as builder
WORKDIR /app
COPY package*.json ./
RUN yarn 
COPY . .

COPY env.staging .env
RUN yarn build

# Stage Run Nginx
FROM nginx:latest
COPY --from=builder /app/dist /usr/share/nginx/html
COPY --from=builder /app/node_modules /usr/share/nginx/html
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]