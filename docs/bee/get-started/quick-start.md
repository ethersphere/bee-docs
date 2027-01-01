---
title: Quickstart
id: quick-start
description: Run a Bee full node that stores data for Swarm and can earn bandwidth incentives, and optionally stake xBZZ to compete for storage incentives.
---

By the end of this guide you will have a Bee full node running on Swarm.
A full node shares its disk space with the network, stores the chunks of its neighborhood and can earn bandwidth incentives.
Staking xBZZ is optional: it lets the node play the [redistribution game](../how-it-works/redistribution-game.md), where it can earn storage incentives.
To run another [node type](./node-types.md), use a different guide.
The [Develop Quickstart](../../develop/get-started/quickstart.md) sets up a light node.
[Swarm Desktop](../../desktop/install.md) starts an ultra-light node by default.

## Requirements

- A machine that meets the full node [requirements](./getting-started.md#requirements), including a Gnosis Chain RPC endpoint, and stays online.
- xDAI and xBZZ on Gnosis Chain to fund the node in step 3.
  [Fund your node](./fund-your-node.md#token-amounts-by-use-case) lists how much a full node needs, with and without staking.

## 1. Install Bee and swarm-cli

Install Bee with the shell script:

```bash
curl -s https://raw.githubusercontent.com/ethersphere/bee/master/install.sh | TAG=v2.8.5 bash
```

The [shell script install](../install/shell-script.md#run-shell-script) page covers other versions and `wget`.
To run Bee as a background service instead, use the [package manager install](../install/package-manager.md).

Install [swarm-cli](../../develop/reference/swarm-cli.md), the command line tool for Bee.
It needs [Node.js](https://nodejs.org/) 18 or later.

```bash
npm install --global @ethersphere/swarm-cli
```

## 2. Start a full node

```bash
bee start \
  --password YOUR_SECURE_PASSWORD \
  --node-mode full \
  --api-addr 127.0.0.1:1633 \
  --blockchain-rpc-endpoint https://xdai.fairdatasociety.org
```

The [node startup commands](../install/shell-script.md#node-startup-commands) explain each flag.
[RPC endpoint](./getting-started.md#rpc-endpoint) helps you choose the value for `--blockchain-rpc-endpoint`.

Bee starts and then waits for funds.
Its last log line shows the node's Gnosis Chain address:

```text
"level"="warning" "logger"="node/chequebook" "msg"="cannot continue until there is at least min xDAI (for Gas) available on address" "min_amount"="0.000250000002" "address"="0x003842B26B3dB292Cf84d5969E71c0d1e93F5578"
```

Leave Bee running and open a new terminal for the next steps.
If Bee stops before you fund it, start it again with the same command.

## 3. Fund the node and wait for it to sync

Send xDAI and xBZZ to the node's address on Gnosis Chain.
[Fund your node](./fund-your-node.md#getting-tokens) explains where to get both tokens.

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

Once funded, the node deploys its [chequebook contract](../how-it-works/bandwidth-incentives.md#chequebook-contract) and syncs postage stamp data from Gnosis Chain.
It then starts in full mode and syncs the chunks its neighborhood stores, which takes the longest.
[Initialize full node](../install/shell-script.md#initialize-full-node) shows the log lines for each stage.

Check the node's progress:

```bash
swarm-cli status
```

```text
Bee
API: http://localhost:1633 [OK]
Mode: full

Chainsync
Block: 49,734,155 / 49,734,164 (Δ 9)
Storage Price: 209,111 PLUR / chunk / block

Topology
Connected Peers: 128
Population: 3863
Depth: 10
...

Reserve
Pullsync rate: 0.00 chunks/s (0.00 MB/s)
Reserve size: 2,348,080 chunks (8.96 GB)
Reserve size within radius: 2,348,069 chunks (8.96 GB)
Reserve capacity doubling: 0 (1 neighbourhood)

Redistribution
...
Has sufficient funds: true
Fully synced: true
Frozen: false
...
```

The node has synced with Gnosis Chain when the `Chainsync` difference (`Δ`) is small and `Topology` lists connected peers.
It has synced its chunks when `Fully synced` under `Redistribution` is `true`.

## 4. Stake xBZZ (optional)

Staking deposits xBZZ in the staking contract, so the node can play the redistribution game.
The deposit is non-refundable.
Read [Staking](../operate/staking.md#staking-overview) before you stake: it gives the minimum deposit and the limited cases in which staked xBZZ can be withdrawn.

Stake 10 xBZZ:

```bash
swarm-cli stake deposit 10 --yes
```

`--yes` confirms that you accept the non-refundable deposit; without it, swarm-cli exits without staking.

Check the stake:

```bash
swarm-cli stake status
```

```text
Staked xBZZ: 10.0000000000000000
Withdrawable staked xBZZ: 0.0000000000000000
```

The node plays once it is fully synced, has enough xDAI for the game's transactions and is not frozen: the `Redistribution` fields in step 3.
[Check status](../operate/staking.md#check-status) explains each field.

## Next steps

- [Set target neighborhood](../configure/set-target-neighborhood.md) explains how Bee picks the node's neighborhood and how to choose it yourself.
- [Monitor your node](../operate/monitoring.md).
- [Back up](../operate/backups.md) the node's keys, password and data.
- [Cash out](../operate/cashing-out.md) the bandwidth incentives the node has earned.
- [Upgrade Bee](../operate/upgrade.md) when a new version comes out.
