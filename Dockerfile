FROM node:24-bookworm-slim

ENV NODE_ENV=production
WORKDIR /app

RUN chown node:node /app
COPY --chown=node:node package.json package-lock.json ./
USER node
RUN npm ci --omit=dev

COPY --chown=node:node index.js ./index.js

EXPOSE 4000
CMD ["node", "index.js"]
