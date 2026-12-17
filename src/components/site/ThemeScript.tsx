/**
 * Applies the saved theme before first paint.
 *
 * This has to be a blocking inline script in `<head>`. Anything later — a
 * `useEffect`, a deferred script, a client component — runs after the browser
 * has already painted, so a visitor who chose dark sees a light flash on every
 * load. That flash is the entire reason this file exists, and it is why the
 * script is inline rather than imported.
 *
 * It is deliberately tiny and wrapped in try/catch: localStorage throws in
 * Safari's private mode and in some embedded webviews, and a theme preference
 * is not worth a blank page.
 *
 * With no stored preference nothing is stamped on the root element, so the
 * `prefers-color-scheme` media query in globals.css governs. ThemeSwitch writes
 * the same key and attribute when the visitor flips it.
 */
const SCRIPT = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.dataset.theme=t}}catch(e){}})()`;

export default function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
