FROM node:20.18-alpine3.20 AS build

WORKDIR /admin-panel

COPY package.json .

RUN npm install

COPY . .

RUN npm run build

# Start with a new image, this time using NGINX stable version on Alpine Linux
FROM nginx:stable-alpine

# Copy the build artifacts from the previous build stage to NGINX's HTML directory
COPY --from=build /admin-panel/dist /usr/share/nginx/html

# Copy nginx configuration file to the appropriate directory
COPY nginx.conf /etc/nginx/nginx.conf

# Start NGINX
CMD ["nginx", "-g", "daemon off;"]