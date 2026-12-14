import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://api.smith.langchain.com/mcp",
  description: "Inspect LLM traces, prompts, datasets, and evaluations.",
  auth: connect({ connector: "api.smith.langchain.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
