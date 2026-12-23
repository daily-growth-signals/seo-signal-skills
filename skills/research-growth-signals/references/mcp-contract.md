# SignalDig Unified Research MCP Contract

The public research connection exposes two asynchronous business tools. The live inventory and schema are authoritative; never construct another tool name.

## Tool: `research_social_signals`

### Topic search submit fields

| Field | Required | Accepted values and behavior |
| --- | --- | --- |
| `action` | Yes | `submit`. |
| `operation` | No | Defaults to `topic_search`. |
| `request` | Yes | Non-empty text, 1–2,000 characters. Describe the user's goal. Put the exact search text in `search.query` when available. |
| `scope.platforms` | Yes | 1–5 distinct entries from `x`, `reddit`, `xiaohongshu`, `zhihu`, `threads`. Include only the requested platforms. |
| `scope.time_range` | No | `relative`, `absolute`, or `recent`. See the [platform time-range table](#topic-search-time-ranges-by-platform) for required subfields and effective windows. |
| `search.query` | No | Search text, 1–512 characters. If omitted, the request text supplies the fallback. Use structured constraints instead of platform search operators. |
| `search.concepts`, `search.entities` | No | Up to 20 strings each, 1–120 characters per string. For Reddit, Xiaohongshu, Zhihu, and Threads, non-empty lists take precedence over `search.query` and are joined into one query with spaces. They do not run separate searches. Omit both for a single phrase. |
| `search.language` | No | Language code such as `en`, `zh`, or `zh-CN`. Currently applied as a results language filter on X. Other topic platforms report this constraint as unsupported. |
| `search.search_scope` | No | `auto` by default. `recent` and `full_archive` are X-specific and require X in `scope.platforms`. |
| `search.source_constraints` | No | Up to 20 items. Every item names its sources and uses a documented [constraint kind and metric](#social-metric-filters-and-coverage). |
| `search.retrieval_mode` | No | `auto` (default) or `lexical`. |
| `result_budget.total` | No | Integer `1–200`, default `50`. This is the overall result limit, independent of page size. |
| `result_budget.per_source` | No | Map explicitly requested platforms to positive integer limits. Their sum must fit within `result_budget.total`. |
| `result_budget.allocation` | No | `balanced`, the default and only accepted value. |
| `max_results` | No | Legacy alternative to `result_budget`, integer `1–200`. Supply at most one of the two. |
| `research_depth`, `refresh` | No | `quick`, `standard` (default), or `deep`; Boolean `refresh` defaults to `false`. |

Topic submits use `scope` and optional `search`. Use `target` only with its matching resource operation. Reserve result paging fields for `get` calls.

Example for a user asking for up to 50 discussions about GPT-6 on X from the last 30 days. Add other platforms only when the user requests those sources.

```json
{
  "action": "submit",
  "request": "Find recent discussions about GPT-6 on X",
  "scope": {
    "platforms": ["x"],
    "time_range": {"mode": "relative", "value": "30d"}
  },
  "search": {
    "query": "GPT-6",
    "language": "en",
    "retrieval_mode": "auto"
  },
  "result_budget": {"total": 50},
  "research_depth": "standard",
  "refresh": false
}
```

### Formal status and result fields

| Read | Fields |
| --- | --- |
| Status | `action: "get"`, `view: "status"`, and either one `analysis_id` or `analysis_ids` containing 1–8 ordered IDs. |
| Results | `action: "get"`, `view: "results"`, one ID or ordered IDs, and one `dataset`. `page_size` is optional, an integer `1–100` with default `50`. For the next result page, set `result_cursor` to the returned `page.next_cursor` and keep the original dataset and ID order. |
| Legacy results without `view` | `action: "get"`, one `analysis_id`, optional `result_cursor`, and optional `result_page_size` (`10–100`, default `50`). Prefer the explicit results view and `page_size` for new calls. |

Status example:

```json
{"action": "get", "analysis_id": "<returned analysis_id>", "view": "status"}
```

Results:

```json
{
  "action": "get",
  "analysis_id": "<returned analysis_id>",
  "view": "results",
  "dataset": "social_posts",
  "page_size": 20
}
```

The service validates and maps all platform-native parameters. `result_budget.total` is a hard upper bound across the explicitly requested platforms. It does not authorize additional platforms, broader queries, or unbounded traversal. Constraints must be source-scoped; likes/replies/reposts belong to X, while score/comments belong to Reddit.

Check source limits and unsupported constraints in `coverage` and `limitations`. Read [Quora operations](#quora-resources) for direct Quora requests.

Formal Social submits always require a non-empty `request`. On formal get, omit
`operation`, including after named resource submits; the analysis ID identifies the operation. Poll with
`{"action":"get","analysis_id":"<id>","view":"status"}`.
Read topic evidence with `view="results", dataset="social_posts"`. For named resource operations,
use `social_resources` unless the [entity operation](#social-entity-retrieval) specifies `social_posts`
or `social_profiles`.

For explicit free Social search, submit `operation="free_channel_search"` with
`channel_query={channel, keyword}`. Poll using only `action="get"`, the same
`operation`, and the complete returned `analysis_id` on the same connection.
Wait for `poll_after_seconds` between reads.

### Topic search time ranges by platform

Set `scope.time_range` to `{"mode":"relative","value":"7d"}` for a lookback from submission time. Use positive integers with `h`, `d`, or `w`. For fixed dates, use `mode: "absolute"` with timezone-aware `start` and `end`, with `end` after `start`. `{"mode":"recent"}` adds no explicit date filter.

| Platform | Relative time | Absolute time |
| --- | --- | --- |
| X | Applies explicit start and end timestamps. With `search.search_scope: "auto"`, requests outside the last seven days use archive search. Explicit `recent` rejects ranges outside that window. | Applies explicit timestamps. Archive search requires a bounded range. |
| Reddit | Maps to hour, day, week, month, or year. For example, `2d` uses a week and `30d` uses a month. These are platform windows and can differ from the requested duration. | Unsupported. |
| Xiaohongshu | Use `1d`, `7d` (or `1w`), or `26w` for day, week, and half-year windows. Other requests such as `30d` have no matching native filter. | Unsupported. |
| Zhihu | Maps to day, week, month, three months, half-year, or year. For example, `30d` uses a month. Ranges over 366 days are unsupported. | Unsupported. |
| Threads | Unsupported for topic search. | Unsupported. |

For a multi-platform request, the same `scope.time_range` is evaluated separately for each platform. Report the effective window or lack of filtering per platform using terminal `coverage` and `limitations`. An accepted request or a platform time bucket does not establish exact date coverage. These rules apply to `topic_search`; named resource operations use their own documented `target` fields.

### Social metric filters and coverage

For formal topic searches, each `search.source_constraints` entry uses a `kind` and 1–5 distinct `sources` selected from the requested platforms. Supported kinds are `exclude_reposts` (X only, no metric or value) and `minimum_metric`. Each `minimum_metric` entry takes `sources`, `metric`, `operator: "gte"`, and an integer `value` from 0 to 2,147,483,647. X accepts `likes`, `replies`, and `reposts`; Reddit accepts `score` and `comments`. For a strict lower bound on integer counts, encode the next integer when it fits the schema. For example, “more than 100 likes on X” maps to:

```json
{"kind":"minimum_metric","sources":["x"],"metric":"likes","operator":"gte","value":101}
```

X post impressions (`impression_count` in returned post metrics) can be present in results, but are not accepted as a topic-search `minimum_metric`. For “AI Image Generation Prompt, over 10K views,” search the keyword and check the returned post impression counts for values greater than 10,000. Named resource searches accept only their documented `target` fields. Check the specific operation for an exact threshold parameter before using one. Free channel search accepts only the channel and keyword.

Inspect terminal coverage and limitations before claiming that a requested threshold was enforced. When filtering returned records, treat missing counts as unknown and distinguish an empty batch, an unavailable metric, and a batch with observed values but no matches.

For additional coverage within the user's authorized scope:

| More results available | How to continue |
| --- | --- |
| `page.has_more=true` with `page.next_cursor` | Read the next page of already collected results with `result_cursor`, the same analysis ID or ordered IDs, and the same dataset. |
| A named resource operation reports another source page | Submit one bounded request with the same search target and the continuation field documented for that operation. Poll and read the new analysis. |
| A topic search reached its collection budget | If coverage confirms the budget limited collection and the user authorizes a higher bounded total, submit a new topic search with the same scope and conditions and the higher supported `result_budget.total`. Deduplicate overlapping candidates. |

An exhausted result cursor only describes already collected rows. Without a supported way to collect more, report the checked coverage and stop. Every continuation must also respect the [Social search depth limit](social-search.md#limits-on-continuing-a-social-search), including when the user authorizes broader coverage. Do not reset the page or candidate limit by starting a new analysis.

### Quora resources

| Operation | Target | Pagination |
| --- | --- | --- |
| `quora_question_search` | `quora_keyword`, optional `quora_page` (1–6, starts at 1) | Pass `data.next_page` as `quora_page`; null ends pagination. |
| `quora_question_detail` | `quora_question_url` (question URL or slug) | Single response containing question metadata, topics, related questions, and visitor-visible answers. Merged answers can include `original_question`. |
| `quora_question_answers` | `quora_question_url` (question URL or slug) | Pass `data.next_cursor` as `quora_cursor` while `data.has_more` is true. |
| `quora_topic` | `quora_topic` (topic URL or slug) | Pass `data.next_cursor` as `quora_cursor` while `data.has_more` is true. |

Submit one page per call and read the `social_resources` dataset. Cite question and answer URLs.
Search reflects public search coverage. Answer pages preserve source ranking and can contain fewer
than ten items. A short page can have a continuation cursor. Topic pages include related topics,
top writers, and questions with a leading answer when available.

## Social Entity Retrieval

The same Social Tool also accepts named operations for bounded public resources. See [Quora resources](#quora-resources) for the four Quora operations.

```json
{
  "action": "submit",
  "operation": "post_detail",
  "request": "查看这些 X 帖子的公开详情",
  "target": {"post_ids": ["123456789"]},
  "research_depth": "standard",
  "refresh": false
}
```

```json
{
  "action": "submit",
  "operation": "user_account_post",
  "request": "查看这个小红书账号的公开资料和发布帖子",
  "target": {"user_id": "5fdc60100000000001002787"},
  "research_depth": "standard",
  "refresh": false
}
```

`post_detail` is limited to X Post IDs. `user_account_post` is limited to a Xiaohongshu
profile token or public profile share URL and returns the public profile plus one bounded page of
posts. For posts-only retrieval, use a separate request:

```json
{
  "action": "submit",
  "operation": "user_posts",
  "request": "查看这个小红书账号的公开发布帖子",
  "target": {"share_url": "https://www.xiaohongshu.com/user/profile/abc"},
  "research_depth": "standard",
  "refresh": false
}
```

`user_posts` returns a new bounded task and is not a continuation of `user_account_post`.
Entity submissions must not include topic `scope`/`search` fields or provider-native parameters.
The returned `analysis_id` follows the same status/results protocol; use `social_posts` for X
details or Xiaohongshu user posts, and `social_profiles` or `social_posts` for the Xiaohongshu
account result.

## Unified Social Resource Operations

Submit these through `research_social_signals`. They return an `analysis_id`, use normal status polling, and expose terminal records through `dataset="social_resources"`.

### Account request examples

Each line is an independent submission to `research_social_signals`. Choose only the operation requested. See [account search and lookup](social-resources.md#account-search-and-lookup) for returned fields and missing metrics.

```jsonl
{"action":"submit","request":"Find up to five X accounts named ChatGPT","operation":"x_user_search","target":{"keyword":"ChatGPT","x_max_results":5}}
{"action":"submit","request":"Read the public X profile for OpenAI","operation":"x_user_profile","target":{"x_username":"OpenAI"}}
{"action":"submit","request":"Look up two public X accounts","operation":"x_users_lookup","target":{"x_usernames":["OpenAI","GoogleDeepMind"]}}
{"action":"submit","request":"搜索小红书上的 AI 工具账号","operation":"xiaohongshu_user_search","target":{"keyword":"AI工具","page_number":1}}
```

### Social resource parameters

| Operation | Public request boundary | Continuation |
| --- | --- | --- |
| `x_user_search` | `target.keyword` (name or handle, 1–50 characters), optional `target.x_max_results` (1–1000, default 10) | Reuse `data.next_token` as `target.x_next_token` with the same keyword |
| `x_user_profile` | Exactly one of `target.x_user_id` (decimal string) or `target.x_username` (without @) | None |
| `x_users_lookup` | Exactly one of `target.x_user_ids` or `target.x_usernames`, 1–100 distinct strings of one type. Omit @ and deduplicate usernames case-insensitively. | None |
| `xiaohongshu_user_search` | Non-empty `target.keyword` and optional `target.page_number` (default 1) | Use the returned `data.next_page` as `target.page_number` for another requested page |
| `zhihu_question_detail` | Numeric `question_id` | None |
| `zhihu_answer_detail` | Numeric `answer_id` | None |
| `zhihu_question_answers` | Numeric `question_id`; `limit` 1–100; `order` is `default` or `updated` | Reuse returned `cursor`, `offset`, and `session_id` unchanged |
| `zhihu_hot_list` | Optional integer `limit`; boolean `desktop` | None |
| `zhihu_hot_recommend` | Optional integer `offset`, integer `page_number`, and `session_token` | Reuse returned paging values unchanged |
| `zhihu_preset_search` | No target required | None |
| `xiaohongshu_note_detail` | Required `target.note_id` (24 hexadecimal characters) | None |
| `xiaohongshu_note_comments` | Required `target.note_id`; optional `target.comment_sort` (`latest_v2`, `like_count`, or `default`) and `target.comment_cursor` | When `data.has_more` is true, pass `data.cursor` unchanged as `target.comment_cursor` with the same note ID and sort |
| `xiaohongshu_search_suggestions` | `target.keyword`; empty string requests popular recommendations | None |
| `youtube_search` | `target.keyword`; named-country `target.country_code`; optional `language_code`, `page_number`. See the Skill's YouTube section. | Select one page by number |
| `youtube_channel_search` | `target.keyword` or returned `continuation_token` | Reuse returned token |
| `youtube_channel_id` | `target.channel_url` | None |
| `youtube_channel_detail` | `target.channel_id` or `target.channel_url` | None |
| `youtube_channel_videos` | `target.channel_id` or `target.channel_url` | Reuse returned token |
| `youtube_video_comments` | `target.video_id`; optional `sort_by` | Reuse first-level comment-list token |
| `instagram_general_search` | `target.keyword`; optional `target.pagination_token` | Pass returned token as `target.pagination_token` |
| `instagram_search_users` | `target.keyword` | None |
| `instagram_hashtag_posts` | `target.keyword` without `#`; optional `target.instagram_feed_type` (`top`, `recent`, `reels`) and `target.pagination_token` | Pass returned token as `target.pagination_token` |
| `instagram_user_brief` | Exactly one of numeric `target.instagram_user_id` or `target.instagram_username` | None |
| `instagram_user_info` | Exactly one of numeric `target.instagram_user_id` or `target.instagram_username` | None |
| `instagram_user_posts` | Exactly one of `target.instagram_username` or numeric `target.instagram_user_id`; optional `target.pagination_token` | Pass returned token as `target.pagination_token` |
| `instagram_post_detail` | `target.instagram_code_or_url` (shortcode or public post URL) or public `target.instagram_post_url`; supply only one | None |
| `instagram_post_comments` | `target.instagram_code_or_url` (shortcode or public post URL); optional `target.instagram_comment_sort_by` (`recent` or `popular`) and `target.pagination_token` | Pass returned token as `target.pagination_token` |
| `instagram_shortcode_to_media_id` | `target.instagram_shortcode` without the surrounding URL | None |
| `douyin_video_detail` | Decimal `target.douyin_aweme_id` | None |
| `douyin_video_by_share_url` | Public `target.douyin_share_url` | None |
| `douyin_video_statistics` | 1–100 unique decimal `target.douyin_aweme_ids` | None |
| `douyin_user_profile` | `target.douyin_sec_user_id` | None |
| `douyin_user_posts` | `target.douyin_sec_user_id`; optional `douyin_count`, `douyin_sort_type`, and `douyin_channel` | Pass returned `next_cursor` as `target.douyin_max_cursor` |
| `douyin_general_search_v1` | `target.douyin_keyword`; optional search filters | Pass returned cursor, `search_id`, and `backtrace` as matching `target.douyin_*` fields |
| `douyin_search_suggest` | `target.douyin_keyword` | None |
| `douyin_user_search` | `target.douyin_keyword`; optional `douyin_user_fans`, `douyin_user_type` | Pass returned cursor and `search_id` as matching `target.douyin_*` fields |
| `douyin_challenge_search_v1` | `target.douyin_keyword`; optional search filters | Pass returned cursor, `search_id`, and `backtrace` as matching `target.douyin_*` fields |
| `douyin_hot_video_list` | Optional `douyin_page`, `douyin_page_size`, `douyin_date_window`, `douyin_keyword`, `douyin_billboard_sub_type` | Increase `target.douyin_page` for next page |
| `douyin_hot_topic_list` | Optional `douyin_page`, `douyin_page_size`, `douyin_date_window`, `douyin_keyword` | Increase `target.douyin_page` for next page |
| `douyin_hot_search_list` | Optional `douyin_page`, `douyin_page_size`, `douyin_date_window`, `douyin_keyword` | Increase `target.douyin_page` for next page |
| `tiktok_post_detail` | Decimal `target.tiktok_item_id` | None |
| `tiktok_trending_searchwords` | No target fields | None |
| `tiktok_user_profile` | `target.tiktok_unique_id` or `target.tiktok_sec_uid` | None |
| `tiktok_user_posts` | `target.tiktok_sec_uid`; optional `tiktok_count` (1–15), `tiktok_cover_format` (1 or 2) | Pass returned `cursor` as `target.tiktok_cursor` |
| `tiktok_post_comments` | Decimal `target.tiktok_item_id`; optional `tiktok_count`, `tiktok_region` | Pass returned `cursor` as `target.tiktok_cursor` |
| `tiktok_search_suggest` | `target.tiktok_keyword` | None |
| `tiktok_user_search` | `target.tiktok_keyword`; optional `tiktok_search_count`, `tiktok_user_follower_count`, `tiktok_user_profile_type`, `tiktok_user_other_pref` | Pass returned `cursor` as `target.tiktok_offset` |
| `tiktok_general_search` | `target.tiktok_keyword`; optional `tiktok_search_count`, `tiktok_search_sort_type`, `tiktok_publish_time` | Pass returned `cursor` as `target.tiktok_offset` |
| `tiktok_top_contents` | Required `target.tiktok_period_end_timestamp` (10-digit UTC Unix seconds); optional `tiktok_period_dimension` (1 weekly, 3 daily default, 5 long period), `tiktok_region` (supplier `country_code`, default `US`), `tiktok_content_label_ids` (comma-separated category IDs), `tiktok_order_by_metric` (1 views, 2 engagement, 3 six-second view rate), `tiktok_organic_only`, `tiktok_page` (default 1), `tiktok_limit` (default 20, max 100). See the Skill's TikTok section for all 15 category IDs and date selection. | Increase `target.tiktok_page` while `data.pagination.hasMore` is true; never auto-change dates after an empty ranking |

Resource results expose submitted public parameters, capture time, and sanitized business `data`; provider envelope metadata is not part of the public contract. Threads is currently available only as a topic-search platform through `research_social_signals`; the unified public schema does not expose Threads profile, user-post, or single-post retrieval. The live input schema takes precedence over this summary.

YouTube is a named Social resource operation. Use the stable `channel_id` returned by URL resolution or search; a handle is not an ID. Read its terminal records from `social_resources`, and follow the live schema for optional fields and pagination.

## Tool: `research_seo_signals`

### Typed SEO submit

Call `research_seo_signals` with `{"action":"discover"}`. Check client support for
`scope.queries` and the live `typed_scope_schema`. Combine `formal_research[].typed_query`
with `typed_only_research[]` by type. Use the live inventory and limits for both lists.

Use one shared `market` and `language`, 1–8 entries (or the advertised lower maximum),
a unique `key` and exactly one query object per entry. Put inputs inside that object.
`request` is optional for typed SEO. Never mix `queries` with flat targets or `data_scopes`.
If typed requests are unavailable, use classic only for supported equivalents. Report any
unsupported source or time window. Do not replace it silently.

#### Queries available only through scope.queries

Each type below also names its result dataset. Send only necessary options supported by discovery.

| Query and dataset | Required | Optional |
| --- | --- | --- |
| `bing_keyword_suggestions` | `keyword` | Omit the shared locale for Bing’s default, or supply both `scope.market` and `scope.language` |
| `google_autocomplete` | `keyword` (prefix) | `cp` (cursor from 0 through prefix length, default at end) |
| `google_related_searches` | `keyword` | `location`, `lr`, `cr`, `time`, `date_from`, `date_to`, `sort`, `safe`, `autocorrect`, `filter`, `site`, `exclude_sites`, `filetype`, `device` |
| `google_trends_related` | `keyword` (one term) | `time_range`, `category`, `property`, `region` |
| `spyfu_organic_keywords` | `domain` (bare hostname) | `type`, `sort`, `order`, `limit` (1–50), `offset`, `adult` |

To get Bing suggestions for “web scraping tools” in the default market, submit:

```json
{"action":"submit","scope":{"queries":[{"key":"ideas","bing_keyword_suggestions":{"keyword":"web scraping tools"}}]}}
```

Read the resulting `analysis_id` with `dataset="bing_keyword_suggestions"`. The response contains the query, market and ordered keyword strings in one record.

Example for signaldig.com. Select only the entries requested and budgeted. Four entries
count as four queries even in one call. A trailing space in the prefix is intentional.

```json
{
  "action": "submit",
  "scope": {
    "market": "US",
    "language": "en",
    "queries": [
      {"key":"prefix","google_autocomplete":{"keyword":"RedNote "}},
      {"key":"questions","google_related_searches":{"keyword":"RedNote analytics","device":"desktop"}},
      {"key":"growth","google_trends_related":{"keyword":"RedNote analytics","time_range":"past_30_days","property":"web"}},
      {"key":"rankings","spyfu_organic_keywords":{"domain":"signaldig.com","type":"most_valuable","limit":10}}
    ]
  }
}
```

#### Trends windows

Use `google_trends` for a timeline and `google_trends_related` for Top and Rising terms.
Read each type's live `time_range` enum. Common presets include `past_hour`, `past_4_hours`,
`past_day` (24 hours), `past_7_days`, `past_30_days`, `past_90_days`, `past_12_months`,
`past_5_years` and `2004_present` (web only). For a single requested window submit just that entry.
For example, compare recent interest with its longer context for a potential signaldig.com page.

```json
{"action":"submit","scope":{"market":"US","language":"en","queries":[
  {"key":"day","google_trends":{"keyword":"RedNote analytics","time_range":"past_day"}},
  {"key":"quarter","google_trends":{"keyword":"RedNote analytics","time_range":"past_90_days"}}
]}}
```

Keep the original timestamp, timezone and sampling interval. Distinguish observed zero from
missing points. Report the actual window, valid and missing counts and returned limitations.
An empty or all-null series leaves demand unresolved. Compare direction within each window.
Separately normalized indices cannot establish an absolute change in searches.

#### Read each accepted query

Map each returned `queries[]` entry by `key` to the requested inputs, `analysis_id`, status
and `dataset`. For example, if the day query completes and the quarter query returns
`error`, read the day ID, identify the missing comparison and leave the successful query alone.
For queued or running entries wait `retry_after_seconds` before polling. A completed entry
can go directly to results. Keep the two IDs separate even when both datasets are `google_trends`.

```json
{"action":"get","view":"status","analysis_id":"<accepted-id>"}
```
```json
{"action":"get","view":"results","analysis_id":"<day-id>","dataset":"google_trends"}
```

For a paged dataset such as `serp_results`, use the next example only after reading the first
page with the same parameters and no cursor. Require `page.has_more=true` and a fresh
`page.next_cursor`. Stop on a missing or repeated cursor and report incomplete coverage.

```json
{"action":"get","view":"results","analysis_id":"<serp-id>","dataset":"serp_results","page_size":10,"result_cursor":"<page.next_cursor>"}
```

For SpyFu, a returned `next_offset` requests a new slice through a new submit with `offset`.
It can consume additional budget. Never use an offset as a result cursor.

### Classic SEO submit

Use a non-empty natural-language `request` and the flat fields required by the selected
`formal_research` entries. Classic requests cannot express typed-only filters or Trends presets.


### SEO market and language by data scope

Bing web search and Bing keyword suggestions can use the default market when every query is one of these two types. Other formal research requires both `scope.market` (two-letter country code, such as `US` or `GB`) and `scope.language` (research language code, such as `en`, `pt-BR`, or `zh-CN`). Select the evidence family first, then use the table to determine whether these fields change the data returned.

| `scope.data_scopes` entry | Country or region behavior | Language behavior |
| --- | --- | --- |
| `keyword_overview`, `related_keywords`, `domain_rank_overview`, `competitor_analysis`, `geo_analysis`, `ranked_keywords`, `bulk_traffic_estimation` | Market-specific data for supported market/language pairs. `bulk_traffic_estimation` is a market-specific estimate, not measured worldwide visits. | The pair is validated for the selected data family. `keyword_overview` can include component fields with different coverage, so do not describe every field as country-filtered. |
| `serp` | Localizes search results to the supported market for the selected engine. `scope.search_engine` accepts `google` (default) or `bing`. | Google and Bing support different market/language pairs. For example, `CN` with `zh-CN` is supported for Bing SERP in the current capability table and does not imply Google SERP or keyword metrics support the same pair. |
| `google_trends` | Uses the selected market for regional trends. | The pair is validated against Trends availability. Do not interpret `language` as a filter on the language of individual searchers. |
| `semrush_keywords`, `semrush_overview` | `market` selects a Semrush regional database. Use a supported database and keep each scope in its own request. | `language` is required by the request schema and does not select another Semrush dataset. |
| `geo_score` | Fixed to `US`. | Fixed to `en`. Submit `geo_score` alone. |
| `backlink_analysis`, `x_recent_search` | These scopes do not apply the SEO market filter. Backlinks are target-based and X recent search is query-based. | `language` is still required and does not filter these scopes. |
| `similarweb_overview` | Returns website-wide estimates. A country breakdown may be present, but `market` does not request visits from just that country. | `language` is still required and does not filter the metrics. |

When a user asks for a country-specific metric, explain if the selected scope cannot provide that slice. Do not label website-wide or target-wide data with the submitted placeholder market. If validation rejects a market/language pair for the chosen scope or search engine, report the affected scope and use the supported choices returned by the service. Do not silently change the country, language, engine, or evidence family.

Free keyword difficulty takes `free_query.market` and `free_query.language` for its own keyword-data coverage. Free Google or Bing channel search accepts `channel_query.channel` and `channel_query.keyword` only, with no explicit market or language filter.

Require `scope.domain` for domain rank overview, competitor analysis, and GEO visibility. Keyword
overview, related keywords, SERP, trends, and X recent search can omit it. A supplied domain enables
target-site match markers in SERP. Use `scope.target` for backlink, ranked-keyword, or traffic research when the target is a
domain, subdomain, or webpage URL. `domain` and `target` are mutually exclusive. Every classic SEO submit must
include a non-empty, unique `scope.data_scopes` list. Select the smallest useful evidence set for the
user's goal; omission is invalid and never means “all.” Interpret intent semantically rather than
requiring users to name a Dataset or use one of the examples below verbatim.

Submit a SERP-only query:

```json
{
  "action": "submit",
  "operation": "research",
  "request": "Get current SERP results for AI SEO tools",
  "scope": {
    "keyword": "AI SEO tools",
    "market": "US",
    "language": "en",
    "data_scopes": ["serp"]
  },
  "research_depth": "standard",
  "refresh": false
}
```

Poll the returned analysis after `retry_after_seconds` with the same authenticated connection. Once it has results, read
one matching Dataset at a time:

```json
{"action":"get","analysis_id":"<analysis_id>","view":"status"}
```

```json
{"action":"get","analysis_id":"<analysis_id>","view":"results","dataset":"serp_results"}
```

For an explicit free keyword difficulty request on an authenticated connection, submit once:

```json
{
  "action": "submit",
  "operation": "free_keyword_difficulty",
  "free_query": {
    "keyword": "AI SEO tools",
    "market": "US",
    "language": "en",
    "output_language": "en"
  }
}
```

While the free response is pending or running, wait for `poll_after_seconds` and read it with
only these fields. Copy the full returned `analysis_id` unchanged and keep the same connection:

```json
{"action":"get","operation":"free_keyword_difficulty","analysis_id":"<analysis_id>"}
```

For an explicit quota check, send `{"action":"quota","operation":"free_keyword_difficulty"}`
on the authenticated connection.

For a domain-level AI-search score with benchmark and citation evidence, use the same SEO Tool with
the exclusive `geo_score` scope. It currently uses the fixed US/en comparison scope and does not
accept a keyword:

```json
{
  "action": "submit",
  "request": "Score signaldig.com's AI-search visibility and show the evidence",
  "scope": {
    "domain": "signaldig.com",
    "market": "US",
    "language": "en",
    "data_scopes": ["geo_score"]
  },
  "research_depth": "standard",
  "refresh": false
}
```

For a page-level ranked-keyword, backlink, or traffic request, replace `domain` with `target`:

```json
{
  "action": "submit",
  "request": "Research the keywords this page ranks for",
  "scope": {
    "keyword": "AI SEO tools",
    "target": "https://signaldig.com/",
    "market": "US",
    "language": "en",
    "data_scopes": ["ranked_keywords"]
  },
  "research_depth": "standard",
  "refresh": false
}
```

Status uses the same explicit `view="status"` shape as Social. Results use `view="results"` with one SEO Dataset such as `related_keywords` or `serp_results`.

Classic `data_scopes` are:

- `keyword_overview`
- `domain_rank_overview`
- `related_keywords`
- `serp`
- `google_trends`
- `x_recent_search`
- `competitor_analysis`
- `geo_analysis`
- `geo_score`
- `backlink_analysis`
- `ranked_keywords`
- `bulk_traffic_estimation`
- `semrush_keywords`
- `semrush_overview`
- `similarweb_overview`

Do not submit `bulk_pages_summary` to the unified Tool. It is not a public Dataset in this contract.

`backlink_analysis`, `ranked_keywords`, and `bulk_traffic_estimation` are target-level scopes with
distinct meaning and cost. Include any combination reasonably needed for the requested outcome, but
do not infer unrelated families merely because a target is present. The examples are semantic guidance,
not keyword triggers. Ask for clarification only when alternatives materially change cost, target
interpretation, or the answer. If one goal needs both domain-based and target-level evidence, submit the
minimum separate analyses required by the mutually exclusive inputs and keep their `analysis_id` values
separate.

The public result Dataset mapping is:

| Evidence family | Dataset | Pagination |
| --- | --- | --- |
| Keyword metrics and intent | `keyword_overview` | No; one aggregate record |
| Domain rank overview | `domain_rank_overview` | No; one aggregate record |
| Related keywords | `related_keywords` | Yes |
| Organic SERP results | `serp_results` | Yes |
| Google Trends snapshot | `google_trends` | No; one aggregate record |
| Bounded X recent-search posts | `x_recent_search` | Yes |
| Competitor domain/site evidence | `competitor_domains` | Yes |
| GEO/AI-search evidence | `geo_mentions` | Yes |
| Domain Geo Score, benchmark, mentions, and target citations | `geo_score` | No; one aggregate record |
| Ranked keywords | `ranked_keywords` | Yes |
| Backlinks and referring domains | `backlinks` | Yes |
| Traffic estimation | `traffic_estimation` | No; one aggregate record |

For a paginated Dataset, request the first page without `result_cursor`, then pass only the returned
`page.next_cursor` with the same ordered `analysis_ids` and Dataset. For a non-paginated Dataset,
`page.has_more` is false and `page.next_cursor` is null; do not attempt to split nested arrays inside
the aggregate record.

### Semrush and Similarweb

Submit one dedicated scope with `action=submit` on `research_seo_signals`. Include `market` and
`language`, omit `target` and `search_engine`, and use the same scope name for the results Dataset.

```json
{
  "action": "submit",
  "request": "Check Semrush domain metrics for signaldig.com",
  "scope": {
    "data_scopes": ["semrush_overview"],
    "domain": "signaldig.com",
    "market": "US",
    "language": "en"
  }
}
```

Semrush keyword difficulty

```json
{
  "action": "submit",
  "operation": "research",
  "request": "Check Semrush keyword difficulty for keyword difficulty checker",
  "scope": {
    "data_scopes": [
      "semrush_keywords"
    ],
    "keyword": "keyword difficulty checker",
    "market": "US",
    "language": "en"
  }
}
```

Similarweb website traffic

```json
{
  "action": "submit",
  "operation": "research",
  "request": "Check Similarweb website traffic for signaldig.com",
  "scope": {
    "data_scopes": [
      "similarweb_overview"
    ],
    "domain": "signaldig.com",
    "market": "US",
    "language": "en"
  }
}
```

| Scope and Dataset | Input | Contents of the aggregate record's `data` |
| --- | --- | --- |
| `semrush_overview` | Bare `domain` | `items` with domain authority, backlink and referring-domain counts, AI visibility and top keywords when present |
| `semrush_keywords` | Single `keyword` | `items` with estimated monthly search volume, CPC in USD, `keyword_difficulty` from 0 to 100, paid competition density from 0 to 1, intent, related terms and questions |
| `similarweb_overview` | Bare `domain` | `found` and `data` with website-wide estimated monthly visits, ranks, engagement, recent history and channel shares from 0 to 1 |

Poll with `action=get`, `view=status`, and the original `analysis_id`. After completion,
use `action=get` with `view=results`, the same ID, and `dataset` set to the submitted scope.
Read each aggregate result with a single analysis ID. These Datasets have no continuation cursor. Semrush
uses `market` as the regional database. Similarweb's snapshot timestamp is in Unix UTC seconds
and its metrics cover the whole website. Empty Semrush `items` or Similarweb `found=false`
indicates no data for the submitted query. Missing numeric fields are unknown.

## Result Reading and Failure Handling

- Status can be read for one `analysis_id` or an ordered `analysis_ids` list. Read formal results only once they are terminal or partially terminal. Prefer explicit status and results views. Legacy reads without a view remain compatible.
- Each results call reads one page. `page_size` is an upper bound and a short page can still have a next cursor. For a request to read `N` more pages, stop after `N` or when `page.has_more=false`, whichever comes first. After reaching the page budget, report whether more results remain. Aggregate SEO datasets return one record without a continuation cursor.
- Keep one dataset, the same ordered analysis IDs, and the exact returned cursor for each paginated read. Never invent continuations or silently replace a rejected dataset with a different evidence family. Explain the limitation or ask which supported evidence family the user wants.
- If the live schema supports `action="discover"`, use it to confirm a query, its fields, or the result dataset when needed. The anonymous directory does not require an installation credential. Free search submission still requires one, and formal research requires an authorized account.
- Inspect `isError`, individual query errors and terminal failures. Use `category`, `reason`, `field`, `message`, `next_action`, `retryable` and `retry_after_seconds` when present. Older responses may omit fields. Explain the remedy in plain language and never expose raw diagnostics.
- For a confirmed input error, correct only the identified field. Retry a rejected entry once only if no work was accepted for it and the correction stays within scope and budget. On an ambiguous timeout, check for an accepted ID before any new submit.
- For a read error, retain the ID, dataset and cursor. If retryable, wait the advertised interval and retry the same get within the deadline. Stop on persistent failure and retain the ID for resumption. For invalid IDs or cursors recover the original handle or last valid page first.
- For upstream unavailability, preserve available results and report the affected source. Never infer bad user input from an upstream failure. Do not auto-refresh or resubmit a failed analysis. For authentication or quota errors, stop and explain the required next step.
- On a deadline, return the analysis ID and status so polling can resume without submitting again. On partial completion, preserve evidence and identify gaps. Empty results are a coverage limitation. For a failed analysis, explain that it could not complete and avoid speculation about hidden causes.

## Public Response

Legacy calls without `view` return the original response envelope:

- `analysis_id`: opaque identifier used for every later `get`.
- `status`: `queued`, `running`, `completed`, `partial`, or `failed`.
- `retry_after_seconds`: present only while non-terminal.
- `coverage`: actual source/status/count boundaries.
- `evidence`: public evidence only.
- `limitations`: safe, user-relevant gaps.
- `has_more_results`: whether another already-collected result page exists.
- `next_result_cursor`: opaque SignalDig cursor for the next result page.

New status responses return `schema_version`, ordered `analyses`, `coverage`, and `limitations` without result bodies.
For `queued` or `running` analyses, the analysis status is authoritative. Coverage values are
provisional and must not be interpreted as source failure or exhaustion; wait for the terminal state.
At a terminal state, an evidence family with no records remains part of reported coverage. Treat it as
a limitation; do not resubmit, broaden scope, or discard successful families solely because it is empty.

New result responses return:

- `schema_version` and the selected `dataset`.
- ordered `analyses` with per-task status.
- `items`, where every record includes `analysis_id`, `record_id`, `schema_version`, `source`, and public `data`.
- `page.returned_count`, `page.has_more`, `page.next_cursor`, and `page.stop_reason`.
- actual `coverage` and safe `limitations`.

Use `page.next_cursor` on the same account and tool. Follow the [result reading rules](#result-reading-and-failure-handling) for cursor use and page limits. A smaller-than-requested page may reflect the response size limit.

Never infer internal providers, workflows, operations, bindings, storage, prompts, or native pagination state from this response.

Social topic requests support `result_budget.total` (default 50, range 1–200).
Formal terminal statuses use `completed`, `partial`, or `failed`; free responses use
`complete`, `partial`, or `failed`. Outer `page.has_more` covers records in the current
analysis. Nested continuation fields describe another source page and require a new bounded
resource submit when further collection is wanted. YouTube search uses `page_number`.
For YouTube, `language_code` defaults to `en` on search and `zh-CN` on channel
detail, channel videos and comments. Set it explicitly when a language is required.
Search records can be weakly related; evaluate each record against the user's topic.
