# 🎯 Configuration Multisite OVH - Guide Simple

## 📌 ÉTAPE IMPORTANTE : Lier votre domaine à l'hébergement

Avec un hébergement multisite OVH, vous devez D'ABORD lier votre domaine à votre hébergement !

---

## 🔗 ÉTAPE 1 : Ajouter votre domaine au Multisite

1. **Connectez-vous** au Manager OVH : https://www.ovh.com/manager/

2. **Naviguez vers** :
   ```
   Web Cloud → Hébergements → [Choisissez votre hébergement]
   ```

3. **Cliquez sur l'onglet** : `Multisite`

4. **Cliquez sur** : `Ajouter un domaine ou sous-domaine`

5. **Choisissez** :
   - ✅ `Ajouter un domaine enregistré chez OVH`
   - Sélectionnez votre domaine dans la liste

6. **Configuration** :
   ```
   Domaine : orso-app.com (ou votre domaine)
   Dossier racine : www  (⚠️ IMPORTANT : gardez "www")
   ✅ Cochez : SSL
   ✅ Cochez : www (pour avoir www.orso-app.com aussi)
   ```

7. **Cliquez** : `Suivant`

8. **Vérifiez** le résumé et cliquez : `Valider`

---

## ⏱ ÉTAPE 2 : Attendre la configuration automatique

### OVH va AUTOMATIQUEMENT :
- ✅ Configurer les DNS pour vous
- ✅ Pointer votre domaine vers votre hébergement
- ✅ Installer le certificat SSL (HTTPS)

### Temps d'attente :
- **Configuration multisite** : 5-30 minutes
- **Propagation DNS** : 1-24 heures
- **SSL** : 15 minutes - 2 heures

---

## 📁 ÉTAPE 3 : Uploader votre site

### Où mettre vos fichiers :

1. **Via FTP Explorer** (dans le Manager OVH) :
   - Allez dans : `FTP - SSH` → `FTP Explorer`
   - Naviguez vers : `/www/`
   - Uploadez TOUT le contenu du dossier `out/`

### Structure des dossiers :
```
/www/
  ├── index.html        ← Votre page d'accueil
  ├── 404.html
  ├── _next/           ← Dossier Next.js
  ├── images/          ← Vos images
  └── .htaccess        ← Configuration Apache
```

---

## ✅ ÉTAPE 4 : Vérifier le statut

1. **Dans l'onglet** `Multisite`

2. **Vérifiez les colonnes** :
   - **SSL** : Doit afficher "Activé" (ou "En cours de génération")
   - **Statut** : Doit afficher "Activé"

3. **Si SSL affiche** "À générer" :
   - Cliquez sur la roue dentée → `Regénérer le certificat SSL`

---

## 🚨 Résolution de problèmes

### "Le domaine n'est pas encore lié"
→ Attendez 30 minutes et rechargez la page

### "Erreur lors de l'ajout du multisite"
→ Le domaine est peut-être déjà ajouté. Supprimez-le et réajoutez-le.

### "Page OVH au lieu de mon site"
→ Vos fichiers ne sont pas dans `/www/`
→ Vérifiez que vous avez bien uploadé le contenu de `out/`

### "This site can't be reached"
→ Les DNS ne sont pas encore propagés
→ Testez sur : https://www.whatsmydns.net/

---

## 📋 Checklist Multisite

- [ ] Domaine ajouté dans l'onglet Multisite
- [ ] Dossier racine = www
- [ ] SSL coché
- [ ] www coché
- [ ] Statut = Activé
- [ ] SSL = Activé (ou En cours)
- [ ] Fichiers uploadés dans /www/
- [ ] Fichier .htaccess présent

---

## 🎉 C'est fait !

Une fois que tout est vert dans l'onglet Multisite, votre site sera accessible à :
- https://votre-domaine.com
- https://www.votre-domaine.com

**Pas besoin de toucher aux DNS !** OVH s'occupe de tout avec le multisite.