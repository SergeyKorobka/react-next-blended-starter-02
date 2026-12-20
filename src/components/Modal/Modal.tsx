import { X } from "lucide-react";
import styles from "./Modal.module.css";

// Розмітка модального вікна. Вміст вікна передавайте через children.
export function Modal() {
  return (
    <div className={styles.backdrop}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label=""
      >
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Закрити"
        >
          <X size={20} aria-hidden />
        </button>
        {/* children */}
      </div>
    </div>
  );
}
