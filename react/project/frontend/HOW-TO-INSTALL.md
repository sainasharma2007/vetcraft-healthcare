# VetCraft — batch 2: catalogue, product and description pages

Everything below lands under `react/project/frontend/`.

---

## 1. Extract

```powershell
Expand-Archive -Path "$env:USERPROFILE\Downloads\vetcraft-pages-react.zip" -DestinationPath "C:\Users\SAINA20\OneDrive\Desktop\Vetcraft-Healthcare\react\project\frontend" -Force
```

That drops all seven files into the right folders.

---

## 2. What changed

**New shared files**

| File | Why |
|---|---|
| `src/components/utilities/Icons.jsx` | The SVG icons, in one place |
| `src/components/utilities/ProductCard.jsx` | One product tile, used by the landing page **and** the catalogue, so they can't drift apart |
| `src/components/utilities/ScrollToTopButton.jsx` | The back-to-top arrow |

**Rewritten pages**

| File | Notes |
|---|---|
| `src/components/screens/IntroPage.jsx` | **Replace again.** It now imports the shared icons and card instead of defining its own. |
| `src/components/screens/Home.jsx` | Catalogue, fully restyled |
| `src/components/screens/ProductDetails.jsx` | Product page, fully restyled |
| `src/components/screens/Description.jsx` | Full-details page, fully restyled |

---

## 3. Don't forget `App.jsx`

If you haven't added the scroll button yet, `src/App.jsx` needs these two lines:

```jsx
import ScrollToTopButton from "./components/utilities/ScrollToTopButton";
```

and, just after `</Routes>`:

```jsx
<ScrollToTopButton />
```

---

## 4. `Home.jsx` — the manual patch is no longer needed

The four hand edits from batch 1 are already baked into this new `Home.jsx`.
If you already made them, they're simply overwritten. Nothing to do.

---

## 5. `Navbar.jsx` is now unused

All four pages use `SiteNav` instead. The old `src/components/utilities/Navbar.jsx`
is no longer imported anywhere — the search box now lives in the catalogue page,
where it belongs.

Leave it on disk for now. Delete it once you're happy everything works.

`SearchContext` is still used, so leave that alone.

---

## 6. Run it

```powershell
cd react\project\frontend
npm run dev
```

Walk the whole flow:

1. Landing page → **Explore our products**
2. **View range** on Veterinary Medicines → catalogue shows medicines only, URL reads `?category=Medicine`
3. Click a product → product page with pack sizes and "What it does"
4. **Full details** → every line of the description
5. **← Back** at each step
6. Scroll down anywhere → the red arrow appears bottom-right
7. F12 → Ctrl+Shift+M → iPhone SE → check all four pages

---

## What's new behaviourally

- **Error states are honest.** If the API is unreachable the catalogue says
  *"We couldn't reach the catalogue — this is a connection problem on our side,
  not an empty catalogue."* It no longer tells visitors you have no products.
- **Separate empty state.** "Nothing matches that" with a Clear filters button
  is now distinct from a failed request.
- **Category lives in the URL**, so `?category=Medicine` is shareable and the
  browser back button behaves.
- **Product page parses your descriptions.** Lines written as
  `Indications: …`, `Targeted Species: …`, `Dose: …`, `Presentation: …` are
  pulled out into an "At a glance" panel; the rest become "What it does"
  bullets. Nothing is invented — it only reorganises what's in MongoDB.
- **Species chips** are generated from the `Targeted Species:` line when present.
- **Related products** show three others from the same category.
- **Scroll saving is throttled** with `requestAnimationFrame` instead of firing
  on every scroll event.
