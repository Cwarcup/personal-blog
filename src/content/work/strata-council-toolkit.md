---
title: Strata council toolkit
summary: Turning years of a volunteer council's email, chat, minutes and bylaws into something you can search, query and cite.
order: 2
stack: [Claude Code, Python, SQLite full-text search, knowledge graph, custom Claude skills, launchd]
role: Volunteer council member, sole developer
figure:
  src: /work/strata-council-toolkit.svg
  alt: Diagram of sources (email, chat, minutes, documents, recordings) flowing into a search index and a knowledge graph, which Claude skills query.
  kind: diagram
---

## The problem

I sit on the volunteer council for my building. Every decision depends on history: what was approved, who quoted what, what the bylaws actually say. That history was scattered across years of email threads, group chats, PDFs, spreadsheets and meeting minutes. Answering a simple question meant an evening of digging.

## What I built

A local toolkit that pulls every source into one place and keeps it current on a schedule:

- **Search** across email, chat, minutes, quotes, invoices and scanned documents, including Word, Excel and PDFs.
- **A knowledge graph** of people, vendors, decisions and money, so questions like "how much have we paid this vendor" or "when was this approved, and by what vote" get a direct answer.
- **Bylaw and legislation lookup** that answers from the exact text and cites the section, instead of from memory.
- **Meeting minutes** drafted from the recording of each council meeting, checked against the record, then published as a shared doc.

## How I used Claude

I built it with Claude Code and packaged each capability as a Claude skill, so the council's questions go through tools that cite their sources rather than a model guessing. Scheduled jobs refresh the archive and the graph so answers stay current.

## Result

Questions that took an evening now take a minute, with a citation attached. Draft minutes are ready soon after the meeting instead of weeks later. The council makes decisions with the full history in front of it.
