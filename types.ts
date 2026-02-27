
export enum Page {
  HOME = 'home',
  ABOUT = 'about',
  PROJECTS = 'projects',
  HELP = 'help',
  CONTACT = 'contact',
  SHOP = 'shop',
  PRIVACY = 'privacy',
  DONATION_POLICY = 'donation_policy',
  TERMS = 'terms',
  COOKIE_POLICY = 'cookie_policy'
}

export interface ProjectData {
  id: string;
  title: string;
  location: string;
  description: string;
  imageUrl: string;
}

export interface NavItem {
  id: Page;
  label: string;
}
