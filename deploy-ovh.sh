#!/bin/bash

echo "🚀 Déploiement vers OVH"

# Build du projet
echo "📦 Build du projet..."
npm run build

# Export statique (créé le dossier 'out')
echo "📄 Export des fichiers statiques..."
npx next export

echo "✅ Build terminé ! Le dossier 'out' contient votre site statique."
echo ""
echo "📌 Prochaines étapes :"
echo "1. Connectez-vous à votre manager OVH"
echo "2. Accédez à votre hébergement web"
echo "3. Uploadez le contenu du dossier 'out' via FTP ou le File Manager OVH"
echo ""
echo "🔧 Configuration DNS sur OVH :"
echo "- Type A : Pointez votre domaine vers l'IP de votre hébergement OVH"
echo "- Type CNAME : www -> votre-domaine.com"
echo ""
echo "Pour automatiser le déploiement, configurez les secrets GitHub :"
echo "- FTP_SERVER : ftp.cluster0XX.hosting.ovh.net"
echo "- FTP_USERNAME : votre-login-ftp"
echo "- FTP_PASSWORD : votre-mot-de-passe-ftp"