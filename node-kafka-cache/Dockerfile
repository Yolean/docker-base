FROM --platform=$TARGETPLATFORM yolean/node-kafka:root

ENV KAFKA_CACHE_VERSION=YoleanAgents/kafka-cache#f6d1d8f528d32deccf6c5d529a043473678ec9a6

RUN set -ex; \
  su node -c "npm install -g --only=prod --ignore-scripts kafka-cache@${KAFKA_CACHE_VERSION}"; \
  \
  node -e "console.log(require('kafka-cache'))";
