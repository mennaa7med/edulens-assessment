# AI workflow reflection

> Please review and personalize this file before submitting. Keep it honest: the examples below are based on the prompts and decisions from this working session. Add or change anything that does not match how you actually worked.

## 1. Why did you use AI?

I used ChatGPT as a thinking partner to break the assessment brief into smaller requirements before building. I asked it to explain the product idea in plain language, identify the main parts of the page, and help me think through the user journey. I used AI assistance to scaffold the React components, TypeScript types, and styling, then reviewed how the pieces fit together.

I made the product decisions about keeping the experience to one page, using a fictional student, showing the old and new plans side by side, and making pin and skip actions visible. I also kept the recommendation logic local and deterministic because the brief explicitly allows mock data and does not require a real AI API or backend.

## 2. How did you use AI to think through the problem?

Here are examples of prompts from the planning conversation:

- **Understand the brief:** “قسملي الدنيا هو عاوز ايه بالظبط” — I used the response to turn the assessment into a list of page sections, technical requirements, and submission items.
- **Understand the product behavior:** “فهمني براجه هو عاوز ايه تاني” — I used the student example to understand that a life update should change the learning plan, not just update profile text.
- **Check an edge case:** I worked through the example where a student pins one learning step and changes interests. The important rule was to preserve the pinned step and reconsider the rest of the plan.

One implementation choice I kept deliberately simple was the recommendation engine. Rather than presenting it as real AI, I used transparent scenario-based rules with mock data. This is easier to review and is honest about what the prototype does. I also show a warning when pinned steps make the estimated plan exceed the available weekly hours instead of silently dropping the student's pinned choice.

**AI suggestion I changed or rejected:** I did not keep a specific rejected suggestion in my notes during this build, so I am not going to invent one. Before submitting, I will add a real example from my own implementation review: what AI suggested, what I changed, and why. For example, I can document a genuine decision about recommendation rules, state handling, or component structure if I actually made that change.

## 3. How will you go forward from here?

If this page connected to a backend and thousands of students used it, the first issues I would investigate are:

1. **Stale or conflicting updates:** two devices could update the same student's profile or plan. I would add versioning or optimistic concurrency so an older request cannot overwrite a newer plan.
2. **Recommendation latency and reliability:** plan generation could become slow if it depends on external services. I would keep the UI responsive, show clear loading and error states, and consider caching stable profile inputs or running recommendations asynchronously when needed.
3. **Trust and explainability:** students need to understand why a step was added, changed, or removed. I would make the backend return structured reasons and keep a plan history so students can review changes and undo or restore a previous plan.

I would also add automated tests for recommendation rules, pinned and skipped steps, and weekly-hour conflicts before expanding the feature.
