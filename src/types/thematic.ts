export interface OpportunityWallFields {
  bazaar?: string | null;
  bazaar_name?: string | null;
  role?: string | null;
  role_label?: string | null;
  headline?: string | null;
  description?: string | null;
  sector?: string | null;
  products?: string | null;
  capacity?: string | null;
  required_volume?: string | null;
  moq?: string | null;
  certifications?: string | null;
  seeking?: string | null;
  volume?: string | null;
  frequency?: string | null;
  markets?: string | null;
  hs_code?: string | null;
  business_stage?: string | null;
  amount?: string | null;
  annual_revenue?: string | null;
  use_of_funds?: string | null;
  investor_type?: string | null;
  ticket_size?: string | null;
  instrument?: string | null;
  stage_preference?: string | null;
  innovation_area?: string | null;
  stage?: string | null;
  ip_status?: string | null;
  institution?: string | null;
  demo?: string | null;
  wants_meeting?: string | null;
  consent_publish?: string | null;
}

export interface Panelist {
  role: string;
  name: string;
  profile_image: string | null;
  company: string | null;
  location: string | null;
  biodata: string;
  thematicpanelists: Thematicpanelists[];
}
export interface Thematicpanelists {
  role: string;
  name: string;
  profile_image: string | null;
  company: string | null;
  location: string | null;
  biodata: string;
}

export interface SubSession {
  id: number;
  title: string;
  description: string;
  panelists: Panelist[]
  thematicpanelists: Thematicpanelists[]
}

export interface ThematicSession {
  thematicpanelists: Thematicpanelists[];
  id: number;
  title: string;
  date: string;
  start_time: string;
  end_time: string;
  description: string;
  sub_sessions: SubSession[];
}

export interface ThematicRegistration extends OpportunityWallFields {
  id?: number;
  name: string;
  organization: string;
  designation: string;
  address: string;
  email: string;
  contact: string;
  participant: string | null;
  sessions?: number[];
  session_ids?: number[];

  opportunity_theme1?: string | null;
  opportunity_theme2?: string | null;
  opportunity_theme3?: string | null;
  business_connections?: string | null;

  arrival_date?: string | null;
  departure_date?: string | null;
  flight_no?: string | null;
  flight_time?: string | null;
  return_flight_no?: string | null;
  return_flight_time?: string | null;
  airline?: string | null;

  food?: string | null;
  hotel_accomodation?: string | null;
  check_in_date?: string | null;
  check_out_date?: string | null;
  hotel?: string | null;

  additional_info?: string | null;
  checked_in?: boolean;
  presentation_slide?: File | string | null;
  opportunity_wall?: File | string | null;
  opportunity_sheet?: File | string | null;
}

export interface ThematicRegistrationResponse extends OpportunityWallFields {
  id?: number;
  name: string;
  status: "Approved" | "Rejected" | "Pending";
  organization: string;
  designation: string;
  address: string;
  email: string;
  contact: string;
  sessions: ThematicSession[];
  arrival_date: string;
  departure_date: string;
  participant: string | null;
  checked_in?: boolean;
  opportunity_theme1?: string | null;
  opportunity_theme2?: string | null;
  opportunity_theme3?: string | null;
  business_connections?: string | null;
  additional_info?: string | null;
  check_in_date?: string | null;
  check_out_date?: string | null;
  hotel?: string | null;
  flight_no?: string | null;
  flight_time?: string | null;
  return_flight_no?: string | null;
  return_flight_time?: string | null;
  food?: string | null;
  hotel_accomodation?: string | null;
  airline?: string | null;
  presentation_slide?: string | null;
  opportunity_wall?: string | null;
  opportunity_sheet?: string | null;
}

export async function fetchThematicSessions(): Promise<ThematicSession[]> {
  const response = await fetch(
    "https://cim.baliyoventures.com/api/thematic-sessions/"
  );
  if (!response.ok) {
    throw new Error("Failed to fetch thematic sessions");
  }
  const data = await response.json();
  return data.results || data;
}
