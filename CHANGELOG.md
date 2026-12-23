# Changelog

## [Unreleased]

### Changes

- To be added.

## [2.7.0] - 2026-12-23

### Changes

- Search X and Xiaohongshu accounts and look up X users individually or in batches of up to 100.
- Use profile links across six platforms and report available X follower counts. Account searches and detail lookups remain independent.

## [2.6.0] - 2026-12-21

### Changes

- Find Bing keyword suggestions for a seed phrase in a supported market.

## [2.5.0] - 2026-12-21

### Changes

- Read an individual Xiaohongshu note and its engagement counts, or browse its comments page by page.

## [2.4.0] - 2026-12-11

### Changes

- **4 new SEO queries** cover Google Autocomplete, related searches and People Also Ask, top and rising queries in Google Trends, and competitors’ ranking keywords and pages in SpyFu.
- **Compare search interest across time periods** and see where data is missing or interest scored zero.

## [2.3.4] - 2026-12-08

### Changes

- For social searches with engagement thresholds, apply supported filters during search and check the remaining conditions against returned metrics. X posts requested with over 10K views must have more than 10,000 reported impressions.
- Report how many candidates were checked, how many had the required metric, and how many matched. Keep follow-up searches bounded and explain any coverage limits.
- Clarify effective search date ranges by platform and how to read and page through Social and SEO results.

## [2.3.3] - 2026-12-03

### Changes

- Search public Quora questions, read question details and paginated answers, and look up topic pages through the Social research tool.
- Explain how to call Quora with a named operation and read the returned evidence and continuation fields. Threads discussions remain available through Social topic search.

## [2.3.2] - 2026-12-02

### Changes

- SERP-only requests now ask for search results alone. A domain is optional and can be supplied to highlight a target site.
- Clarify anonymous access to free searches and how to call the research tools directly.

## [2.3.1] - 2026-11-26

### Changes

- Clarify SEO and Social submission, status polling, and dataset reading, including required fields and examples for formal research and free searches.
- Explain YouTube language defaults, Social result limits, terminal statuses, and the difference between reading collected results and requesting another source page. Search evidence should be checked for relevance.

## [2.3.0] - 2026-11-18

### Changes

- Social research now supports bounded public Douyin video details and statistics, profiles and user posts, keyword searches and suggestions, and hot video, topic, and search lists through the unified Social tool.
- Social research now supports bounded public TikTok post details and comments, profiles and user posts, keyword and user search, search suggestions, trending search terms, and country/category rankings through the same tool. Continue paged requests with the returned cursor and preserve reported coverage limits.

## [2.2.3] - 2026-11-17

### Changes

- Instagram user profile and user-post requests now use one account identifier. User-post pagination uses the returned token, and post details use a shortcode or post URL. User-post results expose a post link and public user identifiers for follow-up requests.

## [2.2.2] - 2026-11-16

### Changes

- Instagram resource research now supports general search, user search, hashtag posts, brief public profiles, paged user posts, post details and comments, and shortcode-to-media-ID conversion through the existing Social research tool. Use supported returned pagination tokens unchanged.

## [2.2.1] - 2026-11-11

### Changes

- Social research now supports YouTube: search videos by keyword with an optional country and language, find and inspect channels (details and video lists), and read video comments ordered by top or newest. Results are returned with their actual item type (video, channel, or playlist).
- YouTube channel references are resolved to stable channel IDs by the service, and paging continues with returned tokens. If a requested date or view-count threshold cannot be enforced by the search, the skill reports the actual coverage instead of implying the filter was applied.

## [2.2.0] - 2026-10-12

### Changes

- `research-growth-signals` now provides both public social and SEO research while preserving the user's requested platforms, market, language, topic, and result limit. Results include source links, actual coverage, and disclosed gaps.
- Social topic research now includes Threads. The unified Social research capability can also retrieve Zhihu question and answer details, question answer lists, hot lists, hot recommendations, and preset searches, plus Xiaohongshu search suggestions and popular recommendations.

## [2.1.3] - 2026-09-23

### Changes

- SEO research now supports domain-level `geo_score` results with AI-search visibility scores,
  platform rankings, benchmark domains, real mention examples, target citations, and coverage evidence.

## [2.1.2] - 2026-09-21

### Changes

- SEO research now requires explicit, non-empty data scopes while selecting them semantically from the
  user's goal. Target-level backlink, ranking, and traffic evidence can be combined when useful without
  turning examples into rigid keyword triggers, and mixed domain/target research is split only when the
  public contract requires separate analyses.
- Terminal empty or partial evidence is preserved as coverage and limitations instead of triggering an
  automatic resubmission or causing successful evidence families to be discarded.

## [2.0.0] - 2026-09-18

### Changes

- Added `research-growth-signals` as the single maintained Skill for the unified SignalDig MCP and its Social/SEO business tools.
- Kept `research-social-signals`, `research-seo-signals`, and `decide-content-opportunities` as frozen compatibility entries for one release cycle. They delegate to the unified Skill and no longer maintain separate tool or parameter logic.
- GitHub Releases and downloadable packages now contain only `research-growth-signals`; they no longer offer the three compatibility entries as installable packages.
- ClawHub and SkillHub receive one final compatibility-entry sync for this migration release, then automatically skip those unchanged entries on later releases.
- Removed the retired MCP contracts, setup guides, parameter guides, and decision references from compatibility entries. The unified Skill is now their only execution contract, and release checks reject reintroduced legacy references.
- The unified Social Tool now documents bounded Zhihu topic retrieval alongside X, Reddit, and Xiaohongshu, while keeping legacy platform tools and native parameters hidden.
- Unified Skill display names across `SKILL.md`, SkillHub metadata, and the OpenAI agent manifest, so the unified Skill and its compatibility entries no longer appear under different names.

## [1.8.1] - 2026-09-14

### Changes

- Unified skill directory names, `name`, and `slug` values to prevent ambiguous installation and invocation.

## [1.8.0] - 2026-09-10

### Changes

- Skills now direct unavailable SignalDig connections to the unified Agent Setup page, and repository documentation and site calls to action use that same destination.
- SEO signal retrieval preserves Xiaohongshu image and video material metadata without opening or interpreting the assets.
- X post retrieval now validates X API boolean syntax before calling the provider, replacing unquoted `AND` conjunctions with X's implicit whitespace conjunction while preserving quoted literal terms.

## [1.7.0] - 2026-09-08

### Changes

- Skills now discover required SignalDig MCP operations from the client's visible tools instead of requiring a configured server alias. Server aliases in setup examples are explicitly configurable.
- Corrected the Social MCP tool documentation to use `get_xiaohongshu_user_posts` and include `get_x_posts_by_ids`.
- Added a preflight check that rejects alias-bound runtime instructions and verifies each setup guide documents every operation in its MCP contract.
- Aligned the SEO and Social Skill contracts with the public backend: added `x_recent_search`, made evidence-only SEO submits pass `include_skills=false`, and documented X recent-window clamping and the Social source-unavailable error.
- All SignalDig Skills now keep service-unavailable codes internal and return plain English service explanations to users.
- Tightened terminal-failure handling, documented X's effective end-time clamp, and completed Skill UI icon metadata.
- Shortened Skill discovery descriptions while preserving MCP dependencies and misrouting boundaries.

## [1.6.1] - 2026-09-04

### Changes

- `research-social-signals` can resolve public X post URLs to numeric Post IDs before calling the specific-post retrieval tool, preserving the original URL-to-ID mapping and retrieval boundary.

## [1.6.0] - 2026-08-27

### Changes

- `research-seo-signals` adds ranked-keyword inventory (`submit_ranked_keywords`) and bulk traffic estimation (`submit_bulk_traffic_estimation`) tools to list the keywords a domain currently ranks for and estimate their traffic.
- Backlink-analysis input now uses `target`: pass a domain or subdomain without a scheme and `www.`, or an absolute webpage URL; added the `domain` vs `target` distinction and missing-target prompts.

## [1.5.0] - 2026-08-27

### Changes

- Decoupled the SEO research and content-decision skills: `research-seo-signals`, `research-social-signals`, and `decide-content-opportunities` are now fully independent skills with no cross-references. Using one skill no longer redirects you to another.
- `research-seo-signals` now returns evidence summaries only and never produces recommendations or decisions; `decide-content-opportunities` now consumes only the evidence its own Decision MCP returns.
- Updated the English and Chinese READMEs to describe the skills as independent tools rather than a single evidence pipeline.

## [1.4.0] - 2026-08-26

### Changes

- Normalize skill versions to the `1.x.0` format, and keep each skill's SKILL.md version consistent with its SkillHub metadata version.

## [1.3.0] - 2026-08-26

### Changes

- SEO signal research adds three analysis types: competitor analysis (`submit_competitor_analysis`), GEO/AI-search visibility analysis (`submit_geo_analysis`), and backlink and referring-domain analysis (`submit_backlink_analysis`), extending keyword-and-domain research with competitor, AI-search visibility, and backlink data.
- The three skills (SEO signal research, social signal research, and content opportunity decisions) now gate on MCP availability: when the required MCP server is not connected, its tools are missing, or the API key is invalid, the skill stops immediately instead of simulating, guessing, or answering from general knowledge, and directs the user to connect the required server so they are not misled into thinking real data was returned.
- Each skill adds a client setup guide (references/setup-guide.md) with MCP connection steps, verification, and troubleshooting for Claude Code, Cursor, Codex, Windsurf, and other clients.
- Skill descriptions now state the install boundary up front: installing a Skill does not connect the MCP server; a SignalDig API key and the matching MCP server must be configured separately so users do not assume it works immediately after install.

## [1.2.3] - 2026-08-18

### Changes

- Clarified status semantics for SEO and social signals: freshness notes (such as stale data or unknown freshness) are quality notes, not outages; no-matching-data and empty results should not be retried, and only an explicit temporary unavailability enters the recovery or retry flow.
- Content-opportunity decisions proceed with partial data: an empty family such as no matching data is not a service outage, and a recommendation can be given from remaining evidence with the gap disclosed; a refusal is required only when every selected family is empty or the job failed.

## [1.2.2] - 2026-08-14

### Changes

- Reddit post search adds native sorting and time-range filters: order results by relevance, hot, top, newest, or comment count, and limit coverage to all time or the past year, month, week, day, or hour.
- Social data failures now prefer archive-first recovery: preserve the original inputs and idempotency key, and poll or retry the same request so already-fetched data can be reused, up to three same-request recovery attempts before a new paid request is allowed; error messages no longer expose underlying details.
- X post search now runs through an independently published default workflow, decoupled from the legacy search workflow definition.

## [1.2.1] - 2026-08-13

### Changes

- X post search adds a historical mode: it searches recent posts by default and can also search posts from older time ranges when historical access is available, supporting long-range research.
- Historical searches support fetching more results at once, and paging stops naturally once results are exhausted, so there is no need to manually check for more content.
- Clarified the boundary of historical search: without the required access, it will not silently fall back and claim that older time ranges were covered.

## [1.2.0] - 2026-08-12

### Changes

- Social signal retrieval now supports Xiaohongshu, LinkedIn, and WeChat Official Account data, including public profiles, content, and platform-native engagement metrics.
- Xiaohongshu and LinkedIn account content use clearly named user-post tools so AI can select the correct data source.
- Added input guidance and correction prompts for Xiaohongshu user IDs, WeChat original IDs, LinkedIn profile URLs, and pagination values.
- Improved safe error messages for social data retrieval so temporary failures can be retried without exposing underlying service details.
- Narrowed SEO and social retrieval scope so the requested data is confirmed before calling tools, reducing irrelevant searches.
- Reframed Skill documentation for end users: retrieval Skills provide underlying signals and usage boundaries without account scoring or business decisions.
