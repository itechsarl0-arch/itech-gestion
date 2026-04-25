import { supabase } from '../lib/supabase';

export const fetchCATotal = async () => {
  const { data, error } = await supabase
    .from('interventions')
    .select('montant_fcfa, type_intervention_id');
  if (error) throw error;
  const total = data.reduce((sum, row) => sum + row.montant_fcfa, 0);
  const vente = data.filter(row => row.type_intervention_id === 1).reduce((s, r) => s + r.montant_fcfa, 0);
  const depannage = data.filter(row => row.type_intervention_id === 3).reduce((s, r) => s + r.montant_fcfa, 0);
  const autre = data.filter(row => row.type_intervention_id === 2).reduce((s, r) => s + r.montant_fcfa, 0);
  return { total, vente, depannage, autre, nbOps: data.length };
};

export const fetchCAMensuel = async () => {
  const { data, error } = await supabase
    .from('interventions')
    .select('date_operation, montant_fcfa, type_intervention_id');
  if (error) throw error;
  // Agréger par année-mois
  const agg = {};
  data.forEach(row => {
    const date = new Date(row.date_operation);
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const key = `${year}-${month.toString().padStart(2,'0')}`;
    if (!agg[key]) agg[key] = { year, month, total:0, vente:0, depannage:0, autre:0 };
    agg[key].total += row.montant_fcfa;
    if (row.type_intervention_id === 1) agg[key].vente += row.montant_fcfa;
    else if (row.type_intervention_id === 3) agg[key].depannage += row.montant_fcfa;
    else agg[key].autre += row.montant_fcfa;
  });
  return Object.values(agg).sort((a,b) => a.year - b.year || a.month - b.month);
};


