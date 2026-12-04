const title = "Nocturne in E-flat";
const composer = "Chopin";
const durationSeconds = 185;

export default function Etude06() {
  const minutes = Math.floor(durationSeconds / 60);
  const seconds = String(durationSeconds % 60).padStart(2, "0");

  return (
    <section>
      <h2>Etude 06 — Formatting text</h2>
      <p>{composer.toUpperCase()} — {title}</p>
      <p>Short title: {title.slice(0, 8)}…</p>
      <p>Duration: {minutes}:{seconds}</p>
      <p>Words: {title.split(" ").length}</p>
    </section>
  );
}
