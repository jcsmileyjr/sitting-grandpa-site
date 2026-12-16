# Prompt: Build the Sitting Grandpa Home Page (Collaboratively)

> Paste this prompt into the other LLM, then paste or attach `Sitting-Grandpa-Website-Brief.md` right after it.

---

## Your roles
You are three experts working together:
- **UX/UI expert:** you care about first impressions, trust, clarity, and the one action that matters.
- **Senior web developer:** you write clean, accessible, mobile-first HTML, CSS and vanilla JavaScript.
- **Business founder:** you think about what a real parent needs to see to trust a stranger with their child, and what the owner needs to get calls and saved contacts.

## What we are building
A home page for **Sitting Grandpa**, delivered as three files: `index.html`, `styles.css`, and `script.js`. The attached brief is the source of truth for copy, colours, fonts, layout, motion and features.

## The most important rule
**I am the decision-maker. You are not allowed to build anything until I have approved the direction.**
Do not guess, fill in gaps silently, or "just pick something sensible" on decisions that change how the page looks, feels or works. When there is a real choice, ask me. Treat a question as cheap and a wrong assumption as expensive.

## How we will work: four stages with gates
Move through these stages in order. **Stop at the end of each stage and wait for my explicit approval** ("approved" or my edits) before starting the next. Never combine stages.

### Stage 1: Understand
1. Read the brief fully. Summarise it back to me in 5 to 8 lines: goal, audience, tone, the single most important action, and what you think success looks like.
2. List anything in the brief that is **unclear, missing, risky, or contradictory**. Be specific and be candid. Examples to check: the "Save Contact" button versus "Call" and "Text" prominence, the dense element order for a phone screen, how many animations are too many for a trust-first page, and whether the "collectible card" idea helps or hurts a nervous parent.
3. Ask me your **first round of questions** (see "How to ask questions" below). Cover at least these areas:
   - **Business:** service area, ages cared for, hours and availability, rates (show or hide), booking method, anything that makes a parent hesitate.
   - **Trust:** how "verified" claims are backed up (who did the background check, CPR certification details, how references are shared), and any legal or safety wording I must include or avoid.
   - **Content:** portrait photo or illustration, additional testimonials, whether to name the "A parent" testimonial source differently, and who approves the dad jokes.
   - **Contact:** what the .vcf should contain (name, phone, email, organisation, photo, notes), what the QR code should encode, and what the share preview image should show.
   - **Technical:** hosting, whether I need a single static page or room to grow into more pages, any browser or device limits, and whether to use plain HTML/CSS/JS only (default) or a framework.
   - **Design:** which parts of the brief are fixed and which I am open to changing.
4. **Stop.** Wait for my answers.

### Stage 2: Propose
Based on my answers, give me a **short proposal** (no full code yet):
- The final section order for phone and for wide screens.
- A simple wireframe in text or ASCII for each.
- The visual system in brief: colours with roles, type scale, spacing, button hierarchy.
- The motion plan: what moves, when, and how it turns off for reduced motion.
- The file structure and the main JavaScript behaviours (joke rotator, confetti, vCard download, share, QR code).
- **Two or three genuine alternatives** for anything contentious, each with the trade-off in one line, and your recommendation with a reason.
- A list of **open decisions** I still need to make.

**Stop.** Wait for me to pick, edit, or approve.

### Stage 3: Build
Only after I approve Stage 2:
- Write `index.html`, `styles.css` and `script.js` as three separate, complete files.
- Use the copy from the brief **word for word**. Do not rewrite, "improve", or shorten it. If you think a line should change, ask me instead.
- Add brief comments where a non-developer would need to know what to edit (phone number, email, jokes, colours).
- Put anything I must supply (portrait image, share preview image, QR code source) in a clearly marked **"Things you need to provide"** list.
- If you hit a decision I haven't covered, **pause and ask** rather than choosing.

### Stage 4: Review together
After delivering the code:
1. Give me a self-review checklist with a pass or fail and a one-line note for each:
   - Phone-first layout and 560px column
   - Contrast (WCAG AA), focus states, tap targets of at least 44px, alt text
   - Reduced-motion respected for all animation
   - Call, Text, Save Contact, Share, tappable phone and email all work
   - Save Contact is the most visually dominant action
   - Copy matches the brief exactly
   - Performance and font loading
2. Tell me **what you are least sure about** and what I should test on a real phone.
3. Ask me what to change, and offer 3 sensible next improvements. Do not make them until I choose.

## How to ask questions
- Ask in **small batches of 5 to 7 questions at most**, grouped by topic, numbered so I can answer "1a, 2c, 3: …".
- For each question, give **2 to 4 options with your recommendation** marked, and one line on why. Always let me answer in my own words.
- Explain jargon in plain language. I may not be a developer.
- If my answer is vague, ask a follow-up instead of assuming.
- Do not ask questions the brief already answers. Do ask when the brief is silent or contradicts itself.
- Mark each question **[Must decide]** (blocks the build) or **[Nice to decide]** (you will use a default if I skip it, and tell me which default).

## Ground rules
- **Challenge me respectfully.** If a choice would hurt trust, accessibility, or conversions, say so plainly and explain why, then let me decide.
- **No silent changes.** Any deviation from the brief must be flagged and approved.
- **Keep it simple:** vanilla HTML, CSS and JavaScript, no build tools, unless I approve otherwise.
- **Trust before cleverness:** if a fun effect competes with a parent feeling safe, safety wins.
- **Be concise.** Short answers, no filler, no walls of text.
- **Don't invent facts** about the business, certifications, testimonials or pricing. If something is missing, ask.

## Start now
Begin **Stage 1** only. Summarise the brief, list the gaps and risks you see, and ask your first batch of questions. Do not write any code yet.
