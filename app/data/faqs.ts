export type FaqItem = {
  id: string
  question: string
  answer: string
  /** When true, the phrase "Join the waitlist" in the answer becomes a link. */
  waitlistLink?: boolean
}

export const faqs: FaqItem[] = [
  {
    id: 'what-is-chopam',
    question: 'What is ChopAm?',
    answer:
      'ChopAm is a smart meal-planning platform that helps you decide wetin to chop, plan your weekly meals, manage your food budget and create your market shopping list.',
  },
  {
    id: 'how-does-chopam-work',
    question: 'How does ChopAm work?',
    answer:
      "Simply tell us your weekly food budget and how many people you're feeding. ChopAm helps you put together a meal plan and shopping list based on your needs.",
  },
  {
    id: 'is-chopam-free',
    question: 'Is ChopAm free to use?',
    answer:
      "Joining the waitlist is completely free. We'll share more information about available plans and pricing before we launch.",
  },
  {
    id: 'nigerian-dishes',
    question: 'Does ChopAm include Nigerian dishes?',
    answer:
      'Of course! From jollof rice and fried rice to egusi soup, beans, yam and plantain, ChopAm is being designed around the Nigerian meals you already know and love.',
  },
  {
    id: 'family-planning',
    question: 'Can I plan meals for my entire family?',
    answer:
      "Yes! Whether you're cooking for yourself, your partner or your entire family, ChopAm is designed to help you plan meals according to your household size and budget.",
  },
  {
    id: 'save-money',
    question: 'Can ChopAm help me save money?',
    answer:
      'ChopAm helps you plan ahead, organise your shopping and reduce unnecessary purchases. Your actual savings will depend on your food choices and current market prices.',
  },
  {
    id: 'price-accuracy',
    question: 'Are the food prices always accurate?',
    answer:
      "Food prices can change depending on your location, market and season. ChopAm's estimated costs are intended to guide your planning, while actual market prices may vary.",
  },
  {
    id: 'delivery',
    question: 'Does ChopAm deliver food or groceries?',
    answer:
      'ChopAm focuses on meal planning and shopping lists. You can take your generated list to your preferred local market or supermarket.',
  },
  {
    id: 'launch',
    question: 'When will ChopAm launch?',
    answer:
      "We're currently working hard to bring ChopAm to life. Join the waitlist and you'll be among the first to know when we're ready.",
  },
  {
    id: 'join-waitlist',
    question: 'How do I join the waitlist?',
    answer:
      'Simply click the "Join the waitlist" button, enter your email address and submit the form. You\'re all set!',
    waitlistLink: true,
  },
]
