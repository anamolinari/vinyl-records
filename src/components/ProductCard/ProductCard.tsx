import Image from "next/image";
import styles from "./ProductCard.module.css";
import { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <div className={styles.namePrice}>
          <div>
            <h3 className={styles.name}>{product.name}</h3>
            <p className={styles.description}>{product.description}</p>
          </div>
          <p className={styles.price}>€{product.price}</p>
        </div>

        <div className={styles.imageContainer}>
          <Image
            src={product.image}
            alt={product.name}
            width={132}
            height={120}
            className={styles.image}
          />
        </div>

        <div className={styles.categories}>
          {product.category.map((cat) => (
            <span key={cat} className={styles.categoryTag}>
              {cat}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
