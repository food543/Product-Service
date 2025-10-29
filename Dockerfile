# --- Base image ------

FROM node:18

# -----Working Directory-----
WORKDIR /app

#-----Copy and install dependecies -----
COPY package*.json ./
RUN npm install

#---- copy application code ----
COPY ..

# ----- Expose port ------
EXPOSE 3000

#---- Start app ----
CMD ["node","app.js"]
