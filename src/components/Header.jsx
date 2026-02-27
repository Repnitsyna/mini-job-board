import DateTime from "./DateTime";

export default function Header() {
  return (
    <header className="container">
      <div className="row">
        <div>
          <h1 className="h1">Mini Job Board</h1>
          <div className="subtle">Find roles, save favorites, apply faster.</div>
        </div>

        <DateTime />
      </div>
    </header>
  );
}