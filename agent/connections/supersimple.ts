import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://app.supersimple.io/mcp",
  description: "Answer business questions from your company's semantic layer and knowledge graph.",
  auth: connect({ connector: "app.supersimple.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
