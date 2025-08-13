// eslint-disable-next-line @typescript-eslint/no-unused-vars
import styles from './app.module.less';

import { ComponentShowcase } from '@my-app-store/ui-components';
import { FluentProvider, webLightTheme } from '@fluentui/react-components';

export function App() {
  return (
    <FluentProvider theme={webLightTheme}>
      <div>
        <ComponentShowcase />
      </div>
    </FluentProvider>
  );
}

export default App;
