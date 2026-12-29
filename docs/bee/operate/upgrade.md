---
title: Upgrading Bee
id: upgrading-bee
description: Procedures for safely upgrading Bee to latest versions while preserving keys avoiding round disruption and cashing out rewards.
---

It's very important to keep Bee up to date to benefit from security updates and ensure you are able to properly interact with the Swarm network. The [#node-operators](https://discord.com/channels/799027393297514537/811553590170353685) channel is an excellent resource for any of your questions regarding node operation. 

:::warning
Bee sure to [back up](./backups.md) your keys and [cash out your cheques](./cashing-out.md) to ensure your xBZZ is safe before applying updates.
:::

:::warning
Nodes should not be shut down or updated in the middle of a round they are playing in as it may cause them to lose out on winnings or become frozen. To see if your node is playing the current round, check if `lastPlayedRound` equals `round` in the output from the [`/redistributionstate` endpoint](/api/#tag/RedistributionState/paths/~1redistributionstate/get). See [staking section](./staking.md) for more information on staking and troubleshooting.
You can [pause redistribution participation](./staking.md#pause-redistribution-participation) to find a safe moment to shut down.
:::


## Version compatibility and upgrade path

Run Bee v2.8.5 on every node.
It improves how nodes forward chunks during uploads, which reduces network traffic and node load.
It also includes the security fixes from v2.8.4.

:::danger Staked full nodes: upgrade before 2027-01-05
On mainnet, the redistribution game moves to a new contract at round 329983 (block 50157416), expected around **2027-01-05 01:13 UTC**.
Only Bee v2.8.4 and later use the new contract.
From that round, staked full nodes on older versions stop taking part in redistribution and earn no rewards until they upgrade.
Upgrading is all they need to do: their stake stays where it is.
See the [v2.8.4 release notes](https://github.com/ethersphere/bee/releases/tag/v2.8.4) for details.
:::

The oldest version that can connect to the network is **v2.8.0**, which introduced a breaking p2p protocol change.
Versions before v2.8.4 can still connect, but they lack its security fixes.
From v2.8.0 or later, you can upgrade to v2.8.5 in place with the steps below: it makes no breaking protocol changes and needs no manual migration.

When upgrading across a breaking protocol change, do not skip the release that introduced it.
Upgrade *through* that version so any one-time data migrations run while they still exist in the code, since Bee removes old migration and compatibility code once a version is no longer supported.

:::warning
**If you are running Bee v2.6.0 or older:** Bee v2.8.1 removed the last of the v2.6.0 backward-compatibility code, so you cannot upgrade directly to v2.8.1 or later.
Either upgrade stepwise (**v2.6.0 → v2.8.0 → v2.8.5**) so the data migrations run, or reinstall the node fresh on v2.8.5.
:::

:::info
If you are upgrading from v2.8.1 or older with tracing enabled, note that Bee v2.8.2 replaced Jaeger/OpenTracing with OpenTelemetry (OTLP export).
Point `tracing-endpoint` at an OTLP-capable collector before upgrading, and review the new tracing options in the [v2.8.2 release notes](https://github.com/ethersphere/bee/releases/tag/v2.8.2).
With tracing disabled, nothing changes.
:::

:::info
If you are upgrading from v2.8.3 or older, note that Bee v2.8.4 includes these changes that may affect your setup:

- **Node type option:** The new [`node-mode`](../configure/configuration.md#how-to-set-node-type) option replaces `full-node` and `bootnode-mode`, which are deprecated and stop working in v2.11.0.
  Existing configurations still work, and Bee logs a warning at startup with the options to set and remove.
- **Invalid configurations stop the node:** A configuration that Bee cannot run, such as `reserve-capacity-doubling` on a node that is not a full node, now stops Bee with exit status 1.
- **Private addresses:** Bee no longer dials peers at private IP addresses unless [`allow-private-cidrs`](../configure/configuration.md#private-network-addresses) is `true`.
  This includes DNS names that resolve to private addresses, so check LAN, docker-compose, and Kubernetes setups.
- **Browser writes from other origins:** `POST`, `PUT`, `PATCH`, and `DELETE` requests from browser apps on another origin or port get `403` unless the origin is in [`cors-allowed-origins`](../configure/configuration.md#cors-allowed-origins).
- **ENS:** Bee resolves names through the ENS Universal Resolver.
  If you pinned an ENS registry address in `resolver-options`, replace it with the Universal Resolver address `0xeEeEEEeE14D718C2B47D9923Deab1335E144EeEe` or remove it (see [ENS Resolution](../configure/configuration.md#ens-resolution-optional)).
- **Direct uploads report sync failures:** Uploads with `Swarm-Deferred-Upload: false`, and `POST /chunks` or `POST /soc` without a tag, return `500 could not sync chunk` when no node in the chunk's neighborhood stores it.
  Send the upload again.
  Earlier versions returned `201`.
- **PSS send failures:** `POST /pss/send` returns `500` when no peer accepted the message and the sending node is itself the closest node to the target.
  Earlier versions returned `201` for a message that was never delivered.
- **Content type:** API responses now carry `X-Content-Type-Options: nosniff`, so browsers follow each file's declared content type.
  Scripts or stylesheets uploaded with the wrong content type may stop loading in the browser, and need to be uploaded again with the correct type.
- **API changes:** The `/chunks/stream` WebSocket protocol, feed lookups, and ACT reference length changed, and the OpenAPI version is now 9.3.0.
  If you build on the API directly or generate clients from the spec, read the breaking changes in the release notes.
- **ACT key wraps:** ACT key wraps no longer reuse a keystream.
  Content protected with v2.8.3 or older keeps its old key wraps until you upload it again.
- **Monitoring:** `isFullySynced` in [`/redistributionstate`](./bee-api.md#redistributionstate) and `pullsyncRate` in `/status` now cover only the node's storage radius.
  `bee_pusher_total_synced` now counts only chunks that were synced, so expect it to drop.

See the [v2.8.4 release notes](https://github.com/ethersphere/bee/releases/tag/v2.8.4) for the full list of changes.
:::

:::info
If you are upgrading from v2.8.2 or older, also note that Bee v2.8.3 includes these changes that may affect your setup:

- **One-time reserve migration:** On first start, full nodes re-verify stored chunks that are not content-addressed and remove any that are invalid.
- **ACT on `/chunks` and `/soc`:** These endpoints now ignore the `Swarm-Act` header. Use `/bzz` or `/bytes` for ACT uploads (see [Access Control](../../develop/store-data/access-control.md)).
  Data uploaded to `/chunks` or `/soc` with ACT was never access-controlled, so upload it again through `/bzz` or `/bytes`.
- **Connection metrics:** `bee_libp2p_created_connection_count` and `bee_libp2p_handled_connection_count` now have `transport` and `public` labels. Update dashboards that use `count(...)` on these metrics to use `sum by (...)` instead.
- **Gas limit fallback:** The `gas-limit-fallback` default has increased from 500000 to 900000.
- **Postage sync:** The new [`postage-sync-block-range`](../configure/configuration.md#postage-sync-block-range) option limits each postage log request to 1000 blocks by default.

See the [v2.8.3 release notes](https://github.com/ethersphere/bee/releases/tag/v2.8.3) for the full list of changes.
:::


### Ubuntu / Debian 

To upgrade Bee, first stop the Bee service: 

```bash
sudo systemctl stop bee
```

Next, upgrade the `bee` package:

```bash
sudo apt-get update
sudo apt-get upgrade bee
```

You will see output like this after a successful upgrade:

```text
The following packages will be upgraded:
  bee
1 upgraded, 0 newly installed, 0 to remove and 0 not upgraded.
Need to get 57.1 MB of archives.
After this operation, 3120 kB of additional disk space will be used.
Preparing to unpack .../archives/bee_2.8.2_arm64.deb ...
Unpacking bee (2.8.2) over (2.8.1) ...
Setting up bee (2.8.2) ...
Installing new version of config file /etc/bee/bee.yaml ...
```

If you have edited `/etc/bee/bee.yaml`, the upgrade stops and asks what to do with it:

```text
Configuration file '/etc/bee/bee.yaml'
 ==> Modified (by you or by a script) since installation.
 ==> Package distributor has shipped an updated version.
   What would you like to do about it ?  Your options are:
    Y or I  : install the package maintainer's version
    N or O  : keep your currently-installed version
      D     : show the differences between the versions
      Z     : start a shell to examine the situation
 The default action is to keep your current version.
*** bee.yaml (Y/I/N/O/D/Z) [default=N] ?
```

Answer `N` to keep your configuration, including your password and RPC endpoint.
The new default configuration is saved next to it as `/etc/bee/bee.yaml.dpkg-dist`, so you can compare the two afterwards.
Answering `Y` replaces your configuration with the default one.

You may now start your node again:

```bash
sudo systemctl start bee
```

### Manual Installations

To upgrade your manual installation, simply stop Bee, replace the Bee binary and restart.
If you installed Bee with the [shell script](../install/shell-script.md), you can replace the binary by running the script again with the new version's `TAG`.

### Docker

To upgrade your Docker installation, simply increment the version number in your configuration and restart.

