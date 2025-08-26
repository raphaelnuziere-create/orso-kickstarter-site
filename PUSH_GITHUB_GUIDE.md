# 🔐 Guide : Utiliser ton Token GitHub

## Tu as déjà le token ? Parfait ! Voici quoi faire :

### Option 1 : Pousser avec le token (RECOMMANDÉ)

Dans ton terminal, tape cette commande en remplaçant les parties :

```bash
git push https://TON-USERNAME:TON-TOKEN@github.com/raphaelnuziere-create/orso-kickstarter-site.git main
```

**Exemple concret :**
```bash
git push https://raphaelnuziere-create:ghp_AbCdEfGhIjKlMnOpQrStUvWxYz123456@github.com/raphaelnuziere-create/orso-kickstarter-site.git main
```

⚠️ **IMPORTANT** : Remplace `ghp_AbCdEfGhIjKlMnOpQrStUvWxYz123456` par TON vrai token !

### Option 2 : Si ça ne marche pas, essaye avec des petits commits

Le problème vient peut-être de la taille. Essayons de pousser par étapes :

```bash
# Reset et refaire des petits commits
git reset --soft HEAD~1
git add app components -f
git commit -m "Add app and components"
git push origin main

# Puis ajouter le reste
git add . -f
git commit -m "Add remaining files"
git push origin main
```

### Option 3 : Upload direct sur GitHub (PLUS SIMPLE)

Si les commandes ne marchent pas :

1. Va sur : https://github.com/raphaelnuziere-create/orso-kickstarter-site
2. Tu devrais voir une page vide avec "Quick setup"
3. Clique sur "uploading an existing file" (en bleu)
4. Ouvre le Finder
5. Va dans : `/Users/raphaellebestplusbeauquejaime/orso-kickstarter-site`
6. Sélectionne TOUS les fichiers SAUF `node_modules`
7. Glisse-les dans la fenêtre GitHub
8. En bas, écris : "Initial commit"
9. Clique "Commit changes"

---

## 🎯 Une fois que c'est sur GitHub

Tu verras tous tes fichiers sur : https://github.com/raphaelnuziere-create/orso-kickstarter-site

Ensuite on passe à Vercel ! 🚀