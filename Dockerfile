FROM selenium/standalone-chrome

USER root

RUN apt-get update -y && apt-get install -y nodejs npm

WORKDIR /app

ADD package.json .
RUN npm install
ADD --chown=seluser:seluser . .
USER seluser

# Override this on docker run (with --env BASE_URL=<whatever> to point the tests elsewhere.
ENV BASE_URL http://localhost:8080/

CMD ["sudo", "node_modules/.bin/wdio", "test/config/env/dev/dev-send-entry.conf.js"]
