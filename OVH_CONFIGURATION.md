# Configuration OVH pour votre site Orso

## 🚀 Étapes de déploiement

### 1. Préparer les fichiers
```bash
./deploy-ovh.sh
```

### 2. Configuration DNS sur OVH Manager

1. **Connectez-vous** à votre [Manager OVH](https://www.ovh.com/manager/)

2. **Accédez à votre domaine** :
   - Web Cloud → Noms de domaine → Votre domaine

3. **Configurez les zones DNS** :
   ```
   Type A    @     → IP de votre hébergement OVH
   Type A    www   → IP de votre hébergement OVH
   ```
   
   Ou si vous utilisez un CDN :
   ```
   Type CNAME    www → votre-domaine.com
   ```

### 3. Upload FTP

#### Informations de connexion FTP (à récupérer dans votre manager OVH) :
- **Serveur** : ftp.clusterXXX.hosting.ovh.net
- **Login** : votre-login
- **Mot de passe** : votre-mot-de-passe
- **Port** : 21

#### Via FileZilla ou autre client FTP :
1. Connectez-vous avec vos identifiants
2. Naviguez vers `/www/` (ou `/public_html/`)
3. Uploadez tout le contenu du dossier `out/`
4. Uploadez le fichier `.htaccess` à la racine

### 4. Configuration SSL (HTTPS)

Dans le Manager OVH :
1. Web Cloud → Hébergements → Votre hébergement
2. Onglet "Multisite"
3. Cliquez sur la roue dentée → "Modifier"
4. Cochez "SSL" et "www"
5. Validez

### 5. Variables d'environnement

Si vous avez des variables d'environnement (API keys, etc.) :
1. Créez un fichier `.env.local` en local (ne pas commiter)
2. Pour OVH, configurez-les dans le Manager :
   - Hébergements → Configuration → Variables d'environnement

## 🔄 Déploiement automatique avec GitHub Actions

1. **Dans GitHub**, allez dans Settings → Secrets → Actions
2. **Ajoutez ces secrets** :
   - `FTP_SERVER` : ftp.clusterXXX.hosting.ovh.net
   - `FTP_USERNAME` : votre-login-ftp
   - `FTP_PASSWORD` : votre-mot-de-passe

3. **Push sur main** déclenchera automatiquement le déploiement

## ✅ Vérification

Après 10-30 minutes (propagation DNS), testez :
- http://votre-domaine.com
- https://votre-domaine.com
- http://www.votre-domaine.com
- https://www.votre-domaine.com

## 🛠 Dépannage

### Erreur 403 Forbidden
- Vérifiez les permissions des fichiers (644 pour les fichiers, 755 pour les dossiers)
- Vérifiez que index.html existe dans /www/

### Site non accessible
- Vérifiez la propagation DNS : https://www.whatsmydns.net/
- Attendez jusqu'à 48h pour la propagation complète

### Images non affichées
- Vérifiez les chemins dans le code
- Assurez-vous que les images sont dans /out/images/

## 📞 Support OVH
- Téléphone : 1007 (gratuit depuis une ligne OVH)
- Chat : Disponible dans le Manager
- Tickets : Via le Manager OVH