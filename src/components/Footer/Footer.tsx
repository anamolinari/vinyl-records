import style from "@/components/Footer/Footer.module.css";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={style.footer}>
      <p>Vinyl Records</p>
      <p>{currentYear}</p>
      <p>Ana Molinari</p>
    </footer>
  );
}
