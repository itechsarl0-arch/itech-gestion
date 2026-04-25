import { useState, useRef, useMemo } from 'react';
import { useCA } from '../hooks/useCA';
import Layout from '../components/common/Layout';
import Loader from '../components/common/Loader';
import KpiCard from '../components/common/KpiCard';
import CAFilters from '../components/dashboard/CAFilters';
import CAChart from '../components/dashboard/CAChart';
import CATable from '../components/dashboard/CATable';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function Home() {
  const { mensuel, loading, annees, error } = useCA();
  const [anneeFiltre, setAnneeFiltre] = useState('toutes');
  const [moisFiltre, setMoisFiltre] = useState('tous');
  const [typeFiltre, setTypeFiltre] = useState('tous');
  const dashboardRef = useRef(null);

  // Filtrage des données pour le tableau et les KPIs
  const filteredData = useMemo(() => {
    return mensuel.map(m => {
      let val = m.total;
      if (typeFiltre === 'vente') val = m.vente;
      else if (typeFiltre === 'depannage') val = m.depannage;
      else if (typeFiltre === 'autre') val = m.autre;
      
      return { ...m, displayValue: val };
    }).filter(m => {
      const matchAnnee = anneeFiltre === 'toutes' || m.annee === parseInt(anneeFiltre);
      const matchMois = moisFiltre === 'tous' || m.mois === parseInt(moisFiltre);
      return matchAnnee && matchMois;
    });
  }, [mensuel, anneeFiltre, moisFiltre, typeFiltre]);

  // Filtrage des données pour le graphe
  const chartData = useMemo(() => {
    return mensuel.map(m => {
      let val = m.total;
      if (typeFiltre === 'vente') val = m.vente;
      else if (typeFiltre === 'depannage') val = m.depannage;
      else if (typeFiltre === 'autre') val = m.autre;
      return { ...m, total: val };
    }).filter(m => {
      return anneeFiltre === 'toutes' || m.annee === parseInt(anneeFiltre);
    });
  }, [mensuel, anneeFiltre, typeFiltre]);

  // Calcul des totaux filtrés
  const totals = useMemo(() => {
    return filteredData.reduce((acc, curr) => ({
      total: acc.total + curr.displayValue,
      vente: acc.vente + curr.vente,
      depannage: acc.depannage + curr.depannage,
      autre: acc.autre + curr.autre,
    }), { total: 0, vente: 0, depannage: 0, autre: 0 });
  }, [filteredData]);

  const downloadPDF = async () => {
    const element = dashboardRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
      logging: false,
      useCORS: true,
      backgroundColor: '#f8fafc'
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Rapport_ITECH_${anneeFiltre}_${moisFiltre}.pdf`);
  };

  if (loading) return <Layout><Loader /></Layout>;
  if (error) return <Layout><div className="error-message">Erreur : {error}</div></Layout>;

  return (
    <Layout>
      <div className="dashboard-controls" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <CAFilters
          annee={anneeFiltre}
          mois={moisFiltre}
          type={typeFiltre}
          onChangeAnnee={setAnneeFiltre}
          onChangeMois={setMoisFiltre}
          onChangeType={setTypeFiltre}
          anneesDisponibles={annees}
        />
        <button className="btn-primary" onClick={downloadPDF}>
          <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
          </svg>
          Exporter en PDF
        </button>
      </div>

      <div ref={dashboardRef}>
        <div className="kpi-row">
          <KpiCard label="CA Total" value={totals.total} color="#4f46e5" trend={12} />
          <KpiCard label="CA Vente" value={totals.vente} color="#10b981" trend={8} />
          <KpiCard label="CA Dépannage" value={totals.depannage} color="#ef4444" trend={-2} />
          <KpiCard label="CA Autre" value={totals.autre} color="#f59e0b" trend={5} />
        </div>
        
        <div className="chart-card">
          <CAChart data={chartData} />
        </div>

        <div className="table-card">
          <div className="section-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h3>Détails des Opérations</h3>
              <p style={{ fontSize: '14px', color: '#64748b', marginTop: '4px' }}>
                {moisFiltre !== 'tous' ? 'Données pour le mois sélectionné' : 'Récapitulatif mensuel complet'}
              </p>
            </div>
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#4f46e5', backgroundColor: '#eef2ff', padding: '4px 12px', borderRadius: '20px' }}>
              {filteredData.length} mois affichés
            </span>
          </div>
          <CATable data={filteredData} />
        </div>
      </div>
    </Layout>
  );
}
