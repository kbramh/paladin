import { createRoot } from "react-dom/client";

import FaqsList from "./components/faqsList";
import Header from "./components/Header";

const faqs = [
  {
    title: "What types of crime can I report?",
    text: "You can report any type of crime - whether it is an illegal activity that effects you or not. In cases where it is appropriate, make sure you file a police report or dial 911.",
  },
  {
    title: "How do I submit a report?",
    text: " Click the Report Crime or Report Fraud button (depending on what type of crime you are reporting) at the top of the page in the navigation bar. Then click the proceed button after you read the text on the following page to get started on filing your report.",
  },
  {
    title: "Is my personal information kept confidential?",
    text: " Yes. All reports are handled securely and confidentially. We comply with strict privacy laws and never share your information without your consent.",
  },
  {
    title: "How long does it take to process my report?",
    text: "Most reports are reviewed within 5-10 business days. Complex cases usually take longer. You can track the status of your report using a report reference number that is included in a confirmation email sent to you once you submit a report.",
  },
  {
    title: "Can I report a crime anonymously?",
    text: "No, you cannot submit a report without providing contact details (phone number or email).",
  },
];

const root = createRoot(document.getElementById("root")!);
root.render(
  <>
    <Header />
    <FaqsList data={faqs} />
  </>,
);
