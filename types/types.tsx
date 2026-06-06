export type NavItem = {
  label: string;
  icon: string;
  href?: string;
  badge?: string;
  active?: boolean;
  children?: NavItem[];
};
