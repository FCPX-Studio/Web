# Contexte du projet

Créer un site web simple pour présenter et vendre environ 10 logiciels.

Le site doit permettre :

- de présenter les logiciels ;
- de supporter le français et l’anglais ;
- d’intégrer Paddle comme plateforme de paiement ;
- d’ouvrir le checkout Paddle dans une popup/overlay fluide ;
- de permettre le téléchargement des logiciels après achat ;
- d’utiliser un système de licences existant, nommé **Authenticator**.

Le projet doit rester simple, maintenable et adapté à un petit catalogue de logiciels.

---

# Éléments déjà existants

## API de licences : Authenticator

Une API de licences séparée, appelée **Authenticator**, existe déjà.

Elle est indépendante du backend du site web et gère la logique métier liée aux licences, notamment :

- création de licences ;
- activation de licences ;
- validation de licences ;
- génération de jetons nécessaires à l’utilisation des logiciels ;
- vérification de l’autorisation pour chaque produit.

Le site web ne doit pas réimplémenter cette logique.

Le site web ne doit pas créer d’endpoints du type :

```txt
/api/licenses/create
/api/licenses/activate
/api/licenses/validate
```

Paddle est configuré pour appeler l’API **Authenticator** lors d’un achat finalisé, afin de créer une licence pour le client.

Flux simplifié :

```txt
Client paie via Paddle
        ↓
Paddle confirme la transaction
        ↓
Paddle appelle Authenticator
        ↓
Authenticator crée la licence liée au produit
        ↓
Le client arrive sur la page de confirmation du site
        ↓
Le client peut télécharger le logiciel
```

---

## Base de données existante

Une base de données PostgreSQL existe déjà dans un projet séparé.

Informations importantes :

- la base n’est pas gérée par le même agent que le projet du site web ;
- le schéma actuel est fourni dans une capture d’écran jointe au contexte ;
- la base peut être adaptée plus tard selon les besoins du site ;
- le projet web ne doit pas créer de migration ni modifier le schéma PostgreSQL sans validation explicite ;
- si une évolution de base est nécessaire, elle doit être proposée clairement, puis effectuée dans le projet dédié à la base de données.

Ne pas inventer le schéma de la base. Se baser sur la documentation disponible, la capture fournie ou demander confirmation lorsqu’une information manque.

---

# Stack recommandée

Utiliser :

- **Next.js** avec App Router ;
- **TypeScript** ;
- **Tailwind CSS** ;
- éventuellement **shadcn/ui** pour les composants de base ;
- **next-intl** pour le multilingue ;
- **Paddle.js** pour ouvrir Paddle Checkout en overlay ;
- la base PostgreSQL existante uniquement lorsque cela est utile et validé.

Éviter toute sur-ingénierie :

- pas de microservices supplémentaires ;
- pas de backend de licences dans ce projet ;
- pas de CMS complexe au démarrage ;
- pas de panier e-commerce complexe ;
- pas d’espace client avancé dans le MVP ;
- pas de système d’authentification utilisateur obligatoire.

---

# Multilingue

Langues initiales :

```txt
fr
en
```

Les URLs doivent utiliser un préfixe de langue :

```txt
/fr/...
/en/...
```

Utiliser `next-intl` ou une solution équivalente.

Prévoir des fichiers de traduction pour les éléments communs de l’interface :

```txt
/messages/fr.json
/messages/en.json
```

Exemples de textes :

```txt
Acheter
Télécharger
Version
Fonctionnalités
Documentation
FAQ
Contact
Paiement sécurisé
Merci pour votre achat
```

Le système doit être conçu pour permettre l’ajout de langues ultérieurement.

---

# Étape à réaliser : structure et design du site

Avant d’implémenter les pages définitives, une étape dédiée à la structure fonctionnelle et au design est nécessaire.

Cette étape doit définir :

- l’arborescence finale du site ;
- les pages nécessaires ;
- la navigation principale ;
- le footer ;
- les parcours utilisateur ;
- le parcours d’achat ;
- le parcours de confirmation après paiement ;
- le parcours de téléchargement ;
- la structure d’une page produit ;
- la structure de la page d’accueil ;
- la structure des pages légales et de contact ;
- les composants d’interface réutilisables ;
- la charte visuelle ;
- les couleurs ;
- les typographies ;
- les styles de boutons ;
- les cartes produit ;
- les sections marketing ;
- le comportement responsive mobile, tablette et desktop.

Livrables attendus pour cette étape :

```txt
- Proposition d’arborescence
- Wireframes ou description structurée des pages
- Design system minimal
- Liste des composants réutilisables
- Proposition de navigation
- Proposition de parcours d’achat et de téléchargement
```

Les routes et pages définitives devront être déterminées après cette étape.

---

# Gestion des produits

Le catalogue contient environ 10 produits.

Pour le MVP, privilégier une solution simple.

Les contenus marketing peuvent être stockés dans le projet sous forme de fichiers MDX, TypeScript ou JSON.

Exemples :

```txt
/content/products/
  logiciel-a.fr.mdx
  logiciel-a.en.mdx
```

ou :

```txt
/data/products/
  products.ts
```

Les fiches produit peuvent contenir :

- nom ;
- slug ;
- description courte ;
- description longue ;
- fonctionnalités ;
- captures d’écran ;
- prix affiché ;
- devise ;
- identifiant Paddle ;
- identifiant de prix Paddle ;
- version actuelle ;
- lien ou chemin de téléchargement ;
- compatibilité système ;
- changelog ;
- métadonnées SEO ;
- contenu traduit FR/EN.

Les données éventuellement présentes dans la base existante peuvent être utilisées selon le schéma disponible, mais le projet web ne doit pas imposer de changement de structure à la base.

---

# Paiement Paddle

L’intégration de paiement doit utiliser Paddle.js.

Le bouton « Acheter » doit ouvrir Paddle Checkout dans un overlay/popup afin de rendre le paiement fluide et sans rupture excessive dans la navigation.

Flux attendu :

```txt
Utilisateur consulte une fiche produit
        ↓
Utilisateur clique sur “Acheter”
        ↓
Paddle Checkout s’ouvre en overlay
        ↓
Paddle gère le paiement, les taxes et la facturation
        ↓
Paddle confirme la transaction
        ↓
Paddle appelle Authenticator pour créer la licence
        ↓
L’utilisateur est redirigé vers une page de confirmation du site
        ↓
L’utilisateur peut cliquer sur “Télécharger”
```

Le site web ne doit pas :

- créer une licence ;
- activer une licence ;
- valider une licence ;
- gérer les règles métier d’autorisation ;
- dupliquer les responsabilités d’Authenticator.

Les variables publiques Paddle pourront être configurées comme suit :

```env
NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=...
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox
```

Les secrets Paddle éventuels ne doivent jamais être exposés dans le code navigateur.

---

# Téléchargement des logiciels

Le backend du site web doit uniquement fournir un endpoint de téléchargement simple.

Exemple :

```txt
GET /api/download/[productSlug]
```

ou une variante basée sur une version :

```txt
GET /api/download/[productSlug]/[version]
```

## Rôle de cet endpoint

L’endpoint doit :

1. recevoir le produit demandé ;
2. retrouver le fichier correspondant ;
3. rediriger vers l’URL du fichier ou retourner le fichier à télécharger.

Exemple de fonctionnement :

```txt
Utilisateur clique sur “Télécharger”
        ↓
Le navigateur appelle /api/download/mon-logiciel
        ↓
Le backend retourne une redirection vers le fichier
        ↓
Le téléchargement démarre
```

Cet endpoint ne demande pas :

- de connexion utilisateur ;
- de clé de licence ;
- de validation de licence ;
- de vérification auprès d’Authenticator ;
- de jeton de téléchargement ;
- de système de sécurité spécifique.

Cette absence de contrôle est un choix fonctionnel assumé.

Même si une personne télécharge un logiciel sans l’avoir acheté, elle ne pourra pas l’utiliser normalement, car :

1. le logiciel vérifie sa licence lors de l’installation ou de l’activation ;
2. cette vérification est réalisée par un programme ou service distinct ;
3. sans licence valide, Authenticator ne peut pas créer le jeton nécessaire au produit ;
4. le logiciel ne peut donc pas être activé ou utilisé.

Le téléchargement est donc public ou semi-public, tandis que l’autorisation d’utilisation est contrôlée exclusivement par le système de licences Authenticator.

---

# Hébergement des fichiers logiciels

Les fichiers logiciels ne doivent pas être stockés directement dans PostgreSQL.

Exemples de fichiers :

```txt
.exe
.msi
.dmg
.pkg
.zip
.tar.gz
```

Ils peuvent être hébergés :

- sur le serveur du site ;
- dans un stockage objet compatible S3 ;
- sur Cloudflare R2 ;
- sur Backblaze B2 ;
- sur Bunny Storage ;
- sur Scaleway Object Storage.

Le site doit pouvoir associer un produit à une URL ou un chemin de téléchargement.

Exemple de données locales :

```ts
{
  slug: "mon-logiciel",
  version: "1.0.0",
  downloadUrl: "https://downloads.example.com/mon-logiciel/mon-logiciel-1.0.0.zip"
}
```

L’endpoint `/api/download/[productSlug]` peut simplement effectuer une redirection HTTP vers cette URL.

---

# Variables d’environnement envisagées

Exemple :

```env
NEXT_PUBLIC_SITE_URL=https://example.com

NEXT_PUBLIC_PADDLE_CLIENT_TOKEN=...
NEXT_PUBLIC_PADDLE_ENVIRONMENT=sandbox

DOWNLOAD_STORAGE_BASE_URL=https://downloads.example.com
```

Prévoir un fichier :

```txt
.env.example
```

Ce fichier ne doit contenir aucune valeur secrète.

---

# Priorités du MVP

1. Initialiser un projet Next.js avec TypeScript.
2. Mettre en place Tailwind CSS.
3. Mettre en place les routes multilingues FR/EN.
4. Réaliser l’étape de structure et design du site.
5. Définir l’arborescence, les pages et les composants à partir de cette étape.
6. Créer les composants communs : header, navigation, footer, boutons, cartes produit, sections marketing.
7. Mettre en place les données produit locales ou la lecture de données existantes validées.
8. Créer les pages selon la structure validée.
9. Intégrer Paddle.js.
10. Ajouter les boutons d’achat ouvrant Paddle Checkout en overlay.
11. Configurer la redirection Paddle après paiement vers une page de confirmation.
12. Créer la page de confirmation contenant un bouton de téléchargement.
13. Implémenter l’endpoint de téléchargement simple.
14. Configurer les URLs de téléchargement des logiciels.
15. Ajouter les contenus traduits FR/EN.
16. Préparer les variables d’environnement et le déploiement.

---

# Contraintes importantes

- Ne pas implémenter une nouvelle logique de licences.
- Ne pas créer, activer ou valider les licences depuis le backend du site.
- Authenticator reste responsable des licences et de l’autorisation d’utilisation.
- Paddle appelle Authenticator après un paiement finalisé.
- Le backend web ne doit gérer que le téléchargement simple des fichiers.
- Le téléchargement ne nécessite pas de vérification de licence.
- Ne pas créer ou modifier la base PostgreSQL depuis ce projet sans validation.
- Ne pas inventer le schéma de la base de données.
- Ne pas exposer de secrets dans le code client.
- Garder le projet volontairement simple pour un catalogue d’environ 10 logiciels.