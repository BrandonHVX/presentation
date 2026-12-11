export function DraftNote({ text }: { text: string }) {
  return (
    <footer className="end">
      <div className="wrap">
        <p>{text}</p>
      </div>
    </footer>
  );
}
