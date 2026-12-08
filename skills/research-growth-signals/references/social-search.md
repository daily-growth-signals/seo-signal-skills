# Social Search

Use only explicitly named platforms. If the choice materially affects the task and no platform was named, ask which to use. Match the query wording to the user's intended language. Use `search.language` only for a requested results-language filter and check platform support. For Threads discussions, use topic search.

## Social Submission

Translate the user's request into the live `research_social_signals` schema using the [submit field table](mcp-contract.md#topic-search-submit-fields):

- `request`: focused natural-language retrieval goal.
- `scope.platforms`: only explicitly requested supported platforms.
- `scope.time_range`: check the [platform time-range table](mcp-contract.md#topic-search-time-ranges-by-platform) before submitting a date constraint. Report wider platform windows or unsupported filters per source.
- `search.query`: preserve the user's explicit keyword or phrase. For a natural-language request, extract one focused search phrase. Keep the task description in `request` and filters in their documented fields. Do not append synonyms, examples, audience descriptions, or adjacent topics.
- `search.concepts` and `search.entities`: omit for a single-phrase search. Supply them only when the user asks to search those separate terms and the platform's query behavior fits that intent. Never write native search operators in these fields.
- `result_budget.total`: the requested total upper bound, or a modest default when absent. Use `result_budget.per_source` only when the user explicitly allocates counts by source.
- `research_depth`: use `quick`, `standard`, or `deep` only to reflect the user's stated depth; default to `standard`.
- `refresh`: normally `false`.

## Social Search With Metric Thresholds

Apply this procedure per platform and search operation, including named Social searches that return one source page by default.

1. Check the live public input schema and the [Social metric and pagination contract](mcp-contract.md#social-metric-filters-and-coverage) for the requested metric, comparison, and threshold. Automatically send each supported condition in the documented structured field. A sort option alone does not enforce a threshold. For conditions the operation cannot accept, search with the supported parameters and use an explicit keyword field where available. Keep the metric condition separate from the keyword.
2. Inspect the first returned batch for the exact public metric at the requested level, such as post impressions versus video plays. Apply any remaining conditions to the actual numeric values, preserving strict versus inclusive boundaries. When several conditions must hold, count a match only if every condition is verified. Missing or null values are unknown. Keep results from different platforms and metrics distinct.
3. Report how many candidates were checked, how many had the required metric, and how many matched. If the metric is present but the batch yields zero matches or fewer than requested, describe the result as limited to the candidates checked. When a documented continuation is available and additional coverage was not already authorized, ask whether to check another page using the same conditions. For example, “I checked 20 X posts. All 20 reported views, and none exceeded 10,000. Should I check the next page for posts over 10,000 views?” If there is no supported continuation, report the coverage limit. If the user already requested a broader bounded search, continue within that scope and stop when the requested match count, page or candidate limit, or available results are exhausted.
4. If a non-empty batch has no usable value for a required metric, say it could not be evaluated and list the metrics actually available for that platform and operation. Do not substitute a different metric or fetch more pages solely to look for an unavailable field. If the batch is empty, report that no candidates were returned. An empty batch cannot establish metric availability, so mention only alternatives confirmed by the contract, if any.

When continuing, read already collected results before submitting a new source-page request. Use only the documented continuation for that operation, keep the keyword, platform, time window, and threshold, and deduplicate by stable public ID before updating the counts.

## Limits on Continuing a Social Search

- Every continuation under the same conditions must have a finite page or candidate limit, even when the user asks for broader coverage. Treat the user's limit as cumulative across calls for that search and respect the operation's supported maximum. If the user asks for more without stating a limit, use the existing one-additional-page rule. A target match count alone does not authorize repeated searches until it is met.
- When continuing with the same keyword and query conditions, state the page or candidate limit in the user's language and explain that later results tend to be less relevant. A changed keyword or query condition starts a separate search.
- Stop at the requested match count, the page or candidate limit, or the end of supported continuation, whichever comes first. Report the actual coverage and any shortfall, and do not restart the same search or automatically increase its budget to keep looking.

Do not encode provider-native sort values, search IDs, page numbers, native language operators, or continuation tokens. When the user asks for up to 200 matching Xiaohongshu items, submit `result_budget.total=200`; the service owns bounded page traversal and reports the achieved count.

For topic search, bind each structured metric constraint to its supported source. If the user says only “popular” or “high engagement,” omit a numeric constraint and let the service report actual coverage.

Zhihu supports bounded public topic retrieval through the same Social Tool and `social_posts` Dataset. Treat a returned source limit or unsupported language/time constraint as coverage information; do not resubmit with guessed native parameters.
