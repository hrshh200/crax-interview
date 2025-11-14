import { MessageSquare, CheckCircle2 } from 'lucide-react';
import '../styles/QACard.css';

interface QACardProps {
  question: string;
  answer: string;
  category: string;
}

export default function QACard({ question, answer, category }: QACardProps) {
  return (
    <div className="qa-card">
      <div className="qa-header">
        <span className="qa-category">{category}</span>
      </div>

      <div className="qa-question-section">
        <div className="qa-question-wrapper">
          <MessageSquare className="qa-question-icon" />
          <h2 className="qa-question">{question}</h2>
        </div>
      </div>

      <div className="qa-answer-wrapper">
        <CheckCircle2 className="qa-answer-icon" />
        <p className="qa-answer">{answer}</p>
      </div>
    </div>
  );
}
