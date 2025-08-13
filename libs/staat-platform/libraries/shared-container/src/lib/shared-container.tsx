import styles from './shared-container.module.less';

export function SharedContainer() {
  return (
    <div className={styles['container']}>
      <h1>Welcome to SharedContainer!</h1>
    </div>
  );
}

export default SharedContainer;
