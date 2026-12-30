---
title: Ultra Light Nodes
id: ultra-light-nodes
description: Run Bee as an ultra-light node, which can download limited amounts of data without a blockchain connection but can't upload.
---

:::danger
When running without a blockchain connection, bandwidth incentive payments (SWAP) cannot be made so there is a risk of getting blocklisted by other peers for unpaid services.
:::

## Configuration

To run Bee as an ultra-light node, set `node-mode` to `ultra-light` and leave `swap-enable` unset or `false` in the [configuration](./configuration.md#how-to-set-node-type).
An ultra-light node does not use `blockchain-rpc-endpoint`.

## Mode of Operation

The target audience for this mode of operations are users who want to try out running a node but don't
want to go through the hassle of blockchain onboarding. Ultra-light nodes will be able to download data as long as the data consumed does not exceed the payment threshold (`payment-threshold` in [configuration](./configuration.md)) set by peers they connect to.

Running Bee without a connected blockchain backend, however, imposes some limitations:

- Can't do overlay verification
- Can't do SWAP settlements

Since we can't buy postage stamps:

- Can't send PSS messages
- Can't upload data to the network

