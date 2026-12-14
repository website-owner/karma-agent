import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://quicktion.io/mcp",
  description: "Save emails to Notion, Google Sheets, Airtable, Linear, Trello, or Google Drive.",
  auth: connect({ connector: "quicktion.io/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
