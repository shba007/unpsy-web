# Creating and Organising Designs in Figma

A reusable rule for building a Figma file that stays organised: design first, tokens in one place, components layered by Atomic Design, and screens composed only from those components.

> **How to Apply This Rule (Required)**
>
> - **Design before code.** Make or change the design in Figma, get explicit approval, then implement. Never update the code first and copy it back into Figma.
> - **Ask before product or design choices** (theme, navigation, accent, content, removing features). Show the options visually; do not assume.
> - **Study the references first.** If the file has an inspiration or reference section, look at it before drawing anything.
> - **Reuse before creating.** Check existing variables, styles and components, and extend them rather than adding near-duplicates.

---

## 1. File Structure

| Page            | Holds                                                |
| :-------------- | :--------------------------------------------------- |
| `Design System` | Foundations, atoms, molecules, organisms, templates  |
| `Desktop`       | Desktop screens and the reference section            |
| `Mobile`        | Mobile screens                                       |
| `Design Asset`  | Logos, illustrations, source images                  |
| `Archive`       | Superseded work, moved here instead of being deleted |

The `Design System` page holds exactly five **sections** (Figma sections, not frames), in one row, top edges aligned, 80 px apart, left to right:

| Section       | Holds                                                               |
| :------------ | :------------------------------------------------------------------ |
| `Foundations` | Token boards: color, typography, spacing and radius, icons          |
| `Atoms`       | Atom components and variant sets                                    |
| `Molecules`   | Molecule components                                                 |
| `Organisms`   | Organism components                                                 |
| `Templates`   | One layout per screen, built from labelled slots, with no real data |

- Every component and token board sits inside its section. Nothing is left loose on the page.
- The section name is the only level heading; do not repeat it as a text layer inside.
- Components sit directly in their section. Do not add a wrapper frame for the level, and never a frame with the same name as its section.
- Grow a section to fit its content, then shift the sections to its right to keep the gap.
- Pages (screens with real content) live on the `Desktop` and `Mobile` pages, never on `Design System`.

## 2. Tokens

All tokens are defined once and documented on the `Design System` page. Screens and components never carry raw values.

- **Variable collections, in layers:**
  - `1 · Primitives`: the raw palette (`neutral/900`, `teal/500`). Hide from pickers (no scopes) and from publishing.
  - `2 · Color (semantic)`: roles that alias primitives (`surface/tile`, `text/secondary`, `action/primary`, `status/error`). Components bind to these only.
  - `3 · Size`: `space/*`, `radius/*`, `control/*`, each scoped to where it applies.
- **Text styles:** `Display/*`, `Heading/*`, `Body/*`, `Label/*`. **Effect styles:** `Elevation/*`, `Blur/*`.
- **Naming:** `group/role`, named by purpose and never by appearance (`surface/raised`, not `dark-grey-2`).
- **Modes:** add a mode only for a theme the product ships.
- **Retiring tokens:** rename to `Legacy/...` while anything still uses them; delete once nothing does.
- **Keep the token board in step.** Every token added, renamed or changed is updated on the board in the same change, including its printed value.

## 3. Components (Atomic Design)

| Level    | Built from       | Examples                                          |
| :------- | :--------------- | :------------------------------------------------ |
| Atom     | Tokens           | Button, Chip, Badge, IconButton, Avatar, icons    |
| Molecule | Atoms            | Brand, NavPill, FilterTabs, Stat, AnswerRow       |
| Organism | Molecules, atoms | TopBar, ScaleCard, QuestionBlock                  |
| Template | Organisms, slots | Screen layout without real content                |
| Page     | Template         | Screen with real content, on `Desktop` / `Mobile` |

- A higher level uses **instances** of the level below. Never redraw or detach.
- Templates use `TemplateSlot` instances labelled with what fills them. When a screen's layout changes, change its template in the same go.
- States and styles are **variants** of one component set (`Button` with `Style=Primary`), not separate components.
- Name components in `PascalCase`, variant properties as `Property=Value`, icons as `Icon/name`.
- Name every layer by what it is. No `Frame 42` or `Rectangle 7`.

## 4. Layout

- Use auto layout everywhere; absolute position only for deliberate overlays such as a floating card.
- Size with **Hug** and **Fill**; use fixed sizes only for controls, images and page width.
- Take spacing, padding and radius from `space/*` and `radius/*`.
- A new frame has a white fill by default: clear it unless the fill is intentional.

## 5. Screens

- Name each screen with its plain name (`Dashboard`, `Response entry`), with no version prefix, and place them in a row, left to right, following the user's journey.
- Compose from components only. If a screen needs something new, add it to the right level first.
- Use real content from the project (names, counts, copy). Never invent data, and label unbuilt features as coming soon.
- For a redesign, move the old screen to `Archive` and give the new one the plain name.

## 6. Before Asking for Approval

1. Screenshot every new or changed screen and component set and fix clipping, overlap and placeholder text.
2. Check that fills, strokes and text use semantic variables and text styles.
3. Check that the token board matches the variables and styles.
4. Send the screens to the reviewer and state what is still missing. Wait for approval before writing code.