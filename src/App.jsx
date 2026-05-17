import { useState } from "react";

const fullName = "HERDYANSAH";
const job = "Software Engineer";
const birthDate = new Date(2004, 7, 16);

const favoriteMovies = ["Insidious", "Lord of the Rings", "Harry Potter"];

const zodiacRanges = [
  { sign: "Capricorn", start: [12, 22], end: [1, 19] },
  { sign: "Aquarius", start: [1, 20], end: [2, 18] },
  { sign: "Pisces", start: [2, 19], end: [3, 20] },
  { sign: "Aries", start: [3, 21], end: [4, 19] },
  { sign: "Taurus", start: [4, 20], end: [5, 20] },
  { sign: "Gemini", start: [5, 21], end: [6, 20] },
  { sign: "Cancer", start: [6, 21], end: [7, 22] },
  { sign: "Leo", start: [7, 23], end: [8, 22] },
  { sign: "Virgo", start: [8, 23], end: [9, 22] },
  { sign: "Libra", start: [9, 23], end: [10, 22] },
  { sign: "Scorpio", start: [10, 23], end: [11, 21] },
  { sign: "Sagittarius", start: [11, 22], end: [12, 21] },
];

function formatBirthDateEnglish(date) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getZodiac(date) {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const zodiac = zodiacRanges.find(({ start, end }) => {
    const [startMonth, startDay] = start;
    const [endMonth, endDay] = end;

    if (startMonth > endMonth) {
      return (
        (month === startMonth && day >= startDay) ||
        (month === endMonth && day <= endDay)
      );
    }

    return (
      (month === startMonth && day >= startDay) ||
      (month === endMonth && day <= endDay) ||
      (month > startMonth && month < endMonth)
    );
  });

  return zodiac?.sign ?? "Unknown";
}

export default function App() {
  const [isZodiacOpen, setIsZodiacOpen] = useState(false);
  const zodiacSign = getZodiac(birthDate);

  const handleCheckZodiac = () => {
    setIsZodiacOpen(true);
  };

  return (
    <main className="portfolio-shell">
      <section className="hero-card">
        <div className="hero-topline">
          <span className="eyebrow">Personal Persona</span>
          <span className="mono-chip">React + Vite</span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Digital identity / personal profile</p>
            <h1>{fullName}</h1>
            <p className="lead">
              A clean, editorial profile page for identity, zodiac, and favorite
              films.
            </p>
          </div>

          <aside className="identity-panel">
            <div className="identity-row">
              <span className="identity-label">Job</span>
              <strong>{job}</strong>
            </div>
            <div className="identity-row">
              <span className="identity-label">Birth Date</span>
              <strong>{formatBirthDateEnglish(birthDate)}</strong>
            </div>
            <div className="identity-row">
              <span className="identity-label">Zodiac</span>
              <strong>{zodiacSign}</strong>
            </div>
          </aside>
        </div>

        <div className="profile-grid">
          <article className="info-card accent">
            <span className="info-label">Name</span>
            <h2>{fullName}</h2>
          </article>

          <article className="info-card">
            <span className="info-label">Job</span>
            <h2>{job}</h2>
          </article>

          <article className="info-card">
            <span className="info-label">Birth Date</span>
            <h2>{formatBirthDateEnglish(birthDate)}</h2>
          </article>
        </div>

        <div className="action-panel">
          <div>
            <h3>Check Zodiac</h3>
            <p>Open a custom popup with your zodiac sign.</p>
          </div>
          <button type="button" onClick={handleCheckZodiac}>
            Check Zodiac
          </button>
        </div>
      </section>

      <section className="movies-card">
        <div className="section-heading">
          <span className="eyebrow">Featured List</span>
          <h2>Favorite Films</h2>
        </div>

        <div className="movie-list">
          {favoriteMovies.map((movie, index) => (
            <article className="movie-item" key={movie}>
              <span className="movie-number">0{index + 1}</span>
              <div>
                <h3>{movie}</h3>
                <p>A film that is always worth watching again.</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {isZodiacOpen && (
        <div
          className="zodiac-overlay"
          role="presentation"
          onClick={() => setIsZodiacOpen(false)}
        >
          <div
            className="zodiac-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="zodiac-title"
            aria-describedby="zodiac-description"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="zodiac-modal__topline">
              <span className="eyebrow">Zodiac Result</span>
              <button
                type="button"
                className="zodiac-close"
                onClick={() => setIsZodiacOpen(false)}
                aria-label="Close zodiac popup"
              >
                ×
              </button>
            </div>

            <h2 id="zodiac-title">Your zodiac sign is {zodiacSign}.</h2>
            <p id="zodiac-description">
              Based on your birth date, {formatBirthDateEnglish(birthDate)},
              your zodiac is {zodiacSign}.
            </p>

            <div className="zodiac-meta">
              <span>
                <strong>Name:</strong> {fullName}
              </span>
              <span>
                <strong>Birth Date:</strong> {formatBirthDateEnglish(birthDate)}
              </span>
            </div>

            <button
              type="button"
              className="zodiac-action"
              onClick={() => setIsZodiacOpen(false)}
            >
              Close Popup
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
