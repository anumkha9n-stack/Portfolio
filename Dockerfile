# Lightweight static-site image for Anum Khan's portfolio
FROM nginx:alpine

# Copy the site into nginx's web root
COPY index.html style.css script.js /usr/share/nginx/html/
COPY assets /usr/share/nginx/html/assets

EXPOSE 80

# nginx:alpine already starts nginx in the foreground
