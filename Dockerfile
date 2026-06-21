FROM nginx:alpine

# Copy static files to nginx
COPY app/ /usr/share/nginx/html/

# Copy config folder to nginx
COPY config/config.json /usr/share/nginx/html/

# Expose port 80
EXPOSE 80

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
