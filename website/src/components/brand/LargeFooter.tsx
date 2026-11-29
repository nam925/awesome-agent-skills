import styles from "./styles/aas.module.css";

const REPO_URL = "https://github.com/nam925/awesome-agent-skills";

export function LargeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <p className={styles.footerMark} aria-hidden="true">
          awesome<span>/</span>agent-skills
        </p>
        <div className={styles.footerCols}>
          <p className={styles.footerNote}>
            A personal collection by{" "}
            <a href="https://github.com/nam925">Namah Anand</a>. Site, catalogue
            scripts and structure inspired by and forked from{" "}
            <a href="https://github.com/github/awesome-copilot">
              github/awesome-copilot
            </a>{" "}
            (MIT), with thanks to its maintainers and contributors.
          </p>
          <ul className={styles.footerLinks}>
            <li>
              <a href={REPO_URL}>GitHub</a>
            </li>
            <li>
              <a href={`${REPO_URL}/blob/main/CONTRIBUTING.md`}>Add content</a>
            </li>
            <li>
              <a href={`${REPO_URL}/blob/main/LICENSE`}>MIT licence</a>
            </li>
            <li>
              <a href={`${REPO_URL}/tree/main/archive`}>Original archive</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
