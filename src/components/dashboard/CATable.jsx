export default function CATable({ data }) {
  return (
    <div className="table-responsive">
      <table className="ca-table">
        <thead>
          <tr>
            <th>Période</th>
            <th>Type</th>
            <th style={{ textAlign: 'right' }}>Ventes</th>
            <th style={{ textAlign: 'right' }}>Dépannages</th>
            <th style={{ textAlign: 'right' }}>Autres</th>
            <th style={{ textAlign: 'right' }}>Total Mensuel</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: '#64748b' }}>
                Aucune donnée disponible pour cette période
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx}>
                <td>
                  <div style={{ fontWeight: '600', color: '#1e293b', textTransform: 'capitalize' }}>{row.moisNom}</div>
                  <div style={{ fontSize: '12px', color: '#94a3b8' }}>{row.annee}</div>
                </td>
                <td>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '6px', 
                    fontSize: '11px', 
                    fontWeight: '700', 
                    backgroundColor: '#eef2ff', 
                    color: '#4f46e5',
                    textTransform: 'uppercase'
                  }}>
                    Standard
                  </span>
                </td>
                <td style={{ textAlign: 'right', fontWeight: '500' }}>{row.vente.toLocaleString()}</td>
                <td style={{ textAlign: 'right', fontWeight: '500' }}>{row.depannage.toLocaleString()}</td>
                <td style={{ textAlign: 'right', fontWeight: '500' }}>{row.autre.toLocaleString()}</td>
                <td style={{ textAlign: 'right' }}>
                  <div style={{ fontWeight: '700', color: '#1e293b' }}>{row.total.toLocaleString()}</div>
                  <div style={{ fontSize: '11px', color: '#10b981', fontWeight: '600' }}>FCFA</div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
