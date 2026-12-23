# Social Resource Retrieval

[Account search and lookup](#account-search-and-lookup) · [X and Xiaohongshu entities](#social-entity-retrieval) · [Xiaohongshu notes and comments](#xiaohongshu-notes-and-comments) · [Douyin](#douyin) · [Quora](#quora) · [TikTok](#tiktok) · [Zhihu](#zhihu) · [Zhihu and Xiaohongshu auxiliary data](#zhihu-and-xiaohongshu-auxiliary-data) · [Threads](#threads) · [YouTube](#youtube) · [Instagram](#instagram)

## Social Entity Retrieval

Use the same `research_social_signals` Tool for entity retrieval, but do not mix entity targets
with topic-search `scope` or `search` fields:

- X post details: set `operation="post_detail"` and pass `target.post_ids` with 1–100 unique
  decimal Post IDs. Use IDs from a prior trusted result or extract the numeric status ID from a
  public X URL; never invent an ID.
- Xiaohongshu public profile plus one page of published notes: set
  `operation="user_account_post"` and pass exactly one `target.user_id` (24-character profile
  token) or `target.share_url`. Do not use a visible account number or nickname as `user_id`.
- Xiaohongshu user posts without profile data: set `operation="user_posts"` and pass exactly one
  `target.user_id` or `target.share_url`. This is a separate bounded post retrieval task and
  returns a new `analysis_id`; it does not continue a `user_account_post` task.
- Keep `request` as the short natural-language retrieval goal. Do not send `scope`, `search`,
  `result_budget`, or `max_results` for these three entity operations.
- Read the returned `analysis_id` with the same tool and explicit status/results protocol. X post
  details and Xiaohongshu user posts use `social_posts`; Xiaohongshu account results can be read
  from `social_profiles` and `social_posts` using separate result reads with the same analysis ID.
- If the user asks only for a profile or only for user posts, do not silently request the
  combined `user_account_post` operation; use `user_posts` for posts-only retrieval and explain
  that it is a new bounded task rather than a continuation of a previous result.

## Unified Social Resource Retrieval

Submit these through `research_social_signals` with the named `operation`, the smallest matching `target`, and no topic `scope`, `search`, or result budget. Poll the returned `analysis_id`, then read `dataset="social_resources"`.

### Account search and lookup

For direct creator searches, submit one named operation per requested platform. Use the [account request examples](mcp-contract.md#account-request-examples) and read `social_resources`. Keep account search separate from profile lookup. A search-only request ends with the search results. Do not automatically fetch details, search posts, or expand the platform list to fill gaps.

| Platform | Search operation | Keyword field | Accounts in each resource |
| --- | --- | --- | --- |
| X | `x_user_search` | `target.keyword` (name or handle) | `data.users` |
| Xiaohongshu | `xiaohongshu_user_search` | `target.keyword` | `data.users` |
| Instagram | `instagram_search_users` | `target.keyword` | `data.users` |
| Douyin | `douyin_user_search` | `target.douyin_keyword` | `data.items` |
| TikTok | `tiktok_user_search` | `target.tiktok_keyword` | `data.items` |
| YouTube | `youtube_channel_search` | `target.keyword` | `data.channels` |

- Count individual accounts, deduplicate within each platform by stable ID, and use the returned `profile_url` for the account link. YouTube can also supply `channel_url`. Keep X's `url` as the user's website. Never substitute an avatar or external website for a missing profile link.
- For known X accounts, use `x_user_profile` for one or `x_users_lookup` for a batch. Both return `data.users`. Match by ID or username, report missing matches and any `data.error_count`, and retain successful rows. Read `public_metrics.followers_count` on users and `author.followers_count` on posts when present.
- For Xiaohongshu, use the returned `id` for a requested account lookup. The visible `red_id` is a separate account number.
- When details are explicitly requested, use `instagram_user_brief` for Instagram's `follower_count` or `youtube_channel_detail` for YouTube's `subscriber_count`. Search results can omit these counts. Preserve the displayed precision of `subscriber_count_text` and label subscribers separately from followers. Report missing counts as unknown and keep explicit zeroes.

### Xiaohongshu notes and comments

Use a 24-character hexadecimal note ID supplied by the user or found in a trusted note result. Both operations require `target.note_id` and return the `social_resources` dataset.

- For note text, author, images and engagement counts, submit `xiaohongshu_note_detail`.
- For one page of comments and any included replies, submit `xiaohongshu_note_comments`. Omit `target.comment_cursor` on the first request. The default `target.comment_sort` is `latest_v2`; use `like_count` for most-liked comments. Read comments directly when requested, even if the note detail reports zero comments.
- If the resource's `data.has_more` is true and another page is needed, submit the same operation, note ID and sort with `data.cursor` unchanged in `target.comment_cursor`. Poll the new analysis ID. Stop when `has_more` is false.

### Douyin

- `douyin_video_detail`: set `target.douyin_aweme_id` to a decimal video ID.
- `douyin_video_by_share_url`: set `target.douyin_share_url` to a public Douyin share URL.
- `douyin_video_statistics`: set `target.douyin_aweme_ids` to 1–100 unique decimal video IDs. The returned counts are native observations, not comparable reach estimates.
- `douyin_user_profile`: set `target.douyin_sec_user_id` to the stable public profile token.
- `douyin_user_posts`: set `target.douyin_sec_user_id`; optional `douyin_max_cursor`, `douyin_count`, `douyin_sort_type`, and `douyin_channel` select one page. Pass a returned `next_cursor` as `douyin_max_cursor` for continuation. The provider may return more items than the requested count.
- `douyin_general_search_v1`, `douyin_search_suggest`, `douyin_user_search`, `douyin_challenge_search_v1`: set `target.douyin_keyword`. General, user, and challenge search pages accept `douyin_cursor` and returned `douyin_search_id`; general and challenge search also accept `douyin_search_sort_type`, `douyin_publish_time`, `douyin_filter_duration`, `douyin_content_type`, and `douyin_backtrace`. User search accepts `douyin_user_fans` and `douyin_user_type`.
- `douyin_hot_video_list`, `douyin_hot_topic_list`, `douyin_hot_search_list`: optional `douyin_page`, `douyin_page_size`, `douyin_date_window` (1, 24, 72, or 168 hours), and `douyin_keyword` select one page. Video hot list also accepts `douyin_billboard_sub_type` (1001–1005).

Use only IDs or links supplied by the user or a trusted previous result. Do not add Douyin to topic-search `scope.platforms`. Results expose a bounded public projection of descriptions, profile fields, native metrics, and pagination; missing counts are unknown rather than zero.

### Quora

- For Quora, use `quora_question_search` with `target.quora_keyword`, then use
  `quora_question_detail` to read the question, related questions, and visitor-visible answers.
  Use `quora_question_answers` for paginated answers with a returned question URL in `target.quora_question_url`.
  Use `quora_topic` with a topic URL or slug in `target.quora_topic`. Read `social_resources`
  and continue with the pagination field documented in the contract.

### TikTok

- `tiktok_post_detail`: set decimal `target.tiktok_item_id`. The App V3 request does not accept region.
- `tiktok_trending_searchwords`: omit `target` fields to read daily public search terms.
- `tiktok_user_profile`: set `target.tiktok_unique_id` or `target.tiktok_sec_uid`.
- `tiktok_user_posts`: set `target.tiktok_sec_uid`; optional `tiktok_cursor`, `tiktok_count` (1–15), and `tiktok_cover_format` (1 or 2) select a page. Return the cursor unchanged for continuation and deduplicate adjacent pages by post ID.
- `tiktok_post_comments`: set decimal `target.tiktok_item_id`; optional `tiktok_cursor`, `tiktok_count`, and `tiktok_region` select a page.
- `tiktok_search_suggest`: set `target.tiktok_keyword`.
- `tiktok_user_search`: set `target.tiktok_keyword`; optional `tiktok_offset`, `tiktok_search_count`, `tiktok_user_follower_count`, `tiktok_user_profile_type`, and `tiktok_user_other_pref` select one App V3 page. Pass the returned `cursor` as the next `tiktok_offset`.
- `tiktok_general_search`: set `target.tiktok_keyword`; optional `tiktok_offset`, `tiktok_search_count`, `tiktok_search_sort_type`, and `tiktok_publish_time` select one App V3 page. Pass the returned `cursor` as the next `tiktok_offset`.
- `tiktok_top_contents`: set `target.tiktok_period_end_timestamp` to the ranking period's end date as a **10-digit Unix timestamp in seconds**, calculated in UTC. `target.tiktok_period_dimension` defaults to `3` (daily); `1` selects a weekly ranking and `5` a long-period ranking. These values select ranking types, not lookback windows. For a weekly ranking, choose a published UTC Sunday; UTC midnight is a convenient conversion point, not a required exact second. Recent dates can still return an empty ranking. Do not automatically try another date or period.
  - `target.tiktok_region` maps to the supplier's `country_code` and defaults to `US`. Use an uppercase two-letter code for a country the user selected; the supplier's location list determines actual coverage, and an unsupported region may return an empty list.
  - `target.tiktok_content_label_ids` is an empty string for all categories or a comma-separated string of IDs, such as `11002,11015`. Valid IDs: `11001` Nature & Animals; `11002` Beauty & Care; `11003` Fashion; `11004` Music & Entertainment; `11005` Games; `11006` Education & Work; `11007` Sports & Outdoor; `11008` Creativity & Talent; `11009` Family & Relationships; `11010` Food & Drink; `11011` Vlog & Selfie; `11012` Society; `11013` Lifestyle & Leisure; `11014` Automotive & Transport; `11015` Technology & Finance. Do not send category names as IDs.
  - `target.tiktok_order_by_metric` defaults to `1` (views); `2` sorts by engagement rate and `3` by six-second view rate. `target.tiktok_organic_only` defaults to `false`. `target.tiktok_page` starts at `1`; `target.tiktok_limit` defaults to `20` and cannot exceed `100`. Read `data.pagination.hasMore` before requesting another page.

Do not add TikTok to topic-search `scope.platforms` or provide account Cookie values or search tracking IDs. Results contain a bounded public projection; video CDN links and access tokens are excluded. Empty App V3 search pages can be valid; inspect the returned `has_more` before continuing.

### Zhihu

- `zhihu_question_detail`: target one numeric `question_id`.
- `zhihu_answer_detail`: target one numeric `answer_id`.
- `zhihu_question_answers`: target one numeric `question_id`; optional `cursor`, `limit`, `offset`, `order`, and `session_id` describe one bounded page. Reuse returned continuation values unchanged.
- `zhihu_hot_list`: optional integer `limit` and boolean `desktop` select one current public hot-list response.
- `zhihu_hot_recommend`: optional integer `offset`, integer `page_number`, and `session_token` select one recommendation page. Reuse returned continuation values unchanged.
- `zhihu_preset_search`: no target is required.

Use `operation="topic_search"` with `scope.platforms=["zhihu"]` for bounded Zhihu topic research and normalized `social_posts`. Do not claim that a hot list or recommendation feed is topic-search evidence. Resource results contain the submitted public parameters, capture time, and sanitized business `data`; interpret only fields actually present and do not infer missing deep-field semantics.

### Zhihu and Xiaohongshu auxiliary data

- `xiaohongshu_search_suggestions`: set `target.keyword`; an empty keyword requests current popular recommendations. Do not present either as note-search evidence.

These resource results contain submitted public parameters, capture time, and sanitized business `data`. Interpret only fields present in the live response, and never infer deep-field semantics from the operation name.

### Threads

For keyword search, use `research_social_signals` with `scope.platforms=["threads"]`. Treat results as query-bounded observations, not exhaustive platform coverage. The current unified public schema does not expose Threads profile, user-post, or single-post retrieval; do not construct a direct Threads tool name.

### YouTube

Submit YouTube requests through `research_social_signals` with a named `youtube_*` operation and the matching `target`. Poll the returned `analysis_id` and read `dataset="social_resources"`. Do not include topic `scope`, `search`, or result budget.

- `youtube_search`: set `target.keyword` and use the uppercase two-letter ISO country code in `target.country_code` when the user names a country. Optional `target.language_code` preserves the query language, and `target.page_number` selects one results page. For a Brazil search, use `target={"keyword":"grok免费","country_code":"BR","language_code":"zh","page_number":1}`. The service resolves the country internally; never send native region codes or location fields. Preserve each returned video, channel, or playlist item type.
- `youtube_channel_search`: set `target.keyword` for the first page; reuse its returned `continuation_token` for a later page.
- `youtube_channel_id`: set `target.channel_url` to resolve a YouTube channel URL to its stable `channel_id`.
- `youtube_channel_detail` and `youtube_channel_videos`: set either `target.channel_id` or `target.channel_url`; the service resolves a URL when supplied. Reuse a returned video-list continuation token unchanged.
- `youtube_video_comments`: set the 11-character `target.video_id`; optional `sort_by` is `top` or `newest`. Reuse the first-level comment-list continuation token unchanged. A reply continuation token is not a comment-list page token.

The stable channel ID starts with `UC`. A handle such as `@username` is not a channel ID. Never derive an ID or a continuation token from a URL or handle. Report only fields returned by the live result.

Apply requested publication-date thresholds to returned search results. For view-count thresholds, follow [Social Search With Metric Thresholds](social-search.md#social-search-with-metric-thresholds).

### Instagram

Submit Instagram requests through `research_social_signals` with a named `instagram_*` operation and the matching `target`. Poll the returned `analysis_id` and read `dataset="social_resources"`. Do not include topic `scope`, `search`, or result budget, and do not add Instagram to topic-search `scope.platforms`.

- `instagram_general_search`: set `target.keyword`; for a later page, pass the returned token as `target.pagination_token` unchanged.
- `instagram_search_users`: set `target.keyword`. This operation does not accept a continuation token.
- `instagram_hashtag_posts`: set `target.keyword` to a hashtag name without `#`. Optionally set `target.instagram_feed_type` to `top`, `recent`, or `reels` (default `top`). For a later page, pass the returned token as `target.pagination_token` unchanged.
- `instagram_user_brief`: set exactly one of numeric `target.instagram_user_id` or `target.instagram_username`.
- `instagram_user_info`: set exactly one of numeric `target.instagram_user_id` or `target.instagram_username` to view the public user profile.
- `instagram_user_posts`: set exactly one of `target.instagram_username` or numeric `target.instagram_user_id`. For a later page, pass the returned token as `target.pagination_token` unchanged.
- `instagram_post_detail`: set `target.instagram_code_or_url` to a shortcode or public post URL, or set `target.instagram_post_url` to a public `/p/`, `/reel/`, `/reels/`, or `/tv/` Instagram URL. Do not supply both.
- `instagram_post_comments`: set `target.instagram_code_or_url` to a shortcode or public post URL. Optionally set `target.instagram_comment_sort_by` to `recent` (default) or `popular`. For a later page, pass the returned token as `target.pagination_token` unchanged.
- `instagram_shortcode_to_media_id`: set `target.instagram_shortcode` to the shortcode alone. The returned media ID is a separate resource; `instagram_post_detail` requires a shortcode or post URL.

For a user-posts result, use a returned post `code` or `url` to request `instagram_post_detail`. Use the returned `user.username` or `user.id` with `instagram_user_brief` or `instagram_user_info` to view the user's profile. The media `id` remains a stable identifier but is not an input to V2 post detail. Each operation reads one bounded page. Report only fields present in the returned public data and do not infer missing engagement metrics or account details.
