import React, { useState } from 'react';
import Accordion from './Accordion';
import './FAQPage.scss';

const pages = [
  [
    "Q1. Lorem ipsum dolor sit amet consectetur?",
    "Q2. Lorem ipsum dolor sit amet consectetur?",
    "Q3. Lorem ipsum dolor sit amet consectetur?"
  ],
  [
    "Q4. Lorem ipsum dolor sit amet consectetur?",
    "Q5. Lorem ipsum dolor sit amet consectetur?"
  ]
];

function FAQPage() {
  const [pageIndex, setPageIndex] = useState(0);

  const nextPage = () => {
    if (pageIndex < pages.length - 1) setPageIndex(prev => prev + 1);
  };

  const prevPage = () => {
    if (pageIndex > 0) setPageIndex(prev => prev - 1);
  };

  return (
    <div className="faq-page">
      <div className="controls">
        <button onClick={prevPage}>↑</button>
        <button onClick={nextPage}>↓</button>
      </div>

      <div className="faq-section">
        <h2>Frequently asked questions</h2>
        <Accordion questions={pages[pageIndex]} />
      </div>
    </div>
  );
}

export default FAQPage;
