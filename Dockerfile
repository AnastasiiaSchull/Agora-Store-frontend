# Use the official Node.js image as a base
FROM node:18-alpine AS base

# Set the working directory inside the container
WORKDIR /app

# Устанавливаем build tools и python для сборки canvas и других нативных пакетов
RUN apk add --no-cache python3 make g++ cairo-dev pango-dev giflib-dev

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install dependencies
RUN npm install --verbose

# Copy the rest of the application files
COPY . .

# Build the Next.js application
RUN npm run build

# Use a smaller image for the production build
FROM node:18-alpine AS production

# Set the working directory inside the container
WORKDIR /app

# Copy the built application from the base stage
COPY --from=base /app/package*.json ./
COPY --from=base /app/node_modules ./node_modules
COPY --from=base /app/.next ./.next
COPY --from=base /app/public ./public

# Set environment variables
ENV NODE_ENV production
ENV PORT 3000

# Expose the port that the app will run on
EXPOSE 3000

# Start the application
CMD ["npm", "start"]