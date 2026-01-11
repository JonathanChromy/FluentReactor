import { useState } from 'react'
import { FluentProvider, teamsLightTheme } from '@fluentui/react-components'
import { assembleAppConfig } from './utils/config-loader'

// Load config at module level
const appConfig = assembleAppConfig()

function App() {
  const [currentPath, setCurrentPath] = useState(`/${appConfig.topNav.defaultSection}/${appConfig.sections.get(appConfig.topNav.defaultSection)?.defaultPage || 'overview'}`)

  // Get current section from path
  const pathParts = currentPath.split('/').filter(Boolean)
  const currentSection = pathParts[0] || appConfig.topNav.defaultSection
  const currentPageId = pathParts[1] || 'overview'
  
  const fullPath = `/${currentSection}/${currentPageId}`
  const currentPage = appConfig.pages.get(fullPath)

  const handleNavigate = (path: string) => {
    setCurrentPath(path)
  }

  const section = appConfig.sections.get(currentSection)

  return (
    <FluentProvider theme={teamsLightTheme}>
      <div style={{
        display: 'grid',
        gridTemplateRows: 'auto 1fr',
        height: '100vh',
        backgroundColor: '#ffffff',
        color: '#000000'
      }}>
        {/* Top Navigation */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          padding: '1rem 2rem',
        borderBottom: `1px solid #e0e0e0`,
        backgroundColor: '#f7f7f7'
        }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>📸 Photography Central</div>
          <div style={{ display: 'flex', gap: '1.5rem', marginLeft: 'auto' }}>
            {appConfig.topNav.items.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  const defaultPage = appConfig.sections.get(item.section)?.defaultPage || 'overview'
                  handleNavigate(`/${item.section}/${defaultPage}`)
                }}
                style={{
                  background: currentSection === item.section ? '#0078d4' : 'transparent',
                  color: 'inherit',
                  border: 'none',
                  padding: '0.5rem 1rem',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  fontSize: '1rem'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: currentSection === 'photography' && section ? '250px 1fr' : '1fr',
          overflow: 'auto'
        }}>
          {/* Side Navigation for Photography Section */}
          {currentSection === 'photography' && section && (
            <div style={{
              borderRight: `1px solid #e0e0e0`,
              overflow: 'auto',
              backgroundColor: '#f3f2f1',
              padding: '1rem 0'
            }}>
              <div style={{ paddingLeft: '1rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                {section.label}
              </div>
              {section.items.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(`/${currentSection}/${item.page}`)}
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '0.75rem 1rem',
                    background: currentPageId === item.page ? '#0078d4' : 'transparent',
                    color: 'inherit',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    borderLeft: currentPageId === item.page ? '4px solid #0078d4' : '4px solid transparent'
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Page Content */}
          <div style={{
            overflow: 'auto',
            padding: '2rem'
          }}>
            {currentPage ? (
              <div>
                <h1>{currentPage.title}</h1>
                <PageContent page={currentPage} />
              </div>
            ) : (
              <p>Page not found</p>
            )}
          </div>
        </div>
      </div>
    </FluentProvider>
  )
}

function PageContent({ page }: { page: any }) {
  return (
    <div>
      {renderWidget(page.layout)}
    </div>
  )
}

function renderWidget(widget: any): React.ReactNode {
  if (!widget) return null

  const { type, props = {}, children = [] } = widget

  switch (type) {
    case 'stack':
      return (
        <div style={{
          display: 'flex',
          flexDirection: props.direction === 'horizontal' ? 'row' : 'column',
          gap: props.gap ? `${getGapSize(props.gap)}px` : '1rem',
          ...getContainerStyle(props)
        }}>
          {children.map((child: any) => (
            <div key={child.id}>{renderWidget(child)}</div>
          ))}
        </div>
      )

    case 'container':
      return (
        <div style={{
          maxWidth: props.maxWidth === 'lg' ? '800px' : 'none',
          padding: props.padding ? `${getPaddingSize(props.padding)}px` : '0',
          border: props.border ? `1px solid #e0e0e0` : 'none',
          borderRadius: '8px',
          ...getContainerStyle(props)
        }}>
          {children.map((child: any) => (
            <div key={child.id}>{renderWidget(child)}</div>
          ))}
        </div>
      )

    case 'grid':
      return (
        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${props.columns || 1}, 1fr)`,
          gap: props.gap ? `${getGapSize(props.gap)}px` : '1rem'
        }}>
          {children.map((child: any) => (
            <div key={child.id}>{renderWidget(child)}</div>
          ))}
        </div>
      )

    case 'text':
      const sizeMap: Record<number, string> = {
        900: '2rem',
        800: '1.75rem',
        700: '1.5rem',
        600: '1.25rem',
      }
      return (
        <p style={{
          fontSize: props.size ? sizeMap[props.size] || '1rem' : '1rem',
          margin: '0.5rem 0',
          fontWeight: props.size && props.size >= 800 ? 'bold' : 'normal'
        }}>
          {props.content || props.text}
        </p>
      )

    case 'button':
      return (
        <button style={{
          padding: '0.5rem 1rem',
          backgroundColor: props.appearance === 'primary' ? '#0078d4' : '#e5e5e5',
          color: props.appearance === 'primary' ? 'white' : 'black',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '1rem'
        }}>
          {props.label}
        </button>
      )

    case 'form':
      return (
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {children.map((child: any) => (
            <div key={child.id}>{renderWidget(child)}</div>
          ))}
        </form>
      )

    case 'field':
      return (
        <div style={{ marginBottom: '1rem' }}>
          {props.label && <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
            {props.label}
            {props.required && ' *'}
          </label>}
          {children.map((child: any) => (
            <div key={child.id}>{renderWidget(child)}</div>
          ))}
        </div>
      )

    case 'input':
      return (
        <input
          type={props.type || 'text'}
          placeholder={props.placeholder}
          style={{
            padding: '0.5rem',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '1rem',
            width: '100%',
            boxSizing: 'border-box'
          }}
        />
      )

    case 'checkbox':
      return (
        <div style={{ marginBottom: '0.5rem' }}>
          <input type="checkbox" id={widget.id} />
          <label htmlFor={widget.id} style={{ marginLeft: '0.5rem' }}>
            {props.label}
          </label>
        </div>
      )

    case 'radio-group':
      return (
        <div>
          {props.options?.map((option: any) => (
            <div key={option.key} style={{ marginBottom: '0.5rem' }}>
              <input type="radio" id={option.key} name={props.name} value={option.key} />
              <label htmlFor={option.key} style={{ marginLeft: '0.5rem' }}>
                {option.text}
              </label>
            </div>
          ))}
        </div>
      )

    case 'dropdown':
      return (
        <select style={{
          padding: '0.5rem',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontSize: '1rem',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {props.options?.map((option: any) => (
            <option key={option.key} value={option.key}>
              {option.text}
            </option>
          ))}
        </select>
      )

    default:
      return null
  }
}

function getGapSize(gap: string): number {
  const gapMap: Record<string, number> = {
    'sm': 8,
    'md': 16,
    'lg': 24,
    'xl': 32
  }
  return gapMap[gap] || 16
}

function getPaddingSize(padding: string): number {
  const paddingMap: Record<string, number> = {
    'sm': 8,
    'md': 12,
    'lg': 16,
    'xl': 24
  }
  return paddingMap[padding] || 16
}

function getContainerStyle(props: any): React.CSSProperties {
  const style: React.CSSProperties = {}
  if (props.justify === 'end') {
    style.justifyContent = 'flex-end'
  }
  return style
}

export default App
