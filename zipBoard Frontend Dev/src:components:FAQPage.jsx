import React, { useState } from 'react';
import Accordion from './Accordion';
import '../App.scss';

const pages = [
  [
    { q: 'Q1. Lorem ipsum dolor sit amet consectetur?', a: 'Answer to Q1...' },
    { q: 'Q2. Lorem ipsum dolor sit amet consectetur?', a: 'Answer to Q2...' },
    { q: 'Q3. Lorem ipsum dolor sit amet consectetur?', a: 'Answer to Q3...' }
  ],
  [
    { q: 'Q4. Lorem ipsum dolor sit amet consectetur?', a: 'Answer to Q4...' },
    { q: 'Q5. Lorem ipsum dolor sit amet consectetur?', a: 'Answer to Q5...' }
  ]
];

export default function FAQPage() {
  const [pageIndex, setPageIndex] = useState(0);

  return (
    <div className="faq-page">
      <div className="controls">
        <button onClick={() => setPageIndex(i => Math.max(i - 1, 0))} disabled={pageIndex === 0}>↑</button>
        <button onClick={() => setPageIndex(i => Math.min(i + 1, pages.length - 1))} disabled={pageIndex === pages.length - 1}>↓</button>
      </div>

      <div className="faq-section">
        <h2>Frequently asked questions</h2>
        <Accordion items={pages[pageIndex]} />
      </div>
    </div>
  );
}
