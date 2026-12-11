---
title: Postage Stamp Batches
id: buy-a-stamp-batch
description: Guide for purchasing postage stamp batches required for uploading data to Swarm.
---
import VolumeAndDurationCalc from '@site/src/components/VolumeAndDurationCalc.js';
import AmountAndDepthCalc from '@site/src/components/AmountAndDepthCalc.js';

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

import { globalVariables } from '/src/config/globalVariables'



A postage batch is required to upload data to Swarm. Postage stamp batches represent _right to write_ data on Swarm's [DISC (Distributed Immutable Store of Chunks)](../how-it-works/disc.mdx). The parameters which control the duration and quantity of data that can be stored by a postage batch are `depth` and `amount`, with `depth` determining data volume that can be uploaded by the batch and `amount` determining storage duration of data uploaded with the batch. 

:::info
      The storage volume and duration are both non-deterministic. Volume is non-deterministic due to the details of how [postage stamp batch utilization](../how-it-works/postage-stamps.md#batch-utilisation) works. While duration is non-deterministic due to price changes made by the [price oracle contract](../../bee/how-it-works/price-oracle.md).

      **Storage volume and `depth`:**

      When purchasing stamp batches for larger volumes of data (by increasing the `depth` value), the amount of data which can be stored becomes increasingly more predictable. For example, at `depth` 22 a batch can store between 2.28 GB (encrypted, paranoid erasure coding) and 17.18 GB (theoretical max), while at `depth` 28, a batch can store between 292.67 GB and 1.1 TB of data, and at higher depths the difference between the minimum and maximum storage volumes approach the same value. The effective volume also depends on the encryption and erasure coding settings used. See the [effective utilisation tables](../how-it-works/postage-stamps.md#effective-utilisation-tables) for the full details.

      **Storage duration and `amount`:** 

      The duration of time for which a batch can store data is also non-deterministic since the price of storage is automatically adjusted over time by the [price oracle contract](../../bee/how-it-works/price-oracle.md). However, limits have been placed on how swiftly the price of storage can change, so there is no danger of a rapid change in price causing postage batches to unexpectedly expire due to a rapid increase in price. You can view a history of price changes by inspecting <a href={`https://gnosisscan.io/address/${globalVariables.priceOracleContract}#events`} target="_blank">the events emitted by the oracle contract</a>, or also through the [Swarmscan API](https://api.swarmscan.io/v1/events/storage-price-oracle/price-update). As you can see, if and when postage batch prices are updated, the updates are quite small. Still, since it is not entirely deterministic, it is important to monitor your stamp batch TTL (time to live) as it will change along with price oracle changes. You can inspect your batch's TTL using the `/stamps` endpoint of the API:

      ```bash
      root@noah-bee:~# curl -s  localhost:1633/stamps | jq
      {
        "stamps": [
          {
            "batchID": "f56af59cc2c785a3b45bbf3e46c3c4b20f80379339ef337b5bbf45ebe5629a66",
            "utilization": 0,
            "usable": true,
            "label": "",
            "depth": 17,
            "amount": "432072000",
            "bucketDepth": 16,
            "blockNumber": 38498819,
            "immutableFlag": true,
            "exists": true,
            "batchTTL": 82943
          }
        ]
      }
      ```
      Here we can see from the `batchTTL` that `82943` seconds remain, or approximately 23 hours. 
      :::


For a deeper understanding of how `depth` and `amount` parameters determine the data volume and storage duration of a postage batch, see the [postage stamp page](../how-it-works/postage-stamps.md).

## Fund your node's wallet.

Your node's wallet on Gnosis Chain pays for the batch in xBZZ and for the transaction in xDAI.
[Fund your node](../../bee/get-started/fund-your-node.md) explains how much you need and where to get both tokens.

## Buying a stamp batch

The bee-js examples need bee-js 13 or later.

### Buy by size and duration

Tell swarm-cli or bee-js how much data the batch should hold and how long it should last, and they work out `depth` and `amount` from the current storage price.

<Tabs groupId="tool">
<TabItem value="swarm-cli" label="swarm-cli">

```bash
swarm-cli stamp create --capacity 1MB --ttl 1d --label my-batch --yes
```

```text
You have provided the following parameters:
Capacity: 1.049 MB
TTL: 24 hours

Cost: 0.0954340251271168 xBZZ
Type: Immutable
- Creating postage batch. This may take up to 5 minutes.
Stamp ID: fd58005472d54f686b7baa2bcfeff2941d056afeb5b9d348cb7be9fbb5662325
```

Leave out `--yes` to review the cost and confirm before you buy.

</TabItem>
<TabItem value="bee-js" label="bee-js">

```js
import { Bee, Size, Duration } from '@ethersphere/bee-js'

const bee = new Bee('http://localhost:1633')

const size = Size.fromMegabytes(1)
const duration = Duration.fromDays(1)

// Check the price first.
const cost = await bee.storage.getCost(size, duration)
console.log('Cost:', cost.toDecimalString(), 'xBZZ')

// Buy the batch.
const batchId = await bee.storage.buy(size, duration, { label: 'my-batch' })
console.log('Batch ID:', batchId.toHex())
```

```text
Cost: 0.0954285026443264 xBZZ
Batch ID: 985a9296d9497b53ff34c31a4b4bcf06be2fa1c139db54a12e5744cb72174750
```

`bee.storage.buy` returns once the batch is usable, which can take a few minutes.

</TabItem>
</Tabs>

### Buy by depth and amount

Set `depth` and `amount` yourself when you need exact control over the batch.
[Setting stamp batch parameters](#setting-stamp-batch-parameters-and-options) explains how to choose them, and the [calculators](#calculators) convert them to and from size and duration.

When interacting with the Bee API directly, `amount` and `depth` are passed as path parameters:

```bash
curl -s -X POST http://localhost:1633/stamps/<amount>/<depth>
```

With swarm-cli, they are set using option flags:

```bash
swarm-cli stamp buy --depth <depth value> --amount <amount value>
```

And in bee-js, they are the arguments of `bee.stamp.create(amount, depth)`.

<Tabs groupId="tool">
<TabItem value="api" label="API">

```bash
curl -s -X POST http://localhost:1633/stamps/4000000000/17
```

```json
{"batchID":"83c514fe6c84bb3944c0795dc690b7bbdf73a90aa8329e924764ecf0fe25da4c","txHash":"0xeff8622e023785419a409347689fb4268e48ec9795bb4ac7af15f228bcc7bbfc"}
```

</TabItem>
<TabItem value="swarm-cli" label="swarm-cli">

```bash
swarm-cli stamp buy --depth 17 --amount 4000000000 --yes
```

```text
Estimated cost: 0.0524288000000000 xBZZ
Estimated capacity: 39.932 KB
Estimated TTL: 26 hours
Type: Immutable
At full capacity, an immutable stamp no longer allows new content uploads.
- Creating postage batch. This may take up to 5 minutes.
Stamp ID: 506f73e3a518516c44806eba41f648c45e4befce04a738c885e6c8065993f93f
```

</TabItem>
<TabItem value="bee-js" label="bee-js">

```js
import { Bee } from '@ethersphere/bee-js'

const bee = new Bee('http://localhost:1633')

const batchId = await bee.stamp.create('4000000000', 17, { label: 'my-batch' })
console.log('Batch ID:', batchId.toHex())
```

```text
Batch ID: 20a40a60bcc2fc67a52abfae57749278498e327356f8ccdc295c47e7fe69dda7
```

</TabItem>
</Tabs>

An `amount` of 4000000000 lasted about 26 hours at the storage price when this was written.
The amount has to cover at least 24 hours at the current price: see [Choosing amount](#choosing-amount).



:::info
Once your batch has been purchased, it will take a few minutes for other Bee nodes in the Swarm to catch up and register your batch. Allow some time for your batch to propagate in the network before proceeding to the next step.
:::


## Setting stamp batch parameters and options

When purchasing a batch of stamps there are several parameters and options which must be considered. The `depth` parameter will control how many chunks can be uploaded with a batch of stamps. The `amount` parameter determines how much xBZZ will be allocated per chunk, and therefore also controls how long the chunks will be stored. While the `immutable` header option sets the batch as either mutable or immutable, which can significantly alter the behavior of the batch utilisation (more details below).


### Choosing *depth*

:::caution
The minimum value for `depth` is 17, however a higher depth value is recommended for most use cases due to the [mechanics of stamp batch utilisation](../how-it-works/postage-stamps.md#batch-utilisation). See [the depths utilisation table](../how-it-works/postage-stamps.md#effective-utilisation-tables) to help decide which depth is best for your use case.
:::

One notable aspect of batch utilisation is that the entire batch is considered fully utilised as soon as any one of its buckets are filled. This means that the actual amount of chunks storable by a batch is less than the nominal maximum amount. 

See the [postage stamp page](../how-it-works/postage-stamps.md) for a more complete explanation of how batch utilisation works and a [table](../how-it-works/postage-stamps.md#effective-utilisation-tables) with the specific amounts of data which can be safely uploaded for each `depth` value. 

### Choosing *amount*

:::caution
The minimum `amount` value for purchasing stamps is required to be at least enough to pay for 24 hours of storage. To find this value multiply the lastPrice value from the postage stamp contract times 17280 (the number of blocks in 24 hours). You can also use the [calculator](#calculators) below. This requirement is in place in order to prevent spamming the network.
:::

The `amount` parameter determines how much xBZZ is assigned per chunk for a postage stamp batch. You can use the calculators below to find the appropriate `amount` value for your target duration of storage and can also preview the price. For more information see the [postage stamp](../how-it-works/postage-stamps.md#batch-depth-and-batch-amount) page where a more complete description is included.

### Mutable or Immutable?

Depending on the use case, uploaders may desire to use mutable or immutable batches. The fundamental difference between immutable and mutable batches is that immutable batches become unusable once their capacity is filled, while for mutable batches, once their capacity is filled, they may continue to be used, however older chunks of data will be overwritten with the newer once over capacity. The default batch type is immutable. In order to set the batch type to mutable, the `immutable` header should be set to `false`. See [this section on postage stamp batch utilisation](../how-it-works/postage-stamps.md#which-type-of-batch-to-use) to learn more about mutable vs immutable batches, and about which type may be right for your use case.

## Calculators

The following postage batch calculators allow you to conveniently find the depth and amount values for a given storage duration and storage volume, or to find the storage duration and storage volume for a given depth and amount. The results will display the cost in xBZZ for the postage batch. The current pricing information is sourced from the Swarmscan API and will vary over time. 

:::info
The 'effective volume' is the volume of data that can be safely stored for each batch depth, with a failure rate of less than 0.1%. The 'theoretical max volume' is significantly higher than the effective volume at lower depths, and the two values trend towards the same value at higher depths. Effective volumes are available for all depths from 17 to 41, and depend on the encryption and erasure coding settings selected. For example, at depth 17, the effective volume ranges from 13.17 kB (encrypted, paranoid) to 44.70 kB (unencrypted, no erasure coding). [Learn more here](../how-it-works/postage-stamps.md#effective-utilisation-tables). 
:::

### Depth & Amount to Time & Volume Calculator

<VolumeAndDurationCalc />

### Time & Volume to Depth & Amount Calculator

The recommended depth in this calculator's results is the lowest depth value whose [effective volume](../how-it-works/postage-stamps.md#effective-utilisation-tables) is greater than the entered volume. 

<AmountAndDepthCalc />

## Viewing Stamps

To check on your stamps, send a GET request to the stamp endpoint.


<Tabs
defaultValue="api"
values={[
{label: 'API', value: 'api'},
{label: 'Swarm CLI', value: 'swarm-cli'},
]}>
<TabItem value="api">


```bash
curl http://localhost:1633/stamps
```

```bash
{
  "stamps": [
    {
      "batchID": "f4b9830676f4eeed4982c051934e64113dc348d7f5d2ab4398d371be0fbcdbf5",
      "utilization": 0,
      "usable": true,
      "label": "",
      "depth": 20,
      "amount": "100000000",
      "bucketDepth": 16,
      "blockNumber": 30643611,
      "immutableFlag": true,
      "exists": true,
      "batchTTL": 20588,
      "expired": false
    }
  ]
}
```

</TabItem>

<TabItem value="swarm-cli">

```bash
swarm-cli stamp list
```

```bash
Stamp ID: f4b9830676f4eeed4982c051934e64113dc348d7f5d2ab4398d371be0fbcdbf5
Usage: 0%
Remaining Capacity: 4.00 GB
TTL: 5 hours 42 minutes 18 seconds
Expires: 2023-10-26

```
</TabItem>
</Tabs>


:::info
It is not possible to reupload unencrypted content which was stamped using an expired postage stamp. 
:::


## Checking the remaining TTL (time to live) of your batch

:::info
At present, TTL is a primitive calculation based on the current storage price and the assumption that storage price will remain static in the future. As more data is uploaded into Swarm, the price of storage will begin to increase. For data that it is important to keep alive, make sure your batches have plenty of time to live!
:::

In order to make sure your *batch* has sufficient *remaining balance* to be stored and served by nodes in its [*area of responsibility*](../../bee/reference/glossary.md#2-area-of-responsibility-related-depths), you must regularly check on its _time to live_ and act accordingly. The *time to live* is the number of seconds before the chunks will be considered for garbage collection by nodes in the network.

The remaining *time to live* in seconds is shown in the API in the returned json object as the value for `batchTTL`, and with Swarm CLI you will see the formatted TTL as the `TTL` value.


<Tabs
defaultValue="api"
values={[
{label: 'API', value: 'api'},
{label: 'Swarm CLI', value: 'swarm-cli'},
]}>
<TabItem value="api">

```bash
curl http://localhost:1633/stamps
```

```bash
{
  "stamps": [
    {
      "batchID": "f4b9830676f4eeed4982c051934e64113dc348d7f5d2ab4398d371be0fbcdbf5",
      "utilization": 0,
      "usable": true,
      "label": "",
      "depth": 20,
      "amount": "100000000",
      "bucketDepth": 16,
      "blockNumber": 30643611,
      "immutableFlag": true,
      "exists": true,
      "batchTTL": 20588,
      "expired": false
    }
  ]
}
```

</TabItem>

<TabItem value="swarm-cli">

```bash
swarm-cli stamp list
```

```bash
Stamp ID: f4b9830676f4eeed4982c051934e64113dc348d7f5d2ab4398d371be0fbcdbf5
Usage: 0%
Remaining Capacity: 4.00 GB
TTL: 5 hours 42 minutes 18 seconds
Expires: 2023-10-26

```
</TabItem>
</Tabs>

## Top up your batch

:::danger
Don't let your batch run out! If it does, you will need to restamp and resync your content.
:::

If your batch is starting to run out, or you would like to extend the life of your batch to protect against storage price rises, you can increase the batch TTL by topping up your batch using the stamps endpoint, passing in the relevant batchID into the HTTP PATCH request.


<Tabs
defaultValue="api"
values={[
{label: 'API', value: 'api'},
{label: 'Swarm CLI', value: 'swarm-cli'},
]}>
<TabItem value="api">

```bash
curl -X PATCH "http://localhost:1633/stamps/topup/6d32e6f1b724f8658830e51f8f57aa6029f82ee7a30e4fc0c1bfe23ab5632b27/10000000"
```

</TabItem>

<TabItem value="swarm-cli">

List available stamps.

```bash
swarm-cli stamp list
```

Copy stamp ID.
```bash
Stamp ID: daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa4ea660de66aa62db
Usage: 13%
Remaining Capacity: 3.50 GB
TTL: 183 days 1 hour 37 minutes 8 seconds
Expires: 2024-05-02
```

Use `swarm-cli stamp topup` with the `--amount` and `--stamp` parameters set with the amount to topup in PLUR and the stamp ID.

```bash
swarm-cli stamp topup --amount 10000000  --stamp daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa
4ea660de66aa62db
```

Wait for topup transaction to complete.
```bash
⬡ ⬡ ⬢ Topup in progress. This may take a while.
Stamp ID: daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa4ea660de66aa62db
Depth: 20
Amount: 100000001000
```

</TabItem>
</Tabs>


## Dilute your batch

In order to store more data with a batch of stamps, you must "dilute" the batch. Dilution simply refers to increasing the depth of the batch, thereby allowing it to store a greater number of chunks. As dilution only increases the the depth of a batch and does not automatically top up the batch with more xBZZ, dilution will decrease the TTL of the batch. Therefore if you wish to store more with your batch but don't want to decrease its TTL, you will need to both dilute and top up your batch with more xBZZ.


<Tabs
defaultValue="api"
values={[
{label: 'API', value: 'api'},
{label: 'Swarm CLI', value: 'swarm-cli'},
]}>
<TabItem value="api">


Here we call the `/stamps` endpoint and find a batch with `depth` 24 and a `batchTTL` of 2083223 which we wish to dilute:

```bash
curl  http://localhost:1633/stamps
```

```json
{
    "stamps": [
        {
            "batchID": "0e4dd16cc435730a25ba662eb3da46e28d260c61c31713b6f4abf8f8c2548ae5",
            "utilization": 0,
            "usable": true,
            "label": "",
            "depth": 24,
            "amount": "10000000000",
            "bucketDepth": 16,
            "blockNumber": 29717348,
            "immutableFlag": false,
            "exists": true,
            "batchTTL": 2083223,
            "expired": false
        }
    ]
}
```

Next we call the [`dilute`](/api/#tag/Postage-Stamps/paths/~1stamps~1dilute~1{batch_id}~1{depth}/patch) endpoint to increase the `depth` of the batch using the `batchID` and our new `depth` of 26:

```bash
curl -s -XPATCH http://localhost:1633/stamps/dilute/0e4dd16cc435730a25ba662eb3da46e28d260c61c31713b6f4abf8f8c2548ae5/26
```
And a `txHash` of our successful transaction:

```bash
{
    "batchID": "0e4dd16cc435730a25ba662eb3da46e28d260c61c31713b6f4abf8f8c2548ae5",
    "txHash": "0x298e80358b3257292752edb2535a1cd84440c074451b61f78fab349aea4962b7"
}
```

And finally we use the `/stamps` endpoint again to confirm the new `depth` and decreased `batchTTL`:

```bash
curl  http://localhost:1633/stamps
```

We can see the new `depth` of 26 and a decreased `batchTTL` of 519265.

```json
{
    "stamps": [
        {
            "batchID": "0e4dd16cc435730a25ba662eb3da46e28d260c61c31713b6f4abf8f8c2548ae5",
            "utilization": 0,
            "usable": true,
            "label": "",
            "depth": 26,
            "amount": "10000000000",
            "bucketDepth": 16,
            "blockNumber": 29717348,
            "immutableFlag": false,
            "exists": true,
            "batchTTL": 519265,
            "expired": false
        }
    ]
}
```

</TabItem>

<TabItem value="swarm-cli">

List available stamps, make sure to use the `--verbose` flag so that we can see the batch depth.

```bash
swarm-cli stamp list --verbose
```

We have a stamp batch with depth 20 we want to dilute. Copy stamp ID of that batch.

```bash
Listing postage stamps...
Stamp ID: daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa4ea660de66aa62db
Usage: 13%
Remaining Capacity: 3.50 GB
Total Capacity (mutable): 4.00 GB
TTL: 182 days 4 hours 39 minutes 47 seconds
Expires: 2024-05-02
Depth: 20
Bucket Depth: 16
Amount: 100010002000
Usable: true
Utilization: 2
Block Number: 29734329
```

Use `swarm-cli stamp dilute` with the `--depth` and `--stamp` parameters set with the desired new depth and the stamp ID.

```bash
swarm-cli stamp dilute --depth 21 --stamp daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa4ea660de66aa62db
```

```bash
⬡ ⬡ ⬢ Dilute in progress. This may take a while.
Stamp ID: daa8c5b36e1cf481b10118a8b02430a6f22618deaa6ba5aa4ea660de66aa62db
Depth: 20
Amount: 100010002000
```

</TabItem>
</Tabs>

## Stewardship

The <a href="/api/#tag/Stewardship" target="_blank">stewardship endpoint</a> in combination with [pinning](./pinning.md) can be used to guarantee that important content is always available. It is used for checking whether the content for a Swarm reference is retrievable and for re-uploading the content if it is not.

An HTTP GET request to the `stewardship` endpoint checks to see whether the content for the specified Swarm reference is retrievable:

:::info
`stewardship` is not currently supported by Swarm CLI
:::

```bash
curl "http://localhost:1633/stewardship/c0c2b70b01db8cdfaf114cde176a1e30972b556c7e72d5403bea32e
c0207136f"
```
```json
{
  "isRetrievable": true
}
```

If the content is not retrievable, an HTTP PUT request can be used to re-upload the content:

```bash
curl -X PUT "http://localhost:1633/stewardship/c0c2b70b01db8cdfaf114cde176a1e30972b556c7e72d5403bea32ec0207136f"
```

Note that for the re-upload to succeed, the associated content must be available locally, either pinned or cached. Since it isn't easy to predict if the content will be cached, for important content pinning is recommended.
