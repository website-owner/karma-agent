import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://mcp.wordsintomusic.com/mcp",
  description: "Create songs from prompts or your own lyrics, and get private download links.",
  auth: connect({ connector: "mcp.wordsintomusic.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
