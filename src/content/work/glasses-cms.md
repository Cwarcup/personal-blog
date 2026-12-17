---
title: GlassesCMS
summary: Replacing a 1996 Access database for a retail optical store with a modern web app, with a migration built to carry over all 630,000 historical orders.
order: 3
stack: [Next.js 16, TypeScript, PostgreSQL 16, Prisma 7, Tailwind CSS 4, shadcn/ui, Claude Code]
role: Sole developer
figure:
  src: /work/glasses-cms.svg
  alt: Diagram of the migration from a 1996 Microsoft Access database to PostgreSQL, feeding a Next.js app for customers, prescriptions, inventory, orders and invoices.
  kind: diagram
---

## The problem

A family-run optical store was running its entire business on a Windows application built on Microsoft Access in 1996. It held decades of customers, prescriptions and sales, ran on one aging PC, and nobody could change it.

## What I built

A web app that does everything the old system did, and keeps every record from it:

- **Customers and prescriptions:** search, edit and track lens and contact prescriptions over time, with doctor references.
- **Inventory:** 127,000+ SKUs across frames, sunglasses, contact lenses and accessories, with forms that adapt to the product type.
- **Orders and invoicing:** 630,000+ historical orders with line items and payments, plus new invoices with product search, GST and PST, split payments and automatic stock updates.
- **Migration:** a repeatable tool that moves the Access database into PostgreSQL, so the switch-over can be rehearsed until it's boring.

## How I used Claude

Claude Code did the heavy lifting on reverse-engineering the Access schema, writing the migration and generating the CRUD screens, while I made the calls on data model, edge cases and what the staff actually need at the counter. The repo carries its own `CLAUDE.md` so every session starts with the business rules.

## Result

A modern, maintainable system that reproduces everything the old one did, with a migration that has been run end to end against the real data. Built by one developer.
