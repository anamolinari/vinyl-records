"use client";

import { useState } from "react";
import styles from "./CategoryFilter.module.css";

interface CategoryFilterProps {
  categories: string[];
  onSelectCategory: (selected: string[]) => void;
}

export function CategoryFilter({
  categories,
  onSelectCategory,
}: CategoryFilterProps) {
  const [selected, setSelected] = useState<string[]>([]);

  function toggleCategory(category: string) {
    const newSelection = selected.includes(category)
      ? selected.filter((c) => c !== category)
      : [...selected, category];

    setSelected(newSelection);
    onSelectCategory(newSelection);
  }

  function clearAll() {
    setSelected([]);
    onSelectCategory([]);
  }

  return (
    <div className={styles.wrapper}>
      <button
        onClick={clearAll}
        className={`${styles.tag} ${
          selected.length === 0 ? styles.active : ""
        }`}
      >
        All
      </button>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => toggleCategory(cat)}
          className={`${styles.tag} ${
            selected.includes(cat) ? styles.active : ""
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
