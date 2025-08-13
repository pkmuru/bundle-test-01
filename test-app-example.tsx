// Example App.tsx for your vite-project
// Copy this content to your vite-project/src/App.tsx

import React from 'react';
import { 
  ComponentShowcase,
  Button, 
  Card,
  FluentV8Button,
  FluentV9Button,
  FluentV9Card 
} from '@my-app-store/ui-components';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import './App.css';

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <div className="App">
        <h1>Testing @my-app-store/ui-components Library</h1>
        
        {/* Option 1: Use the full showcase */}
        <ComponentShowcase />
        
        {/* Option 2: Use individual components */}
        {/* 
        <Card title="Custom Components Test">
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <Button variant="primary" onClick={() => alert('Primary!')}>
              Primary Button
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger" size="small">Small Danger</Button>
          </div>
        </Card>

        <FluentV9Card title="Fluent UI v9 Components">
          <div style={{ display: 'flex', gap: '10px' }}>
            <FluentV9Button variant="primary">
              Fluent Primary
            </FluentV9Button>
            <FluentV9Button variant="subtle">
              Fluent Subtle
            </FluentV9Button>
          </div>
        </FluentV9Card>

        <Card title="Fluent UI v8 Components">
          <FluentV8Button 
            variant="primary" 
            text="Fluent v8 Button"
            onClick={() => alert('Fluent v8 clicked!')}
          />
        </Card>
        */}
      </div>
    </FluentProvider>
  );
}

export default App;