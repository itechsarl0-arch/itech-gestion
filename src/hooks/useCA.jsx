// src/hooks/useCA.js
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useCA() {
  const [caTotal, setCaTotal] = useState(0);
  const [caVente, setCaVente] = useState(0);
  const [caDepannage, setCaDepannage] = useState(0);
  const [caAutre, setCaAutre] = useState(0);
  const [mensuel, setMensuel] = useState([]);
  const [loading, setLoading] = useState(true);
  const [annees, setAnnees] = useState([]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        // Récupérer les interventions + les types
        const { data: interventions, error: intervError } = await supabase
          .from('interventions')
          .select('id, montant_fcfa, date_operation, type_intervention_id');
        
        if (intervError) throw intervError;

        // Récupérer les types d'intervention
        const { data: types, error: typesError } = await supabase
          .from('types_intervention')
          .select('id, libelle');
        
        if (typesError) throw typesError;

        // Créer un mapping id -> libelle
        const typeMap = {};
        types.forEach(t => { typeMap[t.id] = t.libelle; });

        if (!interventions || interventions.length === 0) {
          setLoading(false);
          return;
        }

        let total = 0, vente = 0, dep = 0, autre = 0;
        const moisMap = new Map();

        for (const row of interventions) {
          const montant = row.montant_fcfa || 0;
          total += montant;

          const libelle = typeMap[row.type_intervention_id] || '';
          if (libelle.includes('Vente')) {
            vente += montant;
          } else if (libelle.includes('Dépannage')) {
            dep += montant;
          } else {
            autre += montant;
          }

          // Agrégation mensuelle
          if (row.date_operation) {
            const date = new Date(row.date_operation);
            if (!isNaN(date)) {
              const annee = date.getFullYear();
              const mois = date.getMonth() + 1;
              const nomMois = date.toLocaleString('fr', { month: 'long' });
              const key = `${annee}-${mois}`;
              if (!moisMap.has(key)) {
                moisMap.set(key, {
                  annee,
                  mois,
                  moisNom: nomMois,
                  total: 0,
                  vente: 0,
                  depannage: 0,
                  autre: 0
                });
              }
              const entry = moisMap.get(key);
              entry.total += montant;
              if (libelle.includes('Vente')) entry.vente += montant;
              else if (libelle.includes('Dépannage')) entry.depannage += montant;
              else entry.autre += montant;
            }
          }
        }

        setCaTotal(total);
        setCaVente(vente);
        setCaDepannage(dep);
        setCaAutre(autre);

        const mensuelArray = Array.from(moisMap.values()).sort((a, b) => a.annee - b.annee || a.mois - b.mois);
        setMensuel(mensuelArray);
        const anneesDispo = [...new Set(mensuelArray.map(m => m.annee))].sort();
        setAnnees(anneesDispo);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { caTotal, caVente, caDepannage, caAutre, mensuel, loading, annees };
}