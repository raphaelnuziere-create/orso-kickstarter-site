# 🚀 Guide de Déploiement Vercel - Étapes Détaillées

## ✅ Préparation (FAIT)

Le projet est maintenant prêt pour Vercel :
- ✅ Code corrigé et optimisé
- ✅ Images meta ajoutées
- ✅ Configuration Vercel créée
- ✅ Git initialisé avec commit initial

---

## 📋 ÉTAPE 1 : Créer un compte GitHub et pusher le code

### 1.1 Créer un compte GitHub (si pas déjà fait)

1. Va sur https://github.com
2. Clique sur "Sign up"
3. Entre ton email et crée un mot de passe
4. Choisis un nom d'utilisateur
5. Vérifie ton email

### 1.2 Créer un nouveau repository

1. Une fois connecté, clique sur le "+" en haut à droite
2. Sélectionne "New repository"
3. **Nom du repository** : `orso-kickstarter-site`
4. **Description** : "Site Kickstarter pour Orso Story"
5. **Visibilité** : Private (pour garder ton code privé)
6. **NE PAS** cocher "Initialize this repository with..."
7. Clique sur "Create repository"

### 1.3 Connecter ton projet local à GitHub

GitHub va t'afficher des commandes. Dans ton terminal, exécute :

```bash
# Ajoute GitHub comme remote
git remote add origin https://github.com/TON-USERNAME/orso-kickstarter-site.git

# Renomme la branche principale
git branch -M main

# Pousse ton code
git push -u origin main
```

**Si GitHub demande tes identifiants :**
- Username : ton nom d'utilisateur GitHub
- Password : utilise un Personal Access Token (pas ton mot de passe)
  
Pour créer un token :
1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Coche "repo"
4. Generate token
5. Copie le token et utilise-le comme password

---

## 🎯 ÉTAPE 2 : Déployer sur Vercel

### 2.1 Créer un compte Vercel

1. Va sur https://vercel.com/signup
2. Clique sur "Continue with GitHub"
3. Autorise Vercel à accéder à ton GitHub
4. Complète ton profil si demandé

### 2.2 Importer ton projet

1. Une fois connecté, tu arrives sur le dashboard
2. Clique sur "Add New..." → "Project"
3. Tu verras "Import Git Repository"
4. Cherche `orso-kickstarter-site` dans la liste
5. Clique sur "Import"

### 2.3 Configuration du projet

Vercel détecte automatiquement Next.js ! Tu verras :

```
Framework Preset: Next.js ✅
Build Command: npm run build
Output Directory: .next
Install Command: npm install
```

**NE CHANGE RIEN**, Vercel a tout configuré automatiquement.

### 2.4 Variables d'environnement (optionnel)

Si tu as des clés API (EmailJS par exemple), ajoute-les ici :
- Clique sur "Environment Variables"
- Ajoute tes variables si nécessaire

### 2.5 Déployer !

1. Clique sur le bouton "Deploy"
2. Attends 1-2 minutes
3. 🎉 Ton site est en ligne !

Vercel te donnera une URL comme : `orso-kickstarter-site.vercel.app`

---

## 🌐 ÉTAPE 3 : Connecter ton domaine OVH

### 3.1 Ajouter le domaine dans Vercel

1. Dans Vercel, va dans ton projet
2. Clique sur "Settings" (en haut)
3. Dans le menu gauche, clique sur "Domains"
4. Entre ton domaine : `orso-story.com` (ou ton domaine)
5. Clique sur "Add"

### 3.2 Vercel te donne les DNS à configurer

Vercel va t'afficher quelque chose comme :

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**GARDE CETTE PAGE OUVERTE** pour l'étape suivante.

### 3.3 Configurer les DNS dans OVH

1. Connecte-toi au Manager OVH : https://www.ovh.com/manager/
2. Va dans : `Web Cloud` → `Noms de domaine` → Ton domaine
3. Clique sur l'onglet "Zone DNS"
4. **Supprime** les anciennes entrées A et CNAME (s'il y en a)

5. **Ajouter l'enregistrement A :**
   - Clique sur "Ajouter une entrée"
   - Sélectionne "A"
   - Sous-domaine : laisse vide
   - Cible : `76.76.21.21`
   - TTL : Par défaut
   - Valider

6. **Ajouter l'enregistrement CNAME :**
   - Clique sur "Ajouter une entrée"
   - Sélectionne "CNAME"
   - Sous-domaine : `www`
   - Cible : `cname.vercel-dns.com.` (avec le point à la fin)
   - TTL : Par défaut
   - Valider

### 3.4 Attendre la propagation

- Retourne dans Vercel
- Tu verras ton domaine avec un statut
- Quand c'est vert avec "Valid Configuration" → C'EST BON !

**Temps d'attente :**
- Configuration Vercel : 5-10 minutes
- Propagation DNS : 10 minutes à 24 heures
- HTTPS : Automatique dès que les DNS sont OK

---

## ✅ ÉTAPE 4 : Vérification

### Test rapide :
1. Va sur https://ton-domaine.com
2. Si tu vois ton site → PARFAIT !
3. Si tu vois "Invalid Configuration" → Attends encore

### Vérifier les DNS :
```bash
# Dans le terminal
nslookup ton-domaine.com
```

Doit retourner : 76.76.21.21

---

## 🔄 ÉTAPE 5 : Mises à jour futures

Pour mettre à jour ton site :

```bash
# Faire tes modifications
git add .
git commit -m "Description des changements"
git push
```

**C'EST TOUT !** Vercel redéploie automatiquement en 1 minute.

---

## 📱 Dashboard Vercel

Dans ton dashboard Vercel tu peux :
- Voir les déploiements en temps réel
- Voir les analytics (visiteurs, performance)
- Gérer les domaines
- Voir les logs d'erreur

URL du dashboard : https://vercel.com/dashboard

---

## 🆘 Problèmes fréquents

### "GitHub repository not found"
→ Vérifie que tu as bien pushé ton code sur GitHub

### "Build failed"
→ Vérifie les logs dans Vercel, souvent c'est une dépendance manquante

### "Invalid Configuration" pour le domaine
→ Les DNS ne sont pas encore propagés, attends 1h

### "404 Not Found"
→ Vérifie que le build s'est bien passé dans Vercel

---

## 💡 Avantages Vercel vs OVH

| Aspect | OVH + FileZilla | Vercel |
|--------|-----------------|---------|
| Mise en ligne | 30 minutes | 2 minutes |
| Mise à jour | Upload FTP manuel | Git push automatique |
| HTTPS | Configuration manuelle | Automatique |
| Performance | Serveur France | CDN mondial |
| Analytics | Aucun | Inclus |
| Coût | 5-10€/mois | GRATUIT |

---

## 🎉 Félicitations !

Ton site est maintenant :
- ✅ En ligne mondialement
- ✅ Super rapide (CDN)
- ✅ Sécurisé (HTTPS)
- ✅ Mis à jour automatiquement
- ✅ Gratuit !

**Prochaine étape** : Partage ton site Kickstarter ! 🚀