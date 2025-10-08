import styles from "@/components/Header/Header.module.css";
import Image from "next/image";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        <Image
          src="/assets/logo.svg"
          alt="Vinyl Records Logo"
          width={40}
          height={40}
          priority
        />
      </div>

      <button className={styles.button}>Log in</button>
    </header>
  );
}
