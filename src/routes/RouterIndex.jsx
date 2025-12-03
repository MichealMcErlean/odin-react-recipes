import styles from './RouterIndex.module.css'

export default function RouterIndex() {

  return (
    <div id="frame" className={styles.frame}>
      <h1>Welcome to the Recipes Project</h1>
      <h2>An Odin Project exercise</h2>
      <p>Please browse the recipes to your left. Deliciousness awaits!</p>
    </div>
  )
}