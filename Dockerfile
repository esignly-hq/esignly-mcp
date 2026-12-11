FROM node:22-alpine
WORKDIR /app
COPY package.json server.json ./
COPY bin ./bin
ENTRYPOINT ["node", "/app/bin/esignly-mcp.mjs"]
