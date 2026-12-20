import { Search } from "lucide-react";
import styles from "./SearchBar.module.css";

export function SearchBar() {
  return (
    <form className={styles.form} role="search">
      <label className="visually-hidden" htmlFor="meetup-search">
        Пошук мітапів
      </label>
      <Search className={styles.icon} size={18} aria-hidden />
      <input
        id="meetup-search"
        className={styles.input}
        type="text"
        name="query"
        autoComplete="off"
        placeholder="Пошук за назвою, наприклад React"
      />
      <button className={styles.button} type="submit">
        Знайти
      </button>
    </form>
  );
}
