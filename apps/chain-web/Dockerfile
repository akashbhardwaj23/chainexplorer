# If you want to run only the chain-web app but the packages will not be present

FROM oven/bun:alpine

WORKDIR /chain-app

COPY ./package.json .

RUN bun install

COPY . .

RUN bun run build

CMD ["bun", "run", "start"]