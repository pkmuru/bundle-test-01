// Alternative App.tsx for vite-project using direct imports
// Copy this to your vite-project/src/App.tsx if npm link doesn't work

import React from 'react';
// Direct import from the dist folder
import { 
  ComponentShowcase,
  Button, 
  Card,
  FluentV8Button,
  FluentV9Button,
  FluentV9Card 
} from '../../../my-app-store-2/dist/libs/my-ui-components/my-ui-components/index.esm.js';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import './App.css';

// Import the CSS file directly
import '../../../my-app-store-2/dist/libs/my-ui-components/my-ui-components/index.esm.css';

function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <div className="App">
        <h1>Testing UI Components Library (Direct Import)</h1>
        
        {/* Full showcase of all components */}
        <ComponentShowcase />
      </div>
    </FluentProvider>
  );
}

export default App;