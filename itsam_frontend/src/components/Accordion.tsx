import { useEffect, useState } from "react";
import arrow from "./../assets/icons/forward.png";

interface AccordionTYpe {
  key: string;
  question: string;
  answer: string;
}
export default function Accordion({question, answer }: AccordionTYpe) {
  const [clicked, setClicked] = useState(false);
  const initRotationClass = {
    rotate: "90deg",
  };
  const [rotationClass, setRotationClass] = useState(initRotationClass);

  useEffect(() => {
    if (clicked) {
      const rotationClass = {
        rotate: "-90deg",
      };
      setRotationClass(rotationClass);
    } else {
      const rotationClass = {
        rotate: "90deg",
      };
      setRotationClass(rotationClass);
    }
  }, [clicked]);
  return (
    <div className="accordion">
      <div
        className="accordion-header"
        onClick={() => setClicked((prev) => !prev)}
      >
        <span className="accordion-header-question">{question}</span>
        <div className="accordion-header-dropdown-logo" style={rotationClass}>
          <img src={arrow} alt="" />
        </div>
      </div>
      {clicked && <div className="accordion-message">{answer}</div>}
    </div>
  );
}
