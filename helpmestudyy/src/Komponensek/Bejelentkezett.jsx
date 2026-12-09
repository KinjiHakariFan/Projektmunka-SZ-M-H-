
import { AuthNavbar } from "./AuthNavbar";

export function Bejelentkezett({ page }) {
  const title = page === "segitsegkeresek"
    ? "Segítségkérések"
    : page === "uj"
      ? "Új létrehozás"
      : page === "profil"
        ? "Profil"
        : "Sikeres belépés";

  return (
    <>
      <AuthNavbar variant="logged-in" />
      <main className="page-content">
        <h1>{title}</h1>
      </main>
    </>
  );
}