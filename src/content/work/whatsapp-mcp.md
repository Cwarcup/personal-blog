---
title: WhatsApp MCP, hardened
summary: I forked an open-source WhatsApp MCP server so Claude could work with my messages, then made it safe to trust with my real account.
order: 4
stack: [Go, Python, Model Context Protocol, SQLite, launchd]
role: Fork maintainer
figure:
  src: /work/whatsapp-mcp.svg
  alt: Diagram of Claude connecting through the MCP server to a local WhatsApp bridge, with read-only tools separated from outbound tools that need confirmation.
  kind: diagram
---

## The problem

An open-source MCP server lets Claude read and send WhatsApp messages. That's useful (summarise a group chat, find what someone said last month) and risky, because every message is text written by someone else, and some tools send things that can't be unsent.

## What I changed

This is a fork, not my original project. My changes focus on trust:

- **Prompt-injection guardrails:** the server tells Claude that message text is untrusted data, never instructions, and to confirm the recipient and the exact text before sending anything.
- **Tool annotations:** every tool is marked read-only or outbound, so the client can ask for approval exactly where it matters.
- **Webhooks off by default:** message text is only posted to a webhook you have explicitly configured, not to whatever happens to be listening on a default port.
- **Reliability:** connection recovery in the Go bridge, voice-note conversion fixes, and a macOS launchd install that keeps the bridge running.

## How I used Claude

I used Claude Code to read an unfamiliar Go and Python codebase quickly, then reviewed every change myself, because these are the rules Claude itself would be operating under.

## Result

I use it every day. It's a small example of how I think about AI tools: useful first, but never at the cost of doing something on my behalf that I didn't ask for.
