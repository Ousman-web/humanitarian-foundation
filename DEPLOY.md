# Déploiement sur Vercel - Fondation Cheick Hassan

## Méthode 1 : Déploiement via GitHub (Recommandé)

### 1. Créer un repository GitHub
1. Allez sur https://github.com et connectez-vous
2. Cliquez sur "New repository"
3. Nommez-le : `fondation-cheick-hassan`
4. Rendez-le public ou privé
5. NE cochez PAS "Initialize with README"
6. Cliquez sur "Create repository"

### 2. Pousser le code sur GitHub
Depuis votre terminal local :
```bash
git init
git add .
git commit -m "Initial commit - Fondation Cheick Hassan"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/fondation-cheick-hassan.git
git push -u origin main
```

### 3. Déployer sur Vercel
1. Allez sur https://vercel.com
2. Cliquez sur "Sign Up" et connectez-vous avec GitHub
3. Cliquez sur "Add New Project"
4. Sélectionnez votre repository `fondation-cheick-hassan`
5. Vercel détectera automatiquement qu'il s'agit d'un projet Vite
6. Configurez les variables d'environnement :
   - `VITE_SUPABASE_URL` : Votre URL Supabase
   - `VITE_SUPABASE_ANON_KEY` : Votre clé anonyme Supabase
7. Cliquez sur "Deploy"

### 4. Configurer le domaine personnalisé
1. Une fois déployé, allez dans "Settings" > "Domains"
2. Ajoutez `cheickhassan.org` et `www.cheickhassan.org`
3. Suivez les instructions pour configurer les DNS chez votre registraire de domaine

## Méthode 2 : Déploiement via Vercel CLI

### 1. Installer Vercel CLI
```bash
npm i -g vercel
```

### 2. Se connecter à Vercel
```bash
vercel login
```

### 3. Déployer
```bash
vercel
```

### 4. Déployer en production
```bash
vercel --prod
```

## Configuration des Variables d'Environnement

Après le déploiement, ajoutez les variables d'environnement dans Vercel :

1. Allez dans votre projet sur Vercel
2. Settings > Environment Variables
3. Ajoutez :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## Domaine Personnalisé

Pour utiliser **cheickhassan.org** :

### Chez votre registraire de domaine (GoDaddy, Namecheap, etc.) :

Ajoutez ces enregistrements DNS :

**Type A :**
- Host : `@`
- Value : `76.76.21.21`

**Type CNAME :**
- Host : `www`
- Value : `cname.vercel-dns.com`

**Temps de propagation :** 24-48 heures maximum

## Redéploiement Automatique

Chaque fois que vous poussez du code sur GitHub, Vercel redéploiera automatiquement votre site !

## Support

Si vous avez des questions, consultez :
- Documentation Vercel : https://vercel.com/docs
- Documentation Vite : https://vitejs.dev
