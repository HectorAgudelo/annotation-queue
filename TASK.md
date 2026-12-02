# Practice task: Filterable annotation queue

**Time limit: 75 minutes.** Start a timer before you read past this line.
No AI tools, no googling for solutions. MDN and react.dev docs are fine.

## What to build

Reviewers on an AI data-annotation platform work through a queue of labeling tasks.
Build the screen where they:

1. **See all tasks** in a list, each showing its title and status.
2. **Filter by status** with buttons: All, Pending, In progress, Done.
   The active filter must be clear on screen.
3. **Select a task** by clicking it. The selected row is highlighted, and a
   detail panel next to the list shows the task's title, status, data type,
   assignee ("Unassigned" when there is none) and description.
4. **Layout:** list and detail panel side by side on wide screens, stacked
   on screens narrower than 700px.

## What's already done

- `src/types.ts`: the types and the labels for the buttons.
- `src/data/tasks.ts`: mock data.
- Empty components in `src/components/` with their props typed. Each file's
  comment says what it must do.
- `src/App.css`: base styles.
- Tests in `src/App.test.tsx` and `src/utils/filterTasks.test.ts`.

## Your job

- Fill in `src/utils/filterTasks.ts` and every component.
- Decide the state in `src/App.tsx` and wire everything together.
- Add the CSS for the layout, the active filter and the selected row.
- Answer the questions in `DESIGN_NOTES.md`.

## Commands

```bash
npm install        # first time only
npm run dev        # see the app in the browser
npm test           # run the tests once
npm run test:watch # re-run the tests every time you save
```

All tests should pass when you're done (the bonus ones are skipped).

## Bonus (only if you finish early)

Add a **Mark as done** button in the detail panel. Turn on its test by
removing `.skip` from the bonus block at the bottom of `src/App.test.tsx`.
