import styles from "./NotFound.module.css";
import Image from "next/image";

interface NotFoundProps {
  category?: string[];
  onClearFilters: () => void;
}

export function NotFound({ category, onClearFilters }: NotFoundProps) {
  return (
    <div className={styles.wrapper}>
      <Image
        src="/assets/not-found.svg"
        alt="Not founds"
        width={104}
        height={104}
        className={styles.image}
      />
      <h2 className={styles.title}>No Vinyls Found</h2>

      <button className={styles.button} onClick={onClearFilters}>
        Clear Filters
      </button>
    </div>
  );
}
