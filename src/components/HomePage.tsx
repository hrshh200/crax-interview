import QACard from './QACard';
import { qaData } from '../data/qaData';
import '../styles/HomePage.css';

export default function HomePage() {
  return (
    <main className="home-page">
      <div className="home-container">
        <div className="home-header">
          <h1 className="home-title">Frequently Asked Questions</h1>
          <p className="home-description">
            Find answers to common questions about web development, React, and modern technologies.
          </p>
        </div>

        <div className="qa-grid">
          {qaData.map((qa) => (
            <QACard
              key={qa.id}
              question={qa.question}
              answer={qa.answer}
              category={qa.category}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
