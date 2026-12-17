FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 10011
CMD ["npm", "run", "dev", "--", "--host", "--port", "10011"]
