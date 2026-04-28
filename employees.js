// ── MITARBEITER-KONFIGURATION ────────────────────────────────────────────────
// Jedem Mitarbeiter wird genau eine PLZ zugewiesen.

const EMPLOYEES = [
  {
    name: 'Arbeiter1 Aussendienst',
    noovi_employee_id: '45771',
    plz: '8047',   // TODO: PLZ eintragen
  },
  {
    name: 'Arbeiter0 Baustelle',
    noovi_employee_id: '45770',
    plz: '8953',   // TODO: PLZ eintragen
  },
  {
    name: 'David Staub',
    noovi_employee_id: '45769',
    plz: '8002',   // TODO: PLZ eintragen
  },
];

// Gibt den Mitarbeiter zurück, dessen PLZ mit der Kunden-PLZ übereinstimmt.
// Rückgabe: Mitarbeiter-Objekt oder null wenn keiner gefunden.
function getMitarbeiterByPlz(plz) {
  const plzStr = String(plz).trim();
  return EMPLOYEES.find(ma => ma.plz === plzStr) || null;
}

