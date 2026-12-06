# LAMS Labo — site statique (GitHub Pages)

Site du laboratoire **fictif** LAMS (biologie médicale, Toulouse), créé à l'origine
sur Base44 et converti en site 100 % statique hébergé sur GitHub Pages.

En ligne : https://jcquesnel-design.github.io/Lams-med-flow/

## Ce qui change par rapport à la version Base44

- Plus de serveur Base44 : `src/api/base44Client.js` remplace le SDK Base44.
- Les rendez-vous, messages de contact et comptes sont enregistrés **dans le
  navigateur du visiteur** (localStorage). Chacun ne voit que ses propres données.
- Compte d'administration de démonstration (page « Espace administration », `/messages`) :
  `admin@lams.demo` / `demo1234`.
- Non disponibles : connexion Google, e-mails de vérification et de
  réinitialisation du mot de passe, synchronisation Google Agenda.
- Le dossier `base44/` (tables et fonctions serveur d'origine) est conservé pour référence.

## Développement

```bash
npm install
npm run dev
```

## Publication

Chaque `push` sur `main` construit le site et le publie sur GitHub Pages
(`.github/workflows/deploy.yml`). Dans le dépôt : Settings → Pages → Source :
**GitHub Actions**.
