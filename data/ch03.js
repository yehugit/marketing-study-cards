/* Chapter 3 study set: Learning from Evidence (Duolingo).
   Written for self-study from the chapter text. These are practice items, not exam or quiz items. */
registerChapter({
  id: "ch03",
  sections: {
    "3.1": "The company: Duolingo",
    "3.2": "What research is for",
    "3.3": "Listening and watching",
    "3.4": "Surveys and conjoint",
    "3.5": "Behavioral data",
    "3.6": "Experiments",
    "3.7": "Ethics, privacy, honest reporting"
  },
  cards: [
    { id: "c01", s: "3.2", term: "Marketing research", def: "The systematic gathering, recording, and analysis of data about a marketing question, done to inform a decision. Worth paying for only when some possible answer would change what the company does." },
    { id: "c02", s: "3.2", term: "Exploratory, descriptive, causal research", def: "Exploratory: what is going on? (ideas, not numbers). Descriptive: how many, how often, who? Causal: what happens if we do something? Only causal research can say whether an action works." },
    { id: "c03", s: "3.2", term: "Classic research steps", def: "Define the decision and question; plan the study; collect the data; analyze them; report and act. Real projects loop back, and the first step is the one most often skimped." },
    { id: "c04", s: "3.2", term: "Primary vs. secondary data", def: "Secondary data already exist, gathered for another purpose. Primary data are collected for the question at hand." },
    { id: "c05", s: "3.2", term: "Qualitative vs. quantitative research", def: "Qualitative: words and behavior from a few people, aimed at understanding (interviews, observation). Quantitative: numbers from many people, aimed at measurement (surveys, experiments)." },
    { id: "c06", s: "3.3", term: "In-depth interview", def: "A long, loosely structured conversation with one person, in which the interviewer follows up on whatever seems important." },
    { id: "c07", s: "3.3", term: "Focus group", def: "A small group, typically 6 to 12 people, in a discussion led by a moderator. For ideas and language, not for counting." },
    { id: "c08", s: "3.3", term: "Observational research; ethnography", def: "Observational research collects data by watching what people do. Ethnography is observation in people's own settings, long enough to see the routine rather than a performance." },
    { id: "c09", s: "3.4", term: "Survey", def: "Asking many people the same questions so answers can be counted and compared. The main tool of descriptive research.", ex: "Questions fail when they push toward an answer, ask two things at once, or ask what people cannot remember." },
    { id: "c10", s: "3.4", term: "Population; sample", def: "The population is everyone a study is meant to describe; the sample is the part actually asked." },
    { id: "c11", s: "3.4", term: "Probability vs. convenience sample", def: "Probability sample: every member of the population has a known chance of being chosen, usually by random draw. Convenience sample: the people easiest to reach." },
    { id: "c12", s: "3.4", term: "Selection bias; nonresponse bias", def: "Selection bias: how people get into a sample makes them differ from the population. Nonresponse bias: those who answer differ from those who don't. Neither shrinks as the sample grows." },
    { id: "c13", s: "3.4", term: "Purchase intentions", def: "What people say they will buy. Stated intentions tend to overstate actual purchases." },
    { id: "c14", s: "3.4", term: "Conjoint analysis", def: "Shows respondents product profiles that combine several features and a price, and infers from their choices how much each feature is worth to them." },
    { id: "c15", s: "3.5", term: "Behavioral data", def: "Records of what customers actually did, collected as a by-product of doing business. Usually secondary data reused for research." },
    { id: "c16", s: "3.5", term: "Customer database", def: "A company's organized record of its own customers: who they are, what they bought, when and through which channel, and each contact with sales or service." },
    { id: "c17", s: "3.5", term: "Scanner data", def: "Checkout records from reading product barcodes: what sold, at what price, in which store, and when. They show what sold and where, but not who bought it." },
    { id: "c18", s: "3.5", term: "Consumer panel", def: "Follows the same households over time and records what each buys wherever it shops. Weakness: households must agree to join and keep reporting." },
    { id: "c19", s: "3.5", term: "Correlation; confounding; reverse causation", def: "Correlation: two things move together. Confounding: a third factor drives both. Reverse causation: the effect actually causes the supposed cause." },
    { id: "c20", s: "3.6", term: "Experiment", def: "Deliberately changing something for a treatment group and not for a control group, then comparing outcomes." },
    { id: "c21", s: "3.6", term: "Random assignment", def: "Assigning people to groups by chance, so with enough people the groups are alike in everything except the treatment." },
    { id: "c22", s: "3.6", term: "A/B test", def: "An online experiment that randomly shows different visitors version A or version B and compares results." },
    { id: "c23", s: "3.6", term: "Percentage point; lift; A/A test", def: "A rise from 2% to 3% is 1 percentage point and a 50% lift. An A/A test compares two identical versions to see how far apart luck alone can push them." },
    { id: "c24", s: "3.6", term: "Natural experiment", def: "Something outside the researcher's control sorts people into treated and untreated groups almost as if at random.", ex: "John Snow's 1854 study of two London water companies during a cholera outbreak." },
    { id: "c25", s: "3.7", term: "Informed consent", def: "People agree to take part in research after being told what it involves and that they may decline." },
    { id: "c26", s: "3.7", term: "P-hacking", def: "Result-shopping: stopping when results look best, or trying many outcomes or groups and reporting only those that came out well. Also called data dredging." },
    { id: "c27", s: "3.7", term: "Sugging", def: "Selling under the guise of research: a fake survey used to open a sales pitch." }
  ],
  questions: [
    { id: "q14", s: "3.1", q: "What was Duolingo's original plan for making money?", choices: ["Selling ads on TV", "Selling translations of real web text that learners produced while practicing", "Charging for every lesson", "Licensing its owl mascot"], a: 1, why: "Only two customers signed on, CNN and BuzzFeed, and von Ahn later compared the system to a Rube Goldberg machine. Duolingo replaced it with the English Test, ads, and paid subscriptions." },
    { id: "q15", s: "3.1", q: "Duolingo began as a project of which pair at Carnegie Mellon University?", choices: ["Luis von Ahn and his graduate student Severin Hacker", "Arthur Nielsen and Charles Parlin", "Jorge Mazal and Ron Vachris", "Two Google engineers"], a: 0, why: "Von Ahn, who had already sold reCAPTCHA to Google, started work with Hacker in 2009. Duolingo launched to the public on June 19, 2012." },
    { id: "q16", s: "3.1", q: "After von Ahn declared Duolingo \"AI-first\" in April 2025, how strong was the reaction?", choices: ["No one noticed", "Loud enough that Duolingo pulled its posts from TikTok and Instagram for a time", "Its shares doubled the next day", "Regulators banned the app"], a: 1, why: "The chapter gives the AI-first move, which launched 148 courses built largely with generative AI, as a big decision Duolingo made without a test." },
    { id: "q01", s: "3.2", q: "The first in-house market research department is usually credited to which company?", choices: ["Nielsen", "The Curtis Publishing Company, which put Charles Coolidge Parlin in charge in 1911", "Intuit", "The Literary Digest"], a: 1, why: "Curtis Publishing started its commercial research division in 1911. Arthur Nielsen founded his firm in 1923." },
    { id: "q04", s: "3.3", q: "About how many people does a typical focus group include?", choices: ["2 to 3", "6 to 12", "50 to 100", "At least 1,000"], a: 1, why: "Focus groups bring together a small group, typically 6 to 12, for a moderated discussion." },
    { id: "q07", s: "3.4", q: "What does the chapter say about using a large language model's \"synthetic respondents\" in research?", choices: ["They can replace all customer research", "They can help draft and test a questionnaire or suggest hypotheses, but a simulated answer is not evidence of what a company's own customers will do", "They are always less accurate than random guessing", "They are illegal to use"], a: 1, why: "Li et al. found close matches for some categories, but a simulated answer should never be reported as if it came from real customers." },
    { id: "q09", s: "3.5", q: "What is the main weakness consumer panels share with surveys?", choices: ["They cover only one retailer", "Households must agree to join and keep reporting, so panel firms weight the data and watch for dropouts", "They cannot record prices", "They show only what sold, not who bought"], a: 1, why: "Panels follow the same households wherever they shop, but participation is voluntary, which can make panel households differ from the population." },
    { id: "q10", s: "3.5", q: "What did the study of hundreds of millions of anonymous online price-quote requests from car shoppers produce?", choices: ["A list of each shopper's name and address", "A map of competition showing which car models shoppers tend to consider together", "A forecast of gasoline prices", "A ranking of car dealers by honesty"], a: 1, why: "Using when and where requests arrived, the researchers inferred consideration sets, revealing the rivals a carmaker actually faces in buyers' minds." },
    { id: "q11", s: "3.6", q: "John Snow's 1854 study of cholera in London is the chapter's classic example of:", choices: ["A focus group", "A natural experiment", "A convenience sample", "Conjoint analysis"], a: 1, why: "Two water companies served the same neighborhoods, one drawing from downstream of sewage outlets. Households had not chosen a supplier because of their health, so the comparison worked almost like random assignment." },
    { id: "q12", s: "3.7", q: "In Facebook's 2012 experiment on 689,003 users, what did the researchers change in people's news feeds?", choices: ["The prices of ads", "The emotional tone of what users saw", "The order of friends' birthdays", "The font size"], a: 1, why: "The study tested whether the emotional tone users saw changed the tone they posted. Many users were angry, and the journal added an expression of concern about consent." },
    { id: "q13", s: "3.7", q: "Under the Texas Data Privacy and Security Act, which right do Texas residents have?", choices: ["To be paid for every survey they answer", "To see, correct, and delete personal data a business holds about them, and opt out of its sale", "To block all advertising on television", "To see a company's A/B test results"], a: 1, why: "The law also requires consent before processing sensitive data such as precise location or health information."  }
  ]
});
