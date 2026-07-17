export interface Product {
  id: string;
  name: string;
  category: "Windows" | "Doors";
  image: string;
  description: string;
  features: string[];
  specifications: {
    [key: string]: string;
  };
  glassOptions: string[];
  hardware: string[];
  colours: string[];
  applications: string[];
  basePriceFactor: number; // Base price per sqft in INR
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Residential" | "Commercial" | "Villa" | "Office" | "Hotel" | "Hospital" | "School" | "Factory" | string;
  image: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  location: string;
  beforeImage: string;
  afterImage: string;
  review: string;
  clientName: string;
  rating: number;
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  type: "General Enquiry" | "Measurement Request" | "Callback" | "Appointment";
  productName?: string;
  message?: string;
  date: string;
  status: "Pending" | "In-Progress" | "Completed" | "Cancelled";
  measurementDetails?: {
    widthInches: number;
    heightInches: number;
    glassType: string;
    hardwareLevel: string;
    colourSelected: string;
  };
}

export interface QuoteItem {
  productName: string;
  width: number; // in inches
  height: number; // in inches
  quantity: number;
  pricePerSqft: number;
  glassType: string;
  hardwareType: string;
}

export interface Quotation {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  customerAddress?: string;
  items: QuoteItem[];
  subtotal: number;
  cgst: number; // 9%
  sgst: number; // 9%
  total: number; // 18% GST total
  date: string;
  notes?: string;
}

export interface ColourOption {
  name: string;
  hex: string;
  type: string;
  descr: string;
}

export interface SystemSettings {
  phone: string;
  email: string;
  address: string;
  warrantyText: string;
  catalogueUrl: string;
  bannerText: string;
  companyLogo: string;
}
