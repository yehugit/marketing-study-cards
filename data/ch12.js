/* Chapter 12 study set: Keeping Customers (Starbucks).
   Written for self-study from the chapter text. These are practice items, not exam or quiz items. */
registerChapter({
  id: "ch12",
  sections: {
    "12.1": "The company: Starbucks",
    "12.2": "Why keeping customers pays",
    "12.3": "What a customer is worth",
    "12.4": "Loyalty programs",
    "12.5": "Subscriptions and memberships",
    "12.6": "Measuring relationships",
    "12.7": "Keeping customers fairly"
  },
  cards: [
    { id: "c01", s: "12.2", term: "Customer retention; retention rate", def: "Retention is a company's ability to keep customers over time. The retention rate is the share of customers at the start of a period still customers at the end; churn is its complement." },
    { id: "c02", s: "12.2", term: "Customer relationship management", def: "The practices and software a company uses to manage contacts with current and potential customers, using each customer's history to keep and grow the relationship." },
    { id: "c03", s: "12.2", term: "Contractual vs. noncontractual relationship", def: "Contractual (subscription, membership): the company knows when a customer leaves. Noncontractual (coffee, groceries): she simply stops coming." },
    { id: "c04", s: "12.2", term: "Net revenue retention", def: "Revenue this year from last year's customers divided by those customers' revenue last year. Above 100 percent means upgrades outweighed losses." },
    { id: "c05", s: "12.2", term: "True friends, butterflies, barnacles, strangers", def: "Reinartz and Kumar's four types by loyalty and profitability: loyal and profitable, profitable but short-lived, loyal but unprofitable, neither." },
    { id: "c06", s: "12.3", term: "Customer lifetime value", def: "The profit a customer will bring over the whole future relationship, counting costs, retention, and the time value of money." },
    { id: "c07", s: "12.3", term: "Customer acquisition cost", def: "Marketing and selling spending needed to win one new customer. Healthy only if lifetime value comfortably exceeds it." },
    { id: "c08", s: "12.3", term: "Customer referral value", def: "The value of the new customers each customer brings in through referrals." },
    { id: "c09", s: "12.3", term: "Recency, frequency, monetary value (RFM)", def: "A quick way to sort a customer database by how recently, how often, and how much each customer bought." },
    { id: "c10", s: "12.4", term: "Loyalty program", def: "A standing offer that rewards customers for continuing to buy, usually with points, stamps, or status traded for rewards." },
    { id: "c11", s: "12.4", term: "Goal-gradient hypothesis", def: "Effort speeds up as a goal gets closer: members buy more often as they near a free reward (Hull 1932)." },
    { id: "c12", s: "12.4", term: "Endowed progress effect", def: "People work harder toward a goal when they are given a head start on it, such as a card with two stamps already filled." },
    { id: "c13", s: "12.4", term: "Breakage", def: "Rewards or balances that are never redeemed." },
    { id: "c14", s: "12.4", term: "Behavioral vs. attitudinal loyalty", def: "Behavioral loyalty is buying the same brand again and again; attitudinal loyalty is preferring the brand (Dick and Basu 1994)." },
    { id: "c15", s: "12.4", term: "Spurious loyalty", def: "Repeat buying without real preference, such as using the convenient shop until a better one opens." },
    { id: "c16", s: "12.5", term: "Subscription", def: "A recurring price for continuing access to a product or service." },
    { id: "c17", s: "12.5", term: "Paid membership", def: "A fee for the right to buy, often at better prices or with extra services." },
    { id: "c18", s: "12.5", term: "Automatic renewal; inertia", def: "Automatic renewal repeats the charge until the customer stops it. Inertia is the tendency not to get around to cancelling." },
    { id: "c19", s: "12.5", term: "Voluntary vs. involuntary churn", def: "Voluntary churn is a customer's decision to cancel; involuntary churn happens when a payment fails." },
    { id: "c20", s: "12.5", term: "Flat-rate bias", def: "Choosing a flat-rate plan even when paying per use would cost less." },
    { id: "c21", s: "12.6", term: "Cohort", def: "The group of customers who joined in the same month or year, tracked separately so new customers do not hide losses among older ones." },
    { id: "c22", s: "12.6", term: "Net Promoter Score", def: "Percent of promoters (9-10 on likelihood to recommend) minus percent of detractors (0-6)." },
    { id: "c23", s: "12.6", term: "Uplift modeling", def: "Aiming retention offers at the customers an offer actually changes, measured against a random holdout, rather than at those most likely to leave." },
    { id: "c24", s: "12.6", term: "Win-back", def: "An effort to recover customers after they leave, best when it fixes the reason they left." },
    { id: "c25", s: "12.7", term: "Price walking", def: "Raising renewal prices for loyal customers above what new customers pay. Banned in UK home and car insurance since 2022." }
  ],
  questions: [
    { id: "q01", s: "12.1", q: "What did Starbucks sell when it opened at Pike Place Market in Seattle in 1971?", choices: ["Espresso drinks", "Roasted beans and equipment, not drinks", "Pastries", "Tea only"], a: 1, why: "Howard Schultz joined in 1982 to run marketing and, after a trip to Italy, wanted to serve drinks." },
    { id: "q02", s: "12.1", q: "What did Howard Schultz do in 1985, when Starbucks's owners were reluctant to serve drinks?", choices: ["He quit the coffee business", "He left to open his own coffee bar, Il Giornale, with Starbucks as its first investor", "He sued the owners", "He moved to Milan"], a: 1, why: "In 1987 he bought Starbucks from its owners and put the Starbucks name on his bars." },
    { id: "q03", s: "12.1", q: "Schultz described Starbucks stores as a \"third place.\" What does the phrase mean?", choices: ["The third store in a city", "A place between home and work", "Third in a market", "A drive-through"], a: 1, why: "The phrase was made popular by the sociologist Ray Oldenburg in 1989." },
    { id: "q04", s: "12.1", q: "How much revenue did Starbucks count in fiscal 2025 from card money it expected never to be redeemed?", choices: ["None", "About $222 million", "About $22 billion", "About $2 million"], a: 1, why: "Customers loaded cards and earned rewards worth about $15.2 billion that year, and Starbucks held about $1.75 billion not yet used at year end." },
    { id: "q05", s: "12.1", q: "Under the pre-2016 Starbucks Rewards rules (one star per visit, 12 stars for a free drink), what did some customers do to collect more stars?", choices: ["Used several cards", "Asked baristas to ring up each item separately, which slowed the line", "Bought gift cards for friends", "Visited other chains"], a: 1, why: "Splitting one order into several transactions earned more stars but held up everyone behind them." },
    { id: "q06", s: "12.1", q: "Who became Starbucks's chief executive on September 9, 2024?", choices: ["Howard Schultz again", "Brian Niccol, who had led Chipotle", "Kevin Johnson", "Laxman Narasimhan"], a: 1, why: "Under \"Back to Starbucks,\" the company scaled back app discounts, cut about 30 percent of its menu in early 2025, and rebuilt its service model." },
    { id: "q07", s: "12.1", q: "Under the Starbucks Rewards launched March 10, 2026, what does a member need to reach Gold status?", choices: ["Any single purchase", "500 stars in 12 months", "A $100 annual fee", "2,500 stars in a month"], a: 1, why: "Gold members earn 1.2 stars per dollar and Reserve members (2,500 stars) earn 1.7. Gold and Reserve stars never expire; Green members' stars expire after six months without activity." },
    { id: "q08", s: "12.6", q: "Since when has Starbucks used its own AI system, Deep Brew, to personalize suggestions in its app?", choices: ["2001", "2019", "2025", "It does not use AI"], a: 1, why: "In 2026 Starbucks said it would use the new Rewards program as the foundation for more personalized offers." },
    { id: "q09", s: "12.7", q: "What was Amazon's internal name for the Prime cancellation path the FTC challenged?", choices: ["Exit", "Iliad", "Odyssey", "Easy Out"], a: 1, why: "Amazon agreed on September 25, 2025, to pay $2.5 billion, a $1 billion civil penalty and $1.5 billion for customers, to settle charges that it enrolled people in Prime without clear consent and made cancelling hard." },
    { id: "q10", s: "12.7", q: "What happened to the FTC's October 2024 \"click to cancel\" rule?", choices: ["It took effect nationwide in 2025", "A federal appeals court struck it down on procedural grounds on July 8, 2025", "Congress made it a law", "It applies only to gyms"], a: 1, why: "The agency began a new rulemaking on March 11, 2026, and still brings cases under existing law." },
    { id: "q11", s: "12.7", q: "In September 2024, which reward programs did the U.S. Department of Transportation open an inquiry into?", choices: ["Coffee chains'", "Those of American, Delta, Southwest, and United, including devaluation of earned miles", "Hotel chains'", "Credit card issuers'"], a: 1, why: "The inquiry also covered how the airlines change award prices." },
    { id: "q12", s: "12.7", q: "What does California's automatic renewal law, as amended July 1, 2025, require?", choices: ["Nothing new", "Express consent, online cancellation for online sign-ups, and a yearly reminder", "A ban on all subscriptions", "Free trials of at least a year"], a: 1, why: "Texas has no general automatic renewal law, but misleading renewal terms can violate the Texas Deceptive Trade Practices Act." }
  ]
});
