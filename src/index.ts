import Fastify from "fastify";
import "dotenv/config";
import {
  createPublicClient,
  http,
  parseEther,
  formatEther,
  erc20Abi,
} from "viem";
import { bsc } from "viem/chains";

const fastify = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        colorize: true,
        translateTime: "SYS:standard",
        ignore: "pid,hostname",
        singleLine: true,
      },
    },
  },
});

// Check if .env.port is set
if (!process.env.PORT) {
  throw new Error("PORT is not set");
}
const port = Number(process.env.PORT);

// Check if .env.bsc_rpc_url is set
if (!process.env.BSC_RPC_URL) {
  throw new Error("BSC_RPC_URL is not set");
}
// Initialize public client
const publicClient = createPublicClient({
  chain: bsc,
  transport: http(process.env.BSC_RPC_URL),
});

// Token addresses
const maigaTokenAddress =
  "0xcd1679f117E81DEfc4f0009311DDc23fC1AE4a5E" as `0x${string}`;
const oMaigaTokenAddress =
  "0x53298026808fc3Cd5619aA4C2410C4064Ef606bF" as `0x${string}`;

fastify.get("/total-supply", async (request, reply) => {
  try {
    return reply.status(200).send(1000000000);
  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ error: "Internal server error" });
  }
});

fastify.get("/circulating-supply", async (request, reply) => {
  try {
    const balance = await publicClient.readContract({
      address: maigaTokenAddress,
      abi: erc20Abi,
      functionName: "balanceOf",
      args: [oMaigaTokenAddress],
    });
    const totalSupply = parseEther("1000000000");
    const converted = totalSupply - balance;
    return reply.status(200).send(Number(formatEther(converted)));
  } catch (error) {
    fastify.log.error(error);
    return reply.status(500).send({ error: "Internal server error" });
  }
});

fastify.listen({ port, host: "0.0.0.0" }, function (err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  fastify.log.info(`server listening on ${address}`);
});
