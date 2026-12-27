FROM oven/bun:alpine

WORKDIR /chainexplorer

COPY . .

RUN bun install

EXPOSE 3000

EXPOSE 8080

CMD [ "bun", "turbo", "start" ]