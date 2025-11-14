import { HelpCircle } from 'lucide-react';
import '../styles/Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-content">
          <div className="header-logo">
            <HelpCircle className="header-logo-icon" />
            <h1 className="header-logo-text">Q&A Portal</h1>
          </div>
          <nav className="header-nav">
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
