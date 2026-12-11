// ── Internationalization (i18n) ──
const I18N = {
  en: {
    "ask.tag": "PROMPT LIBRARY",
    "ask.title": "What should<br> I build next?",
    "ask.intro": "Explore 31 AI prompts to find product ideas, see where competitors get traffic and turn real conversations into content.",
    "ask.view": "Browse prompts ↓",
    "ask.start": "Get started",
    "ask.try": "Try this prompt",
    "ask.p0": "Find recurring complaints about manual work on Reddit and X. Pick three problems one person could tackle, explain the workaround people use today and link to the original posts.",
    "ask.copy": "Copy prompt",
    "ask.paste": "Your AI assistant will check for SignalDig first.",
    "ask.setup": "Connect SignalDig",
    "ask.help": "Choose ChatGPT or Grok to open a prompt. If the text is missing, copy and paste it.",
    "ask.guard": "Before researching, check whether the SignalDig Skill is installed if you can, and verify that this chat can access the required SignalDig MCP tools using discovery. If setup is missing or access cannot be verified, show me the setup guide at {url} and wait. Do not ask for an API key in chat. Once connected, use only SignalDig for research and flag missing data.",
    "ask.choose": "What do you want to research?",
    "ask.group0": "Find a product idea",
    "ask.group1": "Grow search traffic",
    "ask.group2": "Plan social content",
    "ask.role0": "Founders & solo developers",
    "ask.q0": "What could I build on my own?",
    "ask.q1": "Where do I find needs without an audience?",
    "ask.p1": "I have no users yet. Find public requests for a tool to manage several social accounts. Group them by task and quote the wording people use when they ask for help.",
    "ask.q2": "What do search results leave unanswered?",
    "ask.p2": "Search Google for “Reddit comment analysis”. Compare the first ten results with related questions. Which tasks seem to lack a usable tool? Tell me what I should verify before building one.",
    "ask.more0": "7 more questions",
    "ask.q3": "What do viewers wish a product could do?",
    "ask.p3": "Find three YouTube reviews of social scheduling tools. Read the public comments and list feature requests that appear under more than one video, with links.",
    "ask.q4": "Would anyone pay for this?",
    "ask.p4": "Find posts about paying for SEO reports. Separate people who already pay, people naming a budget and people asking for something free. Show one example per group where available.",
    "ask.q5": "Is there room for a simpler alternative?",
    "ask.p5": "Find complaints about Semrush and Ahrefs pricing on Reddit. Which single jobs do people still need after they cancel? Link to examples and flag guesses.",
    "ask.q6": "Is my product idea worth pursuing?",
    "ask.p6": "I want to build a RedNote analytics tool for US creators. Compare search demand, trends and public discussions. Give me the strongest evidence for and against the idea.",
    "ask.q7": "Is this a lasting need or a passing spike?",
    "ask.p7": "Compare 7-day, 90-day and 12-month Google Trends charts for RedNote analytics in the US. Look for recurring interest and check discussions around spikes.",
    "ask.q8": "What should the first version include?",
    "ask.p8": "For a social media reporting tool, compare recurring user complaints with what competing products appear to cover. Pick three tasks for the first version and explain what can wait.",
    "ask.q9": "Where could I find my first users?",
    "ask.p9": "Find Reddit communities and public X discussions where people ask how to compare social accounts. Link to recent conversations and suggest a helpful question I could ask in each.",
    "ask.role1": "SEO & website growth",
    "ask.q10": "Is this keyword worth targeting?",
    "ask.p10": "Check US search volume, difficulty and cost per click for “RedNote analytics” with Semrush. Compare Google Trends and the top results. Should signaldig.com invest in a page for it?",
    "ask.q11": "Where do competitors get their traffic?",
    "ask.p11": "Find three search competitors for signaldig.com. Use Similarweb to compare estimated visits over three months, top countries and traffic sources. Which sites rely most on organic search?",
    "ask.q12": "Which keywords bring competitors visitors?",
    "ask.p12": "Use SpyFu to find competitors’ non-brand organic keywords, ranking pages and estimated clicks. Check the most promising terms in Semrush and explain which ones fit signaldig.com.",
    "ask.more1": "8 more questions",
    "ask.q13": "Which terms are easier to rank for?",
    "ask.p13": "Expand “social media analytics” with Google Autocomplete and related searches. Check demand and difficulty in the US, then shortlist five specific terms with relatively weak competition.",
    "ask.q14": "Which pages might my site be missing?",
    "ask.p14": "Compare signaldig.com with two competing domains. Group non-brand keywords by intent and list queries where competitors rank but our site did not appear in the sample.",
    "ask.q15": "What do searchers actually want?",
    "ask.p15": "For “Xiaohongshu analytics”, group the top ten Google results into tools, tutorials, comparisons and reports. Which format dominates, and what questions remain?",
    "ask.q16": "Should I write a guide or build a tool?",
    "ask.p16": "Compare results for Reddit analytics and Reddit engagement calculator. Recommend a page format for each and describe the first thing visitors should be able to do.",
    "ask.q17": "Which searches are taking off?",
    "ask.p17": "Find Top and Rising Google Trends queries for AI SEO over 30 days. Check the timelines for the strongest candidates, including those with little recorded monthly volume.",
    "ask.q18": "Where could I earn relevant links?",
    "ask.p18": "Look at sites linking to competitors of signaldig.com. Find relevant resource lists and guides, link to the referring pages and explain what useful material we could contribute.",
    "ask.q19": "Which brands appear in AI search?",
    "ask.p19": "Check which brands and pages appear in AI answers about social analytics. Is SignalDig mentioned? Compare the cited topics and identify missing evidence on our site.",
    "ask.q20": "What should I work on this month?",
    "ask.p20": "Plan 30 days of SEO work for signaldig.com. Rank updates to existing pages, new tools and new articles by evidence of demand, effort and likely value.",
    "ask.role2": "Social media teams & creators",
    "ask.q21": "What’s trending in my niche?",
    "ask.p21": "Find popular discussions about AI tools on Reddit, X and RedNote from the last seven days. Show what people are asking, where each topic is active and a link to an example.",
    "ask.q22": "Why does this account get attention?",
    "ask.p22": "Ask me for a RedNote profile link, then review up to 20 recent posts. Compare topics, headlines, posting frequency and engagement. Which patterns are worth trying?",
    "ask.q23": "What should I post next week?",
    "ask.p23": "Use recent questions about independent software development on RedNote and Zhihu to plan seven posts. Give each a headline, an angle and a link to the discussion behind it.",
    "ask.more2": "7 more questions",
    "ask.q24": "What makes people save a post?",
    "ask.p24": "Compare RedNote posts about AI productivity tools. Look at likes, saves and comments separately. What do the most saved posts have in common?",
    "ask.q25": "Which accounts should I study?",
    "ask.p25": "Find creators who regularly review AI tools on RedNote. Recommend three accounts based on topic fit and recent engagement, with an example post from each.",
    "ask.q26": "What questions keep coming up in comments?",
    "ask.p26": "Read public comments on recent YouTube videos about SEO tools. Group recurring questions and turn five unanswered ones into video ideas.",
    "ask.q27": "How do competitors plan their posts?",
    "ask.p27": "Ask me for three Instagram profiles. Compare recent themes, cadence and engagement within each account. Suggest one experiment for my next post.",
    "ask.q28": "Which ideas could travel across platforms?",
    "ask.p28": "Compare discussions about solo businesses on X, Reddit, Zhihu and RedNote. Find topics with strong interest on one platform and few examples on another. Explain the sample limits.",
    "ask.q29": "How do people describe my brand?",
    "ask.p29": "Find public mentions of SignalDig on Reddit and X. Separate praise, complaints and questions, include source links and flag any ambiguous brand matches.",
    "ask.q30": "Which overseas topics fit my audience?",
    "ask.p30": "Find AI tool discussions on Reddit and X that may interest RedNote readers. Propose three localized angles and explain what needs to change for each audience.",
    "ask.data": "Where the data comes from",
    "ask.name0": "Similarweb",
    "ask.source0": "Compare estimated visits, traffic sources and top countries across competing sites.",
    "ask.name1": "SpyFu",
    "ask.source1": "Find organic keywords, changes in rank and the pages that rank.",
    "ask.name2": "Semrush",
    "ask.source2": "Check monthly search volume, ranking difficulty and cost per click.",
    "ask.name3": "Google Trends",
    "ask.source3": "Compare search interest over time and find top and rising queries.",
    "ask.name4": "Google & Bing",
    "ask.source4": "Review search results. Explore Google autocomplete suggestions, related searches and common questions.",
    "ask.name5": "Reddit · X · Threads",
    "ask.source5": "Find public discussions, recurring frustrations and requests for alternatives.",
    "ask.name6": "RedNote · Zhihu",
    "ask.source6": "Explore RedNote posts and profiles alongside questions and answers on Zhihu.",
    "ask.name7": "YouTube · Instagram",
    "ask.source7": "Study videos, posts and public comments to find new topics.",
    "ask.name8": "TikTok · Douyin · Quora",
    "ask.source8": "Explore short video trends and research questions people ask on Quora.",
    "ask.all": "Explore all data sources →",
    "ask.faq": "Common questions",
    "ask.f0": "Do I need to code?",
    "ask.a0": "No. Follow the setup guide once, then paste a question into your connected AI assistant.",
    "ask.f1": "Can I try it for free?",
    "ask.a1": "You can try supported single-channel searches without an account. Full research requires a SignalDig account. Check your available credits before running a large comparison.",
    "ask.f2": "How reliable are the numbers?",
    "ask.a2": "Traffic and keyword metrics are estimates. Google Trends shows relative interest. Ask for dates, markets and original links, and treat missing data as unknown.",
    "nav.blog": "Blog",
    "nav.install": "Install",
    "nav.site": "Official Site",


    "userType.title": "Connect your AI assistant",
    "userType.subtitle": "New to SignalDig? Start with the guided setup. If you already use a skill marketplace, choose it below.",
    "userType.ai.kicker": "Recommended",
    "userType.ai.title": "Guided setup",
    "userType.ai.desc": "Generate an API key on signaldig.com, let your AI configure MCP, then install the Skill.",
    "userType.ai.feature1": "Works with Codex, Claude, Cursor, Grok, WorkBuddy and more",
    "userType.ai.feature2": "Copy-ready prompts — no guesswork",
    "userType.ai.feature3": "Includes MCP connection check",
    "userType.ai.cta": "Open guided setup →",
    "userType.market.title": "ClawHub / WorkBuddy",
    "userType.market.desc": "Install research-growth-signals from a Skill marketplace without cloning the repo.",
    "userType.market.feature1": "ClawHub: open and install research-growth-signals",
    "userType.market.feature2": "WorkBuddy: search SignalDig Growth Research in-app",
    "userType.market.feature3": "Still needs a SignalDig MCP API key",
    "userType.dev.title": "Developer",
    "userType.nondev.title": "ZIP download",
    "userType.dev.desc": "Clone the repository and copy the Skill from a terminal. macOS/Linux and Windows commands included.",
    "userType.dev.feature1": "Current repository version",
    "userType.dev.feature2": "Update with <code>git pull</code>",
    "userType.dev.feature3": "Inspect the complete source",
    "userType.nondev.desc": "Download the packaged Skill from GitHub Releases. Git is not required.",
    "userType.nondev.feature1": "Versioned release archive",
    "userType.nondev.feature2": "Download, unzip, and copy",
    "userType.nondev.feature3": "No terminal commands",
    "userType.btnSelect": "Select This Method",



    "install.market.title": "Install from ClawHub or WorkBuddy",
    "install.market.subtitle": "Marketplace installs put <code>research-growth-signals</code> into the client without cloning this repo. You still need a SignalDig MCP connection and API key.",
    "install.market.clawhub.title": "Install from ClawHub",
    "install.market.clawhub.body": "Open ClawHub and install the maintained <code>research-growth-signals</code> Skill. Historical SignalDig Skills are compatibility entries and are not needed for new setups.",
    "install.market.clawhub.cta": "Open ClawHub →",
    "install.market.workbuddy.title": "WorkBuddy: install in the app",
    "install.market.workbuddy.body": "In WorkBuddy Skill search, find and install <strong>SignalDig Growth Research</strong>. You do not need to download the ZIP first.",
    "install.market.workbuddy.step1": "Open WorkBuddy and go to Skill search.",
    "install.market.workbuddy.step2": "Search for <strong>SignalDig Growth Research</strong> or <code>research-growth-signals</code>.",
    "install.market.workbuddy.step3": "Install that result, then connect SignalDig MCP with your API key.",

    "install.dev.title": "Developer Installation",
    "install.dev.subtitle": "Clone the repository and copy <code>research-growth-signals</code> into your agent's skills directory. Commands are provided for macOS/Linux and Windows.",
    "install.step1": "Step 1: Clone the repository",
    "install.step1.hint": "Same clone command on every OS. On Windows, run it in Git Bash, PowerShell (with Git installed), or Windows Terminal.",
    "install.step2": "Step 2: Choose your OS, agent, and copy the Skill",
    "install.step2.hint": "Pick your operating system first, then the AI client. Run the copy command from the parent folder of <code>seo-signal-skills</code> (the directory that contains the cloned repo).",
    "install.os.unix.hint": "macOS / Linux: run the command in Terminal from the parent of the cloned repo.",
    "install.os.windows.hint": "Windows: run the PowerShell command below in PowerShell from the parent of the cloned repo. If you prefer File Explorer, copy <code>skills\\research-growth-signals</code> into the destination folder and choose Replace when asked.",
    "install.step3": "Step 3: Connect SignalDig MCP",
    "install.mcp.note": "<strong>Note:</strong> The alias <code>signaldig</code> is configurable. Every client connects to the same endpoint.",
    "install.mcp.codex.path": "macOS/Linux: <code>~/.codex/config.toml</code> · Windows: <code>%USERPROFILE%\\.codex\\config.toml</code>",
    "install.mcp.windsurf.path": "macOS/Linux: <code>~/.codeium/mcp_config.json</code> · Windows: <code>%USERPROFILE%\\.codeium\\mcp_config.json</code>",
    "install.windowsEnv.title": "Windows: set SIGNALDIG_API_KEY first",
    "install.windowsEnv.1": "Press the Windows key, search for, and open “Edit environment variables for your account.”",
    "install.windowsEnv.2": "Under User variables, click New. Name: <code>SIGNALDIG_API_KEY</code>. Value: your SignalDig API key.",
    "install.windowsEnv.3": "OK to save. Fully quit and reopen your AI client. <code>%USERPROFILE%</code> is your Windows user folder.",
    "install.apikey.note": "Get your API key from your SignalDig workspace dashboard.",
    "install.apikey.cta": "Get your API Key →",
    "install.mcp.clients.note": "<strong>Tip:</strong> Register the SignalDig MCP server once per agent — connection parameters are fixed. Examples for common clients:",
    "install.cmd.unix": "Copy into {client} (Terminal)",
    "install.cmd.windows": "Copy into {client} (PowerShell)",

    "install.nondev.title": "Simple Download Installation",
    "install.nondev.subtitle": "Download the release archive, unzip it, and copy <code>research-growth-signals</code> into your agent's skills folder.",
    "install.nondev.step1": "Step 1: Download the skills",
    "install.nondev.downloadBtn": "Download seo-signal-skills.zip",
    "install.nondev.downloadHint": "Contains the single supported research-growth-signals Skill",
    "install.nondev.step1.1": "Click the button above — a GitHub \"Releases\" page opens in a new tab.",
    "install.nondev.step1.2": "Find the newest version (marked <strong>Latest</strong>) and click the <code>seo-signal-skills-*.zip</code> file to download it.",
    "install.nondev.step1.3": "The file is saved to your <strong>Downloads</strong> folder — a download prompt also appears in your browser.",
    "install.nondev.step2": "Step 2: Unzip the downloaded file",
    "install.nondev.extract1": "Open your <strong>Downloads</strong> folder and find the <code>seo-signal-skills-*.zip</code> file.",
    "install.nondev.extract2": "Windows: right-click the file → choose <strong>\"Extract All…\"</strong> → click <strong>Extract</strong>. Mac: just double-click the file — it unzips automatically.",
    "install.nondev.extract3": "A new folder with the release version in its name appears. Open it.",
    "install.nondev.extract4": "Inside you will see one folder: <code>research-growth-signals</code>. It is the only supported Skill.",
    "install.nondev.step3": "Step 3: Put the skills into your AI agent",
    "install.nondev.step3.hint": "Every AI client has its own <strong>skills folder</strong>. Copy <code>research-growth-signals</code> there. Paths below show macOS/Linux (<code>~</code>) and Windows (<code>%USERPROFILE%</code>).",
    "install.nondev.findFolder.title": "Can't find the skills folder? Do this:",
    "install.nondev.findFolder.1": "Open your home folder. Mac: press <code>Cmd + Shift + H</code> in Finder. Windows: open File Explorer and go to <code>C:\\Users\\YourUserName</code>.",
    "install.nondev.findFolder.2": "The skills folder is <strong>hidden</strong> (its name starts with a dot). To see hidden files: Mac — press <code>Cmd + Shift + .</code>; Windows — click <strong>View</strong> at the top, then tick <strong>Hidden items</strong>.",
    "install.nondev.findFolder.3": "Look for the folder named after your AI client: <code>.claude</code>, <code>.codex</code>, <code>.cursor</code> or <code>.windsurf</code>. Open it, then open the <code>skills</code> sub-folder inside.",
    "install.nondev.findFolder.4": "No <code>skills</code> folder? Right-click → <strong>New Folder</strong> → name it exactly <code>skills</code>.",
    "install.nondev.guide1": "Open the folder you unzipped",
    "install.nondev.guide2": "Select the <code>research-growth-signals</code> folder",
    "install.nondev.guide3": "Copy them: <code>Ctrl + C</code> (Windows) / <code>Cmd + C</code> (Mac)",
    "install.nondev.guide4": "Open your AI's <code>skills</code> folder and paste: <code>Ctrl + V</code> / <code>Cmd + V</code>",
    "install.nondev.step3.done": "<strong>Done!</strong> Your skills folder should now contain <code>research-growth-signals</code>. Fully quit and reopen your AI app.",
    "install.nondev.step4": "Step 4: Connect the data service (required)",
    "install.nondev.step4.hint": "The skills fetch real data through SignalDig's data service (called MCP). Without this step the AI cannot get real data — so this step cannot be skipped.",
    "install.nondev.mcpWhat": "MCP is like a <strong>bridge</strong> between your AI and SignalDig's data service. Here is the easiest way to set it up:",
    "install.nondev.mcp1": "Open <code>research-growth-signals/SKILL.md</code> with a text editor.",
    "install.nondev.mcp2": "Copy the whole content of <code>SKILL.md</code>, paste it into your AI chat, and tell it: <em>\"Please configure this MCP connection for me.\"</em>",
    "install.nondev.mcp3": "The AI will guide you or configure it directly. If it asks for an API Key, click the button below to get a free one.",
    "install.nondev.mcpKeyHint": "The API Key is like your <strong>data pass</strong> for SignalDig services. Keep it private — don't paste it into chats you don't trust.",
    "install.nondev.viewDocs": "View Full Documentation →",

    "install.backToSelection": "← Choose a different installation method",

    "footer.tagline": "Evidence before opinion.",
    "footer.site": "Official site: signaldig.com"
  },
  zh: {
    "ask.tag": "调研提示词库",
    "ask.title": "下一个产品，<br>做什么好？",
    "ask.intro": "用 31 个 AI 提示词，从真实讨论中找产品需求，从竞品流量中找增长机会，从用户提问中找内容选题。",
    "ask.view": "浏览提示词 ↓",
    "ask.start": "开始使用",
    "ask.try": "试试这样问",
    "ask.p0": "在 Reddit 和 X 上找找大家反复抱怨的手工操作。挑出三个适合一个人解决的问题，说明大家目前怎么做，附上原帖链接。",
    "ask.copy": "复制提示词",
    "ask.paste": "请 AI 先检查 SignalDig 连接。",
    "ask.setup": "接入 SignalDig",
    "ask.help": "点击 ChatGPT 或 Grok 打开提示词。如果没有自动填入，请复制后粘贴。",
    "ask.guard": "调研前，请先检查当前助手是否已安装 SignalDig 技能（如可检查），并通过工具发现确认本次对话能访问所需的 SignalDig MCP 工具。如果缺少配置或无法确认连接，请先引导我打开 {url} 并等待接入完成。不要让我在对话中发送密钥。连接成功后只用 SignalDig 调研，缺少的数据请明确说明。",
    "ask.choose": "你想了解什么？",
    "ask.group0": "寻找产品机会",
    "ask.group1": "提升搜索流量",
    "ask.group2": "策划社媒内容",
    "ask.role0": "创业者、一人公司与独立开发者",
    "ask.q0": "一个人能做什么产品？",
    "ask.q1": "没有种子用户，去哪里找需求？",
    "ask.p1": "我还没有用户。帮我在小红书和知乎找同时管理多个社媒账号的人发出的求助，按他们想完成的任务分类，保留求助原话和链接。",
    "ask.q2": "搜索结果还没解决哪些问题？",
    "ask.p2": "搜索 Reddit comment analysis，对比 Google 前十条结果和相关问题。哪些任务看起来缺少好用的工具？列出需要亲自试用才能确认的地方。",
    "ask.more0": "更多问题（7）",
    "ask.q3": "从评论里能发现哪些功能需求？",
    "ask.p3": "找三条介绍社媒定时发布工具的 YouTube 测评，阅读公开评论，整理在不同视频下重复出现的功能请求，附上链接。",
    "ask.q4": "哪些人真的愿意付费？",
    "ask.p4": "找找关于购买 SEO 报告的讨论，把已经付费、明确说出预算和只想免费使用的人分开。每类给一个能找到的真实例子。",
    "ask.q5": "有没有更轻量的替代产品机会？",
    "ask.p5": "在 Reddit 查找关于 Semrush 和 Ahrefs 价格的讨论。用户取消订阅后仍然需要完成哪一件事？附上原帖，把推测单独列出。",
    "ask.q6": "小红书海外分析工具值得做吗？",
    "ask.p6": "我想为美国创作者做小红书数据分析工具。结合搜索需求、趋势和公开讨论，各举出最有力的支持证据和反对证据。",
    "ask.q7": "需求能持续多久？",
    "ask.p7": "对比美国市场 RedNote analytics 过去 7 天、90 天和 12 个月的搜索趋势，找出反复出现的需求，再用同期讨论解释可能的原因。",
    "ask.q8": "第一版应该先做哪些功能？",
    "ask.p8": "针对社媒报告工具，对比用户反复投诉的问题和竞品已有功能，选出第一版最值得解决的三个任务，说明哪些可以以后再做。",
    "ask.q9": "第一批用户在哪里？",
    "ask.p9": "查找有人询问如何对比社媒账号的 Reddit 社区和 X 公开讨论。附上近期帖子链接，并为每个社区拟一个适合请教用户的问题。",
    "ask.role1": "SEO 优化与网站增长",
    "ask.q10": "这个关键词值得做吗？",
    "ask.p10": "用 Semrush 查询 RedNote analytics 在美国的月搜索量、排名难度和点击成本，结合 Google Trends 和排名靠前的页面，判断 signaldig.com 是否值得专门做一页。",
    "ask.q11": "竞品的流量从哪里来？",
    "ask.p11": "找出 signaldig.com 的三个搜索竞品，用 Similarweb 对比近三个月的预估访问量、主要国家和渠道占比。哪些网站最依赖自然搜索？",
    "ask.q12": "竞品靠哪些关键词获客？",
    "ask.p12": "用 SpyFu 查找竞品的自然排名词、落地页和预估点击量，排除品牌词。用 Semrush 核对候选词的搜索量和难度，挑出适合 signaldig.com 的词。",
    "ask.more1": "更多问题（8）",
    "ask.q13": "哪些长尾词竞争相对小？",
    "ask.p13": "从 Google 自动补全和相关搜索拓展 social media analytics，核对美国市场的搜索量和难度，挑出五个需求明确、竞争相对小的词。",
    "ask.q14": "我的网站还缺哪些页面？",
    "ask.p14": "对比 signaldig.com 和两个竞品的排名词，按搜索目的归类。列出竞品有排名、我们在本次样本中未出现的非品牌词。",
    "ask.q15": "搜索这个词的人到底想要什么？",
    "ask.p15": "把 Google 搜索 Xiaohongshu analytics 的前十条结果按工具、教程、对比和报告分类。哪一类最多？还有哪些问题没回答？",
    "ask.q16": "应该写文章还是做免费工具？",
    "ask.p16": "对比 Reddit analytics 和 Reddit engagement calculator 的搜索结果，分别推荐页面形式，并说明访客打开页面后最想完成什么。",
    "ask.q17": "哪些新词正在增长？",
    "ask.p17": "查看过去 30 天 AI SEO 的热门和上升查询，保留月搜索量很低却有增长迹象的词，再逐个核对搜索趋势。",
    "ask.q18": "去哪找合适的外链机会？",
    "ask.p18": "查看 signaldig.com 竞品的外链来源，筛选相关资源目录和教程，列出引用页面以及我们可以补充的有用资料。",
    "ask.q19": "AI 搜索推荐了哪些品牌？",
    "ask.p19": "查看 AI 回答社媒分析工具相关问题时提到了哪些品牌、引用了哪些页面。有没有提到 SignalDig？我们还缺哪些有说服力的内容？",
    "ask.q20": "接下来一个月先做什么？",
    "ask.p20": "为 signaldig.com 制定 30 天的增长计划。结合需求证据、投入和潜在价值，排序旧页面更新、新工具和新文章。",
    "ask.role2": "社媒运营与内容创作者",
    "ask.q21": "最近有哪些热点值得跟进？",
    "ask.p21": "查找最近 7 天 Reddit、X 和小红书上关于 AI 工具的热门讨论，按平台列出用户在问什么、哪些话题值得跟进，并附原帖链接。",
    "ask.q22": "热门账号为什么受欢迎？",
    "ask.p22": "先向我要一个小红书账号主页链接，再分析最近最多 20 篇笔记。比较选题、标题、发布频率和互动表现，找出值得尝试的做法。",
    "ask.q23": "下周每天发什么？",
    "ask.p23": "根据小红书和知乎上关于独立开发的近期问题，安排一周的内容。每天给一个标题、一个切入点和一条选题来源。",
    "ask.more2": "更多问题（7）",
    "ask.q24": "哪些内容更容易被收藏？",
    "ask.p24": "对比小红书上介绍 AI 效率工具的笔记，把点赞、收藏和评论分开看。高收藏笔记在选题和内容结构上有什么共同点？",
    "ask.q25": "有哪些账号值得对标？",
    "ask.p25": "找出经常在小红书测评 AI 工具的创作者，根据主题相关性和近期互动表现推荐三个账号，每个账号附一篇代表作。",
    "ask.q26": "评论区里藏着哪些选题？",
    "ask.p26": "阅读最近介绍 SEO 工具的 YouTube 视频评论，归纳重复出现的问题，把五个尚未充分回答的问题改成视频选题。",
    "ask.q27": "竞品怎么安排内容？",
    "ask.p27": "先向我要三个 Instagram 账号，比较近期主题、发布节奏和各账号内部的互动表现。建议我下一篇内容尝试一个具体变化。",
    "ask.q28": "哪些话题适合跨平台创作？",
    "ask.p28": "对比 X、Reddit、知乎和小红书关于一人公司的讨论，找出在一个平台反响好、另一个平台样本中较少出现的话题，说明样本限制。",
    "ask.q29": "大家怎么评价我的品牌？",
    "ask.p29": "在 Reddit 和 X 查找 SignalDig 的公开讨论，把好评、抱怨和疑问分开，附上原帖，并标出可能只是同名的结果。",
    "ask.q30": "海外热点怎样变成本地选题？",
    "ask.p30": "在 Reddit 和 X 查找小红书读者可能感兴趣的 AI 工具话题，给出三个适合中文读者的切入点，说明需要调整哪些背景和表达。",
    "ask.data": "数据从哪里来？",
    "ask.name0": "Similarweb",
    "ask.source0": "对比竞品网站的预估访问量、流量来源和主要访问国家。",
    "ask.name1": "SpyFu",
    "ask.source1": "查找竞品的自然排名关键词、排名变化和对应的落地页。",
    "ask.name2": "Semrush",
    "ask.source2": "核对关键词的月搜索量、排名难度和广告点击成本。",
    "ask.name3": "Google Trends",
    "ask.source3": "比较不同时段的搜索热度，发现热门搜索词和热度上升的搜索词。",
    "ask.name4": "Google & Bing",
    "ask.source4": "查看搜索结果，通过 Google 自动补全、相关搜索和常见问题发现长尾词。",
    "ask.name5": "Reddit · X · Threads",
    "ask.source5": "查找公开讨论、反复出现的痛点和寻找替代产品的需求。",
    "ask.name6": "小红书 · 知乎",
    "ask.source6": "分析小红书笔记和账号，了解知乎用户在问什么、怎样解决问题。",
    "ask.name7": "YouTube · Instagram",
    "ask.source7": "从视频、帖子和公开评论中挖掘内容选题。",
    "ask.name8": "TikTok · 抖音 · Quora",
    "ask.source8": "追踪短视频热点，了解 Quora 用户关心的问题。",
    "ask.all": "查看全部数据来源 →",
    "ask.faq": "常见问题",
    "ask.f0": "需要会编程吗？",
    "ask.a0": "不需要。按照接入指南完成首次设置后，把问题粘贴到已连接的 AI 助手即可。",
    "ask.f1": "可以免费试用吗？",
    "ask.a1": "部分单渠道搜索可匿名试用。完整调研需要连接 SignalDig 账号。对比多个网站前，请查看账号可用额度。",
    "ask.f2": "这些数据怎么看？",
    "ask.a2": "网站流量和关键词指标是估算值，Google Trends 反映相对热度。建议核对时间、市场和原始链接，缺少数据不代表没有需求。",
    "nav.blog": "指南",
    "nav.install": "安装",
    "nav.site": "官方网站",


    "userType.title": "连接你的 AI 助手",
    "userType.subtitle": "第一次使用？跟着接入指南操作即可。如果你平时用应用商店安装技能，也可以在下面选择对应的方式。",
    "userType.ai.kicker": "推荐",
    "userType.ai.title": "接入指南",
    "userType.ai.desc": "在 signaldig.com 生成 API Key，让 AI 配置 MCP，再安装 Skill。",
    "userType.ai.feature1": "支持 Codex、Claude、Cursor、Grok、WorkBuddy 等",
    "userType.ai.feature2": "可直接复制的提示词，无需猜测步骤",
    "userType.ai.feature3": "含 MCP 连接检查",
    "userType.ai.cta": "打开 接入指南 →",
    "userType.market.title": "ClawHub / WorkBuddy",
    "userType.market.desc": "从 Skill 商店安装 research-growth-signals，无需克隆仓库。",
    "userType.market.feature1": "ClawHub：打开并安装 research-growth-signals",
    "userType.market.feature2": "WorkBuddy：在 App 内搜索 SignalDig Growth Research",
    "userType.market.feature3": "仍需配置 SignalDig MCP API Key",
    "userType.dev.title": "开发者",
    "userType.nondev.title": "ZIP 下载",
    "userType.dev.desc": "通过终端克隆仓库并复制 Skill。提供 macOS/Linux 与 Windows 命令。",
    "userType.dev.feature1": "使用仓库当前版本",
    "userType.dev.feature2": "通过 <code>git pull</code> 更新",
    "userType.dev.feature3": "可查看完整源码",
    "userType.nondev.desc": "从 GitHub Releases 下载打包好的 Skill，不需要安装 Git。",
    "userType.nondev.feature1": "带版本号的发布包",
    "userType.nondev.feature2": "下载、解压、复制即可",
    "userType.nondev.feature3": "无需终端命令",
    "userType.btnSelect": "选择此方式",



    "install.market.title": "从 ClawHub 或 WorkBuddy 安装",
    "install.market.subtitle": "商店安装会把 <code>research-growth-signals</code> 放进客户端，无需克隆本仓库。你仍需配置 SignalDig MCP 与 API Key。",
    "install.market.clawhub.title": "从 ClawHub 安装",
    "install.market.clawhub.body": "打开 ClawHub，安装持续维护的 <code>research-growth-signals</code> Skill。历史 SignalDig Skills 仅为兼容条目，新接入不必安装。",
    "install.market.clawhub.cta": "打开 ClawHub →",
    "install.market.workbuddy.title": "WorkBuddy：在 App 内直接安装",
    "install.market.workbuddy.body": "在 WorkBuddy 的 Skill 搜索中找到并安装 <strong>SignalDig Growth Research</strong>。无需先下载 ZIP。",
    "install.market.workbuddy.step1": "打开 WorkBuddy，进入 Skill 搜索。",
    "install.market.workbuddy.step2": "搜索 <strong>SignalDig Growth Research</strong> 或 <code>research-growth-signals</code>。",
    "install.market.workbuddy.step3": "安装该结果，再用 API Key 连接 SignalDig MCP。",

    "install.dev.title": "开发者安装",
    "install.dev.subtitle": "克隆仓库后，将 <code>research-growth-signals</code> 复制到 Agent 的 skills 目录。提供 macOS/Linux 与 Windows 命令。",
    "install.step1": "步骤 1：克隆仓库",
    "install.step1.hint": "各系统克隆命令相同。Windows 可在 Git Bash、已安装 Git 的 PowerShell 或 Windows Terminal 中执行。",
    "install.step2": "步骤 2：选择系统、Agent 并复制 Skill",
    "install.step2.hint": "先选操作系统，再选 AI 客户端。请在 <code>seo-signal-skills</code> 的父目录（包含已克隆仓库的那一层）执行复制命令。",
    "install.os.unix.hint": "macOS / Linux：在终端中、于已克隆仓库的父目录执行下方命令。",
    "install.os.windows.hint": "Windows：在 PowerShell 中、于已克隆仓库的父目录执行下方命令。若更习惯资源管理器，可将 <code>skills\\research-growth-signals</code> 复制到目标目录，提示覆盖时选择替换。",
    "install.step3": "步骤 3：连接 MCP 服务器（名称可自定义）",
    "install.mcp.note": "<strong>注意：</strong><code>signaldig</code> 只是可自定义的别名；所有客户端连接同一个服务地址。",
    "install.mcp.codex.path": "macOS/Linux：<code>~/.codex/config.toml</code> · Windows：<code>%USERPROFILE%\\.codex\\config.toml</code>",
    "install.mcp.windsurf.path": "macOS/Linux：<code>~/.codeium/mcp_config.json</code> · Windows：<code>%USERPROFILE%\\.codeium\\mcp_config.json</code>",
    "install.windowsEnv.title": "Windows：先设置 SIGNALDIG_API_KEY",
    "install.windowsEnv.1": "按 Windows 键，搜索并打开「编辑帐户的环境变量」。",
    "install.windowsEnv.2": "在「用户变量」中点击「新建」。变量名：<code>SIGNALDIG_API_KEY</code>；变量值：你的 SignalDig API Key。",
    "install.windowsEnv.3": "确定保存。完全退出 AI 客户端后再重新打开。<code>%USERPROFILE%</code> 指你的 Windows 用户目录。",
    "install.apikey.note": "从您的 SignalDig 工作空间控制台获取 API 密钥。",
    "install.apikey.cta": "前往官网获取 →",
    "install.mcp.clients.note": "<strong>提示：</strong>在每个 Agent 中各注册一次 SignalDig MCP 服务即可，连接参数固定。以下为常用客户端的配置示例：",
    "install.cmd.unix": "复制到 {client}（终端）",
    "install.cmd.windows": "复制到 {client}（PowerShell）",

    "install.nondev.title": "简易下载安装",
    "install.nondev.subtitle": "下载发布包并解压，再把 <code>research-growth-signals</code> 复制到 Agent 的 skills 目录。",
    "install.nondev.step1": "第 1 步：下载技能包",
    "install.nondev.downloadBtn": "下载 seo-signal-skills.zip",
    "install.nondev.downloadHint": "仅包含唯一受支持的 research-growth-signals Skill",
    "install.nondev.step1.1": "点击上面的按钮，浏览器会打开一个 GitHub「Releases（发行版）」页面。",
    "install.nondev.step1.2": "在页面上找到最新版本（标记为 <strong>Latest</strong>），点击它下方的 <code>seo-signal-skills-*.zip</code> 文件开始下载。",
    "install.nondev.step1.3": "文件会保存到你的「下载」文件夹（浏览器左下角也会出现下载提示）。",
    "install.nondev.step2": "第 2 步：解压下载好的文件",
    "install.nondev.extract1": "打开你的「下载」文件夹，找到 <code>seo-signal-skills-*.zip</code> 文件。",
    "install.nondev.extract2": "Windows：右键点击该文件 → 选择「全部解压…」→ 点击「提取」。Mac：直接双击该文件即可自动解压。",
    "install.nondev.extract3": "解压后会出现一个带版本号的文件夹，打开它。",
    "install.nondev.extract4": "解压后只会看到 <code>research-growth-signals</code> 目录；这是唯一受支持的 Skill。",
    "install.nondev.step3": "第 3 步：把技能放进您的 AI 客户端",
    "install.nondev.step3.hint": "每个 AI 客户端都有自己的 skills 文件夹。请把 <code>research-growth-signals</code> 复制进去。下方同时给出 macOS/Linux（<code>~</code>）与 Windows（<code>%USERPROFILE%</code>）路径。",
    "install.nondev.findFolder.title": "找不到技能文件夹？按下面这样做：",
    "install.nondev.findFolder.1": "打开你的主文件夹。Mac：在访达（Finder）中按 <code>Cmd + Shift + H</code>。Windows：打开文件资源管理器，进入 <code>C:\\Users\\你的用户名</code>。",
    "install.nondev.findFolder.2": "技能文件夹是「隐藏文件夹」（名字以 . 开头），默认看不到。Mac：按 <code>Cmd + Shift + .</code> 显示隐藏文件；Windows：点击顶部「查看」，勾选「隐藏的项目」。",
    "install.nondev.findFolder.3": "找到以你的 AI 客户端命名的文件夹：<code>.claude</code>、<code>.codex</code>、<code>.cursor</code> 或 <code>.windsurf</code>。双击进入，再进入里面的 <code>skills</code> 子文件夹。",
    "install.nondev.findFolder.4": "如果里面没有 <code>skills</code> 文件夹：右键 → 「新建文件夹」，命名为 <code>skills</code>。",
    "install.nondev.guide1": "打开你解压出的文件夹",
    "install.nondev.guide2": "选中 <code>research-growth-signals</code> 文件夹",
    "install.nondev.guide3": "复制它们（Windows 按 <code>Ctrl + C</code>，Mac 按 <code>Cmd + C</code>）",
    "install.nondev.guide4": "打开你 AI 客户端的 <code>skills</code> 文件夹并粘贴（<code>Ctrl + V</code> / <code>Cmd + V</code>）",
    "install.nondev.step3.done": "<strong>完成！</strong>skills 文件夹里现在应该能看到 <code>research-growth-signals</code>。请完全退出并重新打开 AI 应用。",
    "install.nondev.step4": "第 4 步：连接数据服务（必需）",
    "install.nondev.step4.hint": "技能需要通过 SignalDig 的数据服务（MCP）获取真实数据。跳过这一步，AI 就拿不到真实数据，所以这一步不能省。",
    "install.nondev.mcpWhat": "MCP 就像 AI 与 SignalDig 数据服务之间的「桥梁」。下面是配置它的最简单方法：",
    "install.nondev.mcp1": "用文本编辑器打开 <code>research-growth-signals/SKILL.md</code>。",
    "install.nondev.mcp2": "把 <code>SKILL.md</code> 的全部内容复制，粘贴到你的 AI 对话框中，然后告诉它：「请帮我配置这个 MCP 连接」。",
    "install.nondev.mcp3": "AI 会指导你操作，或直接帮你配置好。如果它向你要 API Key，点击下面的按钮去官网获取（免费）。",
    "install.nondev.mcpKeyHint": "API Key 相当于你连接 SignalDig 服务的「数据通行证」。请妥善保管，不要粘贴到不可信的聊天中。",
    "install.nondev.viewDocs": "查看完整文档 →",

    "install.backToSelection": "← 选择其他安装方式",

    "footer.tagline": "证据优先于观点。",
    "footer.site": "官方网站：signaldig.com"
  }
};

const LOCALE_HREFS = {
  "prompt-setup": {
    en: "https://signaldig.com/agent-setup#connect",
    zh: "https://signaldig.com/zh/agent-setup#connect",
  },
  "agent-setup": {
    en: "https://signaldig.com/agent-setup",
    zh: "https://signaldig.com/zh/agent-setup",
  },
  features: {
    en: "https://signaldig.com/features",
    zh: "https://signaldig.com/zh/features",
  },
};

let currentLang = "en";
let currentOs = "unix";
let currentPlatform = "claude";

function syncBlogNavLink(lang) {
  const blogLink = document.querySelector("[data-nav-blog]");
  if (!blogLink || !window.LangPref) return;
  blogLink.href = window.LangPref.blogIndexUrl(lang);
}

function syncLocaleHrefs(lang) {
  document.querySelectorAll("[data-locale-href]").forEach((el) => {
    const key = el.dataset.localeHref;
    const map = LOCALE_HREFS[key];
    if (!map) return;
    el.href = map[lang] || map.en;
  });
}

function setLanguage(lang) {
  const next = (window.LangPref && window.LangPref.normalize(lang)) || lang;
  if (!next || !I18N[next]) return;

  currentLang = next;
  if (window.LangPref) window.LangPref.setStoredLang(next);
  document.documentElement.lang = next;
  document.title = next === "zh"
    ? "31 个 AI 提示词：产品调研、SEO 增长与社媒选题 | SignalDig"
    : "31 AI Prompts for Product Research, SEO and Social Media | SignalDig";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[next] && I18N[next][key]) {
      el.innerHTML = I18N[next][key];
    }
  });

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("lang-active", btn.dataset.lang === next);
  });

  syncBlogNavLink(next);
  syncLocaleHrefs(next);
  updatePromptLinks();
  updateOsHint();
}

// ── Skill data ──
const SKILLS = [
  {
    id: "research-growth-signals",
    name: { en: "SignalDig Growth Research", zh: "SignalDig 增长研究" },
    desc: {
      en: "Research products, search demand and social conversations with SignalDig.",
      zh: "用 SignalDig 调研产品需求、搜索趋势和社媒讨论。",
    },
    files: [
      { name: "SKILL.md", type: "file" },
      { name: "agents/", type: "dir" },
      { name: "  openai.yaml", type: "file" },
      { name: "references/", type: "dir" },
      { name: "  mcp-contract.md", type: "file" },
    ],
  },
];

// ── Platform config ──
const PLATFORMS = {
  claude: {
    label: "Claude Code",
    skillsDirUnix: "~/.claude/skills",
    skillsDirWin: "$env:USERPROFILE\\.claude\\skills",
  },
  codex: {
    label: "Codex",
    skillsDirUnix: "~/.codex/skills",
    skillsDirWin: "$env:USERPROFILE\\.codex\\skills",
  },
  cursor: {
    label: "Cursor",
    skillsDirUnix: "~/.cursor/skills",
    skillsDirWin: "$env:USERPROFILE\\.cursor\\skills",
  },
  windsurf: {
    label: "Windsurf",
    skillsDirUnix: "~/.windsurf/skills",
    skillsDirWin: "$env:USERPROFILE\\.windsurf\\skills",
  },
};

const REPO_DIR = "seo-signal-skills";

function buildFileTreeHTML(files) {
  return files
    .map((f) => {
      const cls = f.type === "dir" ? "tree-dir" : "tree-file";
      return `<span class="${cls}">${f.name}</span>`;
    })
    .join("\n");
}

function buildCopyCmd(skillId, platform, os) {
  if (os === "windows") {
    const dir = PLATFORMS[platform].skillsDirWin;
    return [
      `$dest = "${dir}"`,
      "New-Item -ItemType Directory -Force -Path $dest | Out-Null",
      `Remove-Item -Recurse -Force (Join-Path $dest "${skillId}") -ErrorAction SilentlyContinue`,
      `Copy-Item -Recurse (Join-Path (Get-Location) "${REPO_DIR}\\skills\\${skillId}") $dest`,
    ].join("\n");
  }

  const dir = PLATFORMS[platform].skillsDirUnix;
  return `mkdir -p ${dir} && rm -rf ${dir}/${skillId} && cp -r "$(pwd)/${REPO_DIR}/skills/${skillId}" ${dir}/`;
}

function cmdLabel(platform) {
  const key = currentOs === "windows" ? "install.cmd.windows" : "install.cmd.unix";
  const template = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
  return template.replace("{client}", PLATFORMS[platform].label);
}

function updateOsHint() {
  const hint = document.getElementById("os-hint");
  if (!hint) return;
  const key = currentOs === "windows" ? "install.os.windows.hint" : "install.os.unix.hint";
  const text = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key];
  hint.innerHTML = text;
  hint.dataset.i18n = key;
}

function renderSkillCards(platform) {
  const container = document.getElementById("skill-cards");
  if (!container) return;

  currentPlatform = platform || currentPlatform;

  container.innerHTML = SKILLS.map((skill) => {
    const cmd = buildCopyCmd(skill.id, currentPlatform, currentOs);
    const fileTreeHTML = buildFileTreeHTML(skill.files);
    const name = skill.name[currentLang] || skill.name.en;
    const desc = skill.desc[currentLang] || skill.desc.en;
    const encoded = encodeURIComponent(cmd);
    const displayCmd = cmd
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return `
      <div class="skill-card">
        <div class="skill-card-header">
          <h4>${name}</h4>
          <span class="skill-badge">${skill.id}</span>
        </div>
        <p class="skill-card-desc">${desc}</p>
        <div class="file-tree"><pre><code>${fileTreeHTML}</code></pre></div>
        <div class="skill-cmd">
          <span class="skill-cmd-label">${cmdLabel(currentPlatform)}</span>
          <div class="code-row">
            <pre><code>${displayCmd}</code></pre>
            <button type="button" data-copy-encoded="${encoded}">Copy</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  bindCopyButtons();
}

function readCopyValue(button) {
  if (button.dataset.copyEncoded) {
    try {
      return decodeURIComponent(button.dataset.copyEncoded);
    } catch {
      return button.dataset.copyEncoded;
    }
  }
  return button.dataset.copy || "";
}

function bindCopyButtons() {
  document.querySelectorAll("[data-copy], [data-copy-encoded]").forEach((button) => {
    if (button.dataset.bound) return;
    button.dataset.bound = "1";

    button.addEventListener("click", async () => {
      const value = readCopyValue(button);
      if (!value) return;

      await navigator.clipboard.writeText(value);
      const original = button.textContent;
      button.textContent = currentLang === "zh" ? "已复制" : "Copied";
      window.setTimeout(() => {
        button.textContent = original;
      }, 1400);
    });
  });
}

function initOsTabs() {
  const tabs = document.querySelectorAll(".os-tabs button");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const os = tab.dataset.os;
      if (!os) return;
      currentOs = os;
      tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      updateOsHint();
      renderSkillCards(currentPlatform);
    });
  });
}

function initTabs() {
  const tabs = document.querySelectorAll(".platform-tabs button");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const platform = tab.dataset.platform;
      if (!platform) return;

      tabs.forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");

      renderSkillCards(platform);
    });
  });

  renderSkillCards(currentPlatform);
}

function initLanguageSwitch() {
  const initial =
    (window.LangPref && window.LangPref.getPreferredLang("en")) || "en";
  setLanguage(initial);

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) {
        setLanguage(lang);
        renderSkillCards(currentPlatform);
      }
    });
  });
}

function hideAllInstallSections() {
  document.querySelectorAll(
    ".install-market-section, .install-dev-section, .install-nondev-section"
  ).forEach((el) => {
    el.style.display = "none";
  });
}

function initUserTypeSelection() {
  const selectBtns = document.querySelectorAll(".select-user-btn");
  const userTypeSection = document.querySelector(".user-type-section");
  const backBtn = document.getElementById("back-to-selection");
  const backContainer = document.querySelector(".back-to-selection");
  const sectionMap = {
    marketplace: document.querySelector(".install-market-section"),
    developer: document.querySelector(".install-dev-section"),
    "non-developer": document.querySelector(".install-nondev-section"),
  };

  selectBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const userType = btn.dataset.select;
      const target = sectionMap[userType];
      if (!target) return;

      if (userTypeSection) userTypeSection.style.display = "none";
      hideAllInstallSections();
      target.style.display = "block";
      if (backContainer) backContainer.style.display = "block";
      target.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      hideAllInstallSections();
      if (backContainer) backContainer.style.display = "none";
      if (userTypeSection) {
        userTypeSection.style.display = "block";
        userTypeSection.scrollIntoView({ behavior: "smooth" });
      }
    });
  }
}

initOsTabs();
initTabs();
initLanguageSwitch();
initUserTypeSelection();
bindCopyButtons();

function showTopic() {
  const groups = document.querySelectorAll(".ask-group");
  const match = /^#topic-([012])$/.exec(location.hash);
  const active = document.querySelector('[data-group][aria-current="true"]');
  const selected = match ? Number(match[1]) : Number(active?.dataset.group || 0);
  groups.forEach((group, index) => {
    group.hidden = index !== selected;
  });
  document.querySelectorAll("[data-group]").forEach((link, index) => {
    link.setAttribute("aria-current", String(index === selected));
  });
}

document.querySelectorAll("[data-group]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, "", link.hash);
    showTopic();
  });
});
window.addEventListener("hashchange", showTopic);
showTopic();

function researchPrompt(prompt) {
  const setup = LOCALE_HREFS["prompt-setup"][currentLang];
  const guard = I18N[currentLang]["ask.guard"].replace("{url}", setup);
  return guard + "\n\n" + prompt.textContent.trim();
}

function updatePromptLinks() {
  for (const button of document.querySelectorAll(".ask-copy")) {
    const prompt = button.previousElementSibling;
    const query = encodeURIComponent(researchPrompt(prompt));
    let links = button.nextElementSibling;
    if (!links?.classList.contains("ask-destinations")) {
      links = document.createElement("span");
      links.className = "ask-destinations";
      button.after(links);
    }
    links.replaceChildren();
    for (const [name, origin] of [["ChatGPT", "https://chatgpt.com/"], ["Grok", "https://grok.com/"]]) {
      const link = document.createElement("a");
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.href = origin + "?q=" + query;
      link.textContent = name;
      link.setAttribute("aria-label", currentLang === "zh" ? "在 " + name + " 中打开提示词" : "Open prompt in " + name);
      links.append(link);
    }
  }
}

document.querySelectorAll(".ask-copy").forEach((button) => {
  let timer;
  button.addEventListener("click", async () => {
    const prompt = button.previousElementSibling;
    const label = button.querySelector("span");
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(researchPrompt(prompt));
      label.textContent = currentLang === "zh" ? "已复制" : "Copied";
    } catch {
      const manual = document.createElement("textarea");
      manual.className = "ask-manual";
      manual.readOnly = true;
      manual.value = researchPrompt(prompt);
      manual.setAttribute("aria-label", currentLang === "zh" ? "手动复制提示词" : "Copy prompt manually");
      button.nextElementSibling.after(manual);
      manual.focus();
      manual.select();
      manual.addEventListener("blur", () => manual.remove(), { once: true });
      label.textContent = currentLang === "zh" ? "请手动复制选中文字" : "Copy selected text";
    }
    timer = setTimeout(() => { label.textContent = I18N[currentLang]["ask.copy"]; }, 2000);
  });
});
