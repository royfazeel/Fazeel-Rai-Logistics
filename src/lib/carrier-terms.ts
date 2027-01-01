// Shared by the public FAQs, equipment pages and plain-text site summaries.
// Use the signed agreement for billing details that differ between carriers.
export const carrierQuestions = {
  boards: {
    question: 'Which load boards does Rai Dispatch use?',
    answer: 'We use DAT and Truckstop to find box truck and dry van loads. We compare the equipment requirements, empty miles, pickup and delivery times, and rate with your preferences. You decide which loads we book.',
  },
  brokers: {
    question: 'How do you check a broker before booking?',
    answer: 'Before booking, we review the broker’s credit score and average days to pay. If you use a factoring company, we also check whether it approves the broker. These checks help you assess the risk of late payment but cannot guarantee payment.',
  },
  billing: {
    question: 'When will I get an invoice and what does the percentage cover?',
    answer: 'Invoice timing and payment due dates vary by dispatch agreement. We apply your equipment percentage to the agreed gross revenue on loads we book. Your agreement specifies how fuel surcharges, detention, layover and reimbursements count toward that amount.',
  },
  cancellations: {
    question: 'Do I owe a dispatch fee if a load is cancelled?',
    answer: 'That depends on your dispatch agreement. Check how it treats a cancellation with no payment and a truck order not used (TONU) payment. The broker’s written load terms determine whether you qualify for TONU. Your dispatch agreement determines whether a fee applies to that payment.',
  },
} as const;
