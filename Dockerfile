FROM node:22-bookworm-slim AS frontend-builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-bookworm-slim AS production
WORKDIR /app

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    PORT=8080 \
    APP_ENV=production \
    API_PROXY_TARGET=http://127.0.0.1:8000 \
    PLAYWRIGHT_BROWSERS_PATH=/ms-playwright

RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    python3-pip \
    python3-venv \
    ca-certificates \
    libatomic1 \
    && rm -rf /var/lib/apt/lists/*

COPY services/api/requirements.lock ./services/api/requirements.lock
RUN python3 -m pip install --break-system-packages --no-cache-dir \
    -r services/api/requirements.lock
RUN python3 -m playwright install --with-deps chromium

COPY --from=frontend-builder /app/.next ./.next
COPY --from=frontend-builder /app/node_modules ./node_modules
COPY --from=frontend-builder /app/public ./public
COPY --from=frontend-builder /app/package.json ./package.json
COPY --from=frontend-builder /app/next.config.ts ./next.config.ts
COPY services/api/ ./services/api/
COPY run_services.py ./run_services.py

RUN useradd --create-home --uid 10001 webable \
    && chown -R webable:webable /app /ms-playwright
USER webable

EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=60s --retries=3 \
    CMD node -e "fetch('http://127.0.0.1:8080/ready').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["python3", "run_services.py"]
