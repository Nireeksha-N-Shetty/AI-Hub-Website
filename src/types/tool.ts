export type CategoryId =
  | 'chat-assistants'
  | 'writing-content'
  | 'coding-dev'
  | 'image-design'
  | 'video-audio'
  | 'research-productivity'
  | 'education-learning'
  | 'business-automation';

export type PricingModel = 'Free' | 'Freemium' | 'Paid';

export type AudienceType =
  | 'Students'
  | 'Developers'
  | 'Creators'
  | 'Business'
  | 'Beginners';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName:
    | 'MessageSquare'
    | 'PenTool'
    | 'Code2'
    | 'Palette'
    | 'Film'
    | 'Search'
    | 'GraduationCap'
    | 'Workflow';
  accentClass: string;
  surfaceClass: string;
}

export interface AITool {
  id: string;
  name: string;
  maker: string;
  category: CategoryId;
  pricing: PricingModel;
  pricingNote: string;
  shortDescription: string;
  fullDescription: string;
  url: string;
  audiences: AudienceType[];
  useCases: string[];
  capabilities: string[];
  platforms: string[];
  gettingStarted: string;
  featured?: boolean;
  accentHex: string;
}

export interface ToolSuggestion {
  id: string;
  toolName: string;
  websiteUrl: string;
  category: CategoryId;
  pricing: PricingModel;
  description: string;
  submittedAt: string;
}
