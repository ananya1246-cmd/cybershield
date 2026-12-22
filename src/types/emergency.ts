export interface OfficialResource {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  url: string;
  contactLabel: string;
  bestFor: string;
}

export interface ResponseProtocol {
  id: string;
  title: string;
  urgency: string;
  summary: string;
  steps: {
    stepNumber: number;
    title: string;
    action: string;
  }[];
}
