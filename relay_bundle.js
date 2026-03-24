const { ethers } = require("ethers");
const { FlashbotsBundleProvider } = require("@flashbots/ethers-provider-bundle");

async function main() {
  // 1. Setup Providers
  const provider = new ethers.JsonRpcProvider("https://eth-mainnet.g.alchemy.com/v2/YOUR_KEY");
  
  // Flashbots requires a standard 'auth' signer to identify your bundle (reputation-based)
  const authSigner = ethers.Wallet.createRandom(); 
  const userSigner = new ethers.Wallet("USER_PRIVATE_KEY", provider);

  const flashbotsProvider = await FlashbotsBundleProvider.create(
    provider,
    authSigner,
    "https://relay.flashbots.net"
  );

  // 2. Construct Bundle
  const transaction = {
    to: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D", // Uniswap V2 Router
    data: "0x...", // Encoded swap data
    type: 2, // EIP-1559
    maxFeePerGas: ethers.parseUnits("50", "gwei"),
    maxPriorityFeePerGas: ethers.parseUnits("2", "gwei"),
    gasLimit: 250000,
  };

  const bundle = [
    {
      signer: userSigner,
      transaction: transaction
    }
  ];

  // 3. Send Bundle for the next block
  const blockNumber = await provider.getBlockNumber();
  const targetBlock = blockNumber + 1;

  console.log(`Targeting block: ${targetBlock}`);
  
  const signedBundle = await flashbotsProvider.signBundle(bundle);
  const simulation = await flashbotsProvider.simulate(signedBundle, targetBlock);

  if ("error" in simulation) {
    console.error(`Simulation Error: ${simulation.error.message}`);
  } else {
    console.log("Simulation Success! Sending bundle...");
    const bundleSubmission = await flashbotsProvider.sendRawBundle(signedBundle, targetBlock);
    
    const waitResponse = await bundleSubmission.wait();
    console.log(`Bundle Status: ${waitResponse === 0 ? "Included" : "Skipped/Failed"}`);
  }
}

main();
