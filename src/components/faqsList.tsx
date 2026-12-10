import FaqItem from "./FaqItem";
interface FaqDataProp {
  data: FaqsListProps[];
}

interface FaqsListProps {
  text: string;
  title: string;
}

export default function FaqsList({ data }: FaqDataProp) {
  return (
    <div className="faq-section">
      {data.map((el: FaqsListProps, i: number) => (
        <FaqItem key={el.title} num={i} text={el.text} title={el.title} />
      ))}
    </div>
  );
}
