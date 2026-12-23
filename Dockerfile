# Angular 21 needs a current Node LTS; keep Alpine for a smaller image
FROM node:22-alpine

EXPOSE 3000

# Create app directory
WORKDIR /home/node/app

# Install the static file server used at runtime
RUN yarn global add serve

# Copy package files first for better caching
COPY package.json yarn.lock ./

# Install dependencies, including the local Angular CLI
RUN yarn install --frozen-lockfile

# Copy application code
COPY ./ ./

# Build the application with the locked CLI version
RUN yarn ng build --configuration production

# Use non-root user for security
USER node

# Start the application
ENTRYPOINT ["serve", "dist/sanakampa/", "-l", "3000"]
