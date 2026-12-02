FROM node:22.22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
RUN printf '%s\n' \
  'server {' \
  '  listen 7002;' \
  '  root /usr/share/nginx/html;' \
  '  location = /healthz {' \
  '    access_log off;' \
  '    default_type text/plain;' \
  '    return 200 ok;' \
  '  }' \
  '  location /step-up {' \
  '    try_files $uri $uri/ /step-up/index.html;' \
  '  }' \
  '}' > /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html/step-up
EXPOSE 7002
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:7002/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
