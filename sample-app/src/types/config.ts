import type { PageConfig } from '@fluentforms/types/page';

export interface TopNavItemConfig {
  id: string;
  label: string;
  section: string;
}

export interface TopNavConfig {
  id: string;
  items: TopNavItemConfig[];
  defaultSection: string;
}

export interface SectionItemConfig {
  id: string;
  label: string;
  page: string;
}

export interface SectionConfig {
  id: string;
  label: string;
  items: SectionItemConfig[];
  defaultPage: string;
}

export interface AppConfig {
  topNav: TopNavConfig;
  sections: Map<string, SectionConfig>;
  pages: Map<string, PageConfig>;
}

export type { PageConfig };
