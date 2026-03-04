# 🚀 GUIDE DE DÉPLOIEMENT - Humanitarian Foundation

## ✅ ÉTAPE 1 : CRÉER UN COMPTE VERCEL (5 minutes)

1. **Allez sur** : https://vercel.com/signup
2. **Cliquez sur** "Continue with GitHub"
3. **Connectez-vous** à votre compte GitHub
4. **Autorisez** Vercel à accéder à votre GitHub

---

## 📦 ÉTAPE 2 : IMPORTER LE PROJET (2 minutes)

1. **Dans le tableau de bord Vercel**, cliquez sur **"Add New"** → **"Project"**
2. **Sélectionnez** le repository GitHub de votre site
3. **Cliquez sur** "Import"

---

## ⚙️ ÉTAPE 3 : CONFIGURER LES VARIABLES D'ENVIRONNEMENT (3 minutes)

**IMPORTANT** : Avant de déployer, vous devez ajouter ces variables d'environnement :

1. **Dans la page de configuration du projet**, descendez à la section **"Environment Variables"**

2. **Ajoutez ces 2 variables** :

   **Variable 1 :**
   - Name: `VITE_SUPABASE_URL`
   - Value: `https://wgygauxfyadfgeuiltrd.supabase.co`

   **Variable 2 :**
   - Name: `VITE_SUPABASE_ANON_KEY`
   - Value: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndneWdhdXhmeWFkZmdldWlsdHJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI1NzcwNDQsImV4cCI6MjA4ODE1MzA0NH0.gq1tFlmru-uRjSXcYKh7bB7wWcvSrnrXJCmotK8R-E4`

3. **Cliquez sur "Add"** pour chaque variable

---

## 🎯 ÉTAPE 4 : DÉPLOYER LE SITE (1 minute)

1. **Cliquez sur** "Deploy"
2. **Attendez** 2-3 minutes pendant que Vercel construit et déploie votre site
3. **Une fois terminé**, vous verrez : ✅ "Deployment successful"

---

## 🌐 ÉTAPE 5 : ACCÉDER À VOTRE SITE

Vercel vous donnera une URL comme :
- `https://votre-projet.vercel.app`

**C'est fait !** Votre site est maintenant en ligne et accessible au monde entier ! 🎉

---

## 🔄 MISES À JOUR AUTOMATIQUES

Chaque fois que vous modifierez votre code sur GitHub, Vercel redéployera automatiquement votre site !

---

## 🆘 BESOIN D'AIDE ?

Si vous rencontrez des problèmes :
1. Vérifiez que les variables d'environnement sont bien configurées
2. Consultez les logs de déploiement dans Vercel
3. Assurez-vous que votre repository GitHub contient tous les fichiers

---

## 📋 CHECKLIST FINALE

- [ ] Compte Vercel créé
- [ ] Projet importé depuis GitHub
- [ ] Variables d'environnement ajoutées (VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY)
- [ ] Site déployé avec succès
- [ ] Site accessible en ligne

**Temps total estimé : 10-15 minutes**
