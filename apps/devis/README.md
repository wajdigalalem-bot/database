# Devis & factures ACSE — installation sur PC, iPhone et Android

L'application `index.html` fonctionne seule, sans serveur. Elle est livrée sous trois formes :

| Appareil | Comment l'installer | Fichier |
|---|---|---|
| **PC** (Windows, Mac, Linux) | Ouvrir l'adresse **https** de l'application dans Chrome ou Edge, puis cliquer sur l'icône « Installer » dans la barre d'adresse. | aucun |
| **iPhone / iPad** | Ouvrir l'adresse **https** de l'application en **Safari**, bouton Partager → « Sur l'écran d'accueil ». | aucun |
| **Android** | Installer le fichier APK (autoriser « Installer des applications inconnues » pour le navigateur utilisé). | `native/` → `app-debug.apk` (généré) |

> Les versions PC et iPhone s'installent depuis une adresse **https** : il faut héberger le dossier `apps/devis` (par exemple GitHub Pages). Un fichier ouvert directement depuis le disque ne peut pas être installé ni utiliser le hors-ligne.

## Important : où sont les données ?

- **Hors de claude.ai, les données restent sur l'appareil** (stockage local du navigateur ou de l'application). Elles ne se synchronisent **pas** entre le PC, le téléphone et l'APK.
- Pour la synchronisation multi-appareils, utiliser la version ouverte dans claude.ai, ou faire une **sauvegarde** régulière depuis « Base de données & sauvegardes » avant de changer d'appareil.
- Désinstaller l'application ou vider les données du navigateur efface les devis locaux.

## Fonctionnement hors ligne

Un service worker (`sw.js`) mémorise l'application lors de la première ouverture avec connexion. Ensuite elle s'ouvre sans réseau. Le PDF et le QR code utilisent des bibliothèques chargées depuis un CDN : elles sont aussi mises en cache après le premier chargement.

## Fichiers

- `index.html` — l'application complète (copie de l'artifact, avec les balises PWA ajoutées).
- `manifest.webmanifest`, `icons/` — installation et icônes.
- `sw.js` — mode hors ligne.
- `native/` — enveloppe Capacitor (APK Android et projet iOS).

## Générer l'APK Android

Prérequis : Node 20+, Android SDK (platform 35, build-tools 35), JDK 17+.

```bash
cd apps/devis/native
npm install
npm run sync          # copie l'application dans www/ et met à jour les projets natifs
cd android && ./gradlew assembleDebug
# APK : android/app/build/outputs/apk/debug/app-debug.apk
```

Pour une version publiable sur le Play Store, il faut une clé de signature (`assembleRelease` + keystore) ; ce n'est pas configuré ici.

## Générer l'application iOS

Nécessite un Mac avec Xcode :

```bash
cd apps/devis/native
npm run ios           # ouvre le projet dans Xcode
```

Dans Xcode : choisir l'équipe de signature (compte Apple Developer), puis Run sur l'iPhone ou Archive pour l'App Store / TestFlight.

## Mettre à jour

Modifier `index.html` puis relancer `npm run sync` (côté natif) ; la version PWA se met à jour automatiquement au rechargement.
