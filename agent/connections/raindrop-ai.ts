import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.raindrop.ai/mcp",
  description: "Query agent issues, signals, dashboards, evals, and events, and hand investigations to Triage.",
  auth: connect({ connector: "mcp.raindrop.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
