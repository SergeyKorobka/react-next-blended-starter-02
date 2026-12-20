import styles from "./CreateMeetupForm.module.css";

// Розмітка форми створення мітапу.
// Під кожним полем з помилкою: <p className="fieldError">…</p>, у самому полі — aria-invalid.
// Помилка сервера: <p className="formError">…</p> над кнопкою.
// Поле «Посилання на трансляцію» показується замість «Місто» й «Адреса», коли обрано «Онлайн».
export function CreateMeetupForm() {
  return (
    <form className={styles.form} noValidate>
      <h2 className={styles.title}>Новий мітап</h2>

      <div className="field">
        <label className="label" htmlFor="meetup-title">
          Назва
        </label>
        <input id="meetup-title" className="input" type="text" name="title" />
      </div>

      <div className="field">
        <label className="label" htmlFor="meetup-description">
          Опис
        </label>
        <textarea
          id="meetup-description"
          className="input"
          name="description"
        />
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="meetup-category">
            Категорія
          </label>
          <select id="meetup-category" className="input" name="category">
            <option value="">Оберіть категорію</option>
            <option value="frontend">Frontend</option>
          </select>
        </div>

        <fieldset className={styles.fieldset}>
          <legend className="label">Формат</legend>
          <div className={styles.radios}>
            <label className={styles.radio}>
              <input
                type="radio"
                value="offline"
                name="format"
                defaultChecked
              />
              Офлайн
            </label>
            <label className={styles.radio}>
              <input type="radio" value="online" name="format" />
              Онлайн
            </label>
          </div>
        </fieldset>
      </div>

      {/* Лише для офлайн-мітапу */}
      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="meetup-city">
            Місто
          </label>
          <input id="meetup-city" className="input" type="text" name="city" />
        </div>
        <div className="field">
          <label className="label" htmlFor="meetup-address">
            Адреса
          </label>
          <input
            id="meetup-address"
            className="input"
            type="text"
            name="address"
          />
        </div>
      </div>

      {/* Лише для онлайн-мітапу */}
      <div className="field">
        <label className="label" htmlFor="meetup-link">
          Посилання на трансляцію
        </label>
        <input
          id="meetup-link"
          className="input"
          type="url"
          placeholder="https://"
          name="link"
        />
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="meetup-date">
            Дата
          </label>
          <input id="meetup-date" className="input" type="date" name="date" />
        </div>
        <div className="field">
          <label className="label" htmlFor="meetup-time">
            Час
          </label>
          <input id="meetup-time" className="input" type="time" name="time" />
        </div>
        <div className="field">
          <label className="label" htmlFor="meetup-duration">
            Тривалість, хв
          </label>
          <input
            id="meetup-duration"
            className="input"
            type="number"
            name="durationMin"
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="meetup-price">
            Ціна, ₴ (0 — безкоштовно)
          </label>
          <input
            id="meetup-price"
            className="input"
            type="number"
            name="price"
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="meetup-capacity">
            Кількість місць
          </label>
          <input
            id="meetup-capacity"
            className="input"
            type="number"
            name="capacity"
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className="field">
          <label className="label" htmlFor="meetup-speaker-name">
            Спікер
          </label>
          <input
            id="meetup-speaker-name"
            className="input"
            type="text"
            name="speakerName"
          />
        </div>
        <div className="field">
          <label className="label" htmlFor="meetup-speaker-role">
            Роль спікера
          </label>
          <input
            id="meetup-speaker-role"
            className="input"
            type="text"
            name="speakerRole"
          />
        </div>
      </div>

      <button className="button buttonPrimary" type="submit">
        Створити мітап
      </button>
    </form>
  );
}
