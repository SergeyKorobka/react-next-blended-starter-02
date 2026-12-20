export type CategoryId =
  "frontend" | "backend" | "ai" | "devops" | "design" | "career";

export type Category = {
  id: CategoryId;
  name: string;
};

export type MeetupFormat = "online" | "offline";

export type Speaker = {
  name: string;
  role: string;
  avatar: string | null;
};

export type Meetup = {
  readonly id: string;
  title: string;
  description: string;
  category: CategoryId;
  format: MeetupFormat;
  city: string | null;
  address: string | null;
  link: string | null;
  date: string;
  time: string;
  durationMin: number;
  price: number;
  capacity: number;
  seatsLeft: number;
  speaker: Speaker;
  coverImage: string;
  tags: string[];
  createdAt: string;
};

export type CategoryFilterValue = CategoryId | "all";

export type SortOption = "date" | "price" | "-price";

// ---------- Заняття 02 ----------
// Тип для кожного з полів — у коментарях, формат відповіді — у README (розділ «API»).

// MeetupsQuery: search (рядок), category (CategoryFilterValue), sort (SortOption)
export type MeetupsQuery = unknown;

// MeetupsResponse: meetups (масив Meetup), page, perPage, totalItems, totalPages (числа)
export type MeetupsResponse = unknown;

// NewMeetup — дані для POST /meetups: Meetup без id, seatsLeft, coverImage, createdAt,
// а speaker — без avatar. Використайте Omit.
export type NewMeetup = unknown;

// Registration: id, meetupId, name, email (рядки), tickets (число), createdAt (рядок)
export type Registration = unknown;

// NewRegistration — name, email і tickets з Registration. Використайте Pick.
export type NewRegistration = unknown;

// RegistrationResponse: registration (Registration), seatsLeft (число)
export type RegistrationResponse = unknown;
