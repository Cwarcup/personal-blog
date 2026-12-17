---
title: Home Budget
summary: A household budget dashboard I built and keep up to date by talking to Claude, instead of maintaining a spreadsheet by hand.
order: 1
stack: [Claude, Claude Duet artifacts, Data artifact]
role: Designer and builder
figure:
  src: /work/home-budget.svg
  alt: Sketch of the budget dashboard with sample categories and monthly bars. All numbers are made up.
  kind: diagram
---

## The problem

Our household budget lived in a spreadsheet that only one person understood and nobody wanted to update. Categories drifted, the monthly review got skipped, and the numbers stopped meaning anything.

## What I built

A budget dashboard that lives as a Claude Duet data artifact. It shows spending against plan by category and month, flags the categories running hot, and keeps the history in one place we can both open.

## How I used Claude

Claude is the interface. Instead of editing cells, I paste in a statement or describe a change ("move the car insurance to quarterly", "add a category for the dog") and Claude updates the data and the dashboard together. I designed the categories, the views and the rules for how transactions get classified, then let Claude do the clerical work.

## Result

The monthly review takes minutes instead of an evening, and it actually happens. It's also the clearest example I have of the pattern I like most: a small, specific tool shaped around how two people actually work, built in a weekend.
