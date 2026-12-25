"use client";

import dynamic from "next/dynamic";

// Loaded in the browser after the page, so the chat adds nothing to the page's HTML or first script.
export const SiteChatLoader = dynamic(() => import("./site-chat"), { ssr: false });
