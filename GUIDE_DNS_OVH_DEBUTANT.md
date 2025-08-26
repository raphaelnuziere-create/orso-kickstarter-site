# 🎯 Guide Complet Configuration DNS OVH pour Débutants

## 📖 Comprendre les DNS (en simple)

**DNS = L'annuaire d'Internet**
- Comme un annuaire téléphonique qui traduit un nom en numéro
- DNS traduit `orso-app.com` → `213.186.33.5` (adresse IP)

### Les types d'enregistrements DNS :
- **Type A** : Pointe un nom vers une adresse IP (ex: orso-app.com → 213.186.33.5)
- **CNAME** : Crée un alias (ex: www.orso-app.com → orso-app.com)
- **MX** : Pour les emails (on n'en a pas besoin pour le site)

---

## 🔍 ÉTAPE 1 : Trouver l'IP de votre hébergement OVH

### Option A : Si vous avez un hébergement web OVH

1. **Connectez-vous** : https://www.ovh.com/manager/
2. **Cliquez sur** : `Web Cloud` (menu de gauche)
3. **Cliquez sur** : `Hébergements`
4. **Sélectionnez** votre hébergement
5. **Dans l'onglet** `Informations générales`
6. **Cherchez** : "IPv4" → Notez cette adresse (ex: 213.186.33.5)

### Option B : Si vous avez un VPS OVH

1. **Dans le manager** : `Bare Metal Cloud` → `VPS`
2. **Sélectionnez** votre VPS
3. **L'IP est affichée** dans le tableau de bord

### ⚠️ IMPORTANT : Notez cette IP quelque part !
```
Mon IP OVH : ___.___.___.___ 
```

---

## 🛠 ÉTAPE 2 : Accéder à la configuration DNS

1. **Dans le Manager OVH**, allez dans : `Web Cloud`
2. **Cliquez sur** : `Noms de domaine`
3. **Cliquez sur** votre domaine (ex: orso-app.com)
4. **Cliquez sur l'onglet** : `Zone DNS`

### Ce que vous devez voir :
- Un tableau avec des lignes
- Colonnes : Type, Sous-domaine, Cible, TTL, Actions

---

## ✏️ ÉTAPE 3 : Configurer les enregistrements DNS

### 🗑 D'abord, supprimer les anciens enregistrements

Cherchez et **supprimez** (icône poubelle) ces lignes si elles existent :
- Type A avec sous-domaine vide ou "@"
- Type A avec sous-domaine "www"
- Type CNAME avec sous-domaine "www"

### ➕ Ensuite, ajouter les nouveaux enregistrements

#### 1. Ajouter l'enregistrement pour le domaine principal

**Cliquez sur** : `Ajouter une entrée`

**Sélectionnez** : `A`

**Remplissez** :
```
Sous-domaine : [laisser vide]
Cible : [votre IP OVH notée plus haut]
TTL : Par défaut
```

**Cliquez** : `Suivant` puis `Confirmer`

#### 2. Ajouter l'enregistrement pour www

**Cliquez sur** : `Ajouter une entrée`

**Sélectionnez** : `A`

**Remplissez** :
```
Sous-domaine : www
Cible : [votre IP OVH notée plus haut]
TTL : Par défaut
```

**Cliquez** : `Suivant` puis `Confirmer`

---

## ✅ ÉTAPE 4 : Vérifier votre configuration

Votre zone DNS devrait maintenant avoir ces lignes :

```
Type    Sous-domaine    Cible           TTL
A       (vide)          213.186.33.5    3600
A       www             213.186.33.5    3600
```

(Remplacez 213.186.33.5 par VOTRE IP)

---

## 📤 ÉTAPE 5 : Uploader votre site

### Via le File Manager OVH (plus simple pour débutants)

1. **Dans le Manager** : `Web Cloud` → `Hébergements` → Votre hébergement
2. **Cliquez sur** : `FTP - SSH`
3. **Cliquez sur** : `FTP Explorer`
4. **Naviguez vers** : `/www/` (ou `/public_html/`)
5. **Supprimez** tous les fichiers existants
6. **Uploadez** tous les fichiers du dossier `out/` de votre projet

### Via FTP (FileZilla)

1. **Téléchargez FileZilla** : https://filezilla-project.org/
2. **Dans le Manager OVH** : `FTP - SSH` → Notez vos identifiants
3. **Dans FileZilla**, entrez :
   - Hôte : ftp.cluster0XX.hosting.ovh.net
   - Identifiant : votre-login
   - Mot de passe : votre-mot-de-passe
   - Port : 21
4. **Connectez-vous**
5. **À gauche** : naviguez vers le dossier `out/` de votre projet
6. **À droite** : naviguez vers `/www/`
7. **Sélectionnez tout** à gauche et glissez vers la droite

---

## ⏱ ÉTAPE 6 : Attendre la propagation

### Temps d'attente :
- **Minimum** : 10 minutes
- **Généralement** : 1-2 heures  
- **Maximum** : 48 heures

### Tester si ça marche :

1. **Ouvrez** : https://www.whatsmydns.net/
2. **Entrez** votre domaine (ex: orso-app.com)
3. **Vérifiez** que l'IP affichée est bien celle d'OVH

---

## 🚨 Problèmes fréquents et solutions

### "Erreur 403 Forbidden"
→ Vérifiez qu'il y a bien un fichier `index.html` dans `/www/`

### "Ce site est inaccessible"
→ Les DNS ne sont pas encore propagés, attendez encore

### "Your connection is not private" (HTTPS)
→ Le certificat SSL n'est pas encore activé
→ Dans le Manager : Hébergements → Multisite → Roue dentée → Cochez SSL

### "Le site affiche une page OVH"
→ Les fichiers ne sont pas au bon endroit
→ Vérifiez que vous avez bien mis les fichiers dans `/www/`

---

## 📱 Contact Support OVH

Si ça ne marche pas après 48h :

**Téléphone** : 1007 (gratuit depuis fixe)
**Chat** : Dans le Manager OVH (bulle en bas à droite)
**Dire** : "J'ai configuré mes DNS mais mon site n'est pas accessible"

---

## 🎉 Checklist finale

- [ ] J'ai noté l'IP de mon hébergement OVH
- [ ] J'ai ajouté l'enregistrement A pour le domaine principal
- [ ] J'ai ajouté l'enregistrement A pour www
- [ ] J'ai uploadé les fichiers du dossier `out/` dans `/www/`
- [ ] J'ai activé le SSL dans Multisite
- [ ] J'ai attendu au moins 2 heures

Si tout est coché et que ça ne marche pas → Contactez le support OVH !