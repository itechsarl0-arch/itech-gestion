export default function CAFilters({ annee, mois, type, onChangeAnnee, onChangeMois, onChangeType, anneesDisponibles }) {
  const moisNoms = [
    "Tous les mois", "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
  ];
  const types = [
    { id: "tous", label: "Tous Types" },
    { id: "vente", label: "Ventes" },
    { id: "depannage", label: "Dépannages" },
    { id: "autre", label: "Autres" }
  ];

  return (
    <div className="filters-bar">
      <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '1rem', borderRight: '1px solid #e2e8f0' }}>
        <svg width="18" height="18" fill="none" stroke="#64748b" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
        </svg>
      </div>
      
      <select value={annee} onChange={(e) => onChangeAnnee(e.target.value)}>
        <option value="toutes">Toutes années</option>
        {anneesDisponibles.map(a => <option key={a} value={a}>{a}</option>)}
      </select>

      <div style={{ width: '1px', height: '24px', backgroundColor: '#e2e8f0', alignSelf: 'center' }}></div>

      <select value={mois} onChange={(e) => onChangeMois(e.target.value)}>
        {moisNoms.map((m, idx) => <option key={idx} value={idx === 0 ? "tous" : idx}>{m}</option>)}
      </select>

      <div style={{ width: '1px', height: '24px', backgroundColor: '#e2e8f0', alignSelf: 'center' }}></div>

      <select value={type} onChange={(e) => onChangeType(e.target.value)}>
        {types.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
      </select>
    </div>
  );
}
