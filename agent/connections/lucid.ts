import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.lucid.app/mcp",
  description: "Create and collaborate on diagrams.",
  auth: connect({ connector: "mcp.lucid.app/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
