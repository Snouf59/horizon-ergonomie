# Horizon Ergonomie

Application de terrain de QSE NORD pour les études ergonomiques de poste : premier rendez-vous et analyse de la demande, hypothèses, mesure des postures par vidéo, observations, cotations (OWAS, RULA, REBA, NIOSH, Strain Index, NASA-TLX), conclusions, plan d'action, rapport Word ou Excel.

Adresse : https://ergonomie.qsenord.com

## Ce que fait la version hébergée, en plus de la version claude.ai

- Recherche en direct dans l'Annuaire des entreprises (recherche-entreprises.api.gouv.fr) : nom, SIRET, adresse, code APE, tranche d'effectif. Seuls les mots cherchés sont envoyés.
- Application installable sur téléphone et utilisable sans réseau (`sw.js`). Le moteur de mesure vidéo (environ 15 Mo) est gardé en cache après sa première utilisation.

## Sinistralité du secteur

Le site de l'Assurance Maladie n'accepte pas d'interrogation automatique. Le bouton ouvre le moteur des fiches de sinistralité par code NAF ; la fiche téléchargée est importée dans l'application, qui repère les tableaux de maladies professionnelles et les mots-clés liés à l'ergonomie. L'intervenant valide. Ces chiffres décrivent un secteur, pas le poste.

## Données

Les dossiers restent dans le navigateur de chaque appareil (IndexedDB), sans chiffrement par l'application. Rien n'est envoyé à l'hébergeur. Sauvegarder régulièrement depuis l'accueil.

## Publication

GitHub Pages, branche `main`, dossier racine. Le fichier `CNAME` porte l'adresse personnalisée ; dans la zone DNS du domaine (Wix), un enregistrement CNAME `ergonomie` → `snouf59.github.io`.

À chaque publication, changer la constante `V` dans `sw.js` pour que les appareils récupèrent la nouvelle version.
