const centralQuestions = [
  {
    key: "possible",
    question: "What is possible?",
    guide: "What does the passage say happened? Who acted, and what remains unexplained?",
  },
  {
    key: "promised",
    question: "What is promised?",
    guide: "Who gives the promise, to whom, on what terms and when? Does the text give us grounds to expect the same miracle again?",
  },
  {
    key: "permitted",
    question: "What is permitted?",
    guide: "What freedom does the text allow? When applying an analogy, say where the resemblance ends.",
  },
  {
    key: "prescribed",
    question: "What is prescribed?",
    guide: "Who received the command? Ask what obedience requires of this congregation or reader today.",
  },
  {
    key: "prohibited",
    question: "What is prohibited?",
    guide: "Name the actual boundary. Distinguish a biblical prohibition from a prudent choice to abstain.",
  },
  {
    key: "purpose",
    question: "What is the redemptive purpose for which God gave this capability?",
    guide: "Trace the good gift back to Christ and forward to a neighbor. For suffering or a forbidden practice, ask what Christ restores or protects. The question leaves the cause of a particular loss open.",
  },
];

const chapters = [
  {
    kicker: "Preface",
    tool: "introduction",
    title: "Why this book exists",
    summary:
      "What can a Christian expect to experience of God? This book begins with the Father who welcomes us through the Son and gives us his Spirit. We will weigh the claims of spiritual teachers, including our own, against Scripture from a Protestant, creedal standpoint.",
    didactic: [
      "Imagine a neighbor asking you to pray for rain. One Christian promises rain by Friday. Another asks the Father for rain and takes water to the neighbor’s animals. Which of them expects God to act? What else would you need to know before you could answer?",
      "The ancient philosopher Iamblichus called ritual cooperation with the gods theurgy and insisted that the initiative lay with them. Even someone who rejects compulsion can worship another god. That gives us a harder question. Who has made himself known, and how may we approach him? Christians answer by telling the story of Jesus (John 1:14–18, Hebrews 10:19–22).",
      "Try answering each question from the passages before reading the chapter’s answers. Note where a conclusion depends on an analogy or where Christians disagree. Bring one unresolved question to someone who knows you well.",
    ],
    questions: [
      "What difference does it make that Jesus himself opens the way to the Father?",
      "What do Christians often mean by mysticism, and where does that language help or harm?",
      "How can wonder, beauty, and longing be submitted to the lordship of Jesus rather than used to manage him?",
      "From which tradition and reading of Scripture will this book judge, and what guardrails keep that honest?",
    ],
    interactions: [
      "A glossary toggle for contested terms such as theurgy, mysticism, magic, sacrament, and superstition.",
      "A reader covenant that names the book's standpoint, Protestant and creedal, and commits to reading Scripture as its own best interpreter under the rule of faith.",
    ],
    passages: [
      "Acts 19:13-20 (new believers burn their books of spells)",
      "John 4:23-24 (worship in spirit and truth)",
      "1 Corinthians 2:1-5 (faith resting on God's power, not persuasive technique)",
      "Colossians 2:6-8 (continue in Christ, beware hollow philosophy)",
    ],
    prompt: "What hopes or concerns do you bring to a study of Christian mysticism?",
  },
  {
    kicker: "Chapter 1",
    reflectionId: 1,
    title: "The Gospel Center",
    summary:
      "This chapter establishes Christ's finished work, union with Christ, Scripture, and the Spirit's ministry as the controlling center for every later topic.",
    didactic: [
      "A woman in the back row hears the man beside her describe an overwhelming encounter with God. All she remembers from her own baptism is how cold the water was. What can she know about her standing with God before the music starts?",
      "Paul begins with news his readers received. Jesus died for sins, was buried, was raised and appeared to witnesses (1 Corinthians 15:1–8). Her memory of the water may grow dim. The truth of that news stands open to examination quite apart from the strength of her recollection.",
      "Follow the verbs in Ephesians 2:1–10. God makes the dead alive with Christ. He seats them with him and prepares work for them to do. Receiving grace through faith comes before the walk of obedience. No exercise in this book can buy a place at that table.",
      "Romans 8:14–17 places a child’s cry to the Father beside a startling prospect, suffering with Christ. The believer who can barely manage that cry belongs in the same family as the believer whose joy fills the room. Both can learn the other’s name and carry the other’s burden.",
    ],
    answers: {
      possible: "Paul speaks of Christ living in him while he still lives an ordinary bodily life. He describes this union as living by faith in the Son who loved him (Galatians 2:20).",
      promised: "Everyone justified by faith has peace with God through Jesus Christ. A believer can rest in that peace even on a morning when prayer feels empty (Romans 5:1–5).",
      permitted: "We may bring the very weakness that embarrasses us into God’s presence. Our high priest understands temptation and welcomes us to seek mercy and help (Hebrews 4:14–16).",
      prescribed: "Hold fast to the gospel the apostles handed down. Christ died for our sins, was buried, rose on the third day and appeared to witnesses (1 Corinthians 15:1–8).",
      prohibited: "Reject a rival gospel even if an angel delivers it. A dazzling encounter gives its messenger no authority to change the terms of grace (Galatians 1:6–9).",
      purpose: "God brings us into his household. The Spirit teaches former slaves to address God as Father and to recognize one another as fellow heirs with Christ (Romans 8:14–17).",
    },
    questions: [
      "What does the Gospel promise that spiritual technique cannot provide?",
      "How do justification, sanctification, and adoption reshape mystical longing?",
      "Which practices obscure grace by making power feel mechanically controlled?",
    ],
    interactions: [
      "A doctrinal anchor map connecting each practice to Gospel claims.",
      "A diagnostic checklist for grace, control, fear, and fruit.",
    ],
    passages: [
      "1 Corinthians 15:1-8 (the Gospel defined and delivered)",
      "Ephesians 2:1-10 (saved by grace through faith, not works)",
      "Galatians 2:20 (no longer I who live, but Christ in me)",
      "Romans 8:14-17 (the Spirit of adoption)",
    ],
    prompt: "Where are you tempted to replace trust in Christ with spiritual control?",
  },
  {
    kicker: "Chapter 2",
    reflectionId: 2,
    title: "Biblical Mysticism",
    summary:
      "A survey of how God draws near, from theophany and temple to incarnation and Pentecost, gives Christian mysticism a positive Biblical shape, then marks where it parts from occult mastery, spectacle, and forbidden divination.",
    didactic: [
      "Begin with the pattern of divine initiative: in Exodus 24 the elders do not climb into heaven by technique; they are summoned by covenant grace, protected by God's mercy, and given table fellowship that anticipates worship, communion, and reverent fear.",
      "Trace the movement from mediated presence to personal presence: tabernacle, temple, priesthood, and prophetic vision prepare readers for John 1, where the glory that once filled sacred space is revealed in the incarnate Son who exegetes the Father.",
      "Read Pentecost as fulfillment rather than spiritual spectacle: Acts 2 gives bold witness, intelligible proclamation, repentance, baptism, and gathered fellowship, so Spirit-filled experience is tested by confession of Christ and incorporation into the church.",
      "Distinguish Biblical mystery from occult secrecy: mystery in Scripture is God's once-hidden purpose now disclosed in Christ, while forbidden divination seeks hidden knowledge or leverage apart from trustful obedience.",
      "Name the posture of faithful encounter: receiving, trembling, listening, repenting, and obeying. The saints are transformed by God's nearness, but they never possess God as an energy, object, or predictable force.",
      "Teach readers to honor experience without enthroning it: genuine encounters must be interpreted by Scripture, bear the fruit of holiness and love, remain accountable to the church, and yield deeper dependence on Christ rather than fascination with the extraordinary.",
    ],
    answers: {
      possible: "God invited the elders of Israel up the mountain, where they saw him and shared a meal. Their invitation was specific to that covenant occasion (Exodus 24:1–11).",
      promised: "Jesus promises that he and the Father will make their home with those who love him and keep his word. He leaves the sensory experience undescribed (John 14:21–23).",
      permitted: "We may ask for an experience of God’s love. Paul prays that the Spirit will strengthen a whole congregation to grasp the dimensions of Christ’s love together (Ephesians 3:14–19).",
      prescribed: "Abide in Christ. Jesus gives that invitation practical shape when he tells the disciples to keep his commands and love each other as he has loved them (John 15:4–12).",
      prohibited: "A longing to hear from God gives us no license to consult the dead, seek out mediums or practice divination (Deuteronomy 18:9–14).",
      purpose: "The Son makes the unseen Father known. As the Spirit draws us into that love, our love for one another bears witness to God’s presence among us (John 1:18 and 1 John 4:9–13).",
    },
    questions: [
      "How do theophany, temple, incarnation, and Pentecost together form a Biblical grammar for encounter with God?",
      "Where does Scripture emphasize God's initiative, holiness, mediation, and covenant promise in scenes of divine nearness?",
      "What is the difference between revelation received by faith and power seized through technique, secrecy, or forbidden spiritual leverage?",
      "How does the incarnation of the Word correct vague ideas of mystical union by anchoring knowledge of God in Jesus Christ?",
      "How does Pentecost distinguish Spirit-filled communion from spectacle, private ecstasy, or spiritual status seeking?",
      "When should an experience be received with gratitude, tested with caution, or rejected as contrary to Scripture?",
      "How can readers weigh dreams, impressions, beauty, awe, silence, and strong emotion without making experience the final authority?",
    ],
    interactions: [
      "A timeline of major Biblical encounter scenes.",
      "A compare-and-contrast card deck for communion, revelation, wisdom, and divination.",
    ],
    passages: [
      "Exodus 24:9-18 (the elders see God and eat before him)",
      "Isaiah 6:1-8 (Isaiah undone in the temple)",
      "John 1:14-18 (the Word made flesh makes God known)",
      "Acts 2:1-21 (the Spirit poured out at Pentecost)",
    ],
    prompt: "Which Biblical encounter with God most challenges your assumptions?",
  },
  {
    kicker: "Chapter 3",
    reflectionId: "agency",
    title: "The Image of God and the Powers of Man",
    summary: "When a hungry family prays for bread and a neighbor brings a loaf, who fed them? Jesus teaches us to ask our Father for daily bread. James asks what good our blessing does a hungry neighbor if we send him away empty-handed. Both questions belong at the same table.",
    didactic: [
      "Genesis gives men and women work to do in a world already spoken into being. We receive a place, fellow creatures and a charge. The serpent finds a foothold in the distance between bearing God’s likeness and wanting his prerogatives. That temptation survives in the wish to make our word as final as his.",
      "Imagine Bezalel looking at unworked gold and seeing how a lampstand might take shape. Exodus calls design and workmanship gifts of the Spirit. In the next chapter gold takes the shape of a calf. A vivid imagination and skilled hands can serve either worship or idolatry. Sin reaches even into our judgments about what deserves to be made.",
      "Farmers sow, millers grind and bakers knead. The psalmist credits God with bringing bread from the earth. Theologians call the work of creatures secondary causation (see Westminster Confession 5.2–3). God gives creatures a real part in what happens. A baker who withholds the loaf cannot excuse himself by appealing to providence.",
      "Christians sometimes call the skill we gladly receive from an unbelieving surgeon common grace. Conversion gives us no monopoly on human excellence. In Philippians the renewed mind learns what deserves attention, then practices it. God works even in our willing. A desire can therefore be an answer to prayer, though its intensity alone tells us little about its source.",
      "Peter’s startling language about sharing in the divine nature leads straight into a list of things to practice, including self-control, endurance and brotherly affection. Paul prays for inward power so that ordinary saints together might grasp Christ’s love. Before asking whether I can move a mountain, I might ask what power it would take for me to love my enemy."
    ],
    answers: {
      possible: "Human imagination can serve a purpose God gives. Bezalel received skill from the Spirit to design and make objects for worship from metal, stone and wood (Exodus 31:1–11).",
      promised: "Paul assures the Philippian church that God works in their very willingness to obey and in their acts of obedience. His help reaches all the way into desire (Philippians 2:12–13).",
      permitted: "We may weigh alternatives, commit resources and plan years ahead. Proverbs praises a woman who considers a field, buys it and plants a vineyard with her earnings (Proverbs 31:16).",
      prescribed: "Put your hands to honest work so you have something to share. A neighbor’s need gives your skill a concrete use today (Ephesians 4:28).",
      prohibited: "James rebukes merchants who speak as though they own tomorrow. Boasting that next year’s venture will certainly turn a profit presumes control even over the length of our lives (James 4:13–16).",
      purpose: "In Christ, the hands that once took from others can learn to give. God creates us anew to walk in the good works he prepared for us (Ephesians 2:8–10 and 4:28).",
    },
    questions: [
      "What can I change by imagining a different future? What still requires another person’s free cooperation?",
      "Where might someone else’s prayer for bread lay a claim on me?"
    ],
    interactions: [
      "Trace one meal back through human choices, natural processes and gifts nobody at the table supplied."
    ],
    passages: [
      "Genesis 1:26–28 and 3:4–7 (dominion and the temptation to be like God)",
      "Exodus 31:1–11 and 32:1–6 (the tabernacle and the calf)",
      "Psalm 104:14–15 and James 2:14–17 (bread and the hands that give it)",
      "Philippians 2:12–13 and 4:8–9 (willing, attending and acting)",
      "2 Peter 1:3–8 and Ephesians 3:14–21 (participation and power)"
    ],
    prompt: "Which ability do I most readily mistake for evidence of spiritual maturity?"
  },
  {
    kicker: "Chapter 4",
    reflectionId: 3,
    title: "The Christian Mystical Tradition",
    summary:
      "Before judging mysticism, the book listens to it, tracing how the Desert Fathers, Pseudo-Dionysius, the medieval contemplatives, Orthodox hesychasm, and the Reformed sense of the heart sought God, and where each tradition illumines or endangers Gospel faith.",
    didactic: [
      "Frame the chapter as charitable historical listening under Biblical judgment: readers should meet the mystical tradition neither as tourists hunting exotic experiences nor as prosecutors flattening every contemplative writer into error, but as disciples testing all things by Christ, Scripture, and the Gospel of grace.",
      "Begin with the Desert Fathers and Mothers as a protest against nominal Christianity: their withdrawal, fasting, watchfulness, and short sayings expose the divided heart, yet their example must be distinguished from any idea that isolation, severity, or heroic ascetic achievement can purchase holiness.",
      "Explain Pseudo-Dionysius carefully because his vocabulary shaped centuries of Christian contemplation: the language of ascent, hierarchy, negation, and divine darkness can protect God's incomprehensibility, but it becomes dangerous when Neoplatonic return or quasi-theurgic mediation eclipses the incarnate Son and the plain promises of the Gospel.",
      "Set Augustine in the chapter as both participant and critic: he knows interiority, longing, beauty, and contemplative ascent, but he redirects the restless heart away from self-powered return and toward grace, confession, the church's worship, and the God who descends in mercy before the soul rises in love.",
      "Treat medieval contemplatives with discriminating sympathy: Bernard, Bonaventure, The Cloud of Unknowing, Julian, and others often testify to love, humility, suffering, and prayer, while also raising questions about merit, purgation, visionary authority, Marian devotion, and the relation between affective experience and the sufficiency of Christ.",
      "Describe Orthodox hesychasm from the inside before evaluating it: the Jesus Prayer, watchfulness, stillness, and the Palamite distinction between God's essence and energies aim to guard real communion without claiming comprehension, yet Protestant readers must ask how bodily technique, repetition, spiritual direction, and claims of uncreated light are governed by Scripture.",
      "Include the Reformed and Puritan account of the heart so the tradition is not reduced to Catholic and Orthodox sources: Calvin, Owen, Sibbes, Edwards, and hymn writers speak of union with Christ, assurance, affections, communion with God, and spiritual delight while insisting that Word, Spirit, faith, and ordinary means remain central.",
      "Define a retrieval rule for the rest of the book: receive what magnifies Christ, deepens repentance, strengthens ordinary obedience, and humbles the reader; revise what is ambiguous by Scripture; and reject what grants spiritual authority to technique, private revelation, elitist secrecy, or any mediator that rivals Christ.",
    ],
    answers: {
      possible: "A Christian may experience something extraordinary and still have unanswered questions about it. Paul recounts an ascent to paradise while leaving its bodily character unresolved (2 Corinthians 12:1–4).",
      promised: "The same Christ whom earlier believers trusted remains faithful today. Hebrews grounds our confidence across generations in his enduring presence and help (Hebrews 13:5–8).",
      permitted: "We may borrow a short prayer from an earlier believer. The tax collector’s plea for mercy gives us words when our own sin leaves us speechless (Luke 18:9–14).",
      prescribed: "Consider how a teacher’s life turned out and imitate that person’s faith. When reading a mystic’s account of prayer, ask how that prayer shaped a lifetime of trust (Hebrews 13:7).",
      prohibited: "Resist anyone who uses claims about visions or severe bodily disciplines to disqualify fellow Christians. Paul warns how easily such a teacher can lose hold of Christ (Colossians 2:18–23).",
      purpose: "Christ gives teachers to help the whole church grow up into him. We read earlier Christians well when their counsel equips us to speak truth in love (Ephesians 4:11–16).",
    },
    questions: [
      "What have Christians across the centuries actually meant by union with God, contemplation, the dark night, apophatic prayer, and the prayer of the heart?",
      "How do the Desert traditions expose distraction, vainglory, and spiritual compromise, and where can ascetic discipline slip into works-righteousness or contempt for ordinary vocations?",
      "Where did the tradition draw on Platonism, Neoplatonism, and theurgy, and how did figures like Augustine receive, correct, or resist those frameworks?",
      "When does apophatic language rightly confess that God exceeds creaturely comprehension, and when does it become vague spirituality detached from the incarnate Word?",
      "How should Protestant readers evaluate medieval accounts of contemplation, visions, bridal mysticism, purgation, and affective union without either dismissing them wholesale or accepting them uncritically?",
      "What claims does hesychasm make about stillness, repetition, bodily prayer, spiritual direction, divine energies, and the vision of light, and which claims require special Biblical testing?",
      "How do Reformed writers on union with Christ, assurance, communion with God, and religious affections offer a distinctly Gospel-centered account of deep experience?",
      "Which historical practices can be retrieved as wisdom, which must be reinterpreted, and which should be rejected because they obscure Christ's sufficiency or promise spiritual leverage through technique?",
    ],
    interactions: [
      "A timeline of contemplative writers from the Desert Fathers to Edwards.",
      "A source reader pairing primary texts with brief Gospel-centered commentary.",
    ],
    passages: [
      "Exodus 33:18-23 (Moses asks to see God's glory)",
      "1 Kings 19:11-13 (Elijah and the low whisper)",
      "2 Corinthians 12:1-10 (Paul's ascent and his thorn)",
      "Colossians 3:1-4 (your life hidden with Christ in God)",
    ],
    prompt: "Which voice from church history do you most want, or most fear, to learn from?",
  },
  {
    kicker: "Chapter 5",
    reflectionId: 4,
    title: "Music and Formation",
    summary:
      "Music is treated as a formative gift that can serve worship, memory, lament, courage, and manipulation depending on its content and use.",
    didactic: [
      "A chorus comes round for the fourth time. One singer finally has the words by heart. Another feels pressed to produce a visible response. What has the worship leader asked each person to do?",
      "Compare the recurring refrain of Psalm 136 with the demand for a song in Psalm 137:1–4. One community rehearses the Lord’s mercy. Captors demand that another community turn grief into entertainment. To evaluate a song, listen for who is asking whom to sing, and why.",
      "Read a set list aloud without accompaniment. What will someone learn about God by remembering those lines on Tuesday? Colossians 3:16 gives the quietest voice in the room a teaching ministry.",
    ],
    answers: {
      possible: "David’s playing brought Saul relief in his distress. The story gives us reason to take music’s effects seriously while leaving the outcome of the next performance open (1 Samuel 16:14–23).",
      promised: "Isaiah pictures the redeemed coming home to Zion singing, with sorrow finally gone. That promise gives a grieving congregation a future to sing about today (Isaiah 35:10).",
      permitted: "We may return to the same refrain many times. Psalm 136 rehearses God’s steadfast love after each remembered act of creation, rescue and provision (Psalm 136:1–26).",
      prescribed: "Sing to one another as well as to the Lord. Choose words the congregation can use to teach, correct and encourage one another with gratitude (Colossians 3:16).",
      prohibited: "God rejects songs offered alongside exploitation of the poor. A worship leader who hears Amos must ask how the congregation treats people outside the service (Amos 5:11–12, 21–24).",
      purpose: "At the sea, a rescued people turned deliverance into shared memory and praise. Christian song gives the whole assembly a voice to celebrate the Lamb who redeemed them (Exodus 15:1–21 and Revelation 5:9–10).",
    },
    questions: [
      "How does Scripture depict song in worship, battle, grief, teaching, and celebration?",
      "When does musical repetition become meditation, and when might it become manipulation?",
      "What criteria help evaluate lyrics, atmosphere, and embodied participation?",
    ],
    interactions: [
      "A listening journal for lyrics, affections, theology, and fruit.",
      "A worship-practice matrix for congregation, concert, private devotion, and ritual use.",
    ],
    passages: [
      "Exodus 15:1-21 (the song at the sea)",
      "1 Samuel 16:14-23 (David's harp quiets Saul's torment)",
      "Psalm 137 (singing, and refusing to sing, in exile)",
      "Colossians 3:16 (psalms, hymns, and spiritual songs)",
    ],
    prompt: "Name one song that has formed you spiritually. What did it teach you to love?",
  },
  {
    kicker: "Chapter 6",
    reflectionId: 5,
    title: "Relics and Memory",
    summary:
      "This chapter asks how Christians can honor embodied memory, including images and holy places, without assigning saving or mechanical power to objects.",
    didactic: [
      "Read Numbers 21:4–9 before 2 Kings 18:4. The same bronze serpent appears in a story of rescue and in a reform that required its destruction. What changed in the way people approached it?",
      "Joshua wanted a child to ask about the stones. The answer would be a story about the Lord bringing his people across the Jordan (Joshua 4:6–7). Try the same conversation about an object you treasure. At what point would losing it make you fear losing access to God?",
      "Christians disagree about honoring images and relics. Ask a practitioner to explain the distinction they draw between honor and worship before testing it. Luke names God as the one working extraordinary miracles through Paul (Acts 19:11–12). He gives the reader no instructions to collect cloths.",
    ],
    answers: {
      possible: "A dead man revived when his body touched Elisha’s bones. Luke also records extraordinary healings that God worked through cloths Paul had worn (2 Kings 13:20–21, Acts 19:11–12).",
      promised: "Jesus promises to raise everyone who believes in him on the last day (John 6:40). Scripture gives us no comparable promise of healing through contact with a relic.",
      permitted: "The stones at the Jordan invited children to ask what happened there (Joshua 4:1–7). A family might keep a worn Bible to prompt similar conversations.",
      prescribed: "Remember those who taught you God’s word. Consider how they lived and imitate their faith (Hebrews 13:7). What would that mean this week?",
      prohibited: "Guard against idolatry. When Israel began burning incense to the bronze serpent Moses had made, Hezekiah broke it in pieces (2 Kings 18:4, 1 Corinthians 10:14).",
      purpose: "When we tell children what God has done, we give them grounds to put their own hope in him and keep his commands (Psalm 78:4–7).",
    },
    questions: [
      "What does Scripture say about memorials, bones, garments, images, and holy places?",
      "How do incarnation and resurrection dignify material creation without making it ultimate?",
      "When does remembrance cross into superstition or idolatry?",
    ],
    interactions: [
      "A material-culture inventory for objects that shape devotion.",
      "A discernment slider from remembrance to reverence to reliance.",
    ],
    passages: [
      "Joshua 4:1-7 (stones of remembrance at the Jordan)",
      "2 Kings 18:1-4 (Hezekiah destroys the bronze serpent turned idol)",
      "2 Kings 13:20-21 (life at the bones of Elisha)",
      "Acts 19:11-12 (cloths from Paul, and the power that is not his)",
    ],
    prompt: "What object, place, or memory has helped you remember God's faithfulness?",
  },
  {
    kicker: "Chapter 7",
    reflectionId: 6,
    title: "Sacraments and the Means of Grace",
    summary:
      "Here the book faces its hardest case of grace through matter, asking how baptism and the Lord's Supper give Christ to faith without becoming machines that dispense him by mere performance.",
    didactic: [
      "Why can Paul call the cup a participation in Christ and then warn a congregation of danger at the table? Read 1 Corinthians 10:1–17 alongside 11:17–34. Israel shared extraordinary gifts in the wilderness and still turned to idols. In Corinth a hungry Christian could watch another get drunk.",
      "Ask first what Jesus commands and promises. Then ask how he gives what he promises. Christians who speak of remembrance, spiritual feeding or bodily presence can agree that the host of this meal gave his life for his guests. Their disagreements about his presence deserve careful hearing.",
      "When Paul tells each person to examine himself, keep reading to his instruction to wait for one another. Who might be left out by the way we gather? Consider what baptism into one body implies for that person’s place among us (1 Corinthians 12:12–13).",
    ],
    answers: {
      possible: "Paul calls sharing the bread and cup participation in Christ’s body and blood. Christians disagree over how Christ gives himself in this meal (1 Corinthians 10:16–17).",
      promised: "Peter links repentance and baptism in Jesus’ name with forgiveness and the gift of the Spirit. At the table Jesus grounds forgiveness in his shed blood (Acts 2:38–39, Matthew 26:27–28).",
      permitted: "A traveler who hears the gospel may ask for baptism along the way. Philip baptized an Ethiopian official in water they found by the road (Acts 8:35–39).",
      prescribed: "Jesus directs his followers to baptize and teach disciples and to share the bread and cup in remembrance of him (Matthew 28:18–20, 1 Corinthians 11:23–26).",
      prohibited: "At the Lord’s table, eating ahead of hungry believers and humiliating those who have little profanes the meal. Paul tells the church to wait for one another (1 Corinthians 11:20–22, 33–34).",
      purpose: "Baptism joins the story of our lives to Christ’s death and resurrection. At his table we proclaim his death together until he comes (Romans 6:3–5, 1 Corinthians 11:26).",
    },
    questions: [
      "What do the Scriptures promise in baptism and the Supper, and to whom are those promises given?",
      "How do real presence, memorial, and grace received through faith differ, and where does each guard or distort the Gospel?",
      "When does a means of grace quietly become an act of magic that works apart from faith?",
    ],
    interactions: [
      "A comparison table of major sacramental views set beside their key texts.",
      "A worship-design checklist for keeping the elements tied to the Word and to faith.",
    ],
    passages: [
      "Matthew 28:18-20 (baptizing and teaching the nations)",
      "Romans 6:1-11 (buried and raised with Christ in baptism)",
      "1 Corinthians 11:23-34 (the Supper proclaimed and examined)",
      "1 Corinthians 10:1-13 (sacraments do not shield an unbelieving heart)",
    ],
    prompt: "What do you most hope is happening when you eat the bread and drink the cup?",
  },
  {
    kicker: "Chapter 8",
    reflectionId: 7,
    title: "Prophecy and Speech",
    summary:
      "The book first honors the God-given weight of human speech to bless, confess, and tell the truth, then weighs prophecy, curse, and self-fulfilling words under Biblical tests of truth, love, and submission to God.",
    didactic: [
      "Do three tests with the same claim. Did the prediction come true (Deuteronomy 18:20–22)? Where is the speaker leading us (Deuteronomy 13:1–5)? Was this a warning calling people to turn, as in Jonah 3? A warning can accomplish its purpose when judgment is averted. A failed prediction gives us no license to invent conditions afterward.",
      "A vow creates an obligation. A cruel label can teach a child what to expect. Proverbs 18:21 gives us reason to fear the damage we can do with a tongue. Read Proverbs 23:6–8 through the end of the meal. The host’s private calculation belies his welcome. Neither proverb teaches that a thought materializes its object. And before borrowing the decree in Job 22:28, identify the speaker and read God’s verdict in Job 42:7.",
    ],
    answers: {
      possible: "A prophetic warning can help people prepare for trouble. When Agabus foretold famine, disciples in Antioch arranged relief for believers in Judea (Acts 11:27–30).",
      promised: "Peter identifies a promise at the heart of the prophets’ testimony. Everyone who trusts in Jesus receives forgiveness through his name (Acts 10:43).",
      permitted: "You may offer considered counsel while naming it as your own judgment. Paul models this care when advising unmarried believers (1 Corinthians 7:25–28).",
      prescribed: "Weigh what speakers say together. Distinguish a prediction that fails from a warning of judgment that leads to repentance (1 Corinthians 14:29, Deuteronomy 18:21–22, Jeremiah 18:7–10).",
      prohibited: "Reject even an accurate prediction when the speaker uses it to draw people after other gods. Never put your own words in God’s mouth (Deuteronomy 13:1–5, 18:20).",
      purpose: "God gives speech to strengthen, encourage and console his people. Words fitted to a listener’s need can bring grace into an ordinary conversation (1 Corinthians 14:3, Ephesians 4:29).",
    },
    questions: [
      "What good has God given human words the power to do, and what can words never do?",
      "How does Biblical prophecy differ from positive thinking, prosperity claims, or fatalistic declaration?",
      "How should communities test claims without despising the Spirit's work?",
    ],
    interactions: [
      "A speech audit for promises, vows, blessings, curses, and labels.",
      "A prophecy-testing flowchart centered on Scripture, fruit, accountability, and fulfillment.",
    ],
    passages: [
      "Deuteronomy 13:1–5 and Jeremiah 18:7–10 (a sign that succeeds and a warning that leads to repentance)",
      "Deuteronomy 18:15-22 (the test of a true prophet)",
      "Proverbs 18:21 (death and life in the power of the tongue)",
      "1 Corinthians 14:29-33 (weighing prophecy in the assembly)",
      "James 3:1-12 (the untamed tongue)",
    ],
    prompt: "What repeated words have shaped your expectations of God, yourself, or others?",
  },
  {
    kicker: "Chapter 9",
    reflectionId: 8,
    title: "Spiritual Gifts and the Spirit's Power",
    summary:
      "Moving from prophecy to the wider gifts, the book considers tongues, healing, words of knowledge, and miracles as real works of the Spirit for building up the church, and weighs the cessationist and continuationist debate without quenching the Spirit or chasing spectacle.",
    didactic: [
      "Read 1 Corinthians 12 through 14 in one sitting. In the middle Paul asks us to imagine someone who understands every mystery and has faith to move mountains. Take away love and what remains? Try evaluating a gifted speaker by the patience and kindness shown to the least impressive person in the room.",
      "Compare the command in Acts 3 with the use of Jesus’ name in Acts 19:13–16. What distinguishes an authorized messenger from someone copying his words? Read John 14:12–14 through the purpose Jesus gives for answering prayer, the glory of the Father in the Son.",
    ],
    answers: {
      possible: "Paul names healings, miracles, tongues and discernment among the Spirit’s gifts. Christians differ over which gifts continue in the same form today (1 Corinthians 12:7–11).",
      promised: "Every member has a share in the Spirit’s provision for the body. The Spirit chooses how to distribute gifts, so no single gift is promised to everyone (1 Corinthians 12:7–11, 27–30).",
      permitted: "You may ask others to pray for your healing. James specifically invites a sick believer to call the elders to pray and anoint with oil (James 5:14–16).",
      prescribed: "Pursue love and use what you have received to serve others. Even mountain-moving faith counts for nothing apart from love (1 Corinthians 13:1–3, 14:1, 1 Peter 4:10).",
      prohibited: "Paul forbids addressing the assembly in a tongue when nobody can interpret. The speaker can remain quiet and speak privately to God (1 Corinthians 14:27–28).",
      purpose: "Christ equips his people to serve one another so the whole body grows toward maturity in him. Even seemingly weaker members are indispensable (Ephesians 4:11–16, 1 Corinthians 12:21–22).",
    },
    questions: [
      "What are spiritual gifts for, and how does love govern their use in the assembly?",
      "How should Christians weigh the cessationist and continuationist readings of tongues, healing, and prophecy?",
      "When does hunger for the miraculous slide into spectacle, pressure, or the manufacture of signs?",
    ],
    interactions: [
      "A gifts inventory tied to the body-of-Christ texts rather than to personality.",
      "An order-of-worship guide for exercising gifts with intelligibility, testing, and peace.",
    ],
    passages: [
      "1 Corinthians 12:4-11 (varieties of gifts, one Spirit)",
      "1 Corinthians 13:1–3 (gifts without love)",
      "1 Corinthians 14:1-25 (intelligible upbuilding over private ecstasy)",
      "Acts 2:1-12 (tongues understood at Pentecost)",
      "James 5:13-16 (prayer and anointing for the sick)",
    ],
    prompt: "Which spiritual gift do you most desire, and what do you want it for?",
  },
  {
    kicker: "Chapter 10",
    reflectionId: 9,
    title: "Prayer and Petition",
    summary:
      "Prayer is framed as childlike communion with the Father through the Son by the Spirit, not a technique for forcing divine outcomes.",
    didactic: [
      "Read James 4:2–3 in both directions. We can neglect to ask and we can ask selfishly. In Matthew 18:15–20, follow the concern for a straying brother into the promise about agreement. Two voices in agreement still answer to the Lord gathered with them.",
    ],
    answers: {
      possible: "Our prayers can matter to events beyond our reach. James points to Elijah praying again, the rain returning and the earth yielding its crops (James 5:16–18).",
      promised: "The Father hears requests in keeping with his will. When we struggle to know what to ask, the Spirit intercedes for us (1 John 5:14–15, Romans 8:26–27).",
      permitted: "You may tell God how long the wait has felt and ask him to act. You may bring the same plea again (Psalm 13:1–3, Matthew 26:44).",
      prescribed: "Jesus teaches us to ask for the Father’s name to be honored, his kingdom to come, and our daily needs to be met. Include forgiveness and deliverance (Matthew 6:9–13).",
      prohibited: "Jesus warns against praying to impress an audience or assuming a flood of words will secure a hearing. The Father already knows our needs (Matthew 6:5–8).",
      purpose: "Through Christ we can approach God together as children who belong in his household. The Spirit teaches us to call him Father (Ephesians 2:18–19, Romans 8:15–16).",
    },
    questions: [
      "How do adoration, confession, thanksgiving, lament, intercession, and petition belong together?",
      "What does persistence in prayer mean without treating prayer as leverage?",
      "How do unanswered prayers form hope, patience, and surrender?",
    ],
    interactions: [
      "A guided prayer builder based on Biblical prayer patterns.",
      "A lament-to-hope exercise that preserves honesty before God.",
    ],
    passages: [
      "Matthew 6:9-13 (the pattern of the Lord's Prayer)",
      "Luke 11:1-13 (ask, seek, knock, and the Father's good gifts)",
      "Psalm 13 (lament that ends in trust)",
      "Romans 8:26-27 (the Spirit intercedes in our weakness)",
    ],
    prompt: "Which part of prayer feels most difficult for you right now?",
  },
  {
    kicker: "Chapter 11",
    reflectionId: "manifestation",
    title: "Faith, Expectation and Manifestation",
    summary: "Two women picture the day their estranged sons come home. Each sets a place at the table. One believes the picture will draw her son back. The other is trying to become ready to welcome him. What does each believe her hope can do?",
    didactic: [
      "Ask what someone means by manifesting. Rehearsing an apology may help me speak when the door opens. The Law of Attraction, associated with New Thought, makes a further claim that thoughts attract corresponding events. Some Word of Faith teachers give positive confession a similar role in securing health or wealth. The teachings differ about God. They converge wherever maintaining the right inner state is supposed to secure the desired event.",
      "Give the hardest saying its full weight. In Mark 11 Jesus speaks of addressing a mountain and believing a request has already been granted. The disciples have just seen a fig tree wither around the account of Jesus confronting corruption in the temple. This is a scene of judgment and astonishing authority. Jesus directs their faith to God, calls the act prayer and asks what they will do about the person they have yet to forgive.",
      "Now listen to the same teacher in the garden. He is certain of his Father’s power. He names the precise thing he wants, asks again and yields his will. If surrender spoiled a prayer, the Son would have prayed badly. Through the very cup he asked to be spared, he secured our welcome before the Father.",
      "James says some lack because they never ask. He also says some ask to indulge their appetites. And when he wants the sick to take prayer seriously, he points to Elijah and the rain. Read 1 Kings 18:1 alongside 18:41–45. God announces rain before Elijah bends to the earth. A promise gives him reason to pray. It hardly makes prayer redundant.",
      "In Romans 4 the one who summons what does not exist is God. Abraham faces the condition of his body and trusts a particular promise about a son. Try completing the sentence “God has promised me …” with a passage in context. Where has he promised this particular job, marriage or recovery? We are free to ask for much more than we can claim as promised.",
      "John 15 places extravagant asking inside a life shaped by Jesus’ words and his command to love one another. Psalm 37:4 invites delight in the Lord. Read with Philippians 2:13, it gives us reason to consider whether God is shaping what we want. Even a holy desire for reconciliation leaves another human being with a decision to make.",
      "Peter commands a man to walk, then asks the crowd why they credit his power or piety. A command can express delegated authority. Its grammar cannot confer that authority. Christians disagree over the present exercise of particular gifts. Paul gives all of us the same questions. Who distributes the gift? Whose good does it serve?"
    ],
    answers: {
      possible: "Peter spoke and a lame man walked. Peter explicitly denied that his own power or piety had done it. He credited Jesus (Acts 3:6–16).",
      promised: "God hears requests made according to his will (1 John 5:14–15). A mother praying for her son has no promised date for his return.",
      permitted: "We may name exactly what we want and leave the outcome with the Father. Jesus himself prayed this way in Gethsemane (Mark 14:35–36).",
      prescribed: "Jesus calls us to trust God, ask boldly and forgive while we pray (Mark 11:22–25). What grievance might we release while waiting for reconciliation?",
      prohibited: "James condemns boasting about tomorrow’s profits (James 4:13–16). In Romans 4:17 it is God who calls things into being. Claiming that power for my declarations presumes too much.",
      purpose: "Christ draws us into his love so that our asking bears fruit in the lives of others. His own self-giving sets the pattern (John 15:7–17).",
    },
    questions: [
      "What does the mother have grounds to hope, to ask, to do and to promise?",
      "What would count against the claim that a declaration caused an event? Who bears the blame if it fails?"
    ],
    interactions: [
      "Write a desire four ways — as a prediction, a petition, a promise and a commitment to act. Underline what warrants each version."
    ],
    passages: [
      "Mark 11:12–25 and 14:32–42 (the mountain and the cup)",
      "Romans 4:16–22 (who calls things into existence?)",
      "John 15:7–17 and 1 John 5:14–15 (abiding and asking)",
      "James 4:1–3 and 5:13–18 (motives and effective prayer)",
      "Acts 3:1–16 and 1 Corinthians 12:4–11 (authority and gifts)"
    ],
    prompt: "Where have I confused confidence in the Father with certainty about his next act?"
  },
  {
    kicker: "Chapter 12",
    reflectionId: 10,
    title: "Fasting and the Body",
    summary:
      "The book turns to the body as a place of discipleship, treating fasting, feasting, and Sabbath as ways the whole person seeks God, while refusing any view that earns merit or despises the flesh God made and will raise.",
    didactic: [
      "Isaiah’s hearers complain that God has ignored their fast. The workers they drive so hard could have told them what they missed. Read Isaiah 58:3–7 from the point of view of the person who still has to work while the employer prays.",
      "In a conversation about fasting Jesus describes the presence of the bridegroom as a reason to feast. His coming absence will give his friends reason to fast (Matthew 9:14–17). The meaning of the meal depends on whom they long for.",
      "Ask what the discipline frees you to give. A meal shared with someone who cannot repay you may expose a desire for recognition more clearly than a day spent hungry (Luke 14:12–14).",
    ],
    answers: {
      possible: "A congregation can bring a shared decision before God with fasting and prayer. At Antioch the church worshiped, fasted and sent out workers (Acts 13:1–3).",
      promised: "Jesus promises that the Father sees and rewards a fast kept in secret. He leaves the form and timing of that reward open (Matthew 6:16–18).",
      permitted: "There is room for a feast. On a holy day Nehemiah encouraged the people to enjoy good food and send portions to those without (Nehemiah 8:9–12).",
      prescribed: "When you fast, wash your face and go about your day. Jesus directs the fast toward the Father, who sees in secret (Matthew 6:16–18).",
      prohibited: "God rebukes people who go hungry for a day while exploiting their workers. A fast cannot excuse the wages or relief we owe others (Isaiah 58:3–7).",
      purpose: "The Lord who bought us will raise our bodies. Both eating and abstaining can express gratitude and honor Christ with the bodies he redeemed (1 Corinthians 6:13–20, Romans 14:6–9).",
    },
    questions: [
      "What does Scripture promise, and refuse to promise, to the one who fasts?",
      "How do fasting, feasting, and Sabbath together train desire and trust?",
      "When does bodily discipline curdle into earning, performance, or contempt for the body?",
    ],
    interactions: [
      "A rhythm planner for fasting, feasting, and Sabbath across a season.",
      "A motive examen distinguishing hunger for God from hunger for control or merit.",
    ],
    passages: [
      "Isaiah 58:1-12 (the fast that God chooses)",
      "Matthew 6:16-18 (fast in secret, not for show)",
      "Matthew 9:14-17 (fasting and the presence of the bridegroom)",
      "1 Corinthians 6:19-20 (glorify God in your body)",
    ],
    prompt: "What does your body do when you are anxious for God to act, and what might fasting reorder?",
  },
  {
    kicker: "Chapter 13",
    reflectionId: 11,
    title: "Meditation and Attention",
    summary:
      "Meditation is presented as Scripture-saturated attention that renews the mind, trains desire, and rests in God's presence.",
    didactic: [
      "Picture yourself listening patiently to a difficult colleague. Rehearsal can prepare your next sentence. It cannot decide the colleague’s response. Compare the attention of Philippians 4:8 with the practice required in verse 9.",
    ],
    answers: {
      possible: "Remembering God’s instruction can change a decision before we act. The psalmist treasures God’s word as a safeguard against sin (Psalm 119:9–16).",
      promised: "Paul assures believers that the God of peace will be with them as they practice what they have learned and ponder what is good (Philippians 4:8–9).",
      permitted: "A sleepless hour can become a time to remember God’s help. The psalmist meditates on God while lying awake at night (Psalm 63:5–8).",
      prescribed: "Give sustained attention to what is true, honorable and lovely (Philippians 4:8–9). After reflecting on a difficult conversation, practice one truthful, gracious reply.",
      prohibited: "Scripture warns against deceiving ourselves by hearing the word and walking away unchanged. We can spend an hour studying mercy and still refuse to show it (James 1:22–27).",
      purpose: "As we behold the Lord’s glory, the Spirit changes us into his likeness (2 Corinthians 3:18). Christlike conduct gives our attention its aim.",
    },
    questions: [
      "How does Biblical meditation differ from emptying, escape, or self-deification?",
      "What role do silence, memorization, imagination, and attention play in discipleship?",
      "How can readers practice stillness without detaching from truth or neighbor-love?",
    ],
    interactions: [
      "A slow-reading passage viewer with prompts for observation, prayer, and obedience.",
      "A distraction examen for attention, anxiety, and desire.",
    ],
    passages: [
      "Joshua 1:8 (meditate on the law day and night)",
      "Psalm 1:1-3 (the blessed one who meditates)",
      "Psalm 119:9-16 (delighting in and pondering the Word)",
      "Philippians 4:8 (think on what is true and lovely)",
    ],
    prompt: "What most often captures your attention away from God and neighbor?",
  },
  {
    kicker: "Chapter 14",
    reflectionId: 12,
    title: "Contemplative Prayer and the Silence",
    summary:
      "Building on Scripture-filled meditation, the book weighs centering prayer, the Jesus Prayer, breath prayer, and the summons to silence, distinguishing rest in a God who has spoken from techniques that seek an empty or contentless union.",
    didactic: [
      "Read Psalm 46 all the way through before isolating verse 10. Nations rage, kingdoms totter, and God breaks weapons. The summons to stillness comes from the Lord who ends wars. The psalm supplies no sequence for inducing an altered state.",
      "Psalm 131 gives a more intimate picture. A child can rest close to its mother even when it is no longer feeding. The singer gives up the demand to master matters too great for him and turns to his people with an invitation to hope.",
      "Try reading one promise aloud, pausing, then praying in your own words. If a thought surfaces in the pause, you can weigh it later. Silence alone cannot identify its speaker (1 John 4:1).",
    ],
    answers: {
      possible: "We can learn to quiet ourselves before God. The psalmist pictures a weaned child settled beside its mother and invites Israel to hope (Psalm 131:1–3).",
      promised: "Jesus promises that the Father who sees in secret will reward those who pray to him there. He gives no guarantee of an inner voice or a distinctive sensation (Matthew 6:6).",
      permitted: "We may sit quietly with a friend in grief. Job’s companions spent seven days on the ground beside him before anyone tried to explain his pain (Job 2:11–13).",
      prescribed: "Jesus tells disciples to seek the Father in private (Matthew 6:5–6). A quiet room can serve that command. He specifies no breathing pattern.",
      prohibited: "Guard against treating an intense inner experience as grounds for spiritual superiority. Paul warns against those who dwell on visions while losing their hold on Christ (Colossians 2:18–19).",
      purpose: "Christ gives us access to the Father through one Spirit and joins us to a household (Ephesians 2:17–22). How might quiet prayer prepare us to welcome someone?",
    },
    questions: [
      "What is the difference between silence before a God who speaks and silence as a method for dissolving the self?",
      "How should readers weigh contemplative practices such as centering prayer and lectio divina that mix Biblical and questionable roots?",
      "Can stillness deepen love for God and neighbor rather than become a retreat from them?",
    ],
    interactions: [
      "A practice card sorting contemplative methods by their assumptions about God and the self.",
      "A guided silence exercise anchored in a spoken promise of Scripture.",
    ],
    passages: [
      "Psalm 46:10 (be still and know that I am God)",
      "Psalm 131 (a quieted soul like a weaned child)",
      "Habakkuk 2:20 (let all the earth keep silence before him)",
      "Matthew 6:5-8 (not heaping up empty phrases)",
    ],
    prompt: "What happens in you when you try to be silent before God?",
  },
  {
    kicker: "Chapter 15",
    reflectionId: 13,
    title: "Divine Hiddenness and the Dark Night",
    summary:
      "Against the demand for constant experience, the book honors the seasons when God seems absent, reading dryness, waiting, and the dark night as places where faith is purified rather than signs that something has gone wrong.",
    didactic: [
      "Read Psalm 88 aloud without supplying a happier ending. The speaker addresses God even when darkness is the last word. Leave room in worship for the person whose circumstances have yet to change.",
    ],
    answers: {
      possible: "Someone can keep praying faithfully while feeling abandoned. Psalm 88 begins by addressing the God who saves and ends with darkness still close at hand (Psalm 88:1–3, 13–18).",
      promised: "Even anguish and danger cannot separate us from God’s love in Christ (Romans 8:35–39). That assurance holds through seasons when we cannot feel it.",
      permitted: "We may ask how long God will hide his face. Psalm 13:1–4 gives us words for the question we might hesitate to say aloud.",
      prescribed: "Isaiah calls the person who walks in darkness and obeys the Lord to lean on God (Isaiah 50:10). Friends can help carry the burden (Galatians 6:2).",
      prohibited: "Resist the urge to explain another person’s darkness by accusing them of hidden sin. God rebuked Job’s friends for speaking falsely about him (Job 42:7–9).",
      purpose: "Christ suffered and can help those under trial (Hebrews 2:17–18). His priestly mercy gives us somewhere to turn even when prayer feels empty (Hebrews 4:14–16).",
    },
    questions: [
      "How does Scripture portray the felt absence of God, and how do the saints pray through it?",
      "What distinguishes the dark night of purifying faith from the dullness of unrepented sin or despair?",
      "How can believers love and obey God when feeling and assurance run dry?",
    ],
    interactions: [
      "A psalter map pairing seasons of the soul with psalms that voice them.",
      "A waiting journal that tracks fidelity rather than feeling.",
    ],
    passages: [
      "Psalm 88 (a prayer that ends in darkness)",
      "Psalm 42-43 (why are you cast down, O my soul)",
      "Job 23:1-12 (I go forward but he is not there)",
      "Isaiah 50:10 (walking in darkness, trusting the name of the Lord)",
    ],
    prompt: "Where has God felt absent, and what has kept you, or failed to keep you, holding on?",
  },
  {
    kicker: "Chapter 16",
    reflectionId: "unfulfilled",
    title: "The Mystery of Unfulfilled Faith",
    summary: "Hebrews 11 tells us that some escaped the edge of the sword. A few lines later others died by it. The writer commends them all. What would happen to our testimony meetings if both groups could speak?",
    didactic: [
      "The title names the ache of the person still waiting. Hebrews locates the delay in the fulfillment of the promise. Some received particular promises in their lifetimes, yet the whole company awaits God’s purpose for them together. Those who refused release were looking toward a better resurrection. Faith has a future even at a graveside.",
      "Acts 12 names James before it tells Peter’s prison story. Luke records the church praying earnestly for Peter and then struggling to believe the girl who says he is outside. He tells us too little about James to compare the prayers offered for the two men. We have no warrant to invent a deficit of faith to explain the difference.",
      "Paul asks three times for relief. Christ answers him with sufficient grace. Paul can tell us what Christ said to him. I cannot borrow that authority to tell a bereaved parent why a child died. There are times when the most truthful words a visitor can offer are “I don’t know. May I stay?”",
      "Romans 8 puts the groaning of our bodies beside the intercession of the Spirit. A frightened thought does not summon disaster. A patient may name pain, seek treatment and ask for healing in the same breath. When speech fails altogether, the Spirit’s ministry continues.",
      "The crucified Jesus is the one Hebrews asks us to keep in view. His resurrection grounds a promise we can carry to every grave belonging to Christ. We may pray for recovery today without putting a date on the redemption of the body. Until then the church can keep showing up long after the public appeals for prayer have ended."
    ],
    answers: {
      possible: "People of faith can escape the sword or die by it. Hebrews commends both groups, so the outcome alone tells us little about someone’s faith (Hebrews 11:32–40).",
      promised: "Those who belong to Christ will rise when he returns. We can speak that promise at a graveside even when our prayers for recovery went unanswered (1 Corinthians 15:20–23).",
      permitted: "We may ask again for relief. Paul tells us he pleaded three times for the thorn to leave him (2 Corinthians 12:7–9).",
      prescribed: "Weep with those who weep and carry one another’s burdens. That might mean sitting through another appointment with a friend (Romans 12:15 and Galatians 6:2).",
      prohibited: "Do not infer personal guilt from suffering alone. Jesus rejected the assumption that a man’s blindness exposed his own sin or his parents’ sin (John 9:1–3).",
      purpose: "God’s comfort can pass through people who know affliction firsthand. Someone still waiting for relief can become a faithful companion to another sufferer (2 Corinthians 1:3–7).",
    },
    questions: [
      "Which stories of faith never get told in my church?",
      "What can I promise a suffering friend on Christ’s authority, and what can I personally undertake this week?"
    ],
    interactions: [
      "Rewrite “You would have recovered if you had believed” as a confession from the speaker, a prayer for the sufferer and an offer of practical help."
    ],
    passages: [
      "Hebrews 11:32–40 and 12:1–3 (two outcomes, one commendation)",
      "Acts 12:1–17 (James killed and Peter delivered)",
      "2 Corinthians 12:7–10 (a repeated request and sustaining grace)",
      "Romans 8:18–27, 31–39 (groaning, intercession and love)"
    ],
    prompt: "Whose unanswered prayer have I stopped carrying with them?"
  },
  {
    kicker: "Chapter 17",
    reflectionId: 14,
    title: "Practices from Other Faiths",
    summary:
      "The book asks how Christians should treat practices with non-Christian roots, from yoga and mindfulness to mantras and energy healing, discerning what may be received as common grace, what must be reformed, and what cannot be baptized.",
    didactic: [
      "Follow the meal through 1 Corinthians 10:18–33. At the altar, eating expresses participation in worship. In the market, a believer can buy meat freely. At a dinner, a guest who hears it identified as sacrificial should consider the conscience of the person who spoke.",
      "Try three settings for the same kneeling posture. A gardener pulls weeds, a Christian asks the Father for mercy and a worshiper pledges devotion to another god. The bodily movement alone tells us very little. Ask what the participants are doing together and what their hosts understand the act to mean.",
      "Explain a borrowed practice in the words of someone who teaches it. Which elements could you change while still describing the result honestly? Which element would amount to participating in another worship service?",
    ],
    answers: {
      possible: "Daniel and his friends learned Babylonian language and literature while drawing a line at the royal food. Christians can ask where learning ends and allegiance begins (Daniel 1:3–8, 17).",
      promised: "God promises a way to endure temptation, even under pressure to join in idolatry. Paul immediately urges his readers to leave idol worship behind (1 Corinthians 10:13–14).",
      permitted: "Paul permits a meal in an unbeliever’s home. By analogy, a stretch learned from another tradition may be ordinary exercise. Ask what taking part means here (1 Corinthians 10:25–27).",
      prescribed: "Seek your neighbor’s good. When someone explicitly identifies the food as sacrificial, Paul tells the guest to abstain for the other person’s conscience (1 Corinthians 10:23–24, 28–29).",
      prohibited: "Paul forbids joining a rival altar’s worship. A class that asks participants to invoke another deity calls for a clear refusal (1 Corinthians 10:18–22).",
      purpose: "Christian freedom serves the glory of God and the good of neighbors. Even a dinner invitation can become an occasion to seek their salvation (1 Corinthians 10:31–33).",
    },
    questions: [
      "When is a practice merely cultural and bodily, and when does it carry a rival theology?",
      "How do plundering Egypt's gold and refusing the table of demons both inform Christian freedom?",
      "What questions should a believer ask before adopting a practice from another religion?",
    ],
    interactions: [
      "A sorting tool that maps a practice to its origin, its claims, and its likely effect on faith.",
      "A decision guide for receive, reform, or refuse.",
    ],
    passages: [
      "Daniel 1:8-21 (serving in Babylon without defilement)",
      "Exodus 12:35-36 (Israel carries away Egypt's gold)",
      "1 Corinthians 10:18–33 (altar, market and dinner table)",
      "Colossians 2:8-23 (warnings against hollow philosophy and self-made religion)",
    ],
    prompt: "Which practice from another tradition are you drawn to, and what does it promise you?",
  },
  {
    kicker: "Chapter 18",
    reflectionId: 15,
    title: "Incantations and Power",
    summary:
      "Holding up faithful, trusting prayer as the contrast, this chapter confronts practices that use sacred words, sounds, or formulas as mechanisms of control rather than acts of faith.",
    didactic: [
      "Compare repeating a request in Gethsemane (Matthew 26:44) with the empty repetition Jesus warns against (Matthew 6:7). Ask what the speaker thinks repetition accomplishes. A single declaration can be an attempt at control, and a thousand cries for mercy can express dependence.",
    ],
    answers: {
      possible: "Someone can pronounce the name of Jesus and still lack authority to act in his name. The sons of Sceva discovered this danger firsthand (Acts 19:13–16).",
      promised: "Our advocate with the Father is Jesus Christ the righteous. A believer who sins can confess it without finding a secret formula for pardon (1 John 1:9–2:2).",
      permitted: "We may repeat a prayer word for word. In Gethsemane Jesus returned to the same request while entrusting himself to his Father (Matthew 26:39–44).",
      prescribed: "When fear drives us to seek protection, Jesus teaches us to ask our Father to deliver us from evil (Matthew 6:9–13).",
      prohibited: "Scripture forbids sorcery and divination. Jesus also warns against piling up phrases in the belief that sheer repetition secures a hearing (Deuteronomy 18:9–14 and Matthew 6:7).",
      purpose: "At Ephesus people who had practiced magic publicly abandoned costly books. As the word of the Lord spread, allegiance to Jesus freed them to give up their former sources of security (Acts 19:17–20).",
    },
    questions: [
      "Why does Scripture forbid sorcery, divination, and manipulative spiritual power?",
      "How can Christian language be misused as an incantation?",
      "What makes a repeated prayer faithful rather than magical?",
    ],
    interactions: [
      "A formula-versus-faith comparison table.",
      "A practice review that flags coercion, fear, secrecy, and promised control.",
    ],
    passages: [
      "Deuteronomy 18:9-14 (no sorcery or divination in Israel)",
      "Acts 8:9-24 (Simon Magus tries to buy the Spirit's power)",
      "Galatians 5:19-21 (sorcery among the works of the flesh)",
      "Matthew 6:7 (do not heap up empty phrases like the pagans)",
    ],
    prompt: "Where do you see spiritual language used as a guarantee of control?",
  },
  {
    kicker: "Chapter 19",
    reflectionId: 16,
    title: "Spiritual Warfare and Deliverance",
    summary:
      "The book confronts the reality of the demonic and the church's authority in Christ, charting a course between the denial that treats evil as mere metaphor and the obsession that sees a demon behind every struggle or turns deliverance into technique.",
    didactic: [
      "When the disciples return delighted by the submission of spirits, Jesus gives them a deeper reason for joy. Their names are written in heaven (Luke 10:17–20). A testimony that leaves the room afraid of the speaker’s power has lost sight of that joy.",
      "Paul’s armor is worn by a community. Truth, righteousness, peace, faith and prayer have very ordinary applications when a frightened person asks for help (Ephesians 6:10–18). Listen carefully, respect their consent, involve trustworthy help and refuse to turn their distress into a public demonstration.",
      "Ask which command belongs to whom. Jesus commissioned particular messengers in Luke 10. James 4:7–8 calls his readers to submit to God and resist the devil. Neither passage licenses us to diagnose every affliction or to discourage appropriate medical care.",
    ],
    answers: {
      possible: "Jesus sent disciples who reported that demons submitted to them in his name. Christians disagree over how far that particular commission extends today (Luke 10:1–3, 17–20).",
      promised: "James assures believers that the devil will flee as they resist him in submission to God. He gives no timetable for the end of a particular struggle (James 4:7–8).",
      permitted: "We may ask our Father for deliverance from evil and pray with a frightened friend even when the cause of their distress remains unclear (Matthew 6:13 and Ephesians 6:18).",
      prescribed: "Stand firm with truth, righteousness, faith and prayer for the whole church. Paul includes readiness to carry the gospel of peace among our defenses (Ephesians 6:10–18).",
      prohibited: "Paul forbids nurturing anger that gives the devil a foothold. Treating a fellow believer as the enemy also misidentifies the battle he describes (Ephesians 4:26–27 and 6:12).",
      purpose: "Christ rescues people from the dominion of darkness and brings them into his kingdom. The freedom he gives includes forgiveness of sins (Colossians 1:13–14).",
    },
    questions: [
      "What authority does the believer actually have over evil powers, and from where does it come?",
      "How do Scripture's accounts of deliverance differ from spiritual mapping, formulas, and sensational deliverance ministry?",
      "How should the church discern between the demonic, the bodily, and the sinful without collapsing them?",
    ],
    interactions: [
      "A spiritual-armor study mapping Ephesians 6 onto everyday faithfulness.",
      "A pastoral checklist for sober, accountable care in cases of suspected oppression.",
    ],
    passages: [
      "Ephesians 6:10-18 (the whole armor of God)",
      "Luke 10:17-20 (rejoice that your names are written in heaven)",
      "Mark 9:14-29 (a deliverance that comes only by prayer)",
      "Acts 19:13-16 (the sons of Sceva and borrowed authority)",
    ],
    prompt: "Where are you tempted either to ignore spiritual evil or to become preoccupied with it?",
  },
  {
    kicker: "Chapter 20",
    reflectionId: 17,
    title: "A Rule of Discernment",
    tool: "discernment",
    summary:
      "The constructive close offers a portable rule for evaluating practices by Christ, Scripture, church accountability, love, humility, and fruit.",
    didactic: [
      "First describe what happened, then name the source you suspect, the meaning you infer and the action you propose. What authority do you have to bind anyone else to that conclusion? In Acts 21:10–14 Agabus foretells imprisonment, Paul’s friends plead with him to stay away and Paul prepares to go. Read verse 4 and Acts 20:22–24 before deciding how to explain their disagreement.",
      "Ask the teacher to explain how the practice works. What part belongs to ordinary action, what depends on God’s free response, and what supposedly happens automatically? Ask how they explain a failure before trusting a success story.",
    ],
    answers: {
      possible: "A prediction can come true while its speaker leads people away from God. Even a striking success leaves the teacher’s allegiance open to examination (Deuteronomy 13:1–4).",
      promised: "God promises wisdom to those who ask in faith amid trials. We can seek his help while acknowledging what we still need to learn (James 1:2–6).",
      permitted: "You may question a respected teacher. The Bereans welcomed Paul’s message and examined the Scriptures daily to see whether his claims held up (Acts 17:10–12).",
      prescribed: "Test what you hear, hold fast to what is good and turn away from evil. Invite others in the congregation to weigh the claim (1 Thessalonians 5:19–22 and 1 Corinthians 14:29).",
      prohibited: "Refuse teaching that denies Jesus Christ came in the flesh. Even extraordinary gifts cannot compensate for a lack of love (1 John 4:1–3 and 1 Corinthians 13:1–3).",
      purpose: "Discernment helps love grow wiser. Paul prays that believers will recognize what matters and bear the fruit of righteousness through Jesus Christ (Philippians 1:9–11).",
    },
    questions: [
      "Does this practice confess Jesus as Lord in substance, not merely vocabulary?",
      "Does it deepen repentance, faith, love, and obedience?",
      "Can it be practiced openly with wise pastoral accountability?",
    ],
    interactions: [
      "Use the rubric below to name the evidence for each judgment. Save your reasons or export them for a conversation.",
      "Try changing a single answer about love or accountability. Discuss why it changes the advice.",
    ],
    passages: [
      "1 Thessalonians 5:19-22 (test everything, hold to the good)",
      "1 John 4:1-6 (test the spirits)",
      "1 Corinthians 12:1-3 (no one says Jesus is Lord except by the Spirit)",
      "Matthew 7:15-20 (you will know them by their fruit)",
    ],
    prompt: "Which discernment criterion do you most need to strengthen?",
  },
  {
    kicker: "Appendices",
    tool: "comparison",
    reflectionId: 18,
    title: "Tools for study and conversation",
    summary:
      "Compare the six questions across the book. Try beginning with what God promises in prayer, then look at what a grieving believer can still count on.",
    didactic: [
      "Choose one question above and follow it across the book. Compare the different grounds for two answers. Is one a command addressed to a church and the other an inference from a single event? Read the surrounding passages before deciding how far the comparison holds.",
    ],
    questions: [
      "Which passages should readers study before forming conclusions?",
      "What historical categories need careful, charitable definition?",
      "How can small groups discuss controversial practices without fear or sensationalism?",
    ],
    interactions: [
      "Printable worksheets for group discussion and personal review.",
      "A searchable Scripture and topic index.",
    ],
    passages: [
      "Acts 17:10-12 (the Bereans examine the Scriptures daily)",
      "2 Timothy 3:14-17 (all Scripture profitable for training)",
      "Nehemiah 8:1-8 (reading and explaining the Word to the people)",
    ],
    prompt: "What appendix would most help you continue the study faithfully?",
  },
];

const chapterButtons = [...document.querySelectorAll(".chapter-link")];
const kicker = document.querySelector("#chapter-kicker");
const title = document.querySelector("#chapter-title");
const summary = document.querySelector("#chapter-summary");
const passages = document.querySelector("#chapter-passages");
const didactic = document.querySelector("#chapter-didactic");
const questions = document.querySelector("#chapter-questions");
const interactions = document.querySelector("#chapter-interactions");
const prompt = document.querySelector("#reflection-prompt");
const reflectionInput = document.querySelector("#reflection-input");
const saveButton = document.querySelector("#save-reflection");
const saveStatus = document.querySelector("#save-status");
const previousButton = document.querySelector("#previous-chapter");
const nextButton = document.querySelector("#next-chapter");
const tocCurrent = document.querySelector("#toc-current");
const tocDetails = document.querySelector(".toc-details");

let currentChapter = 0;

function renderList(element, items) {
  element.replaceChildren(
    ...items.map((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      return li;
    }),
  );
}

const study = document.querySelector("#study");
const studyPairs = document.querySelector("#study-pairs");
const comparison = document.querySelector("#comparison");
const questionPicker = document.querySelector("#question-picker");

function renderPairs(element, entries) {
  element.replaceChildren(...entries.flatMap(([label, answer]) => {
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = answer;
    return [term, detail];
  }));
}

function renderComparison() {
  document.querySelector("#comparison-question").textContent =
    centralQuestions.find(({ key }) => key === questionPicker.value).question;
  const topics = chapters.filter((chapter) => chapter.answers);
  renderPairs(
    document.querySelector("#comparison-pairs"),
    topics.map((topic) => [
      `${topic.kicker} · ${topic.title}`,
      topic.answers[questionPicker.value],
    ]),
  );
}

for (const { key, question } of centralQuestions) {
  const option = document.createElement("option");
  option.value = key;
  option.textContent = key === "purpose" ? "Redemptive purpose" : question;
  questionPicker.append(option);
}
questionPicker.value = centralQuestions[0].key;
questionPicker.addEventListener("change", renderComparison);

function renderStudy(chapter) {
  const comparing = chapter.tool === "comparison";
  comparison.hidden = !comparing;
  study.hidden = comparing;
  if (comparing) {
    renderComparison();
    return;
  }
  renderPairs(
    studyPairs,
    centralQuestions.map(({ key, question, guide }) => [
      question,
      chapter.tool === "introduction" ? guide : chapter.answers[key],
    ]),
  );
}

function storageKey(index) {
  return `theurgia-reflection-${chapters[index].reflectionId ?? index}`;
}

function renderChapter(index, moveFocus = true) {
  const chapter = chapters[index];
  currentChapter = index;

  kicker.textContent = chapter.kicker;
  title.textContent = chapter.title;
  summary.textContent = chapter.summary;
  renderList(passages, chapter.passages);
  renderStudy(chapter);
  renderList(didactic, chapter.didactic);
  renderList(questions, chapter.questions);
  renderList(interactions, chapter.interactions);
  prompt.textContent = chapter.prompt;
  reflectionInput.value = localStorage.getItem(storageKey(index)) || "";
  saveStatus.textContent = "";
  tocCurrent.textContent = `${chapter.kicker}: ${chapter.title}`;

  previousButton.disabled = index === 0;
  nextButton.disabled = index === chapters.length - 1;

  chapterButtons.forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.chapter) === index);
  });

  syncDiscernment(chapter);
  if (moveFocus) {
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: "start", behavior: "instant" });
  }
}

chapterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 980px)").matches) {
      tocDetails.open = false;
    }
    renderChapter(Number(button.dataset.chapter));
  });
});

previousButton.addEventListener("click", () => renderChapter(Math.max(0, currentChapter - 1)));
nextButton.addEventListener("click", () =>
  renderChapter(Math.min(chapters.length - 1, currentChapter + 1)),
);

saveButton.addEventListener("click", () => {
  localStorage.setItem(storageKey(currentChapter), reflectionInput.value);
  saveStatus.textContent = "Saved in this browser.";
});

// --- Discernment rubric (Chapter 20) ---

const discernmentTool = document.querySelector("#discernment-tool");
const discernmentPractice = document.querySelector("#discernment-practice");
const discernmentCriteriaEl = document.querySelector("#discernment-criteria");
const discernmentResult = document.querySelector("#discernment-result");
const discernmentNotes = document.querySelector("#discernment-notes");
const discernmentStatus = document.querySelector("#discernment-status");
const discernmentSave = document.querySelector("#discernment-save");
const discernmentExport = document.querySelector("#discernment-export");
const discernmentReset = document.querySelector("#discernment-reset");

const discernmentCriteria = [
  {
    id: "christ",
    label: "Christ",
    question: "Does it confess Jesus as Lord in substance, not merely vocabulary?",
    gating: true,
  },
  {
    id: "scripture",
    label: "Scripture",
    question: "Is it shaped and governed by the Word of God?",
    gating: true,
  },
  {
    id: "accountability",
    label: "Accountability",
    question: "Can it be practiced openly under wise pastoral accountability?",
  },
  {
    id: "love",
    label: "Love",
    question: "Does it deepen love for God and neighbor?",
    gating: true,
  },
  {
    id: "humility",
    label: "Humility",
    question: "Does it foster humble dependence on God? Look for any claim that words or thoughts guarantee an outcome.",
  },
  {
    id: "fruit",
    label: "Fruit",
    question: "Does it bear the fruit of repentance, faith, and obedience?",
  },
];

const ratingOptions = [
  { value: 0, label: "No" },
  { value: 1, label: "Partly" },
  { value: 2, label: "Yes" },
  { value: 3, label: "Unsure" },
];

const recommendationLabels = {
  receive: "Receive",
  revise: "Revise",
  pause: "Pause",
  uncertain: "Insufficient evidence",
  reject: "Reject",
};

const discernmentStorageKey = "theurgia-discernment";
// Keep the original saved values for No, Partly and Yes. These are choices, not points.
const NO = 0, PARTLY = 1, YES = 2, UNSURE = 3;

function buildCriteria() {
  discernmentCriteria.forEach((criterion) => {
    const fieldset = document.createElement("fieldset");
    fieldset.className = "criterion";

    const legend = document.createElement("legend");
    legend.textContent = criterion.label;
    fieldset.append(legend);

    const questionEl = document.createElement("p");
    questionEl.className = "criterion-q";
    questionEl.textContent = criterion.question;
    fieldset.append(questionEl);

    const ratings = document.createElement("div");
    ratings.className = "ratings";
    ratingOptions.forEach((option) => {
      const id = `${criterion.id}-${option.value}`;
      const input = document.createElement("input");
      input.type = "radio";
      input.name = criterion.id;
      input.id = id;
      input.value = String(option.value);
      input.addEventListener("change", computeAndRender);

      const label = document.createElement("label");
      label.setAttribute("for", id);
      label.textContent = option.label;

      ratings.append(input, label);
    });
    fieldset.append(ratings);
    discernmentCriteriaEl.append(fieldset);
  });
}

function getScores() {
  return discernmentCriteria.map((criterion) => {
    const checked = discernmentCriteriaEl.querySelector(
      `input[name="${criterion.id}"]:checked`,
    );
    return checked ? Number(checked.value) : null;
  });
}

function computeRecommendation(scores) {
  const concerns = (rating, gatesOnly = false) =>
    discernmentCriteria
      .filter((criterion, i) => scores[i] === rating && (!gatesOnly || criterion.gating))
      .map((criterion) => criterion.label)
      .join(", ");

  const failed = concerns(NO, true);
  if (failed) {
    return {
      state: "reject",
      reason: `Your answer rules out this practice as described (${failed}). Even extraordinary gifts cannot make up for a lack of love (1 Corinthians 13:1–3).`,
    };
  }
  const answered = scores.filter((score) => score !== null).length;
  if (answered < discernmentCriteria.length) return { state: "incomplete", answered };

  const unknown = concerns(UNSURE);
  if (unknown) {
    return {
      state: "uncertain",
      reason: `You still need evidence (${unknown}). Set the practice aside while you check the claims with someone you trust.`,
    };
  }
  const concern = [concerns(PARTLY, true), concerns(NO)].filter(Boolean).join(", ");
  if (concern) {
    return {
      state: "pause",
      reason: `These concerns need attention before proceeding (${concern}). Discuss them with someone free to question the practice.`,
    };
  }
  const partial = concerns(PARTLY);
  if (partial) {
    return {
      state: "revise",
      reason: `Consider what needs to change (${partial}). Test the revised practice with your church.`,
    };
  }
  if (scores.every((answer) => answer === YES)) {
    return {
      state: "receive",
      reason: "Your answers support receiving this practice. Keep testing its claims and watching its fruit together.",
    };
  }
  return { state: "uncertain", reason: "Check each answer before proceeding." };
}

function computeAndRender() {
  const result = computeRecommendation(getScores());
  discernmentResult.dataset.state = result.state;
  discernmentStatus.textContent = "";

  if (result.state === "incomplete") {
    discernmentResult.textContent = `Answer each question for a recommendation (${result.answered} of ${discernmentCriteria.length} done).`;
    return;
  }

  discernmentResult.textContent = `${recommendationLabels[result.state]}. ${result.reason}`;
}

function saveDiscernment() {
  const data = {
    practice: discernmentPractice.value,
    notes: discernmentNotes.value,
    scores: getScores(),
  };
  localStorage.setItem(discernmentStorageKey, JSON.stringify(data));
  discernmentStatus.textContent = "Saved in this browser.";
}

function loadDiscernment() {
  const raw = localStorage.getItem(discernmentStorageKey);
  if (!raw) return;

  let data;
  try {
    data = JSON.parse(raw);
  } catch (error) {
    return;
  }

  if (!data || !Array.isArray(data.scores)) return;
  discernmentPractice.value = data.practice || "";
  discernmentNotes.value = data.notes || "";
  data.scores.forEach((score, index) => {
    if (!ratingOptions.some((option) => option.value === score)) return;
    const criterion = discernmentCriteria[index];
    if (!criterion) return;
    const input = discernmentCriteriaEl.querySelector(
      `input[name="${criterion.id}"][value="${score}"]`,
    );
    if (input) input.checked = true;
  });
}

function exportDiscernment() {
  const scores = getScores();
  const result = computeRecommendation(scores);
  const recommendation =
    result.state === "incomplete"
      ? "Recommendation: (finish the questions)"
      : `Recommendation: ${recommendationLabels[result.state]}`;

  const lines = [
    "Theurgia: Discernment rubric",
    `Date: ${new Date().toISOString().slice(0, 10)}`,
    `Practice: ${discernmentPractice.value || "(unnamed)"}`,
    "",
    "Criteria:",
    ...discernmentCriteria.map((criterion, index) => {
      const score = scores[index];
      const rating = score === null ? "unanswered" : ratingOptions[score].label;
      return `- ${criterion.label}: ${rating}`;
    }),
    "",
    recommendation,
    result.reason || "",
    "",
    "Notes:",
    discernmentNotes.value || "(none)",
    "",
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const slug =
    (discernmentPractice.value || "practice")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "practice";
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `discernment-${slug}.txt`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
  discernmentStatus.textContent = "Exported a text file.";
}

function resetDiscernment() {
  discernmentPractice.value = "";
  discernmentNotes.value = "";
  discernmentCriteriaEl
    .querySelectorAll("input[type='radio']")
    .forEach((input) => {
      input.checked = false;
    });
  localStorage.removeItem(discernmentStorageKey);
  computeAndRender();
  discernmentStatus.textContent = "Cleared.";
}

function syncDiscernment(chapter) {
  const active = chapter.tool === "discernment";
  discernmentTool.hidden = !active;
  if (active) {
    computeAndRender();
  }
}

buildCriteria();
loadDiscernment();
discernmentPractice.addEventListener("input", () => {
  discernmentStatus.textContent = "";
});
discernmentNotes.addEventListener("input", () => {
  discernmentStatus.textContent = "";
});
discernmentSave.addEventListener("click", saveDiscernment);
discernmentExport.addEventListener("click", exportDiscernment);
discernmentReset.addEventListener("click", resetDiscernment);

renderChapter(currentChapter, false);
