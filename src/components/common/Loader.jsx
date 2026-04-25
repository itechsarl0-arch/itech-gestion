export default function Loader() {
  return (
    <div className="loader-container">
      <div className="loader-spinner"></div>
      <div style={{ color: '#64748b', fontWeight: '500', fontSize: '14px', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
        Chargement des données...
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}} />
    </div>
  );
}
