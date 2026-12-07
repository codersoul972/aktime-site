# Politique de confidentialité d'Aktime

**Dernière mise à jour : 7 décembre 2026**

Aktime est une application de suivi du temps de concentration : minuteur Pomodoro, Timer et Chronomètre, activités, objectifs et statistiques. Cette politique explique quelles données l'application traite, pourquoi, où elles sont conservées et quels sont vos droits.

En résumé :

- **Sans compte**, vos activités, vos objectifs, vos sessions et vos réglages restent sur votre téléphone.
- **Avec un compte**, vos données d'utilisation d'Aktime sont sauvegardées et synchronisées entre vos appareils.
- **Avec ou sans compte**, Aktime envoie un **rapport d'erreur technique** quand quelque chose ne fonctionne pas. **Vous pouvez vous y opposer** à tout moment dans l'application : Paramètres › Confidentialité › « Partager les rapports d'erreur » (voir les parties 3.4 et 10.1).
- **Avec ou sans compte**, Aktime **mesure son usage avec PostHog** : quelques étapes et actions, la plupart une seule fois. Ces statistiques sont **reliées à votre compte** si vous en avez un. Elles sont **activées par défaut** ; vous pouvez les désactiver dans Paramètres › Confidentialité › « Partager les statistiques d'usage » (voir la partie 3.5).
- Aktime **ne contient aucune publicité**. Vos données ne sont **jamais vendues** ni utilisées pour du profilage publicitaire.
- Vous pouvez **supprimer votre compte et toutes ses données** à tout moment depuis l'application.

---

## 1. Qui est responsable de vos données

Le responsable du traitement est **Gabriel Armede**, Reims (France), qui édite Aktime sous le nom « Aktime Studio », ci-après « nous ».

Pour toute question sur vos données : **support@aktime.app**.

## 2. Utiliser Aktime sans compte

Aktime fonctionne entièrement sans compte. Dans ce cas, toutes les données que vous créez sont enregistrées **uniquement sur votre appareil**, dans le stockage de l'application :

- vos activités (nom, icône) et leurs objectifs ;
- vos sessions de concentration (dates, heures, durées, mode du minuteur, activité associée) ;
- les réglages du minuteur et vos préférences (thème, langue, vibrations, notifications).

Ces données ne nous sont pas transmises. Nous n'y avons pas accès. Elles sont supprimées si vous désinstallez l'application. Selon les réglages de votre téléphone, elles peuvent aussi être incluses dans la sauvegarde de votre appareil faite par Apple ou Google.

Aktime envoie en revanche, avec ou sans compte, des rapports d'erreur techniques et des statistiques d'usage, sauf si vous les désactivez : ils sont décrits dans les parties 3.4 et 3.5.

## 3. Utiliser Aktime avec un compte

Créer un compte est facultatif. Il sert à **sauvegarder vos données** et à les **retrouver sur vos autres appareils**.

### 3.1 Création du compte et connexion

Le compte se crée uniquement avec **Se connecter avec Apple** ou **Se connecter avec Google**. Aktime ne vous demande jamais de mot de passe.

Lors de la connexion, nous recevons de ce service :

- un **identifiant de compte** ;
- votre **adresse e-mail**. Avec Apple, vous pouvez choisir de la masquer : nous recevons alors une adresse relais créée par Apple ;
- votre **nom**, si le service le fournit (Google le transmet ; Apple seulement si vous acceptez de le partager lors de la première connexion) ;
- avec Google, **l'adresse internet de votre photo de profil**. Elle est enregistrée avec les informations de connexion de votre compte. Aktime ne l'utilise pas et n'affiche pas cette photo. Apple ne nous transmet pas de photo.

Nous ne recevons jamais votre mot de passe Apple ou Google. Ces connexions sont régies par les politiques de confidentialité d'Apple et de Google.

### 3.2 Données sauvegardées et synchronisées

Lorsque vous êtes connecté, les données suivantes sont envoyées à nos serveurs et associées à votre compte :

| Catégorie | Contenu |
|---|---|
| Activités | nom, icône, archivage, dates de création et de modification |
| Objectifs | type d'objectif, durée visée, jours concernés, date de début |
| Sessions de concentration | activité, mode du minuteur, début et fin, décalage horaire, durée prévue et durée de concentration, et le détail de chaque période sans pause |
| Réglages du minuteur | mode, durées des sessions et des pauses, nombre de sessions par cycle, enchaînement automatique, sons choisis |
| Préférences | thème, langue, vibrations, notifications de fin de session et de fin de pause |

Si vous utilisiez Aktime sans compte avant d'en créer un, les données déjà présentes sur votre téléphone sont transférées vers ce nouveau compte au moment de sa création.

### 3.3 Données techniques

Comme tout service en ligne, notre hébergeur enregistre des **journaux techniques** lors des échanges avec nos serveurs (par exemple l'adresse IP et la date d'une connexion). Ils servent à la sécurité et au bon fonctionnement du service et sont conservés pour une courte durée, selon les règles de l'hébergeur.

Le site aktime.app, qui présente l'application et publie cette politique, est hébergé par GitHub (GitHub, Inc.). Comme tout hébergeur, GitHub enregistre des journaux techniques lors de votre visite. Le site n'utilise ni cookie ni outil de mesure d'audience.

L'application envoie aussi des rapports d'erreur et des statistiques d'usage : ils sont décrits ci-dessous.

### 3.4 Rapports d'erreur, avec ou sans compte

Pour repérer et corriger les pannes, Aktime envoie automatiquement un rapport technique quand une erreur, un plantage ou un blocage de l'application se produit, **que vous ayez un compte ou non**. L'envoi est activé par défaut. Vous pouvez le désactiver quand vous le souhaitez.

Un rapport contient :

- la description technique de l'erreur : son type, son message et l'endroit du code où elle s'est produite ;
- des informations techniques sur l'appareil et l'application, comme le modèle de l'appareil, la version de son système, la langue, le fuseau horaire et la version d'Aktime ;
- les derniers événements techniques avant l'erreur, par exemple les requêtes envoyées par l'application à des serveurs (adresse appelée, paramètres techniques, heure et résultat), les pages ouvertes, les touchers à l'écran, l'ouverture du clavier, l'état de la batterie et du réseau ou le passage de l'application en arrière-plan ;
- un **identifiant aléatoire**, créé par l'outil pour cette installation d'Aktime. Il permet de savoir que plusieurs rapports viennent de la même installation ;
- sur iPhone, une **empreinte technique** de l'appareil et de l'application, calculée par l'outil. Elle permet aussi de relier les rapports d'un même appareil.

Nous n'y joignons ni votre nom, ni votre adresse e-mail, ni l'identifiant de votre compte. Ces rapports ne comptent pas vos ouvertures de l'application et n'enregistrent pas votre écran.

Ces rapports sont reçus par **Sentry** (Functional Software, Inc., États-Unis), notre sous-traitant pour le suivi des erreurs. Ils sont stockés dans l'Union européenne, à Francfort (Allemagne), et restent consultables pendant **90 jours au maximum** après leur réception. Sentry peut aussi y accéder ou les traiter depuis les États-Unis (voir la partie 7).

Comme lors de toute connexion à un serveur, Sentry voit votre adresse IP au moment de l'envoi. L'outil est réglé pour que ni cette adresse, ni la localisation qui peut en être déduite, ne soient enregistrées dans le rapport.

Ce traitement repose sur notre **intérêt légitime** à repérer les pannes et à garder l'application fiable (article 6.1.f du RGPD).

**Vous pouvez vous y opposer à tout moment**, sans donner de raison : ouvrez **Paramètres › Confidentialité** et désactivez **« Partager les rapports d'erreur »**, dans la section « Améliorer Aktime ».

- L'envoi s'arrête tout de suite. Seul un rapport déjà en attente peut encore partir à ce moment-là.
- Aktime continue de fonctionner normalement.
- Ce choix est conservé sur votre téléphone : il n'est pas synchronisé entre vos appareils et ne dépend pas de votre compte. Il est à faire sur chaque appareil, et à vérifier si vous réinstallez l'application.
- Si vous réactivez l'envoi, il reprend au prochain lancement de l'application.

### 3.5 Statistiques d'usage, avec ou sans compte

Pour comprendre comment l'application est utilisée et l'améliorer, Aktime envoie des **statistiques d'usage** à **PostHog** (PostHog, Inc., États-Unis), notre sous-traitant pour la mesure d'usage, **que vous ayez un compte ou non**. Cet envoi est **activé par défaut**, dès le premier lancement : nous ne vous demandons pas votre accord avant de l'activer. Vous pouvez le désactiver à tout moment.

Aktime envoie peu d'événements, chacun une seule fois, ou une fois par jour au plus :

- la première ouverture de l'application de chaque jour ;
- chaque étape de la présentation de l'application, la première fois que vous la voyez, avec vos réponses à la question « Pourquoi veux-tu utiliser Aktime ? » (les thèmes choisis, par exemple « Études » ou « Sport ») ;
- la fin de cette présentation ;
- votre réponse à la demande d'autorisation des notifications : acceptée ou refusée ;
- le lancement de votre première session de chaque jour, avec le mode du minuteur ;
- la fin de votre toute première session, avec son mode et si elle a été menée au bout ;
- la première ouverture de trois pages : les statistiques d'une activité, les paramètres du minuteur et l'historique des sessions ;
- la création de votre deuxième activité.

Chaque événement contient aussi :

- des informations techniques : fabricant et modèle de l'appareil, système et sa version, taille de l'écran, langue et région, fuseau horaire, version d'Aktime, et s'il s'agit d'une version de test ;
- un **identifiant aléatoire**, créé par PostHog sur votre téléphone au premier lancement et conservé jusqu'à la désinstallation d'Aktime, et un identifiant de session, aléatoire lui aussi, qui regroupe les événements d'une même utilisation. **Si vous êtes connecté à un compte**, nous y ajoutons **l'identifiant technique de votre compte** (une suite de caractères, sans votre adresse e-mail ni votre nom). Vos événements sont alors rattachés à votre compte, y compris ceux de vos autres appareils et ceux envoyés depuis ce téléphone avant la connexion.

Ces données sont **pseudonymes, pas anonymes**. Si vous avez un compte, elles sont **liées à votre compte** : nous pouvons savoir comment votre compte utilise l'application.

Nous n'envoyons à PostHog ni votre adresse e-mail, ni votre nom, ni le nom de vos activités, ni le détail ou la durée de vos sessions. Nous n'enregistrons pas votre écran et n'utilisons pas la capture automatique des touchers.

Comme lors de toute connexion à un serveur, PostHog voit votre adresse IP au moment de l'envoi. Aktime demande à PostHog de ne pas en déduire votre localisation. PostHog est réglé pour ne pas enregistrer cette adresse.

Ces données sont stockées dans l'Union européenne, à Francfort (Allemagne), et conservées un an, puis supprimées. PostHog peut aussi y accéder depuis les États-Unis (voir la partie 7). Elles ne servent pas à la publicité et ne sont pas vendues. Quand vous supprimez votre compte, nous demandons aussi à PostHog de supprimer les statistiques rattachées à ce compte (voir la partie 9).

Ce traitement repose sur notre **intérêt légitime** à comprendre l'usage de l'application et à l'améliorer (article 6.1.f du RGPD).

**Vous pouvez le désactiver à tout moment**, sans donner de raison : ouvrez **Paramètres › Confidentialité** et désactivez **« Partager les statistiques d'usage »**, dans la section « Améliorer Aktime ».

- L'envoi s'arrête tout de suite. Seuls des événements déjà en attente peuvent encore partir à ce moment-là.
- Aktime continue de fonctionner normalement.
- Ce choix est conservé sur votre téléphone : il n'est pas synchronisé entre vos appareils et ne dépend pas de votre compte. Il est à faire sur chaque appareil, et à vérifier si vous réinstallez l'application.
- Si vous réactivez l'envoi, il reprend tout de suite. Ce qui s'est passé pendant que l'envoi était désactivé n'est pas envoyé après coup.

## 4. Données qui restent sur votre appareil

Certaines informations sont traitées sur votre téléphone et ne font pas partie des données synchronisées, avec ou sans compte :

- le fait que vous ayez déjà vu la présentation de l'application et certaines aides ;
- les informations nécessaires pour garder votre session ouverte ;
- vos choix de partager ou non les rapports d'erreur et les statistiques d'usage ;
- ce que les statistiques d'usage ont déjà envoyé, pour n'envoyer chaque événement qu'une fois ;
- vos réponses à la question « Pourquoi veux-tu utiliser Aktime ? » posée lors de la première ouverture : elles servent à vous proposer des modèles d'activité et ne sont pas enregistrées avec vos données. Si vous partagez les statistiques d'usage, elles sont jointes à l'une des étapes de la présentation (voir la partie 3.5) ;
- les **notifications** de fin de session et de fin de pause : elles sont programmées directement sur votre appareil. Aucune donnée n'est envoyée à un service de notification.

## 5. Pourquoi nous utilisons ces données

| Finalité | Base légale (RGPD) |
|---|---|
| Faire fonctionner votre compte, sauvegarder et synchroniser vos données entre vos appareils | Exécution du service que vous demandez (article 6.1.b) |
| Assurer la sécurité du service et prévenir les abus | Intérêt légitime (article 6.1.f) |
| Repérer et corriger les erreurs de l'application (rapports d'erreur) | Intérêt légitime (article 6.1.f), avec un droit d'opposition : voir la partie 10.1 |
| Comprendre et améliorer l'usage de l'application (statistiques d'usage) | Intérêt légitime (article 6.1.f), avec un droit d'opposition : voir la partie 10.1 |
| Répondre à vos messages | Exécution du service ou intérêt légitime |

Nous n'utilisons pas vos données pour de la publicité, de la revente ou du profilage. Aucune décision automatisée ayant un effet juridique sur vous n'est prise.

## 6. Qui a accès à vos données

Vos données ne sont partagées qu'avec les prestataires qui nous aident à fournir le service :

- **Supabase** (Supabase, Inc.), qui héberge la base de données et gère l'authentification des comptes. Les données sont stockées au **Royaume-Uni (Londres)**. Supabase agit comme sous-traitant, dans le cadre d'un accord de traitement des données.
- **Sentry** (Functional Software, Inc.), qui reçoit les rapports d'erreur décrits dans la partie 3.4. Ils sont stockés en **Allemagne (Francfort)**. Sentry agit comme sous-traitant, dans le cadre d'un accord de traitement des données.
- **PostHog** (PostHog, Inc.), qui reçoit les statistiques d'usage décrites dans la partie 3.5. Elles sont stockées en **Allemagne (Francfort)**. PostHog agit comme sous-traitant, dans le cadre d'un accord de traitement des données.
- **Apple** et **Google**, uniquement pour la connexion à votre compte, si vous choisissez ce service.
- **Google** (Google Workspace), pour notre messagerie : si vous nous écrivez, votre message est reçu et conservé dans notre boîte e-mail.

Nous pouvons également communiquer des données si la loi nous y oblige.

## 7. Transferts hors de l'Union européenne

Les données de votre compte sont hébergées au Royaume-Uni. La Commission européenne reconnaît que ce pays assure un niveau de protection adéquat des données personnelles (décision d'adéquation, renouvelée en décembre 2025).

Supabase est par ailleurs une société établie aux États-Unis. Lorsque des données peuvent être accessibles depuis ce pays, ce transfert est encadré par les garanties prévues par le RGPD, notamment les clauses contractuelles types de la Commission européenne.

Les rapports d'erreur sont stockés en Allemagne, dans l'Union européenne. Sentry est une société établie aux États-Unis : elle-même et ses propres sous-traitants peuvent y accéder ou les traiter depuis ce pays ou depuis d'autres pays où ils opèrent. Selon l'accord de traitement des données conclu avec Sentry, le transfert vers les États-Unis repose sur le cadre de protection des données UE–États-Unis (Data Privacy Framework) et, si ce cadre ne s'applique pas, sur les clauses contractuelles types de la Commission européenne.

Les statistiques d'usage sont stockées en Allemagne, dans l'Union européenne. PostHog est une société établie aux États-Unis : elle peut y accéder depuis ce pays. Ce transfert est encadré par les garanties prévues par le RGPD, notamment les clauses contractuelles types de la Commission européenne.

## 8. Durée de conservation

- **Sans compte** : les données que vous créez restent sur votre appareil jusqu'à ce que vous les supprimiez ou désinstalliez l'application.
- **Avec un compte** : vos données sont conservées tant que votre compte existe.
- **Après la fin d'un abonnement Aktime Premium** : la synchronisation s'arrête, mais les données déjà sauvegardées restent sur nos serveurs. Elles sont retrouvées si vous vous réabonnez.
- **Comptes inactifs** : nous pouvons supprimer un compte resté deux ans sans abonnement ni connexion, après vous avoir prévenu par e-mail.
- **Après la suppression du compte** : vos données sont supprimées de nos serveurs et de votre appareil. Des copies peuvent subsister dans les sauvegardes techniques de l'hébergeur jusqu'à leur effacement automatique, dans un délai maximal de **30 jours**.
- **Journaux techniques** : conservés pour une courte durée, selon les règles de l'hébergeur.
- **Rapports d'erreur** : consultables pendant **90 jours au maximum** après leur réception par Sentry, selon ses règles de conservation. Désactiver l'envoi n'efface pas les rapports déjà reçus : ils arrivent à échéance dans ce délai.
- **Statistiques d'usage** : conservées un an par PostHog, puis supprimées. Désactiver l'envoi n'efface pas les statistiques déjà reçues. Celles d'un compte supprimé sont effacées plus tôt (partie 9).

## 9. Supprimer votre compte et vos données

Vous pouvez supprimer votre compte à tout moment depuis l'application : **Paramètres › Compte › Supprimer le compte**.

La suppression efface votre compte et toutes ses données, sur nos serveurs et sur le téléphone utilisé. Elle est définitive.

Nous demandons aussi à PostHog de supprimer les statistiques d'usage rattachées à votre compte, y compris celles envoyées avant votre connexion. PostHog les efface dans les jours qui suivent ; des copies peuvent subsister dans ses sauvegardes techniques jusqu'à leur effacement automatique. Les statistiques envoyées sans jamais vous connecter ne portent qu'un identifiant aléatoire : elles ne sont rattachées à aucun compte et suivent la durée indiquée dans la partie 8.

Les rapports d'erreur ne sont pas rattachés à votre compte : sa suppression ne les efface pas. Ils suivent la durée indiquée dans la partie 8.

Si vous avez souscrit un abonnement Aktime Premium, la suppression du compte ne l'annule pas : l'abonnement se gère dans les réglages de l'App Store ou de Google Play.

Vous pouvez aussi demander la suppression par e-mail à **support@aktime.app**.

## 10. Vos droits

### 10.1 Votre droit d'opposition

**Vous pouvez vous opposer à tout moment à l'envoi des rapports d'erreur et des statistiques d'usage**, sans donner de raison : désactivez **« Partager les rapports d'erreur »** ou **« Partager les statistiques d'usage »** dans **Paramètres › Confidentialité**. Les effets de ces choix sont décrits dans les parties 3.4 et 3.5.

Vous pouvez aussi vous opposer, pour des raisons tenant à votre situation particulière, aux autres traitements fondés sur notre intérêt légitime (partie 5). Écrivez-nous à **support@aktime.app**.

### 10.2 Vos autres droits

Conformément au RGPD et à la loi Informatique et Libertés, vous disposez aussi des droits suivants :

- **accès** : savoir quelles données nous détenons sur vous et en obtenir une copie ;
- **rectification** : corriger des données inexactes ;
- **effacement** : obtenir la suppression de vos données ;
- **portabilité** : recevoir vos données dans un format structuré et lisible par machine ;
- **limitation** du traitement, dans les cas prévus par la loi ;
- **directives** sur le sort de vos données après votre décès.

Pour exercer ces droits, écrivez-nous à **support@aktime.app**. Nous répondons dans un délai d'un mois. Nous pouvons vous demander de confirmer votre identité, par exemple en écrivant depuis l'adresse liée à votre compte.

Nous ne joignons aux rapports d'erreur ni votre nom, ni votre adresse e-mail, ni l'identifiant de votre compte. À partir de votre seul message, nous ne pouvons donc généralement pas retrouver ceux qui viennent de votre appareil. Il en va de même des statistiques d'usage envoyées sans compte, qui ne portent qu'un identifiant aléatoire. Celles d'un compte, en revanche, se retrouvent par l'identifiant du compte.

Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la **CNIL** (www.cnil.fr) ou à l'autorité de protection des données de votre pays.

## 11. Sécurité

Les échanges entre l'application et nos serveurs sont chiffrés (HTTPS). Chaque compte n'accède qu'à ses propres données : cette règle est appliquée directement par la base de données. L'accès aux serveurs est limité aux seules personnes qui en ont besoin.

Aucun système n'est parfaitement sûr. En cas de violation de données susceptible de présenter un risque pour vous, nous vous en informerons ainsi que la CNIL, comme le prévoit la loi.

## 12. Enfants

Aktime n'est pas destinée aux enfants de moins de 15 ans. Un mineur de moins de 15 ans ne doit pas créer de compte sans l'accord d'un parent ou d'un tuteur. Si vous pensez qu'un enfant nous a transmis des données, contactez-nous pour que nous les supprimions.

## 13. Modifications de cette politique

Nous pouvons modifier cette politique, notamment lorsque l'application évolue. La date de dernière mise à jour figure en haut de cette page. En cas de changement important, nous vous en informerons par un moyen adapté, avant ou au moment de son entrée en vigueur, par exemple dans les notes de version de l'application.

## 14. Contact

**Gabriel Armede** (Aktime Studio)
Reims, France
**support@aktime.app**
