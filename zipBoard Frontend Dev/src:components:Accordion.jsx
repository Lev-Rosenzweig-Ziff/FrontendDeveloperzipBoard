import React, { useState } from 'react';
import './Accordion.scss';

export default function Accordion({ items }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggle = i => setActiveIndex(activeIndex === i ? null : i);

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className="accordion-item" key={i}>
          <div className="question" onClick={() => toggle(i)}>
            <span>{item.q}</span>
            <button>{activeIndex === i ? '−' : '+'}</button>
          </div>
          {activeIndex === i && (
            <div className="answer">
              <p>{item.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
