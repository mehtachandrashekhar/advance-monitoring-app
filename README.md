# Advanced Monitoring App

Express app with Prometheus, Grafana, and Alertmanager, managed with Docker Compose.

## Run locally

```sh
docker compose up --build
```

The app is available at `http://localhost:4000`, Prometheus at `http://localhost:9090`, Grafana at `http://localhost:3000`, and Alertmanager at `http://localhost:9093`. The app health endpoint is `/health`; Prometheus scrapes `/metrics` through the Compose network.

## CI deployment setup

The workflow builds and pushes an image tagged with the commit SHA, then copies the Compose and monitoring configuration to a persistent Linux host over SSH and updates that host.

Configure these repository secrets:

- `DOCKERHUB_USERNAME`: Docker Hub account name.
- `DOCKERHUB_TOKEN`: Docker Hub access token with permission to push and pull the image.
- `DEPLOY_HOST`: hostname or IP address of the Docker host.
- `DEPLOY_USER`: SSH user with permission to run Docker Compose and write the deployment directory.
- `DEPLOY_SSH_PRIVATE_KEY`: private key for that SSH user.
- `DEPLOY_KNOWN_HOSTS`: verified `known_hosts` entry for the deployment host.

Configure these repository variables:

- `DOCKERHUB_IMAGE`: full image repository, for example `my-docker-id/advanced-monitoring-app`.
- `DEPLOY_PATH` (optional): deployment directory; defaults to `/opt/advanced-monitoring-app`. Create it for the deploy user before the first run.

The host needs Docker Engine and the Docker Compose plugin. The Docker Hub token is used on the host so it can pull private images.

## Alert notifications

The repository contains no SMTP address or credentials. Alertmanager currently accepts alerts without sending notifications. Before relying on notifications, configure a receiver in `alertmanager.yml`. Keep SMTP passwords in a host secret file and reference it with Alertmanager's `smtp_auth_password_file`; do not commit credentials or `.env` files.
