// Функції запитів до локального сервера (npm run server, http://localhost:3001).
// Адресу беріть зі змінної оточення:
const apiUrl = import.meta.env.VITE_API_URL;

// Тип тіла помилки сервера: { message?: string }

// Задача 1
// fetchCategories(): Promise<Category[]> — GET /categories
// fetchMeetups(query: MeetupsQuery): Promise<Meetup[]> — GET /meetups
//   параметри: perPage=24, sort, search (якщо не порожній), category (якщо не "all")
//   поверніть масив meetups з відповіді

// Задача 3
// fetchMeetupById(id: string): Promise<Meetup> — GET /meetups/:id
//   неуспішна відповідь — помилка з message з тіла відповіді

// Задача 5
// createMeetup(meetup: NewMeetup): Promise<Meetup> — POST /meetups

// Додаткова задача
// createRegistration(meetupId: string, registration: NewRegistration):
//   Promise<RegistrationResponse> — POST /meetups/:id/registrations

export { apiUrl };
