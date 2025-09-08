# Use Node.js 20 LTS Alpine
FROM node:20-alpine

# Install dependencies required for NestJS + TypeORM builds (like mysql2, bcrypt, etc.)
RUN apk add --no-cache bash python3 make g++ 

# Set working directory
WORKDIR /app

# Copy package.json & package-lock.json first (better cache layer)
COPY package*.json ./

# Force stable npm registry & install dependencies
RUN npm config set registry https://registry.npmjs.org/ \
    && npm install

# Copy the rest of the project files
COPY . .

# Build the project (NestJS -> dist folder)
RUN npm run build

# Expose backend port
EXPOSE 3000

# Run migrations first, then start server
CMD ["sh", "-c", "npm run migration:run && npm run start:dev"]
