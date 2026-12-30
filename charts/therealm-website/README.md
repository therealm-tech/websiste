# therealm-website

The THEREALM marketing site — a static SPA served by nginx

![Version: 0.2.0](https://img.shields.io/badge/Version-0.2.0-informational?style=flat-square) ![Type: application](https://img.shields.io/badge/Type-application-informational?style=flat-square) ![AppVersion: 0.2.0](https://img.shields.io/badge/AppVersion-0.2.0-informational?style=flat-square)

Part of the [therealm-tech/websiste](../../README.md) repository. The image
this chart deploys is built there; see the root
[README](../../README.md#configuration) for its runtime contract and
[ARCHITECTURE.md](../../ARCHITECTURE.md) for why it looks the way it does.

## Install

The chart is published as an OCI artifact:

```sh
helm install therealm-website oci://ghcr.io/therealm-tech/charts/therealm-website \
  --version 0.2.0 \
  --namespace therealm --create-namespace \
  --set ingress.enabled=true \
  --set ingress.className=nginx \
  --set 'ingress.hosts[0].host=therealm.tech' \
  --set 'ingress.hosts[0].paths[0].path=/' \
  --set 'ingress.hosts[0].paths[0].pathType=Prefix'
```

Install from a local checkout instead:

```sh
helm install therealm-website charts/therealm-website --namespace therealm --create-namespace
```

Render without installing, to inspect what would be applied:

```sh
helm template therealm-website charts/therealm-website
```

## Notes

`website.image.tag` defaults to the chart's `appVersion`, so a chart release
pins the application release it was tested against. Override it to deploy a
different build:

```sh
helm upgrade therealm-website oci://ghcr.io/therealm-tech/charts/therealm-website \
  --set website.image.tag=1.4.0
```

Values under `global` apply to every component. Repeating one inside a
component's block overrides it there without moving it out of `global`.

The chart creates only the `Ingress`, never the controller or the
`IngressClass` — those are cluster infrastructure owned outside this chart.

## Values

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| global | object | `{"affinity":{},"extraEnv":[],"extraPodAnnotations":{},"extraPodLabels":{},"extraVolumeMounts":[],"extraVolumes":[],"image":{"pullPolicy":"IfNotPresent","registry":"ghcr.io"},"imagePullSecrets":[],"nodeSelector":{},"podSecurityContext":{"fsGroup":65532,"runAsGroup":65532,"runAsNonRoot":true,"runAsUser":65532,"seccompProfile":{"type":"RuntimeDefault"}},"resources":{"limits":{"ephemeral-storage":"256Mi","memory":"128Mi"},"requests":{"cpu":"10m","ephemeral-storage":"64Mi","memory":"32Mi"}},"revisionHistoryLimit":3,"securityContext":{"allowPrivilegeEscalation":false,"capabilities":{"drop":["ALL"]},"readOnlyRootFilesystem":true},"tolerations":[],"topologySpreadConstraints":[]}` | Values shared by every component. Each key here can be overridden inside a component's own block, which takes precedence. |
| global.imagePullSecrets | list | `[]` | Secrets used to pull the images. Each entry is `{name: <secret>}`. |
| global.image.registry | string | `"ghcr.io"` | Registry every image is pulled from. |
| global.image.pullPolicy | string | `"IfNotPresent"` | Image pull policy. |
| global.revisionHistoryLimit | int | `3` | Number of old ReplicaSets a workload keeps for rollback. Kubernetes defaults to 10, which piles up stale objects nobody rolls back to. |
| global.podSecurityContext | object | `{"fsGroup":65532,"runAsGroup":65532,"runAsNonRoot":true,"runAsUser":65532,"seccompProfile":{"type":"RuntimeDefault"}}` | Pod-level security context. Restricted Pod Security Standards profile; the UID matches the `USER` baked into the image. |
| global.podSecurityContext.runAsNonRoot | bool | `true` | Refuse to start if the image would run as root. |
| global.podSecurityContext.runAsUser | int | `65532` | UID the containers run as. Must be > 10000 and match the image. |
| global.podSecurityContext.runAsGroup | int | `65532` | GID the containers run as. |
| global.podSecurityContext.fsGroup | int | `65532` | Group applied to mounted volumes. |
| global.podSecurityContext.seccompProfile.type | string | `"RuntimeDefault"` | Seccomp profile applied to every container. |
| global.securityContext | object | `{"allowPrivilegeEscalation":false,"capabilities":{"drop":["ALL"]},"readOnlyRootFilesystem":true}` | Container-level security context. |
| global.securityContext.allowPrivilegeEscalation | bool | `false` | Forbid a process from gaining more privileges than its parent. |
| global.securityContext.readOnlyRootFilesystem | bool | `true` | Mount the root filesystem read-only. The image writes only to `/tmp`. |
| global.securityContext.capabilities.drop | list | `["ALL"]` | Linux capabilities dropped from every container. |
| global.resources | object | `{"limits":{"ephemeral-storage":"256Mi","memory":"128Mi"},"requests":{"cpu":"10m","ephemeral-storage":"64Mi","memory":"32Mi"}}` | Compute resources. CPU is deliberately left unlimited: it is compressible, and a CPU limit only buys throttling. |
| global.resources.requests.cpu | string | `"10m"` | CPU request. |
| global.resources.requests.memory | string | `"32Mi"` | Memory request. |
| global.resources.requests.ephemeral-storage | string | `"64Mi"` | Ephemeral storage request. |
| global.resources.limits.memory | string | `"128Mi"` | Memory limit. |
| global.resources.limits.ephemeral-storage | string | `"256Mi"` | Ephemeral storage limit. |
| global.nodeSelector | object | `{}` | Node labels a pod must match to be scheduled. |
| global.tolerations | list | `[]` | Taints a pod tolerates. |
| global.affinity | object | `{}` | Affinity and anti-affinity rules. |
| global.topologySpreadConstraints | list | `[]` | Constraints spreading pods across failure domains. |
| global.extraEnv | list | `[]` | Extra environment variables injected into every container. |
| global.extraVolumes | list | `[]` | Extra volumes added to every pod. |
| global.extraVolumeMounts | list | `[]` | Extra volume mounts added to every container. |
| global.extraPodLabels | object | `{}` | Extra labels merged into every pod template. |
| global.extraPodAnnotations | object | `{}` | Extra annotations merged into every pod template. |
| website | object | `{"containerPort":8080,"healthPath":"/healthz","image":{"repository":"therealm-tech/websiste","tag":null},"livenessProbe":{"failureThreshold":3,"initialDelaySeconds":5,"periodSeconds":10,"timeoutSeconds":3},"podDisruptionBudget":{"enabled":true,"maxUnavailable":1,"minAvailable":null},"readinessProbe":{"failureThreshold":3,"initialDelaySeconds":2,"periodSeconds":5,"timeoutSeconds":3},"replicaCount":2,"service":{"annotations":{},"port":80,"type":"ClusterIP"},"serviceAccount":{"annotations":{},"create":true,"name":null},"tmpVolume":{"sizeLimit":"256Mi"}}` | The website itself: nginx serving the pre-built static bundle. Any `global` key repeated here overrides the shared default for this component. |
| website.replicaCount | int | `2` | Number of replicas. |
| website.image.repository | string | `"therealm-tech/websiste"` | Image repository, appended to `global.image.registry`. |
| website.image.tag | string | `nil` | Image tag. Unset → `.Chart.AppVersion`. |
| website.serviceAccount.create | bool | `true` | Create a dedicated ServiceAccount for this component. |
| website.serviceAccount.name | string | `nil` | Name of the ServiceAccount. Unset → generated from the release. |
| website.serviceAccount.annotations | object | `{}` | Annotations added to the ServiceAccount. |
| website.service.type | string | `"ClusterIP"` | Service type. |
| website.service.port | int | `80` | Port the Service listens on. |
| website.service.annotations | object | `{}` | Annotations added to the Service. |
| website.containerPort | int | `8080` | Port nginx listens on inside the container. Baked into the image; change it only alongside `docker/nginx.conf`. |
| website.healthPath | string | `"/healthz"` | Path answering the health probes. Served by nginx itself, so it reports on the server process rather than on the content. |
| website.livenessProbe | object | `{"failureThreshold":3,"initialDelaySeconds":5,"periodSeconds":10,"timeoutSeconds":3}` | Liveness probe. Restarts the container when nginx stops answering. |
| website.livenessProbe.initialDelaySeconds | int | `5` | Seconds before the first probe. |
| website.livenessProbe.periodSeconds | int | `10` | Seconds between probes. |
| website.livenessProbe.timeoutSeconds | int | `3` | Seconds before a probe times out. |
| website.livenessProbe.failureThreshold | int | `3` | Consecutive failures before the container is restarted. |
| website.readinessProbe | object | `{"failureThreshold":3,"initialDelaySeconds":2,"periodSeconds":5,"timeoutSeconds":3}` | Readiness probe. Removes the pod from the Service while it cannot serve. |
| website.readinessProbe.initialDelaySeconds | int | `2` | Seconds before the first probe. |
| website.readinessProbe.periodSeconds | int | `5` | Seconds between probes. |
| website.readinessProbe.timeoutSeconds | int | `3` | Seconds before a probe times out. |
| website.readinessProbe.failureThreshold | int | `3` | Consecutive failures before the pod is taken out of service. |
| website.tmpVolume | object | `{"sizeLimit":"256Mi"}` | Writable scratch space for nginx. The root filesystem is read-only, and nginx needs somewhere for its pid file and request buffers. |
| website.tmpVolume.sizeLimit | string | `"256Mi"` | Upper bound on the emptyDir, kept at or below the ephemeral-storage limit. |
| website.podDisruptionBudget.enabled | bool | `true` | Create a PodDisruptionBudget so a node drain cannot take every replica. |
| website.podDisruptionBudget.minAvailable | string | `nil` | Minimum available pods during a voluntary disruption. Mutually exclusive with `maxUnavailable`. |
| website.podDisruptionBudget.maxUnavailable | string | `1` | Maximum unavailable pods during a voluntary disruption. |
| ingress | object | `{"annotations":{},"className":null,"enabled":false,"hosts":[],"tls":[]}` | Routing. The chart creates only the Ingress; the controller behind it is cluster infrastructure owned elsewhere. |
| ingress.enabled | bool | `false` | Create an Ingress. |
| ingress.className | string | `nil` | IngressClass routing this Ingress. |
| ingress.annotations | object | `{}` | Annotations added to the Ingress. |
| ingress.hosts | list | `[]` | Hosts and their paths. Each entry is `{host: <fqdn>, paths: [{path: /, pathType: Prefix}]}`. |
| ingress.tls | list | `[]` | TLS configuration. Each entry is `{secretName: <secret>, hosts: [<fqdn>]}`. |
