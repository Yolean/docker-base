FROM --platform=$TARGETPLATFORM httpd:2.4.72-trixie@sha256:9cf7522cf82993ba13c53f0a81ff3b4fff5ae2a7e50daaa95421fbf13f8ec82f

RUN set -ex; \
  export DEBIAN_FRONTEND=noninteractive; \
  runDeps='gitweb libhttp-date-perl'; \
  buildDeps=''; \
  apt-get update && apt-get install -y $runDeps $buildDeps --no-install-recommends; \
  \
  rm -rf /var/lib/apt/lists; \
  rm -rf /var/log/dpkg.log /var/log/alternatives.log /var/log/apt /root/.gnupg

COPY httpd.conf conf/httpd.conf
COPY extra/* conf/extra/

VOLUME /srv/git

RUN echo 'nonroot:x:65532:65534:nonroot:/home/nonroot:/usr/sbin/nologin' >> /etc/passwd && \
  mkdir -p /home/nonroot && touch /home/nonroot/.bash_history && chown -R 65532:65534 /home/nonroot && \
  chown nonroot /usr/local/apache2/logs
USER nonroot:nogroup
