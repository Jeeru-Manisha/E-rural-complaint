FROM node:18-alpine

WORKDIR /app

# Copy configuration files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy source code files
COPY . .

# Build the Vite production bundle
RUN npm run build

# Expose port 3000
EXPOSE 3000

# Serve the static build
CMD ["npm", "run", "preview", "--", "--host", "0.0.0.0", "--port", "3000"]
