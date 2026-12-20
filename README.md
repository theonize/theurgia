# [Theurgia](https://theonize.github.io/theurgia)

What can a human being actually do? We imagine, choose, speak and make things.
We also pray for mountains to move. When Peter tells a man to walk and then
denies that his own power healed him, how do we take both claims seriously?

*Theurgia* examines the temptation to treat spiritual life as a technology.
Through his death and resurrection Christ brings us to the Father. The Spirit
works in us and through us for the good of others. What does that give us
grounds to ask for, to attempt, and to promise a suffering neighbor?

----

*Theurgia* brings the following topics to Scripture.

- the image of God, human agency and secondary causation
- music and formation
- the Christian mystical tradition
- relics, images, and memory
- the sacraments and the means of grace
- prophecy, speech, and the spiritual gifts
- prayer, manifestation, positive confession and fasting
- faith when the hoped-for deliverance never comes
- meditation and contemplative silence
- divine hiddenness and the dark night
- practices drawn from other faiths
- incantations, spiritual warfare, and deliverance

The title borrows an old word for divine action. Iamblichus understood
theurgy as ritual cooperation with the gods and denied that humans could
compel them ([Stanford Encyclopedia of Philosophy, §6.3](https://plato.stanford.edu/entries/Iamblichus/)).
This book asks who has made himself known and how we may approach him.
Its answer begins with God's work for us in Jesus Christ.

The book speaks from a Protestant, creedal standpoint, reading Scripture as its own
best interpreter while engaging the Catholic and Orthodox traditions charitably
on contested practices such as relics, the sacraments, and the mystical tradition.

## Six questions for every topic

1. **What is possible?** What does the passage say happened? Who acted, and what remains unexplained?
2. **What is promised?** Who gives the promise, to whom, on what terms and when? Does the text give us grounds to expect the same miracle again?
3. **What is permitted?** What freedom does the text allow? When applying an analogy, say where the resemblance ends.
4. **What is prescribed?** Who received the command? Ask what obedience requires of this congregation or reader today.
5. **What is prohibited?** Name the actual boundary. Distinguish a biblical prohibition from a prudent choice to abstain.
6. **What is the redemptive purpose for which God gave this capability?** Trace the good gift back to Christ and forward to a neighbor. For suffering or a forbidden practice, ask what Christ restores or protects. The question leaves the cause of a particular loss open.

Read a passage in context and try answering before consulting the chapter.
When the text leaves a question open, say so. In particular, distinguish a
promise of grace amid suffering from a promise to remove the suffering.
The appendix lets a study group compare one question across every topic.

For a new chapter, supply a Scripture-grounded answer for each key in
`centralQuestions` in the chapter’s `answers` object. Keep its `reflectionId`
stable so private notes stay with their topic. Include teaching notes,
discussion questions and a concrete example readers can test.

## Interactive book prototype

The static GitHub Pages reader includes the following features.

- a chapter-by-chapter outline for the book
- interactive navigation between chapters
- key Scripture passages, core questions, and proposed interactive elements
  per chapter
- a closing discernment rubric that identifies concerns and exports the result
- private browser-local reflection notes for each chapter.

Open `index.html` locally, or serve the repository root with any static web
server.

The rubric applies the book’s principles to a specific practice. A “No”
on Christ, Scripture or love rules it out as presented. Uncertainty calls
for more evidence. Only six clear affirmations support receiving a practice.
The tool is a conversation aid. It cannot certify divine approval.

Run `node --test tests/study.test.cjs` to check the chapter answers, appendix
and rubric without installing dependencies.

## Deployment

The repository includes a GitHub Actions workflow that deploys the static site
to GitHub Pages whenever changes are pushed to `main`. The workflow can also be
run manually from the Actions tab.
