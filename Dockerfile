FROM nginx:alpine

RUN apk add --no-cache gettext
RUN rm -f /etc/nginx/conf.d/default.conf

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY entrypoint.sh /entrypoint.sh
COPY index.html /usr/share/nginx/html/
COPY styles.css /usr/share/nginx/html/
COPY app.js /usr/share/nginx/html/
COPY utils.js /usr/share/nginx/html/
COPY favicon.ico /usr/share/nginx/html/
COPY robots.txt /usr/share/nginx/html/
COPY manifest.json /usr/share/nginx/html/

EXPOSE 80
ENTRYPOINT ["/bin/sh", "/entrypoint.sh"]
