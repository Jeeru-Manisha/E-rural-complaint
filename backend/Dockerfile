FROM node:18-alpine

WORKDIR /app

# Copy configuration files
copy package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy Prisma schema and code files
COPY ../prisma ./prisma
COPY . .

# Generate Prisma Client
RUN npx prisma generate --schema=./prisma/schema.prisma

# Build the TypeScript code
RUN npm run build

EXPOSE 5000

CMD ["npm", "start"]
