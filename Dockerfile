# BC Math Studio — static app container.
# The app is pure ES modules + a compiled Tailwind artifact; nginx serves it as-is.
# The prototype/ folder is copied to the document root so the app lives at `/`
# (all asset URLs are relative — see README "Layout").
FROM nginx:stable-alpine

COPY prototype/ /usr/share/nginx/html/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO /dev/null http://127.0.0.1/ || exit 1
