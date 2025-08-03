import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "What are your shipping times?",
    answer: "We typically process and ship orders within 1-2 business days. Delivery times vary based on your location: Metro cities: 2-4 days. Tier 2/3 cities: 4-7 days. Remote areas: 7-10 days."
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 10-day return policy for most items, provided they are unused and in their original packaging. Please check our 'Shipping & Returns' page for detailed information on categories that are non-returnable."
  },
  {
    question: "How can I track my order?",
    answer: "Once your order is shipped, you will receive an email and an SMS with a tracking link. You can also find the tracking information in the 'My Orders' section of your account."
  },
  {
    question: "Do you offer COD (Cash on Delivery)?",
    answer: "Yes, we offer Cash on Delivery for most pincodes in India. There may be a small convenience fee for COD orders."
  },
  {
    question: "How do I choose the right food for my pet?",
    answer: "Choosing the right food depends on your pet's age, breed, size, and any specific health conditions. Each product page has detailed descriptions. If you're unsure, we recommend consulting with your veterinarian."
  },
   {
    question: "Are the products on your site safe for my pet?",
    answer: "Absolutely. We are pet parents ourselves and are extremely careful about the brands and products we list. We only partner with reputable brands that meet high-quality and safety standards."
  }
];

export default function FaqPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-16">
       <section className="text-center">
        <HelpCircle className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-4 text-4xl md:text-5xl font-bold font-headline">Frequently Asked Questions</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Have a question? We're here to help. If you don't find your answer here, feel free to contact us.
        </p>
      </section>

      <section className="mt-12 max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
                 <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-lg text-left font-semibold">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </section>
    </div>
  );
}
