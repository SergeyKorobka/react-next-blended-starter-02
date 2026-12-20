import { Clock, MapPin, Ticket } from "lucide-react";
import styles from "./MeetupDetails.module.css";

// Статична розмітка деталей мітапу. Для онлайн-мітапу замість MapPin — іконка Link
// з lucide-react (import { Link as LinkIcon }) і текст «Онлайн-трансляція».
// Під тегами: <RegistrationForm /> (додаткова задача) або, якщо місць немає,
// <p className={styles.soldOut}>Місць немає</p>.
export function MeetupDetails() {
  return (
    <article>
      <img className={styles.cover} src="/images/covers/m-02.webp" alt="" />
      <div className={styles.content}>
        <p className={styles.date}>11 бер. · 18:30</p>
        <h2 className={styles.title}>
          TypeScript без болю: типи, які допомагають
        </h2>
        <p className={styles.description}>
          Як описувати дані так, щоб редактор ловив помилки замість вас.
        </p>

        <ul className={styles.facts}>
          <li className={styles.fact}>
            <Clock size={16} aria-hidden />
            120 хв
          </li>
          <li className={styles.fact}>
            <MapPin size={16} aria-hidden />
            Київ, вул. Велика Васильківська, 72
          </li>
          <li className={styles.fact}>
            <Ticket size={16} aria-hidden />
            200 ₴ · місць: 12 з 60
          </li>
        </ul>

        <div className={styles.speaker}>
          <img
            className={styles.avatar}
            src="/images/avatars/andrii-melnyk.webp"
            alt=""
            width={56}
            height={56}
          />
          <div>
            <p className={styles.speakerName}>Андрій Мельник</p>
            <p className={styles.speakerRole}>Frontend Lead</p>
          </div>
        </div>

        <ul className={styles.tags}>
          <li className={styles.tag}>#typescript</li>
        </ul>
      </div>
    </article>
  );
}
