import styles from "./RegistrationForm.module.css";

// Розмітка форми реєстрації (додаткова задача).
// Помилка поля: <p className="fieldError">…</p> під полем, у полі — aria-invalid.
// Помилка сервера: <p className="formError">…</p> над кнопкою.
export function RegistrationForm() {
  return (
    <form className={styles.form} noValidate>
      <h3 className={styles.title}>Реєстрація</h3>
      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="registration-name">
            Імʼя
          </label>
          <input
            id="registration-name"
            className="input"
            type="text"
            name="name"
            autoComplete="name"
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="registration-email">
            Email
          </label>
          <input
            id="registration-email"
            className="input"
            type="email"
            name="email"
            autoComplete="email"
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="registration-tickets">
            Квитки (до 5)
          </label>
          <input
            id="registration-tickets"
            className="input"
            type="number"
            name="tickets"
            min={1}
            max={5}
          />
        </div>
      </div>
      <button className="button buttonPrimary" type="submit">
        Зареєструватися
      </button>
    </form>
  );
}
