const hre = require("hardhat");

async function main() {
  const initialSupply = 1_000_000; // 1 triệu token
  const Token = await hre.ethers.getContractFactory("DjuybuTex");
  const token = await Token.deploy(initialSupply);

  await token.waitForDeployment();

  console.log(`✅ DjuybuTex deployed at: ${await token.getAddress()}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
