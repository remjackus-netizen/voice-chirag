<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### Voix off en hindi, ourdou et 12 autres langues. Licence commerciale, à partir d'un seul appel d'API.

Des voix naturelles pour YouTube, Reels, livres audio, edtech, actualités et applications vocales. Chaque clip est livré avec des sous-titres et une licence que tout le monde peut vérifier.

[Site web](https://aichirag.com) · [Obtenir une clé API](https://aichirag.com/account#api) · [Démarrage rapide](#quick-start) · [Documentation de l'API](https://aichirag.com/developers) · [Tarifs](#pricing) · [Livret gratuit](https://aichirag.com/pustika/fr)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · [Español](README.es.md) · **Français**

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio sur aichirag.com · les mêmes voix que vous obtenez via l'API</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## Écoutez d'abord

Chaque échantillon a été créé avec l'API et laissé non modifié. Les voix gratuites coûtent 1x ; les voix premium utilisent 3x caractères.

| Langue | Voix | Niveau | Écouter | `lang` · `voice` |
|---|---|---|---|---|
| हिंदी · Hindi | Voice Chirag | Free (1x) | [▶ listen](assets/samples/hi-chirag-default.mp3) | `hi` · `chirag-default` |
| हिंदी · Hindi | Roopa, narration | Premium (3x) | [▶ listen](assets/samples/hi-roopa_hi_narration.mp3) | `hi` · `roopa_hi_narration` |
| हिंदी · Hindi | Vikram | Free (1x) | [▶ listen](assets/samples/hi-hi-IN-Wavenet-B.mp3) | `hi` · `hi-IN-Wavenet-B` |
| اردو · Urdu | Zoya | Free (1x) | [▶ listen](assets/samples/ur-ur-IN-Wavenet-A.mp3) | `ur` · `ur-IN-Wavenet-A` |
| English (India) | Priya | Free (1x) | [▶ listen](assets/samples/en-en-IN-Wavenet-D.mp3) | `en` · `en-IN-Wavenet-D` |
| বাংলা · Bengali | Moumita | Free (1x) | [▶ listen](assets/samples/bn-bn-IN-Wavenet-A.mp3) | `bn` · `bn-IN-Wavenet-A` |
| मराठी · Marathi | Omkar | Free (1x) | [▶ listen](assets/samples/mr-mr-IN-Wavenet-B.mp3) | `mr` · `mr-IN-Wavenet-B` |
| தமிழ் · Tamil | Karthik | Free (1x) | [▶ listen](assets/samples/ta-ta-IN-Wavenet-B.mp3) | `ta` · `ta-IN-Wavenet-B` |
| తెలుగు · Telugu | Lavanya | Free (1x) | [▶ listen](assets/samples/te-te-IN-Standard-A.mp3) | `te` · `te-IN-Standard-A` |
| ગુજરાતી · Gujarati | Hetal | Free (1x) | [▶ listen](assets/samples/gu-gu-IN-Wavenet-A.mp3) | `gu` · `gu-IN-Wavenet-A` |
| ਪੰਜਾਬੀ · Punjabi | Manpreet | Free (1x) | [▶ listen](assets/samples/pa-pa-IN-Wavenet-D.mp3) | `pa` · `pa-IN-Wavenet-D` |
| ಕನ್ನಡ · Kannada | Kaveri | Free (1x) | [▶ listen](assets/samples/kn-kn-IN-Wavenet-A.mp3) | `kn` · `kn-IN-Wavenet-A` |
| മലയാളം · Malayalam | Arun | Free (1x) | [▶ listen](assets/samples/ml-ml-IN-Wavenet-B.mp3) | `ml` · `ml-IN-Wavenet-B` |
| العربية · Arabic | Karim | Free (1x) | [▶ listen](assets/samples/ar-ar-XA-Wavenet-B.mp3) | `ar` · `ar-XA-Wavenet-B` |
| Español | Lucía | Free (1x) | [▶ listen](assets/samples/es-es-ES-Wavenet-F.mp3) | `es` · `es-ES-Wavenet-F` |
| Français | Luca | Free (1x) | [▶ listen](assets/samples/fr-fr-FR-Wavenet-G.mp3) | `fr` · `fr-FR-Wavenet-G` |

Plus de 300 voix dans les styles Documentaire, Actualités, dévotionnel, enfants, suspense, podcast et publicités : `npx voice-chirag voices --lang hi` les répertorie.

<a id="what-you-can-do"></a>

## Ce que vous pouvez faire

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Bibliothèque de voix avec catégories"></a><br><b><a href="https://aichirag.com/studio">Choisissez parmi plus de 300 voix</a></b><br>Voix gratuites et premium dans 14 langues, triées par style, chacune avec un aperçu.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="Balises de script et balises automatiques"></a><br><b><a href="https://aichirag.com/help#tags">Dirigez la voix avec des balises</a></b><br>Pauses, rythme, humeur et changements de voix dans le script, ou laissez l'IA ajouter les balises sans modifier vos mots.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Page de vérification de la licence"></a><br><b><a href="https://aichirag.com/verify">Prouvez que vous avez la licence</a></b><br>Chaque clip reçoit un identifiant de licence comme <code>ACH-XXXX-XXXX</code> que n'importe qui, y compris YouTube ou un client, peut vérifier.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="Packs de crédits API"></a><br><b><a href="https://aichirag.com/developers#credits">Vous ne payez que pour ce que vous utilisez</a></b><br>Packs de crédits ponctuels en roupies (UPI, carte, netbanking) ou en dollars (PayPal). Aucun abonnement mensuel requis.</td>
</tr>
</table>

<details>
<summary><b>Plus de captures d'écran</b> : Studio mobile, livret gratuit, tendances, page d'accueil</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio sur un téléphone"><br><sub>Studio sur un téléphone</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Livret gratuit AI Chirag"><br><sub>Livret gratuit en 14 langues, avec des PDF</sub><br><br><img src="assets/trends.jpg" alt="Tendances YouTube d'aujourd'hui avec des idées de vidéos IA"><br><sub>Tendances YouTube Inde d'aujourd'hui avec des idées de vidéos IA</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Pourquoi Voice Chirag

| | Voice Chirag API | TTS global typique |
|---|---|---|
| Langues indiennes | Hindi, ourdou, bengali, marathi, tamoul, télougou, gujarati, pendjabi, kannada, malayalam, chacune avec des voix masculines et féminines gratuites | Hindi au mieux, peu de voix indiennes |
| Prix | Paiement à l'utilisation à partir de **₹1,43 pour 1 000 caractères** (environ une minute), sans abonnement mensuel | Abonnements mensuels, tarifés en dollars |
| Licence | Utilisation commerciale incluse ; chaque clip reçoit un identifiant de licence que n'importe qui peut vérifier | Dépend du forfait |
| Sous-titres | SRT dans la bonne écriture avec chaque clip | Généralement un travail supplémentaire |
| Contrôle du script | Balises telles que `[रुकें 2]` (pause), `[धीरे]` (plus lent), `[जोश में]` (excité), `[आवाज़: …]` (changer de voix) | Varie |
| Paiement | UPI, cartes, virement bancaire (₹) ou PayPal ($) | Cartes en dollars |

<a id="quick-start"></a>

## Démarrage rapide

**1. Obtenez une clé.** Connectez-vous sur [aichirag.com](https://aichirag.com) avec Google, ouvrez **Mon compte → API Développeurs** et créez une clé. Votre première clé est accompagnée de **10 000 caractères gratuits**. Conservez la clé sur votre serveur, jamais dans le code de votre navigateur ou de votre application.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. Choisissez comment vous voulez l'appeler.**

<details open>
<summary><b>Ligne de commande</b> · Node 18+, rien à installer</summary>

```bash
npx voice-chirag "नमस्ते दोस्तों! आज की कहानी शुरू करते हैं।" --lang hi -o hello.mp3
npx voice-chirag --file story.txt --lang ur -o story.mp3     # also writes story.srt
npx voice-chirag voices --lang ta
npx voice-chirag usage
```
</details>

<details>
<summary><b>JavaScript / TypeScript</b> · Node, Deno, Bun, Cloudflare Workers</summary>

```js
import { VoiceChirag } from 'voice-chirag';

const vc = new VoiceChirag(); // reads AICHIRAG_KEY
const { clip, audio, srt } = await vc.speak({ text: 'आज का मौसम सुहाना है।', lang: 'hi', voice: 'hi-IN-Wavenet-D' });
console.log(clip.url, clip.id, clip.remainingChars);
```
</details>

<details>
<summary><b>Python</b> · 3.10+, nécessite uniquement <code>requests</code></summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

Transformez un livre entier en fichiers MP3 par chapitre avec des sous-titres : [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>HTTP simple</b> · n'importe quel langage, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

La réponse contient l'URL audio, le SRT, l'ID de licence et le nombre de caractères restants. Chaque champ et erreur : [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>Sans code</b> · dans le navigateur</summary>

Ouvrez [Voice Chirag Studio](https://aichirag.com/studio), connectez-vous avec Google et créez 30 minutes de voix par mois gratuitement. Les scripts longs et les livres entiers passent par **Chapitres** dans le Studio.
</details>

<a id="what-you-can-build"></a>

## Ce que vous pouvez créer

- **Voix off pour YouTube et Reels** dans la langue du spectateur, avec des sous-titres prêts à être téléchargés.
- **Livres audio et histoires**, chapitre par chapitre, avec un narrateur et des voix de personnages.
- **Leçons éducatives et bulletins d'information** dans 10 langues indiennes à partir d'un seul pipeline de script.
- **Bots WhatsApp, IVR et applications vocales** avec de courtes réponses en hindi, ourdou ou tamoul, facturées au caractère.
- **Automatisation vidéo** dans n8n, Make ou votre propre code, en appelant un seul point de terminaison HTTP.

<a id="pricing"></a>

## Tarification

| Crédits API (unique, valable 12 mois) | Inde | Hors Inde | Par 1 000 caractères |
|---|---|---|---|
| 1 lakh caractères (environ 100 minutes) | ₹199 | $3 | ₹1.99 |
| 6 lakh caractères (environ 600 minutes) | ₹999 | $14 | ₹1.67 |
| 35 lakh caractères (environ 3 500 minutes) | ₹4,999 | $69 | ₹1.43 |

Vous pouvez également utiliser les minutes d'un plan Voice Chirag ; les crédits sont utilisés en premier. Le prix indiqué est le montant total, hors taxes. Les prix actuels sont toujours disponibles sur [aichirag.com/developers](https://aichirag.com/developers#credits).

<a id="documentation"></a>

## Documentation

| Vous voulez | Commencer ici |
|---|---|
| Voir chaque champ, réponse et erreur | [API docs](https://aichirag.com/developers) |
| Utiliser des pauses, un rythme, une humeur et des changements de voix | [Script tags guide](https://aichirag.com/help#tags) |
| Vérifier une licence | [aichirag.com/verify](https://aichirag.com/verify) |
| Apprendre chaque fonctionnalité dans votre langue | [Free booklet, 14 languages](https://aichirag.com/pustika/fr) |
| Signaler un bug ou demander une fonctionnalité | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| Signaler un problème de sécurité | [Security policy](SECURITY.md) |
| Voir ce qui a changé | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Gagnez avec Voice Chirag

- **[Chirag Partners](https://aichirag.com/partners):** chaque compte reçoit un lien de parrainage et gagne une commission sur les plans et les crédits qu'il génère.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** les créateurs qui font la promotion de Voice Chirag gagnent 35 % et un plan Créateur gratuit pour chaque mois de promotion vérifié.
- **[Gagnez de l'argent avec votre voix](https://aichirag.com/earn):** enregistrez votre voix avec consentement, publiez-la dans la Community Library et gagnez à chaque fois que des utilisateurs payants l'utilisent.

Avez-vous créé un tutoriel ou une vidéo avec Voice Chirag ? [Ouvrez un ticket](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) et nous l'ajouterons ici.

<a id="more"></a>

## Plus de AI Chirag

- **[Tendances](https://aichirag.com/trends):** ce que l'Inde regarde sur YouTube aujourd'hui, avec des idées de vidéos IA.
- **[Vérification de la chaîne](https://aichirag.com/grow):** la progression de votre chaîne vers la monétisation, avec des conseils.
- **[Livret gratuit](https://aichirag.com/pustika/fr):** chaque fonctionnalité expliquée, en 14 langues.

<a id="team"></a>

## Équipe

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>Créateurs d’AI Chirag et de Voice Chirag</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## Licence et utilisation responsable

Ce SDK est [sous licence MIT](LICENSE). Les voix sont un service payant de [AI Chirag](https://aichirag.com), exploité par Emmanova Digital, Inde, selon ses [conditions](https://aichirag.com/terms). L'audio généré peut être utilisé commercialement selon ces conditions ; l'audio du plan gratuit nécessite la mention "Voix : Voice Chirag — aichirag.com".

Vous ne pouvez pas utiliser Voice Chirag pour imiter une personne réelle, pour tromper ou frauder qui que ce soit, ou pour du contenu sexuel, haineux ou illégal, et vous ne pouvez pas revendre l'API sous votre propre nom. Le clonage vocal est proposé uniquement dans le Studio, après une vérification du consentement parlé, et les voix de personnalités publiques connues sont bloquées. Les comptes qui enfreignent ces règles sont fermés. Questions : contact@emmanovadigital.com
