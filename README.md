# Flashbots Private Relay

This repository demonstrates how to protect high-value DeFi operations (like large swaps or liquidations) from MEV searchers. By using the Flashbots Relay, your transactions remain invisible in the public mempool until they are included in a block.

## Why use this?
* **Front-running Protection**: Bots cannot see your transaction to jump ahead of you.
* **No Reverted Fees**: If your transaction would fail, it is not included in a block, saving you gas fees on certain RPCs.
* **Privacy**: Strategic trades are hidden from competitors until execution.

## Components
* **Relay Script**: A Node.js implementation using `flashbots` ethers provider.
* **Bundle Logic**: How to group multiple transactions (e.g., Approve + Swap) into a single atomic bundle.
