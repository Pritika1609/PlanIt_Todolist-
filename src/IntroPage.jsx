
import React from 'react';
import './IntroPage.css';

function IntroPage({ onStart }) {
  return (
    <div className="intro-container">
      <div className="intro-card">
        <h1 className="intro-title">📝 PlanIt</h1>
        <p className="intro-description">
          Organize your day. Track your tasks. Get things done effortlessly with PlanIt.
        </p>
        <button className="intro-button" onClick={onStart}>
          Let’s Get Started
        </button>
      </div>
    </div>
  );
}

export default IntroPage;
