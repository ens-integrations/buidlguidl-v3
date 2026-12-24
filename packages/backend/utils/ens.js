const { getAddress } = require("@ethersproject/address");
const { createPublicClient, http } = require("viem");
const { mainnet } = require("viem/chains");
const { normalize } = require("viem/ens");

// ethers v5 reads the ENS registry and resolvers directly. viem uses the ENS Universal Resolver, needed for ENSv2.
const client = createPublicClient({ chain: mainnet, transport: http(process.env.RPC_URL) });

// Return the ENS for a given address or the empty string if not found.
const getEnsFromAddress = async address => {
  try {
    const reportedEns = await client.getEnsName({ address });
    const resolvedAddress = await client.getEnsAddress({ name: normalize(reportedEns) });

    if (getAddress(address) === getAddress(resolvedAddress)) {
      return reportedEns;
    }

    return "";
  } catch (e) {
    return "";
  }
};

module.exports = {
  getEnsFromAddress,
};
