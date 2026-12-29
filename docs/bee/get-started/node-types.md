---
title: Node Types
id: node-types
description: Compares full light and ultra-light node types with their features requirements and configuration for different use cases.
---


import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Bee nodes can operate in three different modes depending on the user's needs, ranging from full-featured nodes that contribute storage to the network and earn incentives to simpler modes that only download and upload data. 
This guide outlines the three primary node types — **_Full_**, **_Light_**, and **_Ultra-Light_** — along with their configurations, capabilities, and limitations.

All three modes can run on ordinary consumer computers, without requiring any extraordinary hardware.
What differs between them is the feature set, how much disk space and bandwidth the node uses, and whether it needs a blockchain connection and funds.

Choosing the right node type depends on your goals, whether it's participating in the Swarm network as a storage provider, developing applications that use Swarm's decentralized storage and messaging, or simply exploring the technology with minimal setup.


## What are the Bee node types? {#node-types-overview}

Bee can operate in different modes, each tailored to specific use cases:

| Feature                                                                 | Full Node | Light Node | Ultra-Light Node |
| ----------------------------------------------------------------------- | --------- | ---------- | ---------------- |
| Free tier [downloads](../../develop/store-data/upload-and-download.md)                                                     | ✅        | ✅         | ✅               |
| [Uploading](../../develop/store-data/upload-and-download.md) (Can purchase [postage stamp batches](../../develop/store-data/buy-a-stamp-batch.md))                          | ✅        | ✅         | ❌               |
| Can exceed free tier downloads                                          | ✅        | ✅         | ❌               |
| Storage sharing                                                         | ✅        | ❌         | ❌               |
| [Storage incentives](../operate/staking.md)               | ✅        | ❌         | ❌               |
| [Bandwidth incentives](../how-it-works/bandwidth-incentives.md) | ✅        | ❌         | ❌               |
| [PSS messaging](../../develop/messaging/pss.md)                   | ✅        | ❌         | ❌               |


## What is a full node? {#full-node}

Full nodes are the most feature-rich nodes in the Swarm network. 
They provide full upload and download capabilities, store and serve data, and participate in storage and bandwidth incentives. 
A full node uses more disk space and bandwidth than the lighter modes and needs a funded blockchain connection, but its CPU and memory requirements stay low enough for everyday consumer hardware.

Full nodes are ideal for users who want to contribute to the Swarm network and earn incentives, as well as developers who require access to all Bee features including messaging features such as PSS and GSOC.


### Full node specifications

A full node does not need powerful hardware.
The requirements below are met by most laptops and desktops, and even single-board computers such as a [Raspberry Pi](https://en.wikipedia.org/wiki/Raspberry_Pi) with an attached SSD.
Disk space and sustained bandwidth are the main differences from the lighter node types:

- **Processor**: Recent 2 GHz dual-core (2+ cores). 4-cores is comfortable if you intend to take part in the redistribution game.
- **RAM**: 500 MB. 
- **Storage**: 20~30 GB SSD, ideally NVMe (HDD not recommended).
- **Internet**: High-speed and stable connection.

:::info
Staking means taking part in the redistribution game, which raises CPU demand and disk I/O. 
This calls for more than 2 processor cores and SSD storage rather than an HDD.

Before staking, test your setup using [the `/rchash` endpoint](../operate/bee-api.md#rchash) to confirm your node can complete a sample in time.
:::

A full node must also be connected to Gnosis Chain and hold enough funds to cover its on-chain operations:

- **RPC endpoint**: A connection to Gnosis Chain (see [setting the blockchain RPC endpoint](../configure/configuration.md#setting-blockchain-rpc-endpoint)).
- **xDAI**: Minimum 0.1 xDAI for Gnosis Chain gas fees.
- **(optional) xBZZ for staking**: 10 xBZZ, required only to participate in [storage incentives](../operate/staking.md).

### Full node configuration

To run Bee as a full node, set:

- `node-mode: full`, which also turns on SWAP, the chequebook, and storage incentives
- `blockchain-rpc-endpoint` to a valid Gnosis Chain RPC URL

See [How to Set Node Type](../configure/configuration.md#how-to-set-node-type) for the options each mode turns on and for what happens to a configuration without `node-mode`.

**Key characteristics:**

- Can upload and download data.
- Can purchase and manage postage stamp batches in order to pay for uploading data.
- Can share disk space with the network and store chunks from Swarm uploaders.
- Can participate in the storage incentives system by sharing disk space for a chance to earn xBZZ.
- Can participate in the bandwidth incentives system and earn xBZZ by forwarding chunks for other nodes.
- Requires a Gnosis Chain RPC endpoint for blockchain connectivity.
- Supports full PSS messaging and GSOC.


## What is a light node? {#light-node}

Light nodes provide a balance between functionality and resource efficiency. They can upload and download data but do not participate in chunk forwarding or storage for other nodes.

Light nodes are suited for users who want to interact with Swarm without contributing storage to the network or maintaining a reserve. They can serve the needs of developers who need to access Swarm's download / upload features but do not need advanced messaging features such as PSS and GSOC which are available only in full nodes.

Light node operators cannot earn xBZZ by participating in Swarm's incentives systems, as they do not participate in chunk forwarding or storage but only consume services, paying xBZZ for downloading data from full nodes and buying postage stamp batches for uploading data.

:::info
Light nodes do not benefit from plausible deniability when requesting data from the network. They are always the originator of requests.
:::

### Light node specifications

No specific hardware is required to run a light node. It can run well on practically any commercially available computer released in recent years, including lightweight single-board computers such as [Raspberry Pi](https://en.wikipedia.org/wiki/Raspberry_Pi). Your downloads / uploads may be limited by your network speed, however, so if you plan on interacting extensively with the Swarm network, you should take your connection speed into consideration.

### Light node configuration

To run Bee as a light node, set:

- `node-mode: light`
- `blockchain-rpc-endpoint` to a valid Gnosis Chain RPC URL

SWAP is optional on a light node, and `node-mode: light` does not turn it on.
Without SWAP, the node can upload and download only within the free tier.
To go beyond the free tier, also set `swap-enable: true`.
Bee then deploys a chequebook, which the node uses to pay other nodes in xBZZ for [bandwidth](../how-it-works/bandwidth-incentives.md).
See [Fund Your Node](./fund-your-node.md#token-amounts-by-use-case) for the xDAI and xBZZ this needs.

**Key characteristics:**

- Can upload and download data.
- Can purchase and manage postage stamp batches in order to pay for uploading data.
- Requires a Gnosis Chain RPC endpoint for blockchain connectivity.


**Limitations:**

- Cannot share disk space with the network and store chunks from Swarm uploaders.
- Cannot earn xBZZ by staking xBZZ and participating in the storage incentive system.
- Cannot earn xBZZ by participating in the bandwidth incentives system.
- Can send PSS messages but ***cannot*** receive them.
- Can send outgoing GSOC updates but ***cannot*** receive them.


## What is an ultra-light node? {#ultra-light-node}

Ultra-light nodes allow users to run a node without requiring a blockchain RPC endpoint. These nodes can download data within the free consumption threshold set by full nodes (this threshold may vary since it is [configurable](../configure/configuration.md) by full node operators using the `payment-tolerance-percent` and `payment-threshold` options).

Ultra-light nodes are designed for users who want to access the Swarm network with minimal resource requirements. These nodes can download data within the free consumption threshold but do not support uploads and cannot earn xBZZ by participating in Swarm's incentives systems. 

As with light nodes, your node's download speed will be limited by your network speed (however this may be less important of a consideration given that an ultra-light node is restricted to downloading within free tier limits anyway).

:::warning
As with light nodes, ultra-light nodes do not benefit from plausible deniability when requesting data from the network.

When running without a blockchain connection, [bandwidth incentive payments (SWAP)](../how-it-works/bandwidth-incentives.md) cannot be made, increasing the risk of being blocklisted by other peers for exceeding their free-tier download limits.
:::

### Ultra-light node specifications

As with the light node, there are no specific requirements to run an ultra-light node, and it will run on practically any commercially available hardware from recent years.   

### Ultra-light node configuration

Bee will start in ultra-light mode by default, but in order to explicitly configure your node to run as an ultra-light node, use the following options:

- Set `node-mode: ultra-light`
- Leave `swap-enable` unset or set it to `false`

**Key characteristics:**

- Can download limited amounts of data.

**Limitations:**
- Cannot upload data.
- Cannot purchase postage stamps.
- Cannot share disk space with the network and store chunks from Swarm uploaders.
- Cannot earn xBZZ by staking xBZZ and participating in the storage incentive system.
- Cannot earn xBZZ by participating in the bandwidth incentives system.
- Cannot use PSS or GSOC for sending or receiving.
