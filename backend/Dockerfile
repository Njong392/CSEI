FROM node:20

WORKDIR /app

COPY . ./

RUN npm install

# Configuration (see README) is supplied at runtime, e.g. docker run --env-file .env

CMD [ "npm", "run", "start" ]
