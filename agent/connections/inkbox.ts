import { connect } from "@vercel/connect/eve";
import { defineMcpClientConnection } from "eve/connections";

export default defineMcpClientConnection({
  url: "https://inkbox.ai/mcp/vercel",
  description: "Give an agent its own email, phone number, SMS, iMessage, and WhatsApp identity.",
  auth: connect({ connector: "inkbox.ai/" + process.env.VERCEL_PROJECT_ID, autoProvision: true }),
});
