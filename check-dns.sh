#!/bin/bash

echo "🔍 Vérification DNS pour votre domaine"
echo "======================================="
echo ""

# Demander le domaine
read -p "Entrez votre nom de domaine (ex: orso-app.com) : " DOMAIN

echo ""
echo "📡 Vérification en cours..."
echo ""

# Vérifier l'enregistrement A
echo "1️⃣ Enregistrement A (domaine principal) :"
dig +short A $DOMAIN
if [ $? -eq 0 ]; then
    IP=$(dig +short A $DOMAIN)
    if [ -z "$IP" ]; then
        echo "   ❌ Aucune IP trouvée - DNS pas encore propagé"
    else
        echo "   ✅ IP trouvée : $IP"
    fi
else
    echo "   ❌ Erreur lors de la vérification"
fi

echo ""

# Vérifier www
echo "2️⃣ Enregistrement A (www) :"
dig +short A www.$DOMAIN
if [ $? -eq 0 ]; then
    IP_WWW=$(dig +short A www.$DOMAIN)
    if [ -z "$IP_WWW" ]; then
        echo "   ❌ Aucune IP trouvée pour www - DNS pas encore propagé"
    else
        echo "   ✅ IP trouvée : $IP_WWW"
    fi
else
    echo "   ❌ Erreur lors de la vérification"
fi

echo ""

# Vérifier la connectivité HTTP
echo "3️⃣ Test de connexion HTTP :"
curl -s -o /dev/null -w "   Code HTTP : %{http_code}\n" http://$DOMAIN
STATUS=$?
if [ $STATUS -eq 0 ]; then
    echo "   ✅ Le site répond"
else
    echo "   ❌ Le site ne répond pas encore"
fi

echo ""

# Vérifier HTTPS
echo "4️⃣ Test de connexion HTTPS :"
curl -s -o /dev/null -w "   Code HTTPS : %{http_code}\n" https://$DOMAIN
STATUS_HTTPS=$?
if [ $STATUS_HTTPS -eq 0 ]; then
    echo "   ✅ HTTPS fonctionne"
else
    echo "   ⚠️  HTTPS pas encore configuré"
fi

echo ""
echo "======================================="
echo "📝 Résumé :"
echo ""

if [ ! -z "$IP" ] && [ ! -z "$IP_WWW" ]; then
    echo "✅ DNS configurés correctement"
    echo "   IP de l'hébergement : $IP"
    
    if [ $STATUS -eq 0 ]; then
        echo "✅ Site accessible en HTTP"
    else
        echo "⏳ Site pas encore accessible (uploadez vos fichiers ou attendez)"
    fi
    
    if [ $STATUS_HTTPS -eq 0 ]; then
        echo "✅ HTTPS activé"
    else
        echo "⏳ HTTPS pas encore activé (peut prendre 2h)"
    fi
else
    echo "⏳ DNS en cours de propagation..."
    echo "   Attendez 1-24 heures"
    echo "   Vérifiez sur : https://www.whatsmydns.net/#A/$DOMAIN"
fi

echo ""
echo "💡 Conseil : Relancez ce script dans 1h pour vérifier à nouveau"