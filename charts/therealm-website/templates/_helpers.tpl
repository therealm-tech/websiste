{{/*
Chart name, overridable, truncated to the 63-character label limit.
*/}}
{{- define "therealm-website.name" -}}
{{- default .Chart.Name .Values.nameOverride | trunc 63 | trimSuffix "-" }}
{{- end }}

{{/*
Release-qualified base name for every object the chart renders.
*/}}
{{- define "therealm-website.fullname" -}}
{{- if .Values.fullnameOverride }}
{{- .Values.fullnameOverride | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- $name := default .Chart.Name .Values.nameOverride }}
{{- if contains $name .Release.Name }}
{{- .Release.Name | trunc 63 | trimSuffix "-" }}
{{- else }}
{{- printf "%s-%s" .Release.Name $name | trunc 63 | trimSuffix "-" }}
{{- end }}
{{- end }}
{{- end }}

{{- define "therealm-website.chart" -}}
{{- printf "%s-%s" .Chart.Name .Chart.Version | replace "+" "_" | trunc 63 | trimSuffix "-" }}
{{- end }}

{{- define "therealm-website.labels" -}}
helm.sh/chart: {{ include "therealm-website.chart" . }}
app.kubernetes.io/version: {{ .Chart.AppVersion | quote }}
app.kubernetes.io/managed-by: {{ .Release.Service }}
app.kubernetes.io/part-of: {{ include "therealm-website.name" . }}
{{- end }}

{{/*
Resolved values for the website component: the shared `global` defaults with
the component's own block merged over the top, so any global key can be
overridden per component without moving it out of `global`.
*/}}
{{- define "therealm-website.website.values" -}}
{{- toYaml (mergeOverwrite (deepCopy .Values.global) (deepCopy .Values.website)) -}}
{{- end }}

{{/*
Component-qualified name. The suffix is skipped when the release already ends
in it, so the common single-component install is not named `…-website-website`.
*/}}
{{- define "therealm-website.website.fullname" -}}
{{- $base := include "therealm-website.fullname" . -}}
{{- if hasSuffix "-website" $base -}}
{{- $base -}}
{{- else -}}
{{- printf "%s-website" $base | trunc 63 | trimSuffix "-" -}}
{{- end -}}
{{- end }}

{{- define "therealm-website.website.selectorLabels" -}}
app.kubernetes.io/name: {{ include "therealm-website.name" . }}
app.kubernetes.io/instance: {{ .Release.Name }}
app.kubernetes.io/component: website
{{- end }}

{{- define "therealm-website.website.labels" -}}
{{ include "therealm-website.labels" . }}
{{ include "therealm-website.website.selectorLabels" . }}
{{- end }}

{{- define "therealm-website.website.serviceAccountName" -}}
{{- $website := fromYaml (include "therealm-website.website.values" .) -}}
{{- if $website.serviceAccount.create -}}
{{- default (include "therealm-website.website.fullname" .) $website.serviceAccount.name -}}
{{- else -}}
{{- default "default" $website.serviceAccount.name -}}
{{- end -}}
{{- end }}

{{/*
Fully-qualified image reference. The tag falls back to the chart's appVersion
so a chart release pins the app release it was tested against.
*/}}
{{- define "therealm-website.website.image" -}}
{{- $website := fromYaml (include "therealm-website.website.values" .) -}}
{{- printf "%s/%s:%s" $website.image.registry $website.image.repository (default .Chart.AppVersion $website.image.tag) -}}
{{- end }}
