# syntax=docker/dockerfile:1
ARG VOLTO_VERSION=undefined
FROM plone/frontend-builder:${VOLTO_VERSION} AS builder

COPY --chown=node packages/volto-light-theme /app/packages/volto-light-theme
COPY --chown=node volto.config.js package.json mrs.developer.json .pnpmfile.cjs pnpm-workspace.yaml pnpm-lock.yaml /app/

RUN --mount=type=cache,id=pnpm,target=/app/.pnpm-store,uid=1000 <<EOT
     set -e
     # Keep pnpm from asking to recreate the image's node_modules, when the
     # project uses another pnpm version: there's no TTY here.
     export CI=true
     pnpm dlx mrs-developer missdev --no-config --fetch-https
     pnpm install --frozen-lockfile
     pnpm build:deps
     pnpm build
     # Remove devDependencies from node_modules/.pnpm before copying to runtime
     pnpm prune --prod
EOT

FROM plone/frontend-prod-config:${VOLTO_VERSION}

LABEL maintainer="Plone Foundation <collective@plone.org>" \
      org.label-schema.name="adfsdf-frontend" \
      org.label-schema.description="adfsdf frontend image." \
      org.label-schema.vendor="Plone Foundation"

COPY --from=builder /app/ /app/

# Store pnpm and its config dependencies in the image. Otherwise the container
# downloads them on every start, and can't start without access to npm.
RUN pnpm --filter @plone/volto exec true
