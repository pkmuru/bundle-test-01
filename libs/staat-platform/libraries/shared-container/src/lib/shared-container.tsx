import styles from './shared-container.module.less';
import { SharedUi } from '@ubs-smartnextgen/shared-ui';

export function SharedContainer() {
  return (
    <div className={styles['container']}>
      <h1>Welcome to SharedContainer!</h1>

<div>Another component from shared UI</div>
      <SharedUi/>
    </div>
  );
}

export default SharedContainer;
