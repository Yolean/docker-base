FROM --platform=$TARGETPLATFORM yolean/node-kafka:root

# Must be re-pinned to the release commit on Yolean/kafka-cache before merge:
# YoleanAgents/kafka-cache is a private working copy that CI can't fetch
ENV KAFKA_CACHE_VERSION=YoleanAgents/kafka-cache#2b03c20d01c7ede629988a05b29b22fa54409772

RUN --mount=type=bind,source=verify.js,target=/tmp/verify-kafka-cache.js \
  set -ex; \
  su node -c "npm install -g --only=prod --ignore-scripts kafka-cache@${KAFKA_CACHE_VERSION}"; \
  \
  node /tmp/verify-kafka-cache.js;
