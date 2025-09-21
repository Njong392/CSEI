FROM node:20

WORKDIR /app

COPY . ./

RUN npm install

ENV SECRET_ACCESS_TOKEN \
    CLIENT_URL \
    DB_USER \
    DB_PASSWORD \
    DB_SERVER \
    SERVER_PORT \
    DB_NAME \
    PORT

CMD [ "npm", "run", "start" ]
