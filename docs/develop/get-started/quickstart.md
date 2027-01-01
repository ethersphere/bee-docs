---
title: Quickstart
id: quickstart
description: Run a Bee light node, fund it and buy your first postage stamp batch, ready to upload to Swarm.
---

By the end of this guide you will have a funded Bee light node and a postage stamp batch, the two things every upload to Swarm needs.
A light node is the smallest node type that can upload: [compare the node types](../../bee/get-started/node-types.md).

Already running a funded light node? Go to [step 4](#4-buy-a-postage-stamp-batch).

Other ways to get a node:

- [AI agent skills](./ai-agent-skills.md) take you through these steps inside Claude Code.
- [Swarm Desktop](../../desktop/install.md) runs a node inside a desktop app, without a terminal.
- Bee also installs with [Docker, a package manager or from source](../../bee/get-started/getting-started.md#installation-methods).

## Prerequisites

- Linux or macOS.
  On Windows, use [WSL](https://learn.microsoft.com/en-us/windows/wsl/install).
- [Node.js](https://nodejs.org/) 18 or later, for swarm-cli.
- xDAI and xBZZ on Gnosis Chain to fund the node in step 3.
  [Fund your node](../../bee/get-started/fund-your-node.md#token-amounts-by-use-case) lists how much a light node needs.

## 1. Install Bee and swarm-cli

Install Bee with the shell script:

```bash
curl -s https://raw.githubusercontent.com/ethersphere/bee/master/install.sh | TAG=v2.8.5 bash
```

The [shell script install](../../bee/install/shell-script.md#run-shell-script) page covers other versions and `wget`.

Install [swarm-cli](../reference/swarm-cli.md), the command line tool for Bee:

```bash
npm install --global @ethersphere/swarm-cli
```

## 2. Start the node

```bash
bee start \
  --password YOUR_SECURE_PASSWORD \
  --node-mode light \
  --swap-enable \
  --api-addr 127.0.0.1:1633 \
  --blockchain-rpc-endpoint https://xdai.fairdatasociety.org
```

The [node startup commands](../../bee/install/shell-script.md#node-startup-commands) explain each flag and show the commands for the other node types.

Bee starts and then waits for funds.
Its last log line shows the node's Gnosis Chain address:

```text
"level"="warning" "logger"="node/chequebook" "msg"="cannot continue until there is at least min xDAI (for Gas) available on address" "min_amount"="0.000250000002" "address"="0x003842B26B3dB292Cf84d5969E71c0d1e93F5578"
```

Leave Bee running and open a new terminal for the next steps.

## 3. Fund the node and wait for it to sync

Send xDAI and xBZZ to the node's address on Gnosis Chain.
[Fund your node](../../bee/get-started/fund-your-node.md#getting-tokens) explains where to get both tokens.

You can also print the address with swarm-cli:

```bash
swarm-cli addresses
```

```text
Node Addresses
-----------------------------------------------------------------------------------------------------------------------------------
Ethereum: 0x003842b26b3db292cf84d5969e71c0d1e93f5578
Overlay: fe38346dd89e4211c0e60195ee73e38d2c2ee2fe2b914b771d4ad503cfedbd3c
...
```

Send the funds to the `Ethereum` address.

Once funded, the node deploys its [chequebook contract](../../bee/how-it-works/bandwidth-incentives.md#chequebook-contract) and syncs with Gnosis Chain, which takes a few minutes.
Check its progress:

```bash
swarm-cli status
```

The node is ready when the `Chainsync` difference (`Δ`) is small and `Topology` lists connected peers:

```text
Bee
API: http://localhost:1633 [OK]
Mode: light

Chainsync
Block: 49,614,640 / 49,614,645 (Δ 5)
Storage Price: 212,998 PLUR / chunk / block

Topology
Connected Peers: 99
Population: 4336
Depth: 10
...
```

While the node is still syncing, `Topology` shows an error instead.

## 4. Buy a postage stamp batch

Every upload needs a postage stamp batch, which prepays storage for an amount of data and a length of time.
Buy a small batch:

```bash
swarm-cli stamp create --capacity 1MB --ttl 1d --label quickstart --yes
```

```text
You have provided the following parameters:
Capacity: 1.049 MB
TTL: 24 hours

Cost: 0.0964904468873216 xBZZ
Type: Immutable
- Creating postage batch. This may take up to 5 minutes.
Stamp ID: 443ec986bc0aa59ca29a60c8f986b6d6b0fdc51b8b29c86716a0d457798cad66
```

Save the stamp ID: every upload takes it.
The cost follows the current storage price, so yours will differ.

To buy a batch with bee-js or the API, size it for your data, or check its cost first, see [Buy a stamp batch](../store-data/buy-a-stamp-batch.md).

## 5. What to do with your stamp

- Build an app: [choose a tool](./choose-a-tool.md), such as bee-js.
- [Upload and download](../store-data/upload-and-download.md) files and directories.
- [Host a website](../websites/host-your-website.md).
- Publish content you can update at the same address with [feeds](../feeds/dynamic-content.md).
- Decide who can read your uploads with [access control](../store-data/access-control.md).
- Send messages between nodes with [PSS](../messaging/pss.md) or [GSOC](../messaging/gsoc.md).
- Keep your data on Swarm: [top up the batch](../store-data/buy-a-stamp-batch.md#top-up-your-batch) before it runs out.

## Common errors

| Error | What it means | Fix |
|---|---|---|
| `fetch failed` | swarm-cli can't reach the Bee API. | Check that Bee is running and serves its API at `http://localhost:1633`. |
| `You do not have enough BZZ to create this postage stamp.` | The node holds less xBZZ than the batch costs. | Send more xBZZ to the node, or buy a smaller or shorter batch. |

## How it works

- [Postage stamps](../how-it-works/postage-stamps.md): how depth and amount set a batch's capacity and lifetime.
- [Manifests](../how-it-works/manifests.md): how Bee maps the paths in an uploaded directory, such as `/images/logo.png`, to Swarm references.
- [Feeds](../how-it-works/feeds.md): how an owner address and a topic give content that changes one fixed address.
- [Access control](../how-it-works/access-control.md): how ACT encrypts uploads so only the grantees you choose can read them.
