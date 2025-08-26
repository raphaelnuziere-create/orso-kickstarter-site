# 🚀 Guide FileZilla pour Débutants - Upload sur OVH

## 📥 PARTIE 1 : Installer FileZilla

### Étape 1 : Télécharger FileZilla
1. **Allez sur** : https://filezilla-project.org/
2. **Cliquez** sur le gros bouton vert `Download FileZilla Client`
3. **Choisissez** votre système :
   - Mac : `FileZilla_xxx_macosx-x86.app.tar.bz2`
   - Windows : `FileZilla_xxx_win64-setup.exe`
4. **Téléchargez** et **installez** (suivez les instructions)

---

## 🔑 PARTIE 2 : Récupérer vos identifiants FTP sur OVH

### Étape 1 : Se connecter au Manager OVH
1. **Allez sur** : https://www.ovh.com/manager/
2. **Connectez-vous** avec vos identifiants OVH

### Étape 2 : Trouver vos accès FTP
1. **Cliquez sur** `Web Cloud` (menu de gauche)
2. **Cliquez sur** `Hébergements`
3. **Cliquez sur** votre hébergement (nom comme "cluster028" ou similaire)
4. **Cliquez sur** l'onglet `FTP - SSH`

### Étape 3 : Noter vos informations
Vous allez voir un tableau. Notez ces informations :

```
📝 MES INFOS FTP :
─────────────────
Serveur FTP : ftp.cluster028.hosting.ovh.net (exemple)
             └─> Le vôtre sera différent !

Login : monlogin123 (exemple)
        └─> C'est votre nom d'utilisateur

Mot de passe : [Vous devez le créer/modifier]
```

### Étape 4 : Créer/Modifier le mot de passe FTP
1. **Cliquez** sur les `...` à droite de votre login
2. **Cliquez** sur `Modifier le mot de passe`
3. **Créez** un mot de passe fort (min 8 caractères, avec chiffres)
4. **Notez-le** quelque part de sûr !
5. **Validez** et attendez 5 minutes

---

## 🔌 PARTIE 3 : Se connecter avec FileZilla

### Étape 1 : Ouvrir FileZilla
1. **Lancez** FileZilla (double-clic sur l'icône)

### Étape 2 : Entrer vos identifiants

En haut de FileZilla, vous voyez 4 champs. Remplissez-les :

```
┌─────────────────────────────────────────────────────┐
│ Hôte : ftp.cluster028.hosting.ovh.net              │
│        └─> Mettez VOTRE serveur FTP ici            │
│                                                     │
│ Nom d'utilisateur : monlogin123                    │
│                    └─> Mettez VOTRE login ici      │
│                                                     │
│ Mot de passe : ••••••••                           │
│               └─> Mettez VOTRE mot de passe        │
│                                                     │
│ Port : 21                                          │
│       └─> Laissez 21                               │
└─────────────────────────────────────────────────────┘
```

### Étape 3 : Se connecter
1. **Cliquez** sur le bouton `Connexion rapide`
2. **Si une fenêtre apparaît** "Certificat inconnu" → Cochez `Toujours faire confiance` → OK

### Étape 4 : Vérifier la connexion

✅ **Si c'est bon**, vous verrez :
- À gauche : Vos fichiers locaux (votre ordinateur)
- À droite : Les fichiers du serveur OVH
- En bas : "Connexion établie"

❌ **Si erreur** :
- "530 Login incorrect" → Vérifiez login/mot de passe
- "Connection timeout" → Vérifiez le serveur FTP
- Autre → Attendez 5 min et réessayez

---

## 📤 PARTIE 4 : Uploader vos fichiers

### Étape 1 : Générer le dossier "out" (si pas déjà fait)

**Dans le Terminal** :
```bash
cd /Users/raphaellebestplusbeauquejaime/orso-kickstarter-site
./deploy-ovh.sh
```

### Étape 2 : Naviguer dans FileZilla

#### CÔTÉ GAUCHE (Votre ordinateur) :
1. **Naviguez** vers votre projet
2. **Chemin** : `/Users/raphaellebestplusbeauquejaime/orso-kickstarter-site/out`
3. **Double-cliquez** sur les dossiers pour naviguer
4. **Vous devez voir** : index.html, _next, images, etc.

#### CÔTÉ DROIT (Serveur OVH) :
1. **Double-cliquez** sur le dossier `www`
2. **Vous êtes maintenant dans** `/www/`
3. **C'est ICI** qu'on va mettre les fichiers !

### Étape 3 : Nettoyer le serveur

**Dans le panneau de droite** (serveur) :
1. **Si vous voyez des fichiers** dans `/www/`
2. **Sélectionnez tout** : Ctrl+A (Windows) ou Cmd+A (Mac)
3. **Clic droit** → `Supprimer`
4. **Confirmez** la suppression

### Étape 4 : Uploader les fichiers

**Dans le panneau de gauche** (votre ordinateur) :
1. **Assurez-vous** d'être dans le dossier `out`
2. **Sélectionnez TOUT** : Ctrl+A (Windows) ou Cmd+A (Mac)
3. **Clic droit** sur la sélection
4. **Cliquez** sur `Envoyer`

### Étape 5 : Surveiller l'upload

En bas de FileZilla, vous verrez :
```
Fichiers en file d'attente : 127 fichiers
Transferts réussis : 45
Transferts échoués : 0
```

**Attendez** que tous les fichiers soient transférés (0 en file d'attente)

---

## ✅ PARTIE 5 : Vérifier que tout est bon

### Dans FileZilla (panneau de droite)

Après l'upload, dans `/www/` vous devez voir :
```
📁 /www/
  ├── 📄 index.html
  ├── 📄 404.html
  ├── 📁 _next/
  ├── 📁 images/
  └── 📄 .htaccess
```

⚠️ **ATTENTION** : Les fichiers doivent être directement dans `/www/`
- ✅ BON : `/www/index.html`
- ❌ MAUVAIS : `/www/out/index.html`

### Dans votre navigateur

1. **Allez sur** : http://votre-domaine.com
2. **Si vous voyez votre site** : 🎉 Parfait !
3. **Si "Félicitations OVH"** : Videz le cache (Ctrl+F5)
4. **Si erreur** : Vérifiez que les fichiers sont bien dans `/www/`

---

## 🆘 PROBLÈMES FRÉQUENTS

### "530 Login authentication failed"
**Solution** :
1. Retournez dans le Manager OVH
2. Réinitialisez le mot de passe FTP
3. Attendez 10 minutes
4. Réessayez

### "Connection timed out"
**Solution** :
1. Vérifiez que le serveur commence bien par `ftp.`
2. Vérifiez que le port est bien `21`
3. Désactivez temporairement votre antivirus/firewall

### Les fichiers ne s'uploadent pas
**Solution** :
1. Vérifiez que vous êtes bien dans `/www/` côté serveur
2. Vérifiez votre connexion internet
3. Essayez d'uploader fichier par fichier

### Le site affiche toujours "Félicitations"
**Solution** :
1. Vérifiez que `index.html` est bien dans `/www/`
2. Videz le cache : Ctrl+Shift+R
3. Attendez 5 minutes

---

## 💡 ASTUCES PRO

1. **Sauvegardez** vos identifiants FTP dans FileZilla :
   - Fichier → Gestionnaire de sites → Nouveau site

2. **Pour les mises à jour** futures :
   - Supprimez seulement les anciens fichiers
   - Uploadez les nouveaux

3. **Upload plus rapide** :
   - Utilisez une connexion ethernet plutôt que WiFi

---

## 📞 BESOIN D'AIDE ?

- **Support OVH** : 1007 (gratuit depuis fixe)
- **Chat OVH** : Dans le Manager (bulle en bas)
- **Forum OVH** : community.ovh.com

**Dites-leur** : "Je n'arrive pas à me connecter en FTP à mon hébergement"