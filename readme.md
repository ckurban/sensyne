## Sensyne Health Automation Framework
This is a framework for performing BDD-style UI tests of the Sensyne Health desktop apps.

### Installing node 8
Selenium needs node 8, but we typically develop against the latest version. This means you'll need both installed on your environment, which you can achieve by using `nvm`.

1) Install nvm by following the instructions here: https://github.com/nvm-sh/nvm
3) Install latest version of node: `nvm install node`
4) Install node 8: `nvm install 8`
5) Change to use node 8: `nvm use 8`
6) Check the node version, you should see 8: `node --version`

### Setting up the tests
Run `npm install`

### Running tests
To run the tests against dev: `npm run dev`

Or for specific tests:
```bash
# Run only observations suite
node_modules/.bin/wdio test/config/env/dev/dev.conf.js --suite observations

# Run only scenarios tagged with @login
node_modules/.bin/wdio test/config/env/dev/dev.conf.js --cucumberOpts.tagExpression login
```
