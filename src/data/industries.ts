export interface Industry {
  id: string;
  tag: string;
  icon: string;
  problemStatement: string;
  scenarioText: string;
  solutionBadge: string;
  solutionText: string;
  layout: 'left' | 'right';
}

export const industries: Industry[] = [
  {
    id: 'healthcare',
    tag: 'Healthcare',
    icon: 'medical',
    problemStatement: 'Why are clinics spending ₹2–4L on ads… but still struggling to fill appointment slots?',
    scenarioText: 'Late reply. Generic response. No follow-up. Lakhs in revenue leak every month — silently.',
    solutionBadge: 'ClinicFlow AI',
    solutionText: 'Automates the entire patient journey — from first message to repeat visits. Multi-agent AI handles calls, bookings, follow-ups, and reminders. Zero leads lost. Ever.',
    layout: 'left'
  },
  {
    id: 'realestate',
    tag: 'Real Estate',
    icon: 'building',
    problemStatement: 'Why do brokers send 200+ property messages daily… but close barely 2–3 deals?',
    scenarioText: 'Generic message. Same images. No personalization. Your best leads walk away.',
    solutionBadge: 'RealEstate AI',
    solutionText: 'AI turns every prospect into a personalized experience. Custom video walkthroughs, smart follow-ups, engagement tracking — close faster, with fewer leads.',
    layout: 'right'
  },
  {
    id: 'cafirm',
    tag: 'CA & Finance',
    icon: 'document',
    problemStatement: 'CA firms are stuck in a cycle of manual operations — chasing documents, scattered data, missed deadlines.',
    scenarioText: 'One missed follow-up costs you both the revenue and the trust.',
    solutionBadge: 'Finance AI',
    solutionText: 'An AI-powered system handles your entire client workflow automatically — instant responses, organized document collection, automated follow-ups, deadline tracking, and proactive client updates.',
    layout: 'left'
  }
];
