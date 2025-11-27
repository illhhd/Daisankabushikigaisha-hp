export interface HistoryEvent {
  year: string;
  title: string;
  description: string;
}

export interface BusinessItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  features: string[];
}

export interface FamilyMember {
  generation: string;
  name: string;
  role: string;
  description: string;
  keioAlumni: boolean;
}
