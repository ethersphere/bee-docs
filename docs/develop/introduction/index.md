---
title: Building on Swarm
sidebar_label: Introduction
slug: /develop/introduction
description: See what you can build on Swarm, what your app needs to use it, and which guide to start with.
---

Swarm is a [decentralized server](../how-it-works/what-is-swarm.mdx) for hosting data and apps, publishing content and communicating.
Your app uses it through the HTTP API of a [Bee node](../../bee/get-started/getting-started.md).
Every upload also needs a [postage stamp batch](../how-it-works/postage-stamps.md), which prepays the storage.

## Start here

- **New to Swarm:** the [Quickstart](../get-started/quickstart.md) takes you from installing a node to buying your first postage stamp batch.
- **Have a node already:** [choose a tool](../get-started/choose-a-tool.md), such as bee-js, swarm-cli or the HTTP API.
- **Using Claude Code:** the [AI agent skills](../get-started/ai-agent-skills.md) guide you through setup and building.
- **Testing without real tokens:** [bee-factory](../get-started/local-development.md) runs a small Swarm network on your computer.

## Find a guide

| I want to… | Guides |
|---|---|
| Use Swarm for data storage | [Upload and download](../store-data/upload-and-download.md), [Manage files](../store-data/files.md) |
| Pay for storage and keep data available | [Postage stamp batches](../store-data/buy-a-stamp-batch.md), [Erasure coding](../store-data/erasure-coding.md), [Pinning](../store-data/pinning.md) |
| Decide who can read my data | [Access control](../store-data/access-control.md), [Encryption](../store-data/store-with-encryption.md) |
| Publish a website | [Host a webpage](../websites/host-your-website.md), [Website routing](../websites/routing.md) |
| Update content without changing its address | [Dynamic content](../feeds/dynamic-content.md), [Multi-author blog](../feeds/multi-author-blog.md) |
| Send messages between nodes | [PSS](../messaging/pss.md), [GSOC](../messaging/gsoc.md) |
| Reach people who don't run a node | [Run a gateway](../../bee/operate/run-a-gateway.md) |

## Learn more

- [How it works](/docs/develop/how-it-works) explains the ideas behind these guides, such as chunks, manifests and feeds.
- [Choose a tool](../get-started/choose-a-tool.md) compares bee-js, swarm-cli, the Bee HTTP API and AI tools, and shows where to start with each.
- [Developer resources](../reference/resources.md) collects SDKs, example projects and community links.
