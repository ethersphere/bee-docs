---
title: Run a Gateway
id: run-a-gateway
description: Run a Bee node as a public HTTP gateway so anyone can access Swarm-hosted content from an ordinary web browser.
---

A Swarm gateway is an HTTP server that makes Swarm-hosted websites reachable from an ordinary web browser, without visitors needing to run their own Bee node. This guide shows how to run your Bee node as a public HTTP gateway.

This guide explains how to use the [swarm-gateway](https://github.com/ethersphere/swarm-gateway) tool to set up your node in gateway mode. Running your node in gateway mode exposes it publicly, allowing access through any typical browser or http API.

It is divided into several parts:

* Part 1 - Basic setup 
* Part 2 - Securing your gateway with TLS
* Part 3 - Optional features

## Part 1 — Running a Swarm Gateway (HTTP, minimal setup)

:::info
Historically, the main tool for running a Swarm HTTP gateway was [gateway-proxy](https://github.com/ethersphere/gateway-proxy), however it is planned to be deprecated in favor of [swarm-gateway](https://github.com/ethersphere/swarm-gateway).

At the time of writing, `gateway-proxy` still contains some features that are not yet implemented in `swarm-gateway` - unless you have a specific need for these features however, `swarm-gateway` is strongly recommended.
:::

This guide describes how to run a Swarm HTTP gateway using `swarm-gateway` and Bee with a minimal configuration.

At the end of this section, the gateway will be reachable at:

```text
http://your-domain.example
```

Swarm content will be accessible at:

```text
http://your-domain.example/bzz/<reference>/
```

:::warning Security notice
This setup uses plain HTTP.

Traffic is not encrypted and any `Authorization` headers can be observed by intermediaries on the network path. This configuration is not suitable for production use.

The purpose of this section is to verify that the gateway is working. HTTPS is added in a later part of the guide.
:::

The guide in this section:

* Runs `swarm-gateway` using Docker
* Connects it to an existing Bee node
* Exposes it publicly over HTTP

:::danger
This part of the guide does not cover setting up TLS, so your gateway will be accessible through plain HTTP, not HTTPS, making it highly insecure. It should not be exposed publicly without first setting up TLS, which is covered in the next section.
:::

### Prerequisites


* A VPS with:
  * A public IP address 
  * Port **80** open
* Docker 
* A domain for hosting your gateway publicly
* A running Bee node in Docker
* A valid stamp batch

### 1. Configure DNS for your domain

Create an A record in your DNS provider pointing your domain to your server's IP address:

```text
your-domain.example -> <your-server-ip>
```

After DNS propagation, verify that the domain resolves to your server (this may take some time, to verify more quickly, try pinging from a different machine or VPS):

```bash
ping your-domain.example
```

### 2. Create a Docker network

The gateway container must be able to communicate with your Bee node, for this, both containers must be on the same Docker network.

Create a network and attach the Bee container to it:

```bash
docker network create swarm-net
docker network connect swarm-net bee-1
```

Verify:

```bash
docker network inspect swarm-net
```

The output should list `bee-1` as an attached container.

### 3. Pull the gateway image

```bash
docker pull ethersphere/swarm-gateway:0.1.6
```

### 4. Run the gateway

Start the gateway container:

```bash
docker run -d --restart unless-stopped \
  --name swarm-gateway \
  --network swarm-net \
  -p 80:3000 \
  -e HOSTNAME="your-domain.example" \
  -e BEE_API_URL="http://bee-1:1633" \
  -e DATABASE_CONFIG="{}" \
  ethersphere/swarm-gateway:0.1.6
```

In this configuration, database-backed features such as subdomain rewrites and moderation are not configured.

### 5. Verify operation

From your local machine (not the server on your VPS):

```bash
curl http://your-domain.example/health
```

Expected output:

```text
OK
```

### 6. Test with existing content

To confirm the gateway is correctly serving content from Swarm, request a reference that is already on the network. The following hash points to a small JSON file:

```text
http://your-domain.example/bzz/f3f5e25c90824876c2468b9bdf0d842cd05dc5f0974681789b9729bc155c4f65/
```

Expected output:

```json
{
  "octalmage.com": "bzz://45f0f1e13b70e2919e59fdc5bcf3a99bcbe19dc1be6ebdebe3f89794b77c19ab/",
  "o8.is": "bzz://4cd43b1c0ebc257f79cc45ebd9774e1251e34f08026325c78ef2ca46972935cc/",
  "dist.o8.is": "bzz://0890110b61109aee2b6f0d071cedce584868bb29dcb7e41b1c0388d6cf775ace/"
}
```

If the JSON is returned, your gateway is correctly fetching and serving content from Swarm. To serve your own content, upload a file or website through your Bee node (see the [Upload and Download](/docs/develop/store-data/upload-and-download) and [Host a Webpage](/docs/develop/websites/host-your-website) guides) and use the resulting reference in place of the one above.

### 7. Optional: restrict uploads using authentication

By default, the gateway allows anyone to upload content using your Bee node.

To restrict uploads, set:

* `AUTH_SECRET` — a long random string
* `SOFT_AUTH=true` — only require authentication for POST requests

Example (add these lines to the `docker run` command):

```bash
-e AUTH_SECRET="replace-with-a-long-random-secret" \
-e SOFT_AUTH="true" \
```

A minimal gateway setup consists of:

* A working Swarm HTTP gateway
* Connected to your Bee node
* Exposing content publicly over `/bzz/<reference>`

The setup is intentionally minimal and suitable for testing and development, however without TLS, it is not secure and should never be used in production or publicly exposed. 

The next section explains how to enable TLS so that your gateway can be securely accessed through HTTPS.


## Part 2 — Securing your gateway with TLS (HTTPS)

This section explains how to secure your gateway using **TLS (HTTPS)** with **Caddy**.

Caddy is used here as a front-facing web server that automatically manages TLS certificates and forwards traffic to `swarm-gateway`.

In this setup:

* Caddy is responsible only for HTTPS and certificate management
* `swarm-gateway` continues to act as the application gateway and reverse proxy for Bee

At the end of this section, your gateway will be reachable at:

```text
https://your-domain.example
```

And all HTTP traffic will be automatically redirected to HTTPS.

### Prerequisites

In addition to the prerequisites from Part 1:

* Your domain must already point to your VPS IP address
* Ports **80** and **443** must be open on your VPS firewall


### 1. Reconfigure the gateway to not expose port 80

Caddy will become the public entry point, so `swarm-gateway` should no longer be exposed directly.

Stop and remove the existing container:

```bash
docker stop swarm-gateway
docker rm swarm-gateway
```

Recreate it **without** publishing port 80.
Caddy will forward all public requests to the gateway, including uploads.
If you [restricted uploads](#7-optional-restrict-uploads-using-authentication) in Part 1, add the `AUTH_SECRET` and `SOFT_AUTH` lines to this command too, because the new container doesn't keep the old one's settings.

```bash
docker run -d --restart unless-stopped \
  --name swarm-gateway \
  --network swarm-net \
  -e HOSTNAME="your-domain.example" \
  -e BEE_API_URL="http://bee-1:1633" \
  -e DATABASE_CONFIG="{}" \
  ethersphere/swarm-gateway:0.1.6
```

The gateway is now only accessible from within the Docker network.


### 2. Create a Caddy configuration

Create a directory for the Caddy configuration:

```bash
mkdir -p ~/caddy
cd ~/caddy
```

Create a file named `Caddyfile`:

```bash
nano Caddyfile
```

Add the following configuration (replace the domain):

```caddy
your-domain.example {
  reverse_proxy swarm-gateway:3000
}
```

### 3. Run Caddy

Start Caddy in Docker and attach it to the same Docker network:

```bash
docker run -d --restart unless-stopped \
  --name caddy \
  --network swarm-net \
  -p 80:80 \
  -p 443:443 \
  -v $HOME/caddy/Caddyfile:/etc/caddy/Caddyfile \
  -v caddy_data:/data \
  -v caddy_config:/config \
  caddy:2
```

Caddy will automatically:

* Obtain a TLS certificate for your domain
* Renew it before it expires
* Redirect all HTTP traffic to HTTPS


### 4. Verify operation

From your local machine:

```bash
curl https://your-domain.example/health
```

Expected output:

```text
OK
```

You can also verify that HTTP is redirected to HTTPS:

```bash
curl -I http://your-domain.example/health
```

## Part 3 — Optional features

`swarm-gateway` can do more than this guide sets up.
It can require the auth secret for every request, making the gateway private, apply content moderation rules from a database, and buy or top up postage stamp batches for uploads by itself.
The [swarm-gateway README](https://github.com/ethersphere/swarm-gateway#environment-variables) lists the environment variables to use for each feature.
