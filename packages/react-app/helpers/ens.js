import { createClient, http } from "viem";
import { mainnet } from "viem/chains";
import { getEnsAddress, getEnsName, normalize } from "viem/ens";

// ethers v5 reads the ENS registry and resolvers directly. viem uses the ENS Universal Resolver, needed for ENSv2.
const getEnsClient = provider => createClient({ chain: mainnet, transport: http(provider.connection.url) });

export const resolveName = async (provider, name) => getEnsAddress(getEnsClient(provider), { name: normalize(name) });

export const reverseResolve = async (provider, address) => getEnsName(getEnsClient(provider), { address });
