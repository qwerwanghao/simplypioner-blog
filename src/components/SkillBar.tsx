export default function SkillBar({ name, note, level }: { name: string; note: string; level: number }) {
  return (
    <div className="skill">
      <b>{name}</b>
      <meter aria-label={name} value={level} max={100} />
      <span>{note}</span>
    </div>
  );
}
