"use client";

// The site's chat. It answers on the visitor's own AI account through AI Connect, with the search tools of
// /api/mcp, so the site holds no AI key and pays for no answers.

import { useState } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import { AiChatPopup, AiConnectProvider } from "@tensorpass/aiconnect-react";
import "@tensorpass/aiconnect-react/styles.css";
import "./site-chat.css";
import { chatPolicy } from "@/lib/ai/chatPolicy.mjs";
import { TENSORPASS_SITE_KEY } from "@/lib/ai/site-key";

export default function SiteChat() {
  const [client] = useState(
    () =>
      new AiConnect({
        siteKey: TENSORPASS_SITE_KEY,
        signInCallback: "/aiconnect/callback",
      }),
  );
  return (
    <AiConnectProvider client={client} locale="en">
      <AiChatPopup
        title="Ask about Uzair"
        intro="What would you like to know?"
        placeholder="Ask a question"
        system={chatPolicy.instructions}
        mcp="/api/mcp"
        guards={chatPolicy}
        suggestions={chatPolicy.sampleQuestions}
        toolLabels={{ search_site: "Searching the site", read_page: "Reading the page" }}
      />
    </AiConnectProvider>
  );
}
