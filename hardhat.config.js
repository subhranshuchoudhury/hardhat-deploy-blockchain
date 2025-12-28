import { defineConfig } from "hardhat/config";
// Import the plugin object directly
import hardhatToolboxMochaEthersPlugin from "@nomicfoundation/hardhat-toolbox-mocha-ethers";

export default defineConfig({
    // Pass the actual object, not the string
    plugins: [hardhatToolboxMochaEthersPlugin],
    solidity: {
        version: "0.8.20",
        settings: {
            evmVersion: "paris" // Required for Ganache/Docker compatibility
        }
    },
    networks: {
        ganache: {
            type: "http",
            url: "http://127.0.0.1:8545",
            accounts: ["0x316a175220242dc2bc8e7a00af32048cc9773bdafe3688c70d1de841cb8c34e8"],
        }
    }
});