import { useState } from "react";

interface FaqItemProps {
  num: number;
  text: string;
  title: string;
}

export default function FaqItem({ num, title, text }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleToggle() {
    setIsOpen((isOpen) => !isOpen);
  }

  return (
    <div className={`faq-item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
      <p className="faq-number">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="faq-title">{title}</p>
      <p className="faq-icon">{isOpen ? "-" : "+"}</p>
      {isOpen && <div className="faq-content">{text}</div>}
    </div>
  );
}
