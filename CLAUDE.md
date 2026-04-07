# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start          # dev server at http://localhost:4200 (auto-reload)
npm run build      # production build → dist/signup-flow/
npm run watch      # dev build with watch mode
npm test           # unit tests via Karma
ng serve --open    # dev server + open browser
```

No linter is configured. Formatting is handled by Prettier (`.prettierrc`).

## Architecture

This is an **Angular 21 standalone-component app** (no NgModules). There is no routing — `app.routes.ts` is empty and `AppComponent` renders `SignupComponent` directly.

### Key files

| File | Role |
|---|---|
| `src/app/app.config.ts` | Root providers: router, i18n (`en_US`), HTTP client, and NG-ZORRO icon tree-shaking via `provideNzIcons` |
| `src/app/app.ts` + `app.html` + `app.scss` | Shell: renders the animated cloud layer, Ebolt header, and `<app-signup>` |
| `src/app/signup/signup.component.*` | The entire sign-in card UI and form logic |

### Animated background

Six SVG clouds live in `app.html`. Each cloud uses:
- An organic bezier-curve `<path>` (not ellipses)
- An SVG `feGaussianBlur` filter for soft edges
- A radial gradient fill (white → `#daedf7`) for depth
- A shadow layer (`opacity ~0.18`, offset down, same filter)

Cloud animation classes (`.c1`–`.c6`) are defined in `src/styles.scss` with `drift` keyframe speeds from 38s–75s.

### NG-ZORRO usage

Icons must be registered in `app.config.ts` via `provideNzIcons([...])`. Import icons from **`@ant-design/icons-angular/icons`** using the `Outline` suffix (e.g. `MailOutline`, not `MailOutlined` or `MailOutline` from `@ant-design/icons-svg` — those have incompatible types).

Global NG-ZORRO overrides (input glass effect, dark primary button, dashed divider) are in `src/styles.scss`. Component-scoped card/form styles are in `signup.component.scss`.

### Form validation

`SignupComponent` uses Angular `ReactiveFormsModule`. Validation errors display via NG-ZORRO's `[nzValidateStatus]="form.controls['field']"` pattern — errors only show after a field is touched or after a failed submit (which calls `markAsDirty()` on all controls).

### Google Drive note

This project lives inside Google Drive. Running `npm install` will sync `node_modules` (~200 MB) to Drive. Consider adding `node_modules/` and `dist/` to Google Drive's ignore list.
