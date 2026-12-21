# SEO Research

## SEO Submission

- Add backlink, ranked-keyword, or traffic-estimation scopes only when the user asks for that evidence.
- Submit `geo_score` alone with `scope.domain`, `market: "US"`, and `language: "en"`. Omit `keyword`.

Choose the SEO operation before submitting. Follow the matching call sequence in
[the SEO call examples](mcp-contract.md#tool-research_seo_signals). For formal reads, use the returned
`analysis_id` on the same connection and read the dataset mapped to the submitted scope. Free keyword
difficulty is opt-in and includes the free operation on every read.

## Choose the protocol and evidence

Use [typed SEO submit](mcp-contract.md#typed-seo-submit) when the client and discovery
support the requested query. Keep each keyword, domain or target inside its query object.
The queries below require `scope.queries`. See the contract for parameters, examples
and [independent result reads](mcp-contract.md#read-each-accepted-query).

- When discovery lists `spyfu_organic_keywords`, use it for a bounded domain ranking list. It takes a domain and optional ranking filters, ordering and offset controls. Use ranking URLs and position changes for competitor gaps. Treat clicks as estimates. Read the same-named dataset.
- When discovery lists `google_trends_related`, use it to expand a keyword with Top and Rising queries for the selected window, market and search property. Top is relative interest. Rising is growth, which can include Breakout. Read the same-named dataset.
- Use `bing_keyword_suggestions` to expand one seed keyword. Omit both locale fields for Bing’s default market, or supply a supported country and language pair. Read the `keywords` list in its original order. An empty list means the lookup returned no suggestions. Search volume and web rankings require separate evidence.
- When discovery lists `google_autocomplete`, use it for a search prefix and optional cursor position. Preserve trailing spaces, market, interface language and suggestion type. Relevance is an ordering signal, not search volume.
- When discovery lists `google_related_searches`, use it to collect suggestions, related searches, and People Also Ask from a query. Preserve the distinction between these groups. Use the search filters defined by discovery and read the same-named dataset.

For a keyword demand assessment, get monthly volume, KD and CPC in USD from the exact
`semrush_keywords` match in the requested database. Do not add synonym volumes. If volume
is low, zero or missing, check the same term and market on a [Trends timeline](mcp-contract.md#trends-windows)
before judging demand. Use SERP results to distinguish guides, tools and product pages.
Respect single-source requests and flag any unanswered demand question.

## Classic SEO fields

- `request`: a required, non-empty natural-language research goal on every classic SEO submit, including retries and single-scope requests.
- `scope.market` and `scope.language`: optional for a Bing-only SERP submit; supply both for other classic submissions. Bing keyword suggestions use the typed submission described above. Check the [market and language table](mcp-contract.md#seo-market-and-language-by-data-scope) before promising country-specific results.
- `scope.keyword`: required by the current formal schema except for `geo_score`, `semrush_overview`, and `similarweb_overview`. It is also required alongside `target` for target-level scopes. If the user gives only a target and a keyword is required, ask for the missing input rather than inventing one.
- Require `scope.domain` for domain rank overview, competitor analysis, GEO visibility, and Geo Score.
  For keyword overview, related keywords, SERP, trends, and X recent search, omit it unless the user
  supplied a relevant site. In SERP, a supplied domain enables target-site match markers.
- When the user asks only for SERP, submit `scope.data_scopes: ["serp"]` and read `serp_results`.
- Use `scope.target` for backlink analysis, ranked-keyword inventory, or traffic estimation when the target is a domain, subdomain, or webpage URL. Do not send both `domain` and `target`.
- For classic submit, provide an explicit, non-empty, unique `scope.data_scopes` list. Select only the evidence needed for the user's goal.
- `scope.search_engine`: set only from the user's explicit engine choice; otherwise use the service default.
- `research_depth`: default `standard`.
- `refresh`: normally `false`.

Keep research language separate from response language. Do not expose or construct provider tasks, locations, endpoints, devices, or internal capability names.

Use the [scope and dataset mapping](mcp-contract.md#tool-research_seo_signals). Omit `bulk_pages_summary`, which is outside the public research contract.

### Semrush and Similarweb

Use the matching query on the authenticated `research_seo_signals` tool. The table shows classic submissions. For typed SEO put the listed input inside the query object.

| User request | Only value in `scope.data_scopes` | Target |
| --- | --- | --- |
| Semrush keyword difficulty, Semrush KD, or 查 Semrush 的关键词难度 | `semrush_keywords` | `keyword` |
| Semrush domain overview or domain metrics | `semrush_overview` | Bare `domain` |
| Similarweb website traffic, visits, traffic channels, or 查 Similarweb 的网站流量 | `similarweb_overview` | Bare `domain` |

Include `market` and `language`. Omit `target` and `search_engine`. Send only the target
shown in the table. Use a separate analysis for
each requested scope, then poll and read the same-named Dataset using its `analysis_id`.
Semrush uses `market` as the regional database. Similarweb reports website-wide metrics.

For Semrush KD, report `keyword_difficulty` on the matching term in `items[].data.items`.
An empty Semrush result, a missing score, or Similarweb `found=false` is a data limitation.
When the named source is unavailable, say so. Do not substitute generic SEO scopes or free tools.
See [website research examples](mcp-contract.md#semrush-and-similarweb).

Use these as semantic examples for target-level scopes:

| User's direct evidence need | Allowed scope |
| --- | --- |
| Incoming links, referring domains, or link profile | `backlink_analysis` |
| Queries or keywords for which the target currently ranks | `ranked_keywords` |
| Estimated organic or paid traffic for the target | `bulk_traffic_estimation` |

These examples are not keyword triggers. Infer the evidence needed from the requested outcome and
context. A broad site audit does not automatically require all three, but a request to explain organic
visibility may reasonably combine ranking and traffic evidence even if the user does not name those
Datasets. When one goal needs both domain-based evidence and target-level evidence, submit the minimum
separate analyses required by the mutually exclusive `scope.domain` and `scope.target` inputs, keep their
`analysis_id` values separate, and synthesize only after both reach a terminal state.
