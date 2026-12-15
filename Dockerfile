# BC Math Studio — static app container.
# The app is pure ES modules + a compiled Tailwind artifact; nginx serves it as-is.
# The prototype/ folder is copied to the document root so the app lives at `/`
# (all asset URLs are relative — see README "Layout").
# unprivileged = non-root (uid 101) on port 8080, so it satisfies hardened
# k8s securityContexts (capabilities drop ALL) without exemptions.
FROM nginxinc/nginx-unprivileged:1.29-alpine

COPY --chown=101:101 prototype/ /usr/share/nginx/html/

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO /dev/null http://127.0.0.1:8080/ || exit 1
