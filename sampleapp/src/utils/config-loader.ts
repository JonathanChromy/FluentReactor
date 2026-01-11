import topNavJson from '../config/TopNavigation.json'
import homeSection from '../config/home/section.json'
import homeOverviewPage from '../config/home/overview/page.json'
import photographySection from '../config/photography/section.json'
import photographyBasicsPage from '../config/photography/basics/page.json'
import photographyExposurePage from '../config/photography/exposure/page.json'
import photographyCompositionPage from '../config/photography/composition/page.json'
import photographyLightingPage from '../config/photography/lighting/page.json'
import photographyFocusPage from '../config/photography/focus/page.json'
import photographyColorPage from '../config/photography/color/page.json'
import photographyEditingPage from '../config/photography/editing/page.json'
import photographyTipsPage from '../config/photography/tips/page.json'
import contactformSection from '../config/contactform/section.json'
import contactformContactPage from '../config/contactform/contact/page.json'

import type { PageConfig } from '../types'

interface TopNav {
  id: string
  items: Array<{ id: string; label: string; section: string }>
  defaultSection: string
}

interface Section {
  id: string
  label: string
  items: Array<{ id: string; label: string; page: string }>
  defaultPage: string
}

export interface AppConfig {
  topNav: TopNav
  sections: Map<string, Section>
  pages: Map<string, PageConfig>
}

export function assembleAppConfig(): AppConfig {
  const sections = new Map<string, Section>()
  const pages = new Map<string, PageConfig>()

  // Register all sections
  sections.set('home', homeSection as Section)
  sections.set('photography', photographySection as Section)
  sections.set('contactform', contactformSection as Section)

  // Register all pages
  pages.set('/home/overview', homeOverviewPage as PageConfig)
  pages.set('/photography/basics', photographyBasicsPage as PageConfig)
  pages.set('/photography/exposure', photographyExposurePage as PageConfig)
  pages.set('/photography/composition', photographyCompositionPage as PageConfig)
  pages.set('/photography/lighting', photographyLightingPage as PageConfig)
  pages.set('/photography/focus', photographyFocusPage as PageConfig)
  pages.set('/photography/color', photographyColorPage as PageConfig)
  pages.set('/photography/editing', photographyEditingPage as PageConfig)
  pages.set('/photography/tips', photographyTipsPage as PageConfig)
  pages.set('/contactform/contact', contactformContactPage as PageConfig)

  return {
    topNav: topNavJson as TopNav,
    sections,
    pages
  }
}
