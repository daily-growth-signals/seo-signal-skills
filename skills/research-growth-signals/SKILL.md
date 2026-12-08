---
name: research-growth-signals
description: Use for public social posts, profiles, discussions and trends, or SEO keywords, SERPs, competitors, GEO, backlinks, rankings, Semrush metrics, Similarweb traffic, and other website evidence via SignalDig.
slug: research-growth-signals
displayName: SignalDig Growth Research
version: 2.3.4
summary: Retrieve traceable public social and SEO signals through SignalDig's unified research tools.
tags: [seo, social, mcp, signaldig, research]
license: MIT
metadata:
  version: "2.3.4"
  homepage: "https://signaldig.com/"
---

# SignalDig Growth Research

Use the live MCP inventory and schema. The server alias and any local tool namespace are client-defined. Call the visible tool identifiers directly. If the required tool is missing, unreachable, or rejects authentication, stop and direct the user to [Connect SignalDig](https://signaldig.com/agent-setup). Use anonymous search only when explicitly requested and supported by the client. See [connection setup](references/setup-guide.md).

## Choose the Tool and Read the Matching Reference

| User need | Tool | Read before submitting |
| --- | --- | --- |
| Search X, Reddit, Xiaohongshu, Zhihu, or Threads by topic | `research_social_signals` | [Social search](references/social-search.md) and the [topic request example](references/mcp-contract.md#tool-research_social_signals) |
| Fetch a social post, profile, feed, comments, or a platform-specific search or ranking | `research_social_signals` | The matching platform or entity section in [Social resources](references/social-resources.md) and its matching [contract section](references/mcp-contract.md#unified-social-resource-operations) |
| Research keywords, SERPs, competitors, GEO, links, rankings, or website traffic | `research_seo_signals` | [SEO research](references/seo-research.md) and the matching [SEO call example](references/mcp-contract.md#tool-research_seo_signals) |
| Explicitly requested free search or free keyword difficulty | The matching Social or SEO tool | The relevant free operation in the [MCP contract](references/mcp-contract.md) |

For any Social search with metric thresholds or same-query continuation, read the [filter and paging rules](references/social-search.md#social-search-with-metric-thresholds) before calling the tool. Read the relevant sections only. If the live schema differs from the examples, use the live schema. When the tool supports `action="discover"`, call it only if you need to confirm available queries, target fields, or access requirements.

## Execute and Report

1. Match the requested topic, platforms, market, language, time, filters, and budget. Select one `scope.platforms` entry for a single-platform topic search or one `scope.data_scopes` entry for a single SEO evidence family. Keep refresh off unless asked. Clarify only ambiguity that materially changes the request.
2. For formal research, submit once with a non-empty `request` and the matching `scope` or named `operation` and `target`. If both Social and SEO are needed, submit one bounded analysis per tool and keep the IDs separate. Reuse terminal results unless the user asks for a refresh or changes scope.
3. Poll the returned `analysis_id` with `action="get"` and `view="status"` after `retry_after_seconds`. Stop at `completed`, `partial`, or `failed`. Treat pre-terminal coverage as provisional and keep polling slow jobs without resubmitting. Use the documented free-operation polling sequence for free calls.
4. Read one dataset per `view="results"` call. Reuse the returned cursor with the same tool, dataset, and ordered IDs to page through collected records. An unbounded “more” request allows one extra page. Ask for a cap before a complete export. Use the [Social continuation rules](references/mcp-contract.md#social-metric-filters-and-coverage) to collect more source records and the [result rules](references/mcp-contract.md#result-reading-and-failure-handling) for read errors.
5. Base findings on terminal evidence. Report actual coverage, counts, public links, limitations, and the analysis ID. Treat missing metrics as unknown. Deduplicate by public ID and do not merge unlike metrics. Preserve available evidence on partial failure and describe the affected coverage. If the deadline is reached, return the current ID and status for resumption. Provide a full export only on request and claim inspection of linked content only when the evidence includes it.
6. Keep providers, workflows, bindings, internal configuration, billing internals, and request traces private. Never expose machine error codes in a user-facing response. If research fails, explain the user-visible limitation without guessing at internal causes.
