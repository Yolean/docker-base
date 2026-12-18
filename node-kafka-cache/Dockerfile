FROM --platform=$TARGETPLATFORM yolean/node-kafka:root

# Yolean/kafka-cache#44 (kafka-client-auth), not yet released
ENV KAFKA_CACHE_VERSION=Yolean/kafka-cache#2b03c20d01c7ede629988a05b29b22fa54409772

RUN --mount=type=bind,source=verify.js,target=/tmp/verify-kafka-cache.js \
  set -ex; \
  su node -c "npm install -g --only=prod --ignore-scripts kafka-cache@${KAFKA_CACHE_VERSION}"; \
  \
  node /tmp/verify-kafka-cache.js;
