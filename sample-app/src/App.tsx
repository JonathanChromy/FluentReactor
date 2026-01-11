import { useState, useEffect } from 'react';
import { PageRenderer } from '@fluentforms/pages';
import { WidgetRenderer } from '@fluentforms/widgets';
import { useNavigation, NavigationProvider } from '@fluentforms/lib/navigation';
import { ThemeProvider } from '@fluentforms/lib/theme';
import { registerAction } from '@fluentforms/lib';

// Import widgets to trigger registration
import '@fluentforms/widgets/TextWidget';
import '@fluentforms/widgets/ContainerWidget';
import '@fluentforms/widgets/StackWidget';
import '@fluentforms/widgets/TopNavWidget';
import '@fluentforms/widgets/SideNavWidget';

import { assembleAppConfig } from './utils/config-loader';
import type { PageConfig } from './types/config';

// Load config at module level
const appConfig = assembleAppConfig();

function App() {
  // Get default path from config
  const defaultSection = appConfig.topNav.defaultSection;
  const section = appConfig.sections.get(defaultSection);
  const defaultPath = section ? `/${defaultSection}/${section.defaultPage}` : '/dashboard/overview';
  
  return (
    <NavigationProvider defaultPath={defaultPath}>
      <ThemeProvider theme="light">
        <AppShell />
      </ThemeProvider>
    </NavigationProvider>
  );
}

function AppShell() {
  const { path, navigate } = useNavigation();
  const [currentPage, setCurrentPage] = useState<PageConfig | null>(null);
  
  // Parse current section and page from path
  const pathParts = path.split('/').filter(Boolean);
  const currentSection = pathParts[0] || appConfig.topNav.defaultSection;
  const section = appConfig.sections.get(currentSection);
  
  // Update current page when path changes
  useEffect(() => {
    const page = appConfig.pages.get(path);
    if (page) {
      setCurrentPage(page);
    } else {
      // Default to first section's first page
      const defaultSection = appConfig.topNav.defaultSection;
      const section = appConfig.sections.get(defaultSection);
      if (section) {
        const defaultPath = `/${defaultSection}/${section.defaultPage}`;
        const defaultPage = appConfig.pages.get(defaultPath);
        if (defaultPage) {
          setCurrentPage(defaultPage);
          navigate(defaultPath);
        }
      }
    }
  }, [path, navigate]);
  
  // Register custom actions for navigation
  useEffect(() => {
    registerAction('navigate-to-section', (context) => {
      const sectionId = (context.data as any)?.id as string;
      const targetSection = appConfig.sections.get(sectionId);
      if (targetSection) {
        navigate(`/${sectionId}/${targetSection.defaultPage}`);
      }
    });
    
    registerAction('navigate-to-page', (context) => {
      const pageId = (context.data as any)?.id as string;
      const targetPath = `/${currentSection}/${pageId}`;
      navigate(targetPath);
    });
  }, [currentSection, navigate]);
  
  // Build TopNav config for widget
  const topNavConfig = {
    id: 'app-topnav',
    type: 'topnav' as const,
    appearance: 'neutral' as const,
    selectedValue: currentSection,
    items: appConfig.topNav.items.map(item => ({
      id: item.id,
      label: item.label,
    })),
    onAction: `navigate-to-section`,
  };
  
  // Build SideNav config for widget (if section has items)
  const sideNavConfig = section ? {
    id: 'app-sidenav',
    type: 'sidenav' as const,
    selectedValue: pathParts[1] || section.defaultPage,
    items: section.items.map(item => ({
      id: item.id,
      label: item.label,
    })),
    onAction: `navigate-to-page`,
  } : null;
  
  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateRows: 'auto 1fr',
      gridTemplateColumns: sideNavConfig ? '200px 1fr' : '1fr',
      height: '100vh',
      width: '100vw'
    }}>
      {/* Top Navigation - full width */}
      <div style={{ 
        gridColumn: '1 / -1',
        borderBottom: '1px solid #e0e0e0'
      }}>
        <WidgetRenderer config={topNavConfig} />
      </div>
      
      {/* Side Navigation - left sidebar (if exists) */}
      {sideNavConfig && (
        <div style={{ 
          borderRight: '1px solid #e0e0e0',
          overflowY: 'auto'
        }}>
          <WidgetRenderer config={sideNavConfig} />
        </div>
      )}
      
      {/* Main Content Area */}
      <div style={{ 
        overflowY: 'auto',
        padding: '0'
      }}>
        {currentPage ? (
          <PageRenderer page={currentPage} />
        ) : (
          <div style={{ padding: '24px' }}>
            <h2>Page Not Found</h2>
            <p>The requested page could not be found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
