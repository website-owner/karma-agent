import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://www.aiseocrew.com/mcp",
  description: "Find customer search terms, check page SEO, and write and publish articles.",
  auth: connect({ connector: "www.aiseocrew.com/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
