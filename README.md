# Landing Page d'Entreprise - Paramétrisée par JSON

Une application web statique qui affiche une page d'accueil pour une entreprise, avec informations récupérées automatiquement via l'API gouvernementale française et domaines/marques optionnels.

## 🎯 Caractéristiques

- ✅ Récupération automatique des données de l'entreprise via API gouvernementale (SIREN)
- ✅ Affichage des informations : adresse, localisation, activité, nombre d'établissements
- ✅ Liste des dirigeants avec leurs positions
- ✅ Affichage optionnel de domaines/marques/services associés
- ✅ Responsive design (mobile, tablette, desktop)
- ✅ Entièrement en français
- ✅ Paramétrisable via JSON
- ✅ Aucune dépendance externe (vanilla JavaScript)

## 📁 Structure des fichiers

```
Company_Landing_Page/
├── .gitignore
├── Dockerfile               # Configuration Docker
├── docker-compose.yml       # Orchestration Docker Compose
├── README.md                # Cette documentation
├── app/                     # Application web statique
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── config/                  # Dossier de configuration
    ├── .gitignore
    ├── README.md            # Guide de configuration
    ├── config.json          # Configuration (non versionné)
    └── config.json.example  # Exemple de configuration
```

## ⚙️ Configuration

Le fichier de configuration est situé dans le dossier `config/`.

Pour les détails complets sur la configuration, consultez [config/README.md](config/README.md).

### Mise en place rapide

1. Copiez le fichier exemple :
   ```bash
   cp config/config.json.example config/config.json
   ```

2. Modifiez `config/config.json` avec vos paramètres :
   - Votre numéro SIREN
   - Nom et logo de votre entreprise
   - Domaines/marques associés (optionnel)

## 🚀 Démarrage avec Docker (Recommandé)

### Prérequis
- Docker et Docker Compose installés

### Lancer l'application

```bash
# Cloner/accéder au dossier du projet
cd Company_Landing_Page

# Démarrer les services
docker-compose up --build
```

L'application est accessible à : **http://localhost:8080**

### Arrêter les services

```bash
docker-compose down
```

## 🚀 Utilisation sans Docker

### Serveur local
```bash
# Python 3
python -m http.server 8000

# Ou Node.js avec http-server
npx http-server
```

Accédez à : `http://localhost:8000/app/`

## 📊 Fonctionnement

1. **Chargement de la configuration** : Le fichier `config.json` est chargé
2. **Récupération des données** : L'API gouvernementale est interrogée avec le SIREN
3. **Affichage des informations** : 
   - Nom de l'entreprise
   - Localisation et adresse
   - Secteur d'activité
   - Nombre d'établissements
   - Liste des dirigeants
4. **Affichage des domaines** : Les domaines/marques associées sont affichés en tuiles

## 🎨 Personnalisation

### Couleurs
Modifiez les couleurs principales dans `styles.css` :
- Couleur primaire : `#667eea` et `#764ba2`
- Remplacez ces couleurs par vos propres codes hex

### Police d'écriture
Modifiez la police dans `styles.css` :
```css
body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}
```

### Données d'entreprise
Modifiez le SIREN dans `config/config.json` pour afficher une autre entreprise.

## 📝 Exemple de résultat

La page affichera :
- **En-tête** : Logo et nom du site
- **Section principale** : Informations détaillées de l'entreprise
  - Description : "Nous sommes [nom] basés à [localisation], opérant dans [secteur]..."
  - Adresse complète
  - Commune et code postal
  - Activité principale
  - Nombre d'établissements
  - SIREN
  - Liste des dirigeants
- **Section domaines** : Tuiles des domaines/marques associés

## 🔗 API utilisée

L'application utilise l'API publique française :
- **Base URL** : `https://recherche-entreprises.api.gouv.fr/search`
- **Paramètre** : `q` (le SIREN de l'entreprise)

Documentation : https://recherche-entreprises.api.gouv.fr/

## 🚨 Notes importantes

1. L'API est publique et ne nécessite pas d'authentification
2. Pour éviter les problèmes CORS, il est recommandé d'utiliser un serveur local
3. Les images placeholder peuvent être remplacées par vos propres images
4. Testez avec d'autres numéros SIREN pour voir d'autres entreprises

## 📱 Responsive

La page s'adapte automatiquement à tous les écrans :
- Desktop (> 768px)
- Tablette (480px - 768px)
- Mobile (< 480px)

## 🛠️ Dépannage

### La page ne se charge pas avec Docker
- Vérifiez que le fichier `config/config.json` existe (copiez depuis `config.json.example` si nécessaire)
- Vérifiez les logs : `docker-compose logs`
- Assurez-vous que le port 8080 est disponible

### Les données de l'entreprise ne s'affichent pas
- Vérifiez que le SIREN est valide dans `config/config.json`
- Vérifiez la console JavaScript (F12) pour les erreurs
- Assurez-vous d'avoir une connexion Internet

### Images non chargées
- Vérifiez que les URLs des images sont correctes
- Utilisez des URLs HTTPS valides

### Configuration avec Docker Compose
- Pour modifier la configuration en cours d'exécution, changez `config/config.json`
- Si vous utilisez des volumes Docker, la modification prendra effet immédiatement

## 📄 Licence

Libre d'utilisation.
