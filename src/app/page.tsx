"use client";

import { useState } from "react";
import styles from "./page.module.css";

import { products } from "@/data/products";
import { ProductList } from "@/components/ProductList/ProductList";
import { CategoryFilter } from "@/components/CategoryFilter/CategoryFilter";
import { NotFound } from "@/components/NotFound/NotFound";

export default function Home() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categories = Array.from(new Set(products.flatMap((p) => p.category)));

  const filteredProducts =
    selectedCategories.length === 0
      ? products
      : products.filter((p) =>
          selectedCategories.every((cat) => p.category.includes(cat))
        );

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <h1 className={styles.title}>Vinyl Records</h1>

        <CategoryFilter
          categories={categories}
          onSelectCategory={setSelectedCategories}
        />

        <div className={styles.resultsBar}>
          <p className={styles.resultsText}>
            {selectedCategories.length === 0
              ? "All Vinyls"
              : `Results for ${selectedCategories.join(", ")}`}
          </p>

          <p className={styles.resultsText}>
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <NotFound
            category={selectedCategories}
            onClearFilters={() => setSelectedCategories([])}
          />
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </div>
    </main>
  );
}
