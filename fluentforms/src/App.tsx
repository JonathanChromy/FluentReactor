import { Title1, Button, Text } from '@fluentui/react-components'

function App() {
  return (
    <div style={{ padding: '2rem' }}>
      <Title1>FluentForms</Title1>
      <Text block style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
        JSON-configured React forms with Fluent UI
      </Text>
      <Button appearance="primary">Get Started</Button>
    </div>
  )
}

export default App