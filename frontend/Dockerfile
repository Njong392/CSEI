# Stage 1: Building
FROM node:20 AS build

WORKDIR /app

ARG VITE_API_URL

COPY . ./

RUN npm install && \
    npm run build


# Stage 2: Serve
FROM nginx:stable-alpine

WORKDIR /app

COPY --from=build /app/dist /usr/share/nginx/html




#COPY nginx.conf /etc/nginx/conf.d/default.conf

# EXPOSE 80

# CMD ["nginx", "-g", "daemon off;"]

# RUN apk update && apk add nodejs npm
# # CMD [ "npx", "vite", "--port", "3001", "--host", "172.26.26.3" ]
# COPY package*.json ./
# RUN npm install
# CMD [ "npx", "vite", "--port", "3001" ]
