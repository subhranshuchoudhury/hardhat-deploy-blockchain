import { network } from "hardhat";

async function main() {
    // 1. Explicitly connect to the network
    const { ethers, networkName } = await network.connect();

    const candidateNames = ["Alice", "Bob", "Charlie"];
    const durationInMinutes = 60;

    console.log(`🚀 Deploying Voting contract to: ${networkName}`);

    // 2. Use the 'ethers' instance provided by the connection
    const voting = await ethers.deployContract("Voting", [candidateNames, durationInMinutes]);

    console.log("⏳ Waiting for deployment to confirm...");
    await voting.waitForDeployment();

    const address = await voting.getAddress();
    console.log(`✅ Success! Voting contract deployed to: ${address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});