# Kubernetes deployment — `math.local`

Plain manifests to run BC Math Studio on your cluster. **No secrets live in these
files** — the app needs none (zero server state, zero accounts, zero student data).

## Apply

```bash
kubectl apply -k deploy/kubernetes
# or individually:
kubectl apply -f deploy/kubernetes/namespace.yaml
kubectl apply -f deploy/kubernetes/{deployment,service,ingress}.yaml
```

## Endpoint

The Ingress serves the app at **http://math.local**. Make the name resolve:

- Pi-hole / local DNS: add `math.local → 10.0.0.100` (any k3s node IP — Traefik
  LoadBalancer addresses are announced on all nodes)
- or per-machine `/etc/hosts`: `10.0.0.100  math.local`

The IngressClass targets k3s' bundled **Traefik**; on a cluster with a different
default, edit `ingress.yaml`.

## Private GHCR package?

If you set the `ghcr.io/paulushcgcj/bc-math` package to **private**, create a pull
secret yourself — never commit it:

```bash
kubectl -n bc-math create secret docker-registry ghcr-pull \
  --docker-server=ghcr.io \
  --docker-username=<github-user> \
  --docker-password=<classic-pat-with-read:packages>
```

then uncomment `imagePullSecrets` in `deployment.yaml`. A **public** package needs
nothing here.

## Pinning the image

`deployment.yaml` uses `:latest` for convenience. The Docker workflow also publishes
`sha-<commit>` and semver tags — prefer pinning one of those in a long-lived cluster.
