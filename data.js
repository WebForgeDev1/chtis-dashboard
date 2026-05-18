<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.3.1/umd/react.production.min.js" crossorigin></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.3.1/umd/react-dom.production.min.js" crossorigin></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>
<script>
// Données des membres - Ch'tis en Maine (mutable)
let MEMBERS = [
  { id: 1, nom: "VANDENBERGHE", prenom: "Bernadette", email: "contact@chtis-en-maine.fr", tel: "+33 6 80 08 78 28", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Présidente" },
  { id: 2, nom: "HOGU", prenom: "Marie-Geneviève", email: "contact@chtis-en-maine.fr", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Secrétaire" },
  { id: 3, nom: "LIGAUD", prenom: "Gérard", email: "contact@chtis-en-maine.fr", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Trésorier" },
  { id: 4, nom: "BOULANGER", prenom: "Eric", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 5, nom: "DORLENCOURT", prenom: "Francis", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 6, nom: "GRIMARD", prenom: "Françoise", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 7, nom: "GUILLOIS", prenom: "Véronique", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 8, nom: "MOREAU", prenom: "René", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 9, nom: "PARASIE", prenom: "Yann", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
  { id: 10, nom: "SOURTY", prenom: "Eliane", email: "", tel: "", ville: "Sarthe", statut: "actif", cotisation: "payée", montant: 25, annee: 2024, joined: "2018-01-01", role: "Membre" },
];


const INVOICES = [
  { id: "F-2024-001", memberId: 1, nom: "Dupont Jean-Pierre", date: "2024-01-15", montant: 25, statut: "payée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-002", memberId: 2, nom: "Lecomte Marie-Claire", date: "2024-01-18", montant: 25, statut: "payée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-003", memberId: 3, nom: "Delacroix Bernard", date: "2024-02-01", montant: 25, statut: "en attente", type: "Cotisation annuelle 2024" },
  { id: "F-2024-004", memberId: 4, nom: "Fontaine Isabelle", date: "2024-01-20", montant: 25, statut: "payée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-005", memberId: 5, nom: "Mercier Robert", date: "2024-01-22", montant: 25, statut: "impayée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-006", memberId: 6, nom: "Leclercq Sylvie", date: "2024-01-25", montant: 25, statut: "payée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-007", memberId: 7, nom: "Beaumont Henri", date: "2024-01-10", montant: 25, statut: "payée", type: "Cotisation annuelle 2024" },
  { id: "F-2024-008", memberId: 8, nom: "Poulain Nathalie", date: "2024-02-05", montant: 25, statut: "en attente", type: "Cotisation annuelle 2024" },
