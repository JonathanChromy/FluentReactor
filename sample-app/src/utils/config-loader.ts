import type { TopNavConfig, SectionConfig, PageConfig, AppConfig } from '../types/config';
import topNavData from '../config/TopNavigation.json';

// Section imports
import dashboardSectionData from '../config/dashboard/section.json';
import tasksSectionData from '../config/tasks/section.json';
import settingsSectionData from '../config/settings/section.json';

// Page imports
import dashboardOverviewData from '../config/dashboard/overview/page.json';
import dashboardStatsData from '../config/dashboard/stats/page.json';
import tasksListData from '../config/tasks/list/page.json';
import tasksCreateData from '../config/tasks/create/page.json';
import settingsGeneralData from '../config/settings/general/page.json';

/**
 * Load top-level navigation configuration
 */
export function loadTopNavigation(): TopNavConfig {
  return topNavData as TopNavConfig;
}

/**
 * Load section configuration by section ID
 */
export function loadSection(sectionId: string): SectionConfig | null {
  const sectionMap: Record<string, SectionConfig> = {
    dashboard: dashboardSectionData as SectionConfig,
    tasks: tasksSectionData as SectionConfig,
    settings: settingsSectionData as SectionConfig,
  };
  
  return sectionMap[sectionId] || null;
}

/**
 * Load page configuration by section and page ID
 */
export function loadPage(sectionId: string, pageId: string): PageConfig | null {
  const pageKey = `${sectionId}/${pageId}`;
  const pageMap: Record<string, PageConfig> = {
    'dashboard/overview': dashboardOverviewData as PageConfig,
    'dashboard/stats': dashboardStatsData as PageConfig,
    'tasks/list': tasksListData as PageConfig,
    'tasks/create': tasksCreateData as PageConfig,
    'settings/general': settingsGeneralData as PageConfig,
  };
  
  return pageMap[pageKey] || null;
}

/**
 * Assemble complete application configuration
 * Loads all sections and pages into maps for efficient lookup
 */
export function assembleAppConfig(): AppConfig {
  const topNav = loadTopNavigation();
  
  // Build sections map
  const sections = new Map<string, SectionConfig>();
  for (const item of topNav.items) {
    const section = loadSection(item.section);
    if (section) {
      sections.set(item.section, section);
    }
  }
  
  // Build pages map (keyed by path for routing)
  const pages = new Map<string, PageConfig>();
  for (const [sectionId, section] of sections.entries()) {
    for (const item of section.items) {
      const page = loadPage(sectionId, item.page);
      if (page) {
        pages.set(page.path, page);
      }
    }
  }
  
  return {
    topNav,
    sections,
    pages,
  };
}
