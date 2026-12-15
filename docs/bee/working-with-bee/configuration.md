---
title: Configuration
id: configuration
description: Documents all Bee configuration options available through YAML files environment variables and command-line flags.
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

## Configuration Methods and Priority

There are three configuration methods, each with a different priority level. Configuration is processed in the following ascending order of preference:

1. Command Line Flags 
2. Environment Variables
3. YAML Configuration File

:::info
All three methods may be used when running Bee using `bee start`. 

However when Bee is started as a service with tools like `systemctl` or `brew services`, only the YAML configuration file is supported by default.
:::

### Command Line Arguments

Run `bee help printconfig` in your terminal to list the available command-line arguments and config option flags:

```bash
Ethereum Swarm Bee

Usage:
  bee [command]

Available Commands:
  start       Start a Swarm node
  init        Initialise a Swarm node
  deploy      Deploy and fund the chequebook contract
  version     Print version number
  db          Perform basic DB related operations
  split       Split a file into chunks
  printconfig Print default or provided configuration in yaml format
  help        Help about any command
  completion  Generate the autocompletion script for the specified shell

Flags:
      --config string   config file (default is $HOME/.bee.yaml)
  -h, --help            help for bee

Use "bee [command] --help" for more information about a command.
root@noah-bee:~# docker exec -it bee-1 bee help printconfig
Print default or provided configuration in yaml format

Usage:
  bee printconfig [flags]

Flags:
      --allow-private-cidrs                       allow to advertise private CIDRs to the public network and to dial peers at private addresses, including DNS names that resolve to them
      --api-addr string                           HTTP API listen address (default "127.0.0.1:1633")
      --autotls-ca-endpoint string                autotls certificate authority endpoint (default "https://acme-v02.api.letsencrypt.org/directory")
      --autotls-domain string                     autotls domain (default "libp2p.direct")
      --autotls-registration-endpoint string      autotls registration endpoint (default "https://registration.libp2p.direct")
      --block-sync-interval uint                  block number cache sync interval in blocks (default 10)
      --block-time uint                           chain block time (default 5)
      --blockchain-rpc-dial-timeout duration      blockchain rpc TCP dial timeout (default 30s)
      --blockchain-rpc-endpoint string            rpc blockchain endpoint
      --blockchain-rpc-idle-timeout duration      blockchain rpc idle connection timeout (default 1m30s)
      --blockchain-rpc-keepalive duration         blockchain rpc TCP keepalive interval (default 30s)
      --blockchain-rpc-tls-timeout duration       blockchain rpc TLS handshake timeout (default 10s)
      --bootnode strings                          initial nodes to connect to (default [/dnsaddr/mainnet.ethswarm.org])
      --bps-broker                                enable the bps broker (requires full node)
      --bzz-token-address string                  bzz token contract address
      --cache-capacity uint                       cache capacity in chunks, multiply by 4096 to get approximate capacity in bytes (default 1000000)
      --cache-retrieval                           enable forwarded content caching (default true)
      --chequebook-enable                         enable chequebook (default true)
      --chequebook-min-balance string             minimum chequebook token balance required for verification, in token small units (default 11 BZZ) (default "110000000000000000")
      --chequebook-verification                   reject full-node hive/handshake records that carry no chequebook address
      --cors-allowed-origins strings              origins with CORS headers enabled
      --data-dir string                           data directory (default "/home/bee/.bee")
      --db-block-cache-capacity uint              size of block cache of the database in bytes (default 33554432)
      --db-disable-seeks-compaction               disables db compactions triggered by seeks (default true)
      --db-open-files-limit uint                  number of open files allowed by database (default 200)
      --db-write-buffer-size uint                 size of the database write buffer in bytes (default 33554432)
      --fee-history-block-count uint              eth_feeHistory block count for fee hints; values above 1000 are capped (default 100)
      --gas-limit-fallback uint                   gas limit fallback when estimation fails for contract transactions (default 900000)
  -h, --help                                      help for printconfig
      --log-caller                                add caller file:line to log lines (development only)
      --mainnet                                   triggers connect to main net bootnodes. (default true)
      --minimum-gas-tip-cap uint                  minimum gas tip cap in wei for transactions, 0 means use suggested gas tip cap
      --minimum-storage-radius uint               minimum radius storage threshold
      --nat-addr string                           NAT exposed address
      --nat-wss-addr string                       WSS NAT exposed address
      --neighborhood-suggester string             suggester for target neighborhood (default "https://api.swarmscan.io/v1/network/neighborhoods/suggestion")
      --network-id uint                           ID of the Swarm network (default 1)
      --node-mode string                          node operational mode: full, light, ultra-light, or bootnode (unset: inferred from deprecated full-node, bootnode-mode and blockchain-rpc-endpoint)
      --p2p-addr string                           P2P listen address (default ":1634")
      --p2p-ws-enable                             enable P2P WebSocket transport
      --p2p-wss-addr string                       p2p wss address (default ":1635")
      --p2p-wss-enable                            Enable Secure WebSocket P2P connections
      --password string                           password for decrypting keys
      --password-file string                      path to a file that contains password for decrypting keys
      --payment-early-percent int                 percentage below the peers payment threshold when we initiate settlement (default 50)
      --payment-threshold string                  threshold in BZZ where you expect to get paid from your peers (default "13500000")
      --payment-tolerance-percent int             excess debt above payment threshold in percentages where you disconnect from your peer (default 25)
      --postage-snapshot-file string              path to a postage batch snapshot (NDJSON, optionally gzip-compressed); overrides the embedded snapshot
      --postage-stamp-address string              postage stamp contract address
      --postage-stamp-start-block uint            postage stamp contract start block number
      --postage-sync-block-range uint             maximum number of blocks per eth_getLogs request when syncing postage contract events (default 1000)
      --pprof-mutex                               enable pprof mutex profile
      --pprof-profile                             enable pprof block profile
      --price-oracle-address string               price oracle contract address
      --redistribution-address string             redistribution contract address
      --redistribution-game-fee-priority string   fee priority for redistribution game transactions (low, market, aggressive); empty keeps the default tip suggestion
      --reserve-capacity-doubling int             reserve capacity doubling
      --resolver-options strings                  ENS compatible API endpoint for a TLD and with Universal Resolver address, can be repeated, format [tld:][contract-addr@]url. Default contract is the ENS Universal Resolver, not the registry
      --resync                                    forces the node to resync postage contract data
      --skip-postage-snapshot                     skip postage snapshot
      --staking-address string                    staking contract address
      --statestore-cache-capacity uint            lru memory caching capacity in number of statestore entries (default 100000)
      --static-nodes strings                      protect nodes from getting kicked out on bootnode
      --storage-incentives-enable                 enable storage incentives feature (default true)
      --swap-enable                               enable swap
      --swap-factory-address string               swap factory addresses
      --swap-initial-deposit string               initial deposit if deploying a new chequebook (default "0")
      --target-neighborhood string                neighborhood to target in binary format (ex: 111111001) for mining the initial overlay
      --tracing-enable                            enable tracing
      --tracing-endpoint string                   endpoint to send tracing data (default "127.0.0.1:6831")
      --tracing-host string                       host to send tracing data
      --tracing-port string                       port to send tracing data
      --tracing-service-name string               service name identifier for tracing (default "bee")
      --transaction-debug-mode                    skips the gas estimate step for contract transactions
      --transaction-fee-priority-max string       maximum Fee-Priority header on API requests (low, market, aggressive); does not apply to redistribution (default "aggressive")
      --transaction-fee-priority-min string       minimum Fee-Priority header on API requests (low, market, aggressive); does not apply to redistribution (default "low")
      --use-simd-hashing                          use SIMD BMT hasher (available only on linux amd64 platforms)
      --verbosity string                          log verbosity level 0=silent, 1=error, 2=warn, 3=info, 4=debug, 5=trace (default "info")
      --warmup-time duration                      maximum node warmup duration; proceeds when stable or after this time (default 5m0s)
      --welcome-message string                    send a welcome message string during handshakes
      --withdrawal-addresses-whitelist strings    withdrawal target addresses

Global Flags:
      --config string   config file (default is $HOME/.bee.yaml)
```

### Environment variables

Bee configuration can also be set using environment variables.

Environment variables are set as variables in your operating system's
session or systemd configuration file. To set an environment variable,
type the following in your terminal session.

```bash
export VARIABLE_NAME=variableValue
```

Verify that it is correctly set by running `echo $VARIABLE_NAME`.

All available configuration options are available as `BEE` prefixed,
capitalised, and underscored environment variables, e.g. `--api-addr` becomes `BEE_API_ADDR`.

### YAML configuration file

You can view the default contents of the `bee.yaml` configuration file using the `bee printconfig` command:

```bash
bee printconfig
```

```yaml
# allow to advertise private CIDRs to the public network and to dial peers at private addresses, including DNS names that resolve to them
allow-private-cidrs: false
# HTTP API listen address
api-addr: 127.0.0.1:1633
# autotls certificate authority endpoint
autotls-ca-endpoint: https://acme-v02.api.letsencrypt.org/directory
# autotls domain
autotls-domain: libp2p.direct
# autotls registration endpoint
autotls-registration-endpoint: https://registration.libp2p.direct
# block number cache sync interval in blocks
block-sync-interval: "10"
# chain block time
block-time: "5"
# blockchain rpc TCP dial timeout
blockchain-rpc-dial-timeout: 30s
# rpc blockchain endpoint
blockchain-rpc-endpoint: ""
# blockchain rpc idle connection timeout
blockchain-rpc-idle-timeout: 1m30s
# blockchain rpc TCP keepalive interval
blockchain-rpc-keepalive: 30s
# blockchain rpc TLS handshake timeout
blockchain-rpc-tls-timeout: 10s
# initial nodes to connect to
bootnode:
- /dnsaddr/mainnet.ethswarm.org
# cause the node to always accept incoming connections (deprecated: use --node-mode=bootnode)
bootnode-mode: false
# enable the bps broker (requires full node)
bps-broker: false
# bzz token contract address
bzz-token-address: ""
# cache capacity in chunks, multiply by 4096 to get approximate capacity in bytes
cache-capacity: "1000000"
# enable forwarded content caching
cache-retrieval: true
# enable chequebook
chequebook-enable: true
# minimum chequebook token balance required for verification, in token small units (default 11 BZZ)
chequebook-min-balance: "110000000000000000"
# reject full-node hive/handshake records that carry no chequebook address
chequebook-verification: false
# config file (default is $HOME/.bee.yaml)
config: /home/bee/.bee.yaml
# origins with CORS headers enabled
cors-allowed-origins: []
# data directory
data-dir: /home/bee/.bee
# size of block cache of the database in bytes
db-block-cache-capacity: "33554432"
# disables db compactions triggered by seeks
db-disable-seeks-compaction: true
# number of open files allowed by database
db-open-files-limit: "200"
# size of the database write buffer in bytes
db-write-buffer-size: "33554432"
# eth_feeHistory block count for fee hints; values above 1000 are capped
fee-history-block-count: "100"
# cause the node to start in full mode (deprecated: use --node-mode=full)
full-node: false
# gas limit fallback when estimation fails for contract transactions
gas-limit-fallback: "900000"
# help for printconfig
help: false
# add caller file:line to log lines (development only)
log-caller: false
# triggers connect to main net bootnodes.
mainnet: true
# minimum gas tip cap in wei for transactions, 0 means use suggested gas tip cap
minimum-gas-tip-cap: "0"
# minimum radius storage threshold
minimum-storage-radius: "0"
# NAT exposed address
nat-addr: ""
# WSS NAT exposed address
nat-wss-addr: ""
# suggester for target neighborhood
neighborhood-suggester: https://api.swarmscan.io/v1/network/neighborhoods/suggestion
# ID of the Swarm network
network-id: "1"
# node operational mode: full, light, ultra-light, or bootnode (unset: inferred from deprecated full-node, bootnode-mode and blockchain-rpc-endpoint)
node-mode: ""
# P2P listen address
p2p-addr: :1634
# enable P2P WebSocket transport
p2p-ws-enable: false
# p2p wss address
p2p-wss-addr: :1635
# Enable Secure WebSocket P2P connections
p2p-wss-enable: false
# password for decrypting keys
password: ""
# path to a file that contains password for decrypting keys
password-file: ""
# percentage below the peers payment threshold when we initiate settlement
payment-early-percent: 50
# threshold in BZZ where you expect to get paid from your peers
payment-threshold: "13500000"
# excess debt above payment threshold in percentages where you disconnect from your peer
payment-tolerance-percent: 25
# path to a postage batch snapshot (NDJSON, optionally gzip-compressed); overrides the embedded snapshot
postage-snapshot-file: ""
# postage stamp contract address
postage-stamp-address: ""
# postage stamp contract start block number
postage-stamp-start-block: "0"
# maximum number of blocks per eth_getLogs request when syncing postage contract events
postage-sync-block-range: "1000"
# enable pprof mutex profile
pprof-mutex: false
# enable pprof block profile
pprof-profile: false
# price oracle contract address
price-oracle-address: ""
# redistribution contract address
redistribution-address: ""
# fee priority for redistribution game transactions (low, market, aggressive); empty keeps the default tip suggestion
redistribution-game-fee-priority: ""
# reserve capacity doubling
reserve-capacity-doubling: 0
# ENS compatible API endpoint for a TLD and with Universal Resolver address, can be repeated, format [tld:][contract-addr@]url. Default contract is the ENS Universal Resolver, not the registry
resolver-options: []
# forces the node to resync postage contract data
resync: false
# skip postage snapshot
skip-postage-snapshot: false
# staking contract address
staking-address: ""
# lru memory caching capacity in number of statestore entries
statestore-cache-capacity: "100000"
# protect nodes from getting kicked out on bootnode
static-nodes: []
# enable storage incentives feature
storage-incentives-enable: true
# enable swap
swap-enable: false
# swap factory addresses
swap-factory-address: ""
# initial deposit if deploying a new chequebook
swap-initial-deposit: "0"
# neighborhood to target in binary format (ex: 111111001) for mining the initial overlay
target-neighborhood: ""
# enable tracing
tracing-enable: false
# endpoint to send tracing data
tracing-endpoint: 127.0.0.1:6831
# host to send tracing data
tracing-host: ""
# port to send tracing data
tracing-port: ""
# service name identifier for tracing
tracing-service-name: bee
# skips the gas estimate step for contract transactions
transaction-debug-mode: false
# maximum Fee-Priority header on API requests (low, market, aggressive); does not apply to redistribution
transaction-fee-priority-max: aggressive
# minimum Fee-Priority header on API requests (low, market, aggressive); does not apply to redistribution
transaction-fee-priority-min: low
# use SIMD BMT hasher (available only on linux amd64 platforms)
use-simd-hashing: false
# log verbosity level 0=silent, 1=error, 2=warn, 3=info, 4=debug, 5=trace
verbosity: info
# maximum node warmup duration; proceeds when stable or after this time
warmup-time: 5m0s
# send a welcome message string during handshakes
welcome-message: ""
# withdrawal target addresses
withdrawal-addresses-whitelist: []
```

:::info
Note that depending on whether Bee is started directly with the `bee start` command or started as a service with `systemctl` / `brew services`, the default directory for the YAML configuration file (shown in the `config` option above) [will be different](./configuration.md). 
:::

To change your node's configuration, simply edit the YAML file and restart Bee: 

<Tabs
defaultValue="linux"
values={[
{label: 'Linux', value: 'linux'},
{label: 'MacOS arm64 (Apple Silicon)', value: 'macos-arm64'},
{label: 'MacOS amd64 (Intel)', value: 'macos-amd64'},
]}>
<TabItem value="linux">

Open the config file for editing:

```bash
sudo vi /etc/bee/bee.yaml
```
After saving your changes, restart your node:

```bash
sudo systemctl restart bee
```

</TabItem>

<TabItem value="macos-arm64">

Open the config file for editing:

```bash
sudo vi /opt/homebrew/etc/swarm-bee/bee.yaml
```

After saving your changes, restart your node:

```bash
brew services restart swarm-bee
```

</TabItem>

<TabItem value="macos-amd64">

Open the config file for editing:

```bash
sudo vi /usr/local/etc/swarm-bee/bee.yaml
```

After saving your changes, restart your node:

```bash
brew services restart swarm-bee
```
</TabItem>

</Tabs>

## Manually generating YAML config file for *bee start*

No YAML file is generated during installation when using the [shell script install method](./../installation/shell-script.md), so you must generate one if you wish to use a YAML file to specify your configuration options. To do this you can use the `bee printconfig` command to print out a set of default options and save it to a new file in the default location:

```bash
bee printconfig &> $HOME/.bee.yaml
```

:::info
Note that `bee printconfig` prints the default configuration for your node, not the current configuration including any changes.
:::

When using `bee.yaml` with the `bee start` command, make sure to use the `--config` flag to specify the location of your configuration file.


## Node Types

There are three node types which each offer varying levels of functionality - ***full***, ***light***, and ***ultra-light***. You can configure your node to run as any of these three types by setting the related options within your configuration. 

For a deeper dive into each node type and its features and limitations, refer to the [Node Types](./node-types.md) page.


### How to Set Node Type

From Bee v2.8.4, set the node type with the `node-mode` option.
It accepts `full`, `light`, `ultra-light`, or `bootnode` (`bootnode` is only for operators of network bootnodes).

| Node Type        | `node-mode`   | `blockchain-rpc-endpoint` | Turned on by the mode                                           | Functionality                                                                      |
| ---------------- | ------------- | ------------------------- | --------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Full Node        | `full`        | Required                  | `swap-enable`, `chequebook-enable`, `storage-incentives-enable` | Full functionality, including uploads, downloads, and Swarm network participation. |
| Light Node       | `light`       | Required                  | Nothing                                                         | Supports uploading and downloading only.                                           |
| Ultra-Light Node | `ultra-light` | Not used                  | Nothing                                                         | Free-tier downloads only.                                                          |

You can turn off an option that the mode turns on by setting it to `false`.
For example, a full node that runs without SWAP needs `swap-enable: false`.
A light node does not turn on SWAP for you: set `swap-enable: true` and fund the chequebook to upload and download beyond the free bandwidth allowance.

Bee checks the node type options at startup.
If they conflict, Bee stops with exit status 1.
For example, `reserve-capacity-doubling` on a node that is not a full node, or `swap-enable: true` on an ultra-light node, stops Bee.

:::info Configurations without `node-mode`
The older options `full-node` and `bootnode-mode` are deprecated, and `node-mode` is required from Bee v2.11.0.
Until then, a configuration without `node-mode` still works: Bee infers the node type from `full-node`, `bootnode-mode`, and `blockchain-rpc-endpoint` as earlier versions did.
At startup, Bee logs a warning that lists the options to set and the options to remove.
Follow the whole warning, not only the part that adds `node-mode`.
For example, `node-mode: full` turns on SWAP and deploys a chequebook, which costs gas, unless you also set `swap-enable: false`.

Before you downgrade to Bee v2.8.3 or earlier, remove `node-mode` from your configuration and set the options it replaced again.
:::


## Configuration Examples

Bee nodes can be configured using command-line flags, environment variables, or a YAML configuration file:

<Tabs
  defaultValue="full"
  values={[ 
    {label: 'Full', value: 'full'},
    {label: 'Light', value: 'light'},
    {label: 'Ultra-Light', value: 'ultra-light'},
  ]}>

  <TabItem value="full">

  ### Full Node Configuration

  #### Using Command-Line Arguments
  ```bash
  bee start \
    --password mypassword \
    --node-mode full \
    --blockchain-rpc-endpoint https://xdai.fairdatasociety.org
  ```

  #### Using Environment Variables
  ```bash
  export BEE_PASSWORD="mypassword"
  export BEE_NODE_MODE="full"
  export BEE_BLOCKCHAIN_RPC_ENDPOINT="https://xdai.fairdatasociety.org"
  bee start
  ```

  #### Using YAML Configuration
  ```yaml
  password: mypassword
  node-mode: full
  blockchain-rpc-endpoint: "https://xdai.fairdatasociety.org"
  ```
  </TabItem>

  <TabItem value="light">

  ### Light Node Configuration

  #### Using Command-Line Arguments
  ```bash
  bee start \
    --password mypassword \
    --node-mode light \
    --swap-enable \
    --blockchain-rpc-endpoint https://xdai.fairdatasociety.org
  ```

  #### Using Environment Variables
  ```bash
  export BEE_PASSWORD="mypassword"
  export BEE_NODE_MODE="light"
  export BEE_SWAP_ENABLE="true"
  export BEE_BLOCKCHAIN_RPC_ENDPOINT="https://xdai.fairdatasociety.org"
  bee start
  ```

  #### Using YAML Configuration
  ```yaml
  password: mypassword
  node-mode: light
  swap-enable: true
  blockchain-rpc-endpoint: "https://xdai.fairdatasociety.org"
  ```
  </TabItem>

  <TabItem value="ultra-light">

  ### Ultra-Light Node Configuration

  #### Using Command-Line Arguments
  ```bash
  bee start \
    --password mypassword \
    --node-mode ultra-light
  ```

  #### Using Environment Variables
  ```bash
  export BEE_PASSWORD="mypassword"
  export BEE_NODE_MODE="ultra-light"
  bee start
  ```

  #### Using YAML Configuration
  ```yaml
  password: mypassword
  node-mode: ultra-light
  ```
  </TabItem>

</Tabs>


## Default Data and Config Directories

Depending on the operating system and startup method used, the default directories for your node will differ:

### Bee Service Default Directories (Package Manager Install)

When installed using a package manager, Bee is set up to run as a service with default data and configuration  directories set up automatically during the installation. The examples below include default directories for Linux and macOS. You can find the complete details of default directories for different operating systems in the `bee.yaml` files included in the [packaging folder of the Bee repo](https://github.com/ethersphere/bee/tree/master/packaging). 


<Tabs
defaultValue="linux"
values={[
{label: 'Linux', value: 'linux'},
{label: 'MacOS arm64 (Apple Silicon)', value: 'macos-arm64'},
{label: 'MacOS amd64 (Intel)', value: 'macos-amd64'},
]}>
<TabItem value="linux">

The default data folder and config file locations:

```yaml
data-dir: /var/lib/bee
config: /etc/bee/bee.yaml
```

</TabItem>

<TabItem value="macos-arm64">

The default data folder and config file locations:

```yaml
data-dir: /opt/homebrew/var/lib/swarm-bee
config: /opt/homebrew/etc/swarm-bee/bee.yaml
```

</TabItem>

<TabItem value="macos-amd64">

The default data folder and config file locations:

```yaml
data-dir: /usr/local/var/lib/swarm-bee/
config: /usr/local/etc/swarm-bee/bee.yaml
```

</TabItem>
</Tabs>

### Shell Script Install Default Directories

For all operating systems, the default data and config directories for the `bee start` startup method can be found using the `bee printconfig` command:

This will print out a complete default Bee node configuration file to the terminal, the `config` and `data-dir` values show the default directories for your system: 

```yaml
config: /root/.bee.yaml
data-dir: /root/.bee
```

:::info
The default directories for your system may differ from the example above, so make sure to run the `bee printconfig` command to view the default directories for your system.
:::

## Create Password

A password is required for all modes, and can either be set directly in text through the `password` configuration option or alternatively a file can be used by setting the `password-file` option to the path where your password file is located.

## Setting Blockchain RPC endpoint

:::warning
A RPC endpoint for *a full archival Gnosis Chain node is required* since a Bee node must sync all data starting from when the [postage stamp smart contract was created](https://gnosisscan.io/tx/0x3427deb106b30a7d23f7ce9d2465f2d83945948c5aeddba55337c318fb56ec25). 

The free RPC endpoint offered by the Fair Data Society (https://xdai.fairdatasociety.org) will work since it is a full archival node, but running Bee with other public free RPC endpoints from non-archive nodes will result in the `storage: not found` error.

If you do encounter the `storage: not found` error, update your RPC endpoint to one for a full archival node, and restart your node with the `resync` option set to `true`. 
:::

Full and light Bee nodes require a Gnosis Chain RPC endpoint in order to sync blockchain data and issue transactions (not required for ultra-light nodes). 

To set your RPC endpoint, specify it with the `blockchain-rpc-endpoint` value, which is set to an empty string by default.

```yaml
# bee.yaml
blockchain-rpc-endpoint: https://xdai.fairdatasociety.org
```

We recommend you [run your own Gnosis Chain node](https://docs.gnosischain.com/node/), but you may also consider using a paid RPC endpoint provider such as [GetBlock](https://getblock.io/).

### RPC Providers

While we recommend running your own Gnosis Chain node for your RPC endpoint, you may wish to use a third party provider instead.

For a comprehensive list of RPC providers, refer to the [Gnosis Chain documentation](https://docs.gnosischain.com/tools/RPC%20Providers/). The list includes both free and paid RPC providers (refer to [warning above](#setting-blockchain-rpc-endpoint) about free RPC providers).

For running a light node or for testing out a single full node you can use the free RPC endpoint provided by the Fair Data Society: `https://xdai.fairdatasociety.org`.

### Block number sync interval

Bee periodically reads the current block number from your blockchain RPC endpoint and estimates it locally in between those reads, which significantly reduces how often it calls the RPC. 
The `block-sync-interval` option controls how frequently the real block number is refreshed:

```yaml
# bee.yaml
block-sync-interval: 10
```

- The default is `10`, so operators who want the default do not need to set anything.
- A higher value means fewer RPC calls, at the cost of a slightly staler block-number estimate.
- `1` refreshes the block number as often as possible.
- `0` is not allowed; the node treats it as "no interval" and clamps it to `1`.

The equivalent flag is `--block-sync-interval` and the environment variable is `BEE_BLOCK_SYNC_INTERVAL`. 
This is especially useful for operators on paid or rate-limited RPC providers who want to lower request volume.

### Postage sync block range

Bee syncs postage stamp contract events by requesting logs from your RPC endpoint in fixed block ranges.
Starting with Bee v2.8.3, the `postage-sync-block-range` option sets the maximum number of blocks in each `eth_getLogs` request:

```yaml
# bee.yaml
postage-sync-block-range: 1000
```

- The default is `1000`, which works with RPC endpoints that limit log requests to 1000 blocks, such as Nethermind 2.0.0 and later with default settings.
- If your RPC endpoint allows wider ranges, a higher value lets your node catch up with the chain in fewer requests.
- `0` falls back to the default.

The equivalent flag is `--postage-sync-block-range` and the environment variable is `BEE_POSTAGE_SYNC_BLOCK_RANGE`.

## SIMD hashing (Optional)

Bee can use a hardware-accelerated (SIMD) implementation of its chunk hasher, a frequent and CPU-intensive operation. 
On supported hardware this noticeably lowers the CPU cost of hashing, which speeds up uploads and other hashing-heavy work.

This is **opt-in and off by default**. 
It is currently available **only on Linux x86-64 (amd64)**; on all other platforms (Windows, macOS, ARM) the node automatically falls back to the standard hasher, with no action required and no regression.

To enable it, set the `use-simd-hashing` option:

```yaml
# bee.yaml
use-simd-hashing: true
```

The equivalent flag is `--use-simd-hashing` and the environment variable is `BEE_USE_SIMD_HASHING`.

## Configuring Swap Initial Deposit (Optional)

When running your Bee node with SWAP enabled for the first time, your node will deploy a 'chequebook' contract using the canonical factory contract which is deployed by Swarm. Once the chequebook is deployed, Bee will (optionally) deposit a certain amount of xBZZ in the chequebook contract so that it can pay other nodes in return for their services. The amount of xBZZ transferred to the chequebook is set by the `swap-initial-deposit` configuration setting (it may be left at the default value of zero or commented out). 

## Chequebook Verification (Optional)

Full node operators can optionally require that incoming peer connections come from nodes that maintain a minimum chequebook balance. When enabled, the node checks the chequebook balance of each incoming full-node peer and rejects connections from peers whose balance falls below the configured threshold.

This feature is **disabled by default** and only applies to full nodes with chequebook and chain functionality enabled. Light nodes skip chequebook verification regardless of configuration. Remote peers do not need to enable chequebook verification themselves in order to be accepted — only the verifying node needs to have it enabled.

To enable chequebook verification, set `chequebook-verification` to `true`:

```yaml
# bee.yaml
chequebook-verification: true
```

The default minimum balance threshold is **11 BZZ**.
The value is set in the token's smallest unit (PLUR), where 1 BZZ = 10^16 PLUR, so the default is `110000000000000000`.
To configure a different threshold, set `chequebook-min-balance` accordingly:

```yaml
# bee.yaml
chequebook-verification: true
chequebook-min-balance: "110000000000000000" # 11 BZZ, expressed in PLUR
```

Or using command-line flags:

```bash
bee start \
  --chequebook-verification \
  --chequebook-min-balance 110000000000000000
```

:::info
Chequebook verification is an optional defense layer for full node operators who want to avoid connecting to peers that do not maintain a sufficient chequebook balance. 
It was introduced in Bee v2.8.0.
:::

## NAT address

Swarm is all about sharing and storing chunks of data. To enable other Bees (also known as _peers_) to connect to your Bee, you must
broadcast your public IP address in order to ensure that Bee is reachable on the correct p2p port (default `1634`). We recommend that you [manually configure your external IP and check
connectivity](/docs/bee/installation/connectivity) to ensure your Bee is able to receive connections from other peers.

First, determine your public IP address:

```bash
curl icanhazip.com
```

```bash
123.123.123.123
```

Then configure your node, including your p2p port (default 1634).

```yaml
# bee.yaml
nat-addr: "123.123.123.123:1634"
```

Ensure `nat-addr` and `nat-wss-addr` if used are set to valid `host:port` values — invalid values prevent the node from starting.

## Private network addresses

With the default `allow-private-cidrs: false`, Bee does not advertise private IP addresses to the network.
From Bee v2.8.4, it also does not dial peers at private addresses, including DNS names that resolve to private addresses.

If your nodes reach each other over a private network, for example on a LAN, with docker-compose, or in Kubernetes, set:

```yaml
# bee.yaml
allow-private-cidrs: true
```

The equivalent flag is `--allow-private-cidrs` and the environment variable is `BEE_ALLOW_PRIVATE_CIDRS`.

## CORS allowed origins

The `cors-allowed-origins` option lists the browser origins that may call the Bee API from a different origin.
Each entry is a full origin with scheme, host, and port, such as `http://localhost:3000`, and `*` allows every origin.

```yaml
# bee.yaml
cors-allowed-origins: ["http://localhost:3000"]
```

From Bee v2.8.4, a browser app on an origin that is not listed gets `403` for `POST`, `PUT`, `PATCH`, and `DELETE` requests.
A page on a different port of the same host counts as a different origin.
Read requests and requests from clients other than browsers, such as `curl` or a Node.js script, are not affected.

The equivalent flag is `--cors-allowed-origins` and the environment variable is `BEE_CORS_ALLOWED_ORIGINS`.

## Transaction fee priority (Optional)

From Bee v2.8.4, Bee can set transaction fees from recent network fees, read with `eth_feeHistory` over the last `fee-history-block-count` blocks (default `100`).
There are three priority levels: `low`, `market`, and `aggressive`.
Nothing changes unless you use them.

- API clients choose a level per request with the `Fee-Priority` header, on endpoints that send transactions.
  `transaction-fee-priority-min` (default `low`) and `transaction-fee-priority-max` (default `aggressive`) limit which levels the header can ask for.
- Full node operators set the level for redistribution game transactions with `redistribution-game-fee-priority`.
  Leave it empty to keep the default tip suggestion.

```yaml
# bee.yaml
redistribution-game-fee-priority: market
```

:::warning
`aggressive` raises the amount of xDAI your node needs to take part in a redistribution round.
A node that holds less than that amount skips the round.
:::

## Postage snapshot file (Optional)

Bee ships with a built-in snapshot of postage batch data, so a new node does not need to sync it all from the chain.
From Bee v2.8.4, the `postage-snapshot-file` option loads a snapshot from a file instead, such as one made with [batch-export](https://github.com/ethersphere/batch-export).
The file is NDJSON and can be gzip-compressed.

```yaml
# bee.yaml
postage-snapshot-file: /path/to/snapshot.ndjson.gz
```

## PubSub broker (Optional)

Bee v2.8.4 adds broker pub/sub (BPS, SWIP-74), for real-time messages between apps.
A broker is a full node that relays a channel's messages to the nodes that listen on it.
It uses bandwidth but stores nothing and spends no postage.

To run your full node as a broker, set:

```yaml
# bee.yaml
bps-broker: true
```

The equivalent flag is `--bps-broker` and the environment variable is `BEE_BPS_BROKER`.
Apps subscribe through their own node with [`GET /bps/feeds/subscribe/{principal}/{topic}`](/api/#tag/BPS/paths/~1bps~1feeds~1subscribe~1{principal}~1{topic}/get).

## ENS Resolution (Optional)

The [ENS](https://ens.domains/) domain resolution system is used to host websites on Bee, and in order to use this your Bee must be connected to a mainnet Ethereum blockchain node. We recommend you run your own ethereum node. An option for resource restricted devices is geth+nimbus and a guide can be found [here](https://ethereum-on-arm-documentation.readthedocs.io/en/latest/). Other options include [dappnode](https://dappnode.com/), [nicenode](https://www.nicenode.xyz/), [stereum](https://stereum.net/) and [avado](https://ava.do/). 

If you do not wish to run your own Ethereum node, you may use a blockchain RPC service provider such as [Infura](https://infura.io). After signing up for Infura, simply set your `--resolver-options` to `https://mainnet.infura.io/v3/your-api-key`.

```yaml
# bee.yaml
resolver-options: ["https://mainnet.infura.io/v3/<<your-api-key>>"]
```

From Bee v2.8.4, Bee resolves ENS names through the ENS Universal Resolver.
A contract address in `resolver-options` (the `contract-addr@` part) is now read as a Universal Resolver address, not an ENS registry address.
If you pinned the ENS registry address there, replace it with the Universal Resolver address `0xeEeEEEeE14D718C2B47D9923Deab1335E144EeEe`, or remove it to use the default.
Names that need off-chain resolution (CCIP-Read) are not supported and return `503`.

## Sepolia Testnet Configuration 

In order to operate a Bee node on the Sepolia testnet, you need to change `mainnet` to `false`, and provide a valid Sepolia testnet RPC endpoint through the `blockchain-rpc-endpoint` option.

Here is an example of a full configuration for a testnet full node:

```yaml
data-dir: /home/username/bee/sepolia # Specified an alternate "data-dir" for our testnet node data
node-mode: full
mainnet: false # Changed to "false"
password: password
blockchain-rpc-endpoint: wss://sepolia.infura.io/ws/v3/<API-KEY> # Replaced the Gnosis Chain RPC with a Sepolia testnet RPC endpoint
swap-enable: true
verbosity: 5
welcome-message: "welcome-from-the-hive"
warmup-time: 30s
```

### Funding Testnet Node

Make sure to fund your node with Sepolia ETH rather than xDAI to pay for gas on the Sepolia testnet. There are many public faucets you can use to obtain Sepolia ETH, such as [this one from Infura](https://www.infura.io/faucet/sepolia). 

To get Sepolia BZZ (sBZZ) you can use [this Uniswap market](https://app.uniswap.org/swap?outputCurrency=0x543dDb01Ba47acB11de34891cD86B675F04840db&inputCurrency=ETH), just make sure that you've switched to the Sepolia network in your browser wallet.
