# Vinyl Records – Ana Molinari

## Overview
Technical case developed for the **Frontend Developer position**.  
This project simulates a vinyl record store with dynamic category filters, responsive layout and clean component structure using **Next.js** and **TypeScript**.

---

## Tech Stack
- **Next.js 15** with App Router  
- **TypeScript**  
- **CSS Modules** (mobile-first approach)  
- **React Hooks** for state management  
- **Storybook 9** for UI documentation  

---

## Features
- Multi-category filter with intersection logic (`every()`)  
- “Clear Filters” button resets both state and UI  
- “Not Found” component with contextual feedback  
- Responsive grid (`auto-fit, minmax()`)  
- Global Header and Footer  
- Clean, accessible, mobile-first design  

---

## Component Preview

| Component | Description | 
|------------|--------------|
| **ProductCard** | Displays album cover, name, price and categories 
| **CategoryFilter** | Dynamic filter with multi-selection 
| **NotFound** | Shown when no product matches selected categories 

---

## Storybook

The Storybook documents the main UI component:

- `ProductCard` → Default & MultipleCategories variants

### Run Storybook
```bash
npm run storybook

Open: http://localhost:6006
```
### Run the App
Install dependencies and start the development server:
```
npm install
npm run dev

Then open: http://localhost:3000
```

### Technical Decisions
- Mobile-first grid with automatic scaling from 1 to 3 columns
- State lifting: page-level control of category selection
- No UI libraries: pure CSS Modules and custom fonts
- Simplicity first: clean, maintainable code for real-world scaling

## Author
**Ana Molinari**  
[Portfolio](https://www.anamolinari.dev)  
[LinkedIn](https://www.linkedin.com/in/anahmolinari/)  

