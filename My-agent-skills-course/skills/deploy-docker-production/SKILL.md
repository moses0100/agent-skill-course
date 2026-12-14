---
name: deploy-docker-production
description: >
  Use this skill when building, running, updating, or rolling back the
  production Docker container for this Next.js project. Triggers on: "deploy
  with Docker", "build the Docker image", "run the production container",
  "deploy ขึ้น production", "build docker", "รัน container", "rollback", or when
  the Docker build or container fails. Covers image and container naming,
  the production env file, safety checks, verification, and rollback.
compatibility: Docker, MySQL or MariaDB
---

# Deploy Docker Production

Build the project's `Dockerfile` into a versioned image and run it as one container on the Docker host that the current `docker` context points to.

This skill does not push images to a registry, change the database schema, or set up HTTPS.

## Resolve Inputs

Resolve these values in order, then show them to the user before building. In the commands below, replace each `<NAME>` with its value.

1. Read `name` from `package.json` and use it as `PROJECT_NAME`.
2. If the user provides an image name, use it as `IMAGE_NAME`.
3. Otherwise, default to `IMAGE_NAME=PROJECT_NAME`.
4. If the user provides a version, use it as `IMAGE_VERSION`.
5. Otherwise, default to `IMAGE_VERSION=1.0.0`.
6. Set `IMAGE_TAG` to `IMAGE_NAME:IMAGE_VERSION`.
7. If the user provides a container name, use it as `CONTAINER_NAME`.
8. Otherwise, default to `CONTAINER_NAME=PROJECT_NAME`.
9. If the user provides an env file, use it as `ENV_FILE`.
10. Otherwise, default to `.env.production`.
11. If the user provides ports, use them.
12. Otherwise, default to `HOST_PORT=4000` and `CONTAINER_PORT=3000`.

Example:

```text
package.json name: nextjs-skill-app-workshop

PROJECT_NAME=nextjs-skill-app-workshop
IMAGE_NAME=nextjs-skill-app-workshop
IMAGE_VERSION=1.0.0
IMAGE_TAG=nextjs-skill-app-workshop:1.0.0
CONTAINER_NAME=nextjs-skill-app-workshop
ENV_FILE=.env.production
HOST_PORT=4000
CONTAINER_PORT=3000
```

## Safety Rules

Before running any build or run command:

1. Confirm the current working directory is the project root.
2. Confirm `Dockerfile` exists.
3. Confirm the env file exists.
4. Confirm Docker is installed and running.
5. Check whether the requested image tag already exists locally.
6. Check whether the requested container name already exists.
7. Never print secrets from the env file.

Step 1 has the commands for these checks. At all times:

- Never print env file values, including through `docker inspect` or `docker exec ... env`. Check variable names only
- Never pass secrets with `--build-arg` or write them in the `Dockerfile`
- Never commit `.env.production`
- Never overwrite an existing image tag without asking. Suggest a new version instead
- Never stop, rename, or remove an existing container without asking
- Never run `docker system prune`, `docker volume rm`, `prisma db push`, or `prisma migrate` as part of a deploy
- Never stop another program to free a port. Ask for a different `HOST_PORT`

## Step 1: Check Before Building

Run from the project root. Stop and report if a check fails.

1. `Dockerfile`, `package.json`, and `package-lock.json` exist
2. `next.config.ts` has `output: "standalone"`
3. Docker is running, and the context is the intended host:

   ```bash
   docker context show
   docker info --format "{{.ServerVersion}}"
   ```

4. The env file exists, is ignored by Git, and has all the required names:

   ```bash
   git check-ignore <ENV_FILE>
   grep -oE "^[A-Z_]+=" <ENV_FILE>
   ```

5. The image tag, container name, and host port are free:

   ```bash
   docker images <IMAGE_NAME>
   docker ps -a --format "table {{.Names}}\t{{.Image}}\t{{.Status}}\t{{.Ports}}"
   ```

### Env file

If the file is missing, ask the user to create it. Do not copy `.env` as is, because Docker reads this file differently from `dotenv`:

- No quotes around values. Docker keeps them as part of the value
- No comments after a value on the same line

```text
DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DATABASE
BETTER_AUTH_SECRET=<random value>
BETTER_AUTH_URL=http://localhost:4000
```

- `DATABASE_URL`: inside a container, `localhost` is the container itself. For a database on the Docker host, use `host.docker.internal`
- `BETTER_AUTH_SECRET`: generate a separate value for production. Changing it later signs users out
- `BETTER_AUTH_URL`: the URL users open in the browser. Use the host port, not the container port

## Step 2: Build

```bash
docker build -t <IMAGE_TAG> .
```

`DATABASE_URL` in the `Dockerfile` build command is a placeholder, needed because `src/lib/prisma.ts` creates its adapter on import. Do not replace it with a real one.

Better Auth prints messages about the default secret and missing base URL during the build. These are expected, because the real values are only supplied at runtime. They are a real problem if they appear in the container logs.

If the build fails, stop. Leave the running container untouched.

## Step 3: Run

If `CONTAINER_NAME` already exists, confirm the short downtime with the user, then keep the old container for rollback:

```bash
docker stop <CONTAINER_NAME>
docker rename <CONTAINER_NAME> <CONTAINER_NAME>-previous
```

If `<CONTAINER_NAME>-previous` already exists, ask before removing it.

Start the new container:

```bash
docker run -d --name <CONTAINER_NAME> --restart unless-stopped --env-file <ENV_FILE> -p <HOST_PORT>:<CONTAINER_PORT> <IMAGE_TAG>
```

- `-p` exposes the port on every network interface. For local testing or behind a reverse proxy on the same host, use `-p 127.0.0.1:<HOST_PORT>:<CONTAINER_PORT>`
- On Linux, add `--add-host=host.docker.internal:host-gateway` if `DATABASE_URL` uses `host.docker.internal`

## Step 4: Verify

```bash
docker ps --filter "name=<CONTAINER_NAME>"
docker logs --tail 50 <CONTAINER_NAME>
curl -s -o page.tmp -w "%{http_code}" http://localhost:<HOST_PORT>/login
curl -s -o page.tmp -w "%{http_code}" http://localhost:<HOST_PORT>/product
```

In PowerShell, use `curl.exe`. Delete `page.tmp` afterwards.

- `/login` checks that the app is serving pages
- `/product` checks the database. It streams its content, so it can return 200 even when the query fails. Confirm that product names are in the page and the logs have no Prisma error

Report success only when the container stays up, both pages return 200, and products are shown.

## Rollback

If verification fails, show the relevant logs. With the user's approval, restore the previous container:

```bash
docker rm -f <CONTAINER_NAME>
docker rename <CONTAINER_NAME>-previous <CONTAINER_NAME>
docker start <CONTAINER_NAME>
```

After a successful deploy, keep the previous container until the user agrees to remove it.

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| `/app/.next/standalone` not found | `output: "standalone"` is missing from `next.config.ts` |
| `reading 'prepareCacheLength'` | `DATABASE_URL` is missing, at build time or in the env file |
| Pool timeout or `ECONNREFUSED` | `DATABASE_URL` uses `localhost`, or the database is not reachable from the container |
| Invalid URL or access denied | Quotes around `DATABASE_URL`, or special characters in the password are not URL-encoded |
| Login fails with an invalid origin error | `BETTER_AUTH_URL` does not match the URL in the browser |
| `port is already allocated` | Another program uses `HOST_PORT`. Choose another and update `BETTER_AUTH_URL` |

## Report

Finish with the image tag, container name, URL, verification results, and whether a previous container is available for rollback.
