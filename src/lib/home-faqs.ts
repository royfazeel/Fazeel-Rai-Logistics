import { FAQS } from './constants';
import { EQUIPMENT_CONTENT } from './dispatch-content';
import type { FaqAnswer } from './faq-schema';

/*
 * Questions shown on the homepage. Each one is read from where it is already
 * published (the site FAQ list, or the box truck and dry van pages), so the
 * homepage always repeats the published answer word for word.
 *
 * Server only: importing this from a client component would ship every
 * equipment page's content to the browser.
 */

function fromSiteFaq(id: number): FaqAnswer {
  const faq = FAQS.find(item => item.id === id);
  if (!faq) throw new Error(`Homepage FAQ: no site FAQ with id ${id}.`);
  return { question: faq.question, answer: faq.answer };
}

function fromEquipmentPage(slug: string, question: string): FaqAnswer {
  const faq = EQUIPMENT_CONTENT.find(content => content.slug === slug)?.faqs.find(item => item.question === question);
  if (!faq) throw new Error(`Homepage FAQ: "${question}" is not on the ${slug} page.`);
  return { question: faq.question, answer: faq.answer };
}

export const HOME_FAQS: readonly FaqAnswer[] = [
  fromSiteFaq(1),
  fromEquipmentPage('box-truck', 'Does Rai Dispatch specialize in box truck dispatch?'),
  fromEquipmentPage('box-truck', 'Do you dispatch non CDL box trucks?'),
  fromEquipmentPage('dry-van', 'Do you dispatch 53 foot dry vans?'),
  fromEquipmentPage('dry-van', 'Can a new authority get dry van dispatch?'),
  fromSiteFaq(7), // Load boards
  fromSiteFaq(18), // Broker checks
  fromSiteFaq(19), // Invoice terms
  fromSiteFaq(20), // Cancellations and TONU
  fromSiteFaq(9),
  fromSiteFaq(5),
  fromSiteFaq(4),
  fromSiteFaq(17),
  fromSiteFaq(11),
  fromSiteFaq(2),
  fromSiteFaq(6),
  fromSiteFaq(8),
];
