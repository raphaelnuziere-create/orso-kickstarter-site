# 🚀 GUIDE DE DÉPLOIEMENT VERCEL

## 📋 PRÉREQUIS
- ✅ Compte Vercel créé
- ✅ Site prêt dans `/orso-kickstarter-site`

## 🔧 ÉTAPES DE DÉPLOIEMENT

### 1️⃣ INSTALLER LES DÉPENDANCES
```bash
cd /Users/raphaellebestplusbeauquejaime/orso-kickstarter-site
npm install
```

### 2️⃣ TESTER EN LOCAL
```bash
npm run dev
```
➡️ Ouvrir http://localhost:3000

### 3️⃣ BUILD DE PRODUCTION
```bash
npm run build
```

### 4️⃣ DÉPLOYER SUR VERCEL

#### Option A : Via CLI (Recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel

# Suivre les prompts :
# - Link to existing project? No
# - What's your project name? orso-kickstarter
# - In which directory? ./ 
# - Override settings? No
```

#### Option B : Via GitHub
1. Push le code sur GitHub :
```bash
git init
git add .
git commit -m "Initial Orso Kickstarter site"
git remote add origin YOUR_GITHUB_REPO
git push -u origin main
```

2. Sur vercel.com :
   - "Add New Project"
   - Import from GitHub
   - Select your repo
   - Click "Deploy"

### 5️⃣ CONFIGURATION POST-DÉPLOIEMENT

#### Domaine personnalisé
1. Dashboard Vercel → Settings → Domains
2. Add `orso-story.com` ou `kickstarter.orso-story.com`
3. Suivre les instructions DNS

#### Variables d'environnement (si nécessaire)
```
NEXT_PUBLIC_SITE_URL=https://orso-story.com
NEXT_PUBLIC_KICKSTARTER_URL=https://kickstarter.com/your-project
```

## 📊 OPTIMISATIONS AUTOMATIQUES

Vercel applique automatiquement :
- ✅ Compression Brotli
- ✅ CDN global (Edge Network)
- ✅ Optimisation images (WebP/AVIF)
- ✅ Cache intelligent
- ✅ HTTPS + HTTP/2
- ✅ Minification JS/CSS

## 🎯 CHECKLIST PRÉ-LANCEMENT

- [ ] Remplacer les placeholders d'images
- [ ] Vérifier tous les liens
- [ ] Tester sur mobile/tablette
- [ ] Configurer Google Analytics
- [ ] Installer Facebook Pixel
- [ ] Vérifier meta tags SEO
- [ ] Tester formulaire email
- [ ] Vérifier date countdown

## 📈 MONITORING

Dashboard Vercel affiche :
- Real User Metrics (Core Web Vitals)
- Nombre de visiteurs
- Performance par région
- Erreurs éventuelles

## 🆘 COMMANDES UTILES

```bash
# Voir les logs
vercel logs

# Redéployer
vercel --prod

# Variables d'environnement
vercel env add

# Domaines
vercel domains add orso-story.com
```

## 🎉 C'EST FAIT !

Votre site sera accessible à :
- Preview : `orso-kickstarter.vercel.app`
- Production : Votre domaine personnalisé

---

💡 **Astuce** : Vercel déploie automatiquement à chaque push sur GitHub !