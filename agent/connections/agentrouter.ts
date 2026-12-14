import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.agentrouter.to/",
  description: "Find and run thousands of API tools through one connection, paid from your balance.",
  auth: connect({ connector: "mcp.agentrouter.to/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
