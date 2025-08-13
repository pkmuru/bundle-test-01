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
        <p>Successfully imported from local npm package!</p>
        
        {/* Full showcase of all components */}
        <ComponentShowcase />
      </div>
    </FluentProvider>
  );
}

export default App;