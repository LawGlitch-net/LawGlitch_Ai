export const prompts = [
  'What are the grounds for anticipatory bail under BNSS?',
  'Summarise this FIR and list the sections invoked',
  'Limitation period for a cheque bounce complaint?',
  'Draft a legal notice for non-payment of rent',
  'Compare Section 420 IPC with Section 318 BNS',
  'What does Article 21 cover after Puttaswamy?',
] as const;
export const suggestions = [
  { label: 'Research a case', prompt: prompts[0], icon: 'search' },
  { label: 'Summarise a document', prompt: prompts[1], icon: 'file' },
  { label: 'Draft a legal notice', prompt: prompts[3], icon: 'pen' },
  { label: 'Compare sections', prompt: prompts[4], icon: 'scale' },
] as const;
