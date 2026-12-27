---
title: Agent Control Tower
summary: One gateway for AI agents, with budgets, PII redaction, and checks that a finished job produced the file it promised.
kind: build
number: "09"
order: 7
status: Open source project
withVulnfox: true
stack: [Python, PostgreSQL, Redis, OpenAI-compatible API, OpenTelemetry, Tempo, Grafana]
stats:
  - { value: "30 / 30", label: end-to-end checks pass }
  - { value: "11 ok, 29 refused", label: 40 parallel calls on a small budget, never overspent }
  - { value: "0", label: fake completions accepted, a missing file or the wrong shape is rejected }
  - { value: "27", label: unit tests pass }
limits:
  - Uses stand-in models. It has never called a live Ollama node or a paid provider.
  - PII detection is pattern based. Names and street addresses get through.
  - The verifier checks shape, not truth. It can prove a CSV has the promised columns, not that the numbers are right.
  - No streaming yet, and Compose only.
videos: { promo: agent-control-tower-promo, promoLength: "1:14", demo: agent-control-tower-demo, demoLength: "1:15" }
updated: 2026-12-16
---

## The problem

Teams that give agents an API key find out about cost at the end of the month, can't say which model answered a given request, and get "task completed" messages from agents that produced nothing. Jobs stall without anyone noticing. Prompts carry customer emails and card numbers to whichever provider the agent happened to pick.

## What I built

A self-hosted gateway between a team's agents and the models they call. It answers three questions.

**Who spent what?** Every call goes through one OpenAI-compatible endpoint with a per-team key, a monthly budget with a hard stop, rate and concurrency limits, and a usage ledger in Postgres.

**What left the building?** Emails, card numbers, IBANs, phone numbers and API keys are swapped for placeholders before any model sees the prompt. Requests with PII stay on the local model. Text that tries to take over the model is flagged or blocked.

**Was "done" actually done?** Agent jobs declare the file they'll produce. When an agent says it's finished, a verifier checks the file exists, was written during this job, and has the promised shape. Agents that lie, write the wrong thing or stop responding are caught, and their owner is told.

## Why not LiteLLM or Langfuse

My first design used them. LiteLLM's budget features need its own database setup and Langfuse adds its own stack. I wanted the budget and verification logic small enough to read in one sitting and test exactly, so the request path is about 250 lines of standard-library Python, and traces go to Tempo through OpenTelemetry.
