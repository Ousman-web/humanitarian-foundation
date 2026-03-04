# 🚀 GUIDE SIMPLE - PUBLIER VOTRE SITE SUR NETLIFY

## ✨ OPTION 1 : DÉPLOIEMENT ULTRA-SIMPLE (Drag & Drop - 5 MINUTES)

### ÉTAPE 1 : Créer un compte Netlify (2 minutes)
1. Allez sur : **https://app.netlify.com/signup**
2. Inscrivez-vous avec votre email ou GitHub
3. Confirmez votre email

### ÉTAPE 2 : Préparer le dossier (1 minute)
1. Localisez le dossier **`dist`** dans votre projet
2. C'est ce dossier que vous allez uploader

### ÉTAPE 3 : Uploader votre site (2 minutes)
1. Une fois connecté à Netlify, vous verrez une grande zone qui dit **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"**
2. **Glissez-déposez** le dossier **`dist`** dans cette zone
3. Attendez 30 secondes... Et c'est tout ! 🎉

### ÉTAPE 4 : Configurer les variables d'environnement (2 minutes)
⚠️ **IMPORTANT** : Pour que la base de données fonctionne :

1. Dans Netlify, allez dans **Site settings** → **Environment variables**
2. Cliquez sur **"Add a variable"**
3. Ajoutez ces 2 variables :

   **Variable 1 :**
   - Key: `VITE_SUPABASE_URL`
   - Value: `https://wgygauxfyadfgeuiltrd.supabase.co`

   **Variable 2 :**
   - Key: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndneWdhdXhmeWFkZmdldWlsdHJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1NzcwNDQsImV4cCI6MjA4ODE1MzA0NH0.gq1tFlmru-uRjSXcYKh7bB7wWcvSrnrXJCmotK8R-E4`

4. Après avoir ajouté les variables, allez dans **Deploys** → cliquez sur **"Trigger deploy"** → **"Deploy site"**

### ÉTAPE 5 : Obtenir votre URL
Votre site sera accessible à une URL comme :
- `https://votre-site-random123.netlify.app`

**Vous pouvez changer le nom** :
- Allez dans **Site settings** → **Site details** → **Change site name**
- Choisissez un nom disponible (ex: `humanitarian-foundation`)
- Votre URL devient : `https://humanitarian-foundation.netlify.app`

---

## 🔄 OPTION 2 : DÉPLOIEMENT AVEC GITHUB (Automatique)

Si vous préférez des mises à jour automatiques :

### ÉTAPE 1 : Créer un compte Netlify
1. Allez sur : **https://app.netlify.com/signup**
2. Cliquez sur **"Continue with GitHub"**

### ÉTAPE 2 : Importer le projet
1. Cliquez sur **"Add new site"** → **"Import an existing project"**
2. Choisissez **GitHub**
3. Sélectionnez votre repository
4. Netlify détectera automatiquement la configuration !

### ÉTAPE 3 : Configurer les variables (IMPORTANT)
Avant de déployer :
1. Descendez à **"Advanced settings"** → **"New variable"**
2. Ajoutez les 2 variables d'environnement (voir Option 1, Étape 4)

### ÉTAPE 4 : Déployer
1. Cliquez sur **"Deploy site"**
2. Attendez 2-3 minutes
3. ✅ Votre site est en ligne !

**Bonus** : Chaque modification sur GitHub redéployera automatiquement le site !

---

## 📋 CHECKLIST RAPIDE

- [ ] Compte Netlify créé
- [ ] Dossier `dist` uploadé (Option 1) OU Repository GitHub connecté (Option 2)
- [ ] Variables d'environnement ajoutées (VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY)
- [ ] Site redéployé après ajout des variables
- [ ] Site accessible et fonctionnel

---

## 🎯 QUELLE OPTION CHOISIR ?

**Choisissez l'OPTION 1** si :
- Vous voulez publier MAINTENANT sans complications
- Vous n'avez pas de compte GitHub
- Vous voulez tester rapidement

**Choisissez l'OPTION 2** si :
- Vous avez déjà un repository GitHub
- Vous voulez des mises à jour automatiques
- Vous prévoyez de modifier le site régulièrement

---

## ⏱️ TEMPS TOTAL

- **Option 1 (Drag & Drop)** : 5-7 minutes
- **Option 2 (GitHub)** : 10-12 minutes

---

## 🆘 PROBLÈME ?

Si le site ne fonctionne pas correctement après le déploiement :
1. Vérifiez que les variables d'environnement sont bien configurées
2. Redéployez le site après avoir ajouté les variables
3. Consultez les logs de déploiement dans l'onglet "Deploys"

---

## ✅ FÉLICITATIONS !

Votre site est maintenant en ligne et accessible au monde entier ! 🌍🎉
