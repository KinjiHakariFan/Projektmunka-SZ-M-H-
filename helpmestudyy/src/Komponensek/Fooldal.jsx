
import { AuthNavbar } from "./AuthNavbar";
import "./Auth.css";

export function Fooldal() {
  return (
    <>
      <AuthNavbar variant="public" />
      <main className="page-content">
        <h1>Köszöntünk a HelpMeStudyben</h1>
      </main>
    </>
  );
}