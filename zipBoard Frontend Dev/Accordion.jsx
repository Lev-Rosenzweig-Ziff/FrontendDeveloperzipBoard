import React, { useState } from 'react';
import './Accordion.scss';

function Accordion({ questions }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {questions.map((q, index) => (
        <div className="accordion-item" key={index}>
          <div className="question">
            <span>{q}</span>
            <button onClick={() => toggle(index)}>
              {activeIndex === index ? '−' : '+'}
            </button>
          </div>
          {activeIndex === index && (
            <div className="answer">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Accordion;
