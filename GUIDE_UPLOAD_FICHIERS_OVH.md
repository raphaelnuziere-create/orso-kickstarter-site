# 📤 Guide Détaillé : Uploader vos fichiers sur OVH

## 🎯 AVANT DE COMMENCER : Générer le dossier "out"

### Étape 1 : Ouvrir le Terminal
- **Sur Mac** : Cmd + Espace → tapez "Terminal" → Entrée
- **Sur Windows** : Clic droit sur le dossier du projet → "Git Bash Here" ou "Ouvrir dans le Terminal"

### Étape 2 : Naviguer vers votre projet
```bash
cd /Users/raphaellebestplusbeauquejaime/orso-kickstarter-site
```

### Étape 3 : Générer le site
```bash
./deploy-ovh.sh
```

**Résultat** : Un nouveau dossier `out` va apparaître dans votre projet avec tous les fichiers du site.

---

## 📁 MÉTHODE 1 : FTP Explorer (Directement dans OVH) - RECOMMANDÉ POUR DÉBUTANTS

### 🔐 Étape 1 : Se connecter au Manager OVH
1. Allez sur : https://www.ovh.com/manager/
2. Entrez vos identifiants
3. Cliquez sur "Connexion"

### 📂 Étape 2 : Accéder au FTP Explorer
1. Cliquez sur `Web Cloud` (menu de gauche)
2. Cliquez sur `Hébergements`
3. Cliquez sur votre hébergement (il a un nom comme "clusterXXX")
4. Cliquez sur l'onglet `FTP - SSH`
5. Cliquez sur le bouton bleu `FTP Explorer`

### 🔍 Étape 3 : Naviguer vers le bon dossier

Quand FTP Explorer s'ouvre, vous voyez une interface comme l'explorateur de fichiers :

1. **Double-cliquez** sur le dossier `www`
   - ⚠️ Si vous ne voyez pas `www`, cherchez `public_html` ou `htdocs`

2. **Vous êtes maintenant dans** `/www/`
   - C'est ICI qu'il faut mettre vos fichiers !

### 🗑️ Étape 4 : Nettoyer le dossier (IMPORTANT !)

Si vous voyez des fichiers dans `/www/` :
1. Sélectionnez tout (Ctrl+A ou Cmd+A)
2. Cliquez sur l'icône poubelle 🗑️ pour supprimer
3. Confirmez la suppression

### 📤 Étape 5 : Uploader vos fichiers

#### Option A : Glisser-déposer (Plus simple)
1. **Ouvrez** l'explorateur de fichiers de votre ordinateur
2. **Naviguez** vers : `/Users/raphaellebestplusbeauquejaime/orso-kickstarter-site/out/`
3. **Sélectionnez TOUT** le contenu du dossier `out` (Ctrl+A ou Cmd+A)
   - ⚠️ Sélectionnez le CONTENU, pas le dossier `out` lui-même !
4. **Glissez** les fichiers vers la fenêtre FTP Explorer
5. **Attendez** que l'upload se termine (barre de progression)

#### Option B : Bouton Upload
1. Cliquez sur le bouton `Upload` (flèche vers le haut)
2. Cliquez sur `Parcourir`
3. Naviguez vers le dossier `out`
4. Sélectionnez TOUS les fichiers et dossiers
5. Cliquez sur `Ouvrir`
6. Cliquez sur `Upload`

### ✅ Étape 6 : Vérifier l'upload

Après l'upload, vous devriez voir dans `/www/` :
```
/www/
  ├── 404.html
  ├── index.html
  ├── _next/          (dossier)
  ├── images/         (dossier)
  └── .htaccess
```

⚠️ **IMPORTANT** : Les fichiers doivent être DIRECTEMENT dans `/www/`, pas dans `/www/out/` !

---

## 💻 MÉTHODE 2 : FileZilla (Client FTP externe)

### 📥 Étape 1 : Installer FileZilla
1. Téléchargez : https://filezilla-project.org/download.php?type=client
2. Installez le logiciel

### 🔑 Étape 2 : Récupérer vos identifiants FTP

Dans le Manager OVH :
1. `Web Cloud` → `Hébergements` → Votre hébergement
2. Onglet `FTP - SSH`
3. Notez :
   - **Serveur FTP** : ftp.clusterXXX.hosting.ovh.net
   - **Login** : votre-login
   - **Mot de passe** : [Cliquez sur "..." → "Modifier le mot de passe" si vous ne l'avez pas]

### 🔌 Étape 3 : Se connecter avec FileZilla

En haut de FileZilla :
```
Hôte : ftp.clusterXXX.hosting.ovh.net
Nom d'utilisateur : votre-login
Mot de passe : votre-mot-de-passe
Port : 21
```

Cliquez sur `Connexion rapide`

### 📁 Étape 4 : Naviguer et uploader

**Côté gauche** (votre ordinateur) :
1. Naviguez vers : `/Users/raphaellebestplusbeauquejaime/orso-kickstarter-site/out/`

**Côté droit** (serveur OVH) :
1. Double-cliquez sur `www` pour entrer dedans
2. Supprimez tout ce qui s'y trouve (clic droit → Supprimer)

**Upload** :
1. Sélectionnez TOUT dans le panneau de gauche (dans `out`)
2. Faites un clic droit → "Envoyer"
3. Attendez que tous les transferts soient terminés

---

## 🚨 ERREURS FRÉQUENTES ET SOLUTIONS

### ❌ "Erreur 403 Forbidden" après upload
**Problème** : Les fichiers ne sont pas au bon endroit
**Solution** : Vérifiez que `index.html` est bien dans `/www/` et pas dans `/www/out/`

### ❌ "Le site affiche toujours la page OVH"
**Problème** : Cache du navigateur
**Solution** : 
1. Videz le cache (Ctrl+Shift+R ou Cmd+Shift+R)
2. Essayez en navigation privée
3. Attendez 5 minutes

### ❌ "Impossible de se connecter en FTP"
**Problème** : Mauvais identifiants
**Solution** : 
1. Réinitialisez le mot de passe FTP dans le Manager OVH
2. Attendez 5 minutes
3. Réessayez

### ❌ "Upload très lent"
**Problème** : Connexion internet ou beaucoup de fichiers
**Solution** : 
1. Patientez, c'est normal pour un premier upload
2. Utilisez FileZilla qui gère mieux les gros uploads

---

## ✅ VÉRIFICATION FINALE

1. **Allez sur votre site** : http://votre-domaine.com
2. **Si vous voyez votre site** : 🎉 Bravo !
3. **Si vous voyez "Félicitations OVH"** : Les fichiers ne sont pas au bon endroit
4. **Si erreur** : Attendez 10 minutes et réessayez

---

## 💡 CONSEILS PRO

1. **Toujours supprimer** les anciens fichiers avant d'uploader les nouveaux
2. **Ne jamais** mettre le dossier `out` lui-même, seulement son CONTENU
3. **Gardez** le fichier `.htaccess` qu'on a créé
4. **Pour les mises à jour** : Répétez juste les étapes d'upload

---

## 📞 BESOIN D'AIDE ?

Si après 30 minutes ça ne marche toujours pas :
- **Support OVH** : 1007 (gratuit)
- **Chat OVH** : Dans le Manager (bulle en bas à droite)
- **Dites** : "J'ai uploadé mes fichiers dans /www/ mais mon site ne s'affiche pas"