// src/data/news.js
//
// Local mock data source for the News Hub project.
// In a real-world app this would come from a backend/API, but for this
// Dynamic Routing demo we keep everything as a static JS array so the
// focus stays on React Router concepts (useParams, Link, useNavigate, etc).
//
// Every article has a unique numeric `id`. That id is what powers the
// dynamic route /news/:id — see src/pages/NewsDetail.jsx.
// Every article also has a `category` string. That powers the dynamic
// route /category/:category — see src/pages/Category.jsx.

const news = [
  // ------------------------- TECHNOLOGY -------------------------
  {
    id: 1,
    title: "AI Chip Startup Unveils Processor That Cuts Data Center Power Use in Half",
    category: "Technology",
    author: "Daniel Reyes",
    date: "August 15, 2026",
    image: "https://picsum.photos/seed/tech1/900/600",
    description:
      "A Silicon Valley startup says its new inference chip delivers the same AI performance at roughly half the energy cost of leading GPUs.",
    content:
      "A Silicon Valley startup has unveiled a new AI inference chip that it claims can cut data center power consumption by up to 50 percent compared to today's leading GPUs, without sacrificing performance on large language model workloads.\n\nThe company says the chip's architecture was designed from the ground up for transformer-based models, rather than adapted from graphics hardware. Early benchmarks shared with reporters showed competitive throughput on common inference tasks while drawing significantly less power under sustained load.\n\nIndustry analysts note that energy efficiency has become one of the biggest bottlenecks for AI infrastructure as demand for compute continues to outpace the growth of power grids in major markets. Several hyperscale cloud providers have reportedly begun evaluating the new hardware for pilot deployments later this year.\n\nThe startup plans to begin shipping developer kits by the end of the year, with full production expected in early 2027.",
    featured: true,
    popular: true,
  },
  {
    id: 2,
    title: "New Foldable Laptop Design Aims to Replace Both Your Tablet and Notebook",
    category: "Technology",
    author: "Priya Nair",
    date: "August 12, 2026",
    image: "https://picsum.photos/seed/tech2/900/600",
    description:
      "A major electronics maker showed off a dual-screen foldable device that unfolds into a full laptop or folds flat into a tablet.",
    content:
      "At a product showcase this week, a leading electronics manufacturer revealed a foldable laptop concept that transitions between a traditional clamshell notebook and a flat 13-inch tablet using a single continuous OLED panel.\n\nThe device uses a detachable keyboard that snaps on magnetically when the screen is in laptop mode, and slides away for tablet use or media consumption. Company representatives said the hinge mechanism has been rated for over 200,000 fold cycles.\n\nWhile foldable phones have become common over the past few years, foldable laptops have struggled to find a mainstream audience due to high prices and durability concerns. The manufacturer says improvements in flexible glass technology have made this generation significantly more resistant to creasing and scratches.\n\nPricing has not yet been announced, but the company said it expects to launch in select markets before the holiday shopping season.",
    featured: false,
    popular: true,
  },
  {
    id: 3,
    title: "Cybersecurity Agencies Warn of Rising Phishing Attacks Targeting Remote Workers",
    category: "Technology",
    author: "Marcus Lee",
    date: "August 9, 2026",
    image: "https://picsum.photos/seed/tech3/900/600",
    description:
      "Government cybersecurity agencies issued a joint advisory after a spike in phishing campaigns impersonating collaboration tools.",
    content:
      "Several national cybersecurity agencies issued a joint advisory this week warning of a sharp rise in phishing campaigns that impersonate popular workplace collaboration tools, targeting employees who work remotely or in hybrid arrangements.\n\nThe advisory describes attackers sending convincing fake meeting invitations and shared-document notifications that lead to credential-harvesting pages. Once attackers gain access to a single account, they often use it to move laterally within an organization's internal systems.\n\nSecurity researchers say the campaigns have grown more sophisticated, using AI-generated text to avoid the awkward phrasing that once made phishing emails easy to spot. Organizations are being urged to enable multi-factor authentication and run regular phishing-awareness training.\n\nThe agencies recommend that employees verify unexpected meeting or document links directly with colleagues before clicking, especially when the request conveys urgency.",
    featured: false,
    popular: false,
  },

  // ------------------------- BUSINESS -------------------------
  {
    id: 4,
    title: "Retail Giant Reports Strongest Quarterly Earnings in Five Years",
    category: "Business",
    author: "Karen Whitfield",
    date: "August 14, 2026",
    image: "https://picsum.photos/seed/biz1/900/600",
    description:
      "Shares rallied after the retailer posted better-than-expected profit driven by online sales growth and cost-cutting measures.",
    content:
      "One of the country's largest retail chains reported its strongest quarterly profit in five years, beating analyst expectations and sending its stock price up sharply in after-hours trading.\n\nExecutives credited the results to continued growth in online sales, tighter inventory management, and a company-wide cost-cutting program launched last year. The company also raised its full-year profit guidance, citing steady consumer spending despite ongoing concerns about inflation.\n\nAnalysts said the results suggest that consumers are still willing to spend on discretionary goods, even as they remain price-sensitive. The retailer's grocery and essentials division also posted solid growth, which executives said helped offset softer demand in some apparel categories.\n\nThe company's leadership said it plans to continue investing in automation across its distribution centers over the next two years.",
    featured: true,
    popular: false,
  },
  {
    id: 5,
    title: "Central Bank Holds Interest Rates Steady, Signals Caution Ahead",
    category: "Business",
    author: "Thomas Grant",
    date: "August 10, 2026",
    image: "https://picsum.photos/seed/biz2/900/600",
    description:
      "Policymakers kept the benchmark rate unchanged for a third straight meeting, citing mixed signals in the labor market.",
    content:
      "The central bank left its benchmark interest rate unchanged for a third consecutive policy meeting, as officials weigh signs of cooling inflation against a labor market that has shown mixed signals in recent months.\n\nIn a statement following the decision, policymakers said they would continue to monitor incoming economic data closely before making further moves. Markets had largely priced in the decision to hold rates steady, though investors are closely watching for hints about the timing of a future rate cut.\n\nEconomists remain divided on the outlook. Some argue that persistent price pressures in housing and services justify a cautious approach, while others believe the bank risks slowing the economy more than necessary if it waits too long to ease policy.\n\nThe next policy meeting is scheduled for late next quarter, and officials said future decisions would remain data-dependent.",
    featured: false,
    popular: true,
  },
  {
    id: 6,
    title: "Small Businesses Turn to AI Tools to Compete With Larger Rivals",
    category: "Business",
    author: "Aisha Rahman",
    date: "August 6, 2026",
    image: "https://picsum.photos/seed/biz3/900/600",
    description:
      "A new survey finds a growing share of small business owners are using AI software for marketing, bookkeeping, and customer service.",
    content:
      "A new industry survey found that more than half of small business owners now use at least one AI-powered tool in their daily operations, up sharply from just a few years ago, as owners look for ways to compete with larger, better-resourced rivals.\n\nThe most common uses cited were marketing content generation, automated customer service chat, and bookkeeping assistance. Business owners said these tools have allowed them to take on tasks that previously required hiring additional staff.\n\nHowever, the survey also found that many small business owners remain wary of data privacy and the cost of subscription-based AI tools, with some describing a steep learning curve when first adopting the technology.\n\nIndustry groups say they expect adoption to continue rising as more affordable, easy-to-use tools enter the market.",
    featured: false,
    popular: false,
  },

  // ------------------------- SPORTS -------------------------
  {
    id: 7,
    title: "Underdog Squad Stuns Defending Champions in Dramatic Final",
    category: "Sports",
    author: "Carlos Medina",
    date: "August 16, 2026",
    image: "https://picsum.photos/seed/sport1/900/600",
    description:
      "A last-minute goal sealed one of the biggest upsets of the season, ending the defending champions' 32-match unbeaten streak.",
    content:
      "In one of the most dramatic finals in recent memory, an underdog squad stunned the defending champions with a last-minute goal, ending their opponent's 32-match unbeaten streak and claiming the title for the first time in club history.\n\nThe match was scoreless for much of the second half until a young forward, making just his fifth appearance for the senior team, found the back of the net in stoppage time. Fans stormed the field in celebration as the final whistle blew moments later.\n\nThe head coach, who took over the club less than a year ago, called it \"the proudest moment\" of his career and praised the team's resilience after falling behind early in the tournament.\n\nThe champions' manager acknowledged the loss was a tough way to end the streak but congratulated the winning side on a well-earned victory.",
    featured: true,
    popular: true,
  },
  {
    id: 8,
    title: "Star Sprinter Breaks National Record at Regional Championships",
    category: "Sports",
    author: "Nia Thompson",
    date: "August 13, 2026",
    image: "https://picsum.photos/seed/sport2/900/600",
    description:
      "A 21-year-old sprinter shattered a two-decade-old national record in the 200 meters at the regional championships.",
    content:
      "A 21-year-old sprinter broke a national record that had stood for more than two decades, clocking a blistering time in the 200 meters at the regional championships over the weekend.\n\nThe athlete, who only began competing at the senior level last year, said she felt strong from the start of the race and credited her coaching team for a training program built around explosive starts and technique work.\n\nSports commentators called the performance one of the standout moments of the season, with several noting that her time would have placed her among the top finishers at last year's international championships.\n\nShe is now expected to be a strong contender heading into next year's major international competition.",
    featured: false,
    popular: true,
  },
  {
    id: 9,
    title: "City Approves Funding for New Multi-Sport Community Stadium",
    category: "Sports",
    author: "Derek Owens",
    date: "August 7, 2026",
    image: "https://picsum.photos/seed/sport3/900/600",
    description:
      "The city council voted to approve funding for a new community stadium intended to host local football, athletics, and community events.",
    content:
      "The city council voted this week to approve funding for a new multi-sport community stadium, ending years of debate over how to replace the aging facility that has served the area since the 1980s.\n\nThe new stadium is expected to seat around 12,000 spectators and will host local football matches, athletics meets, and community events. Officials said the project is expected to break ground early next year and take roughly 18 months to complete.\n\nSupporters of the project say the new venue will boost local youth sports participation and bring additional revenue to nearby businesses on event days. Some residents raised concerns about construction noise and traffic, and the city has pledged to hold public meetings throughout the build.\n\nThe stadium will also include dedicated space for community sports clubs and a public running track open outside of event hours.",
    featured: false,
    popular: false,
  },

  // ------------------------- WORLD -------------------------
  {
    id: 10,
    title: "Global Leaders Reach Preliminary Agreement on Cross-Border Water Sharing",
    category: "World",
    author: "Elena Kovacs",
    date: "August 15, 2026",
    image: "https://picsum.photos/seed/world1/900/600",
    description:
      "Representatives from several countries signed a preliminary framework aimed at managing a shared river basin amid growing water scarcity concerns.",
    content:
      "Representatives from several neighboring countries signed a preliminary framework agreement this week aimed at managing water resources from a major shared river basin, following years of tension over usage rights amid growing scarcity concerns.\n\nThe agreement outlines a joint monitoring system to track water levels and establishes a committee that will meet quarterly to review usage and resolve disputes. Officials described it as an important first step, though several details still need to be finalized in follow-up talks.\n\nEnvironmental groups cautiously welcomed the news, saying regional cooperation will be essential as climate change continues to affect rainfall patterns across the basin. Some analysts noted that similar agreements in other regions have taken years to translate into concrete policy changes.\n\nA formal signing ceremony for the full agreement is expected within the next several months.",
    featured: true,
    popular: false,
  },
  {
    id: 11,
    title: "Historic Coastal City Unveils Major Flood Defense Project",
    category: "World",
    author: "Samuel Otieno",
    date: "August 11, 2026",
    image: "https://picsum.photos/seed/world2/900/600",
    description:
      "Engineers broke ground on a large-scale flood barrier system designed to protect the historic city center from rising sea levels.",
    content:
      "Engineers broke ground this week on a large-scale flood barrier system designed to protect a historic coastal city's center from rising sea levels and increasingly frequent storm surges.\n\nThe project, which has been in planning for nearly a decade, includes movable barriers at the harbor entrance, elevated pedestrian walkways, and restored wetlands intended to naturally absorb excess water during storms.\n\nLocal officials said the project balances modern engineering with efforts to preserve the character of the centuries-old city center, which draws millions of visitors each year. Environmental consultants involved in the design said the wetland restoration component was added after public consultations highlighted concerns about purely concrete-based solutions.\n\nConstruction is expected to take approximately four years, with the first phase of barriers scheduled to be operational within 18 months.",
    featured: false,
    popular: false,
  },
  {
    id: 12,
    title: "International Aid Convoy Reaches Region Affected by Severe Drought",
    category: "World",
    author: "Fatima Al-Sayed",
    date: "August 8, 2026",
    image: "https://picsum.photos/seed/world3/900/600",
    description:
      "Humanitarian organizations delivered emergency food and water supplies to communities facing one of the worst droughts in decades.",
    content:
      "An international aid convoy reached communities in a region facing one of the most severe droughts in decades this week, delivering emergency food, clean water, and medical supplies to tens of thousands of affected residents.\n\nAid organizations said the drought has significantly reduced crop yields and livestock survival rates over the past two growing seasons, pushing many families toward food insecurity. Local health workers reported a rise in malnutrition cases among young children in the hardest-hit areas.\n\nOfficials from the relief effort said additional convoys are being organized in the coming weeks, though they cautioned that funding shortfalls could limit the scale of the response. Several governments have pledged additional financial support following renewed appeals from humanitarian agencies.\n\nLong-term recovery efforts, including support for drought-resistant crops, are expected to be a major focus once emergency needs are addressed.",
    featured: false,
    popular: true,
  },

  // ------------------------- ENTERTAINMENT -------------------------
  {
    id: 13,
    title: "Long-Awaited Sequel Breaks Opening Weekend Box Office Records",
    category: "Entertainment",
    author: "Jessica Park",
    date: "August 16, 2026",
    image: "https://picsum.photos/seed/ent1/900/600",
    description:
      "The much-anticipated sequel topped domestic and international box office charts, earning the biggest opening weekend of the year so far.",
    content:
      "A long-awaited sequel to one of the past decade's biggest franchises topped both domestic and international box office charts this weekend, earning the largest opening of the year so far according to industry tracking firms.\n\nThe film had been in development for several years, with the studio facing pressure to live up to the enormous success of the original. Early reviews have been largely positive, with critics praising the visual effects and the returning cast's chemistry.\n\nIndustry analysts said the strong opening suggests continued appetite for big-budget theatrical releases, even as streaming services compete for audience attention. The studio has already confirmed plans for a follow-up film, with production expected to begin next year.\n\nThe movie is showing in theaters worldwide and is expected to remain in the top box office spot for at least the next two weeks.",
    featured: false,
    popular: true,
  },
  {
    id: 14,
    title: "Acclaimed Director Announces New Limited Series for Streaming Platform",
    category: "Entertainment",
    author: "Omar Farouk",
    date: "August 12, 2026",
    image: "https://picsum.photos/seed/ent2/900/600",
    description:
      "The award-winning filmmaker will helm a new eight-episode limited series exploring a fictional newsroom during a major breaking story.",
    content:
      "An award-winning director best known for character-driven dramas has announced a new eight-episode limited series for a major streaming platform, marking their first major television project.\n\nThe series, set inside a fictional newsroom during a fast-moving breaking news event, will feature an ensemble cast and is described by the studio as a character study of the people behind the headlines. Casting details are expected to be announced in the coming weeks.\n\nThe director said in a statement that television's longer format allowed for a level of character depth that would be difficult to achieve in a two-hour film. Production is expected to begin later this year, with a premiere date set for sometime next year.\n\nThe streaming platform has not yet released a trailer but confirmed the series is part of a broader push into prestige limited-series programming.",
    featured: false,
    popular: false,
  },
  {
    id: 15,
    title: "Popular Music Festival Announces Record-Breaking Lineup for Next Year",
    category: "Entertainment",
    author: "Grace Lin",
    date: "August 5, 2026",
    image: "https://picsum.photos/seed/ent3/900/600",
    description:
      "Organizers revealed the festival's biggest lineup to date, featuring more than 120 acts across five stages over three days.",
    content:
      "Organizers of one of the region's most popular music festivals announced its biggest lineup to date this week, featuring more than 120 acts across five stages over a three-day run next year.\n\nThe announcement included a mix of established headliners and rising independent artists, continuing the festival's tradition of blending mainstream acts with emerging talent. Ticket presales sold out within hours of going live, prompting organizers to open a waitlist for general admission passes.\n\nFestival organizers said this year's expanded footprint includes a new stage dedicated entirely to electronic and dance acts, responding to growing demand from past attendees. Local businesses have welcomed the festival's continued growth, citing its significant economic impact on the surrounding area each year.\n\nThe full schedule and set times are expected to be released closer to the event date.",
    featured: false,
    popular: false,
  },

  // ------------------------- HEALTH -------------------------
  {
    id: 16,
    title: "Health Officials Highlight Progress in Reducing Childhood Vaccination Gaps",
    category: "Health",
    author: "Dr. Melissa Chan",
    date: "August 14, 2026",
    image: "https://picsum.photos/seed/health1/900/600",
    description:
      "New public health data shows a steady rise in childhood vaccination rates following a multi-year outreach campaign in underserved areas.",
    content:
      "Public health officials released new data this week showing a steady rise in childhood vaccination rates over the past two years, following a multi-year outreach campaign targeting underserved and rural communities.\n\nThe campaign focused on mobile vaccination clinics, expanded clinic hours, and partnerships with local community organizations to address transportation and scheduling barriers that had contributed to gaps in coverage. Officials said the approach appears to be closing disparities that had widened during the pandemic years.\n\nPediatricians welcomed the report, noting that maintaining high vaccination rates is essential to preventing outbreaks of preventable childhood illnesses. Some experts cautioned that continued investment will be needed to sustain the progress, particularly as outreach programs rely on temporary funding.\n\nHealth officials said they plan to expand the mobile clinic program to additional regions next year.",
    featured: false,
    popular: false,
  },
  {
    id: 17,
    title: "Study Links Regular Sleep Schedules to Improved Long-Term Heart Health",
    category: "Health",
    author: "Dr. Andrew Kim",
    date: "August 10, 2026",
    image: "https://picsum.photos/seed/health2/900/600",
    description:
      "Researchers found that people who kept consistent sleep and wake times had significantly lower rates of cardiovascular issues over a decade.",
    content:
      "A large long-term study published this week found that people who maintained consistent sleep and wake times had significantly lower rates of cardiovascular problems over a ten-year period, even when their total hours of sleep were similar to those with irregular schedules.\n\nResearchers tracked thousands of participants using wearable sleep-tracking devices and found that irregular sleep patterns were associated with elevated blood pressure and higher markers of inflammation, both of which are linked to heart disease risk.\n\nThe study's lead author said the findings suggest that sleep consistency may be just as important as sleep duration when it comes to long-term health outcomes, a factor that has received less attention in public health guidance.\n\nExperts not involved in the study said the results add to a growing body of evidence encouraging people to prioritize regular sleep routines, alongside diet and exercise, as part of everyday heart health.",
    featured: true,
    popular: true,
  },
  {
    id: 18,
    title: "Hospitals Expand Telehealth Options for Rural Mental Health Access",
    category: "Health",
    author: "Rebecca Stone",
    date: "August 4, 2026",
    image: "https://picsum.photos/seed/health3/900/600",
    description:
      "A growing number of hospital networks are expanding telehealth mental health services to reach patients in rural areas with limited local providers.",
    content:
      "A growing number of hospital networks are expanding telehealth mental health services in an effort to reach patients in rural areas, where a shortage of local providers has long made access to care difficult.\n\nThe expanded programs allow patients to schedule virtual appointments with licensed therapists and psychiatrists, often with significantly shorter wait times than in-person options in their area. Several hospital administrators said demand for the services has grown steadily since launch.\n\nMental health advocates have welcomed the expansion but noted that reliable internet access remains a barrier for some rural residents, and called for continued investment in broadband infrastructure alongside telehealth programs.\n\nHospital officials said they are also exploring partnerships with local libraries and community centers to provide private spaces for patients to attend virtual appointments where home internet access is limited.",
    featured: false,
    popular: false,
  },

  // ------------------------- SCIENCE -------------------------
  {
    id: 19,
    title: "Astronomers Detect Signs of Water Vapor on Distant Exoplanet",
    category: "Science",
    author: "Dr. Hiroshi Tanaka",
    date: "August 13, 2026",
    image: "https://picsum.photos/seed/science1/900/600",
    description:
      "A space telescope detected chemical signatures consistent with water vapor in the atmosphere of a planet orbiting a distant star.",
    content:
      "Astronomers announced this week that a space telescope has detected chemical signatures consistent with water vapor in the atmosphere of a planet orbiting a star roughly 120 light-years from Earth, adding to a small but growing list of worlds with potential water signatures.\n\nThe research team cautioned that the finding does not indicate the presence of life, but said it represents an important step in understanding the range of atmospheric conditions found on planets outside our solar system. Follow-up observations are planned to confirm the initial results and gather more detail about the planet's atmosphere.\n\nThe discovery was made possible by newly refined data-analysis techniques that allow researchers to filter out interference from the host star's light, a longstanding challenge in exoplanet atmospheric studies.\n\nThe findings have been submitted for peer review and are expected to be published in a scientific journal later this year.",
    featured: false,
    popular: true,
  },
  {
    id: 20,
    title: "Marine Biologists Document New Deep-Sea Species Near Volcanic Vents",
    category: "Science",
    author: "Dr. Lucia Fernandez",
    date: "August 9, 2026",
    image: "https://picsum.photos/seed/science2/900/600",
    description:
      "A deep-sea expedition documented several previously unknown species living near hydrothermal vents thousands of meters below the surface.",
    content:
      "A team of marine biologists documented several previously unknown species during a deep-sea expedition near hydrothermal vents located thousands of meters below the ocean surface, an environment known for hosting unique life forms adapted to extreme heat and pressure.\n\nUsing a remotely operated submersible, the team collected samples and high-resolution video of the vent ecosystem, identifying what researchers believe are at least three new species of tube worms and crustaceans that rely on chemical energy from the vents rather than sunlight.\n\nScientists say deep-sea vent ecosystems remain among the least explored environments on Earth, and each expedition tends to turn up new species. Researchers hope that better understanding these ecosystems could also offer insight into how life might exist in extreme environments elsewhere in the solar system.\n\nThe team plans to publish a detailed analysis of the newly documented species over the coming months.",
    featured: false,
    popular: false,
  },
  {
    id: 21,
    title: "Researchers Develop Biodegradable Alternative to Common Plastic Packaging",
    category: "Science",
    author: "Dr. Nathan Cole",
    date: "August 3, 2026",
    image: "https://picsum.photos/seed/science3/900/600",
    description:
      "A university research team created a plant-based packaging material that fully breaks down within weeks, aimed at reducing plastic waste.",
    content:
      "A university research team has developed a plant-based packaging material that fully biodegrades within a matter of weeks under normal composting conditions, offering a potential alternative to the plastic packaging used widely in food and consumer goods.\n\nThe material is derived from agricultural byproducts that would otherwise go to waste, and researchers say it can be produced using existing manufacturing equipment with only minor modifications, which could make it easier for companies to adopt at scale.\n\nEarly testing showed the material holds up well under typical shipping and handling conditions, though the team is continuing to test its performance with a wider range of products before pursuing commercial partnerships.\n\nThe researchers say they hope to begin pilot testing with a small number of manufacturers within the next year, with a broader rollout dependent on the results.",
    featured: true,
    popular: false,
  },
];

export default news;

// A fixed list of the categories used across the site (Navbar dropdown,
// CategoryNav component, Home page sections, etc). Keeping this separate
// from the article data makes it easy to render category links even
// before/without filtering the news array itself.
export const categories = [
  "Technology",
  "Business",
  "Sports",
  "World",
  "Entertainment",
  "Health",
  "Science",
];
