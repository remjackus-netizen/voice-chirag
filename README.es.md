<div align="center">

<img src="assets/logo.png" alt="Voice Chirag logo: a diya whose flame is a sound wave" width="96">

# Voice Chirag

### Doblaje de IA en hindi, urdu y 12 idiomas más. Con licencia comercial, desde una sola llamada a la API.

Voces naturales para YouTube, Reels, audiolibros, edtech, noticias y aplicaciones de voz. Cada clip viene con subtítulos y una licencia que cualquiera puede verificar.

[Sitio web](https://aichirag.com) · [Obtener una clave API](https://aichirag.com/account#api) · [Inicio rápido](#quick-start) · [Documentación de la API](https://aichirag.com/developers) · [Precios](#pricing) · [Folleto gratuito](https://aichirag.com/pustika/es)

[English](README.md) · [हिंदी](README.hi.md) · [اردو](README.ur.md) · [বাংলা](README.bn.md) · [मराठी](README.mr.md) · [தமிழ்](README.ta.md) · [తెలుగు](README.te.md) · [ગુજરાતી](README.gu.md) · [ਪੰਜਾਬੀ](README.pa.md) · [ಕನ್ನಡ](README.kn.md) · [മലയാളം](README.ml.md) · [العربية](README.ar.md) · **Español** · [Français](README.fr.md)

[![License: MIT](https://img.shields.io/badge/SDK%20license-MIT-1D1A47)](LICENSE) [![Release](https://img.shields.io/github/v/release/remjackus-netizen/voice-chirag?color=1D1A47&label=release)](https://github.com/remjackus-netizen/voice-chirag/releases) [![Languages](https://img.shields.io/badge/languages-14-E8932A)](#hear-it-first) [![Free test](https://img.shields.io/badge/free%20test-10%2C000%20characters-1D1A47)](https://aichirag.com/account#api) [![Credits from ₹199](https://img.shields.io/badge/credits-from%20%E2%82%B9199-E8932A)](#pricing)

<br>

<a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Voice Chirag Studio: 300+ voices in categories, free and premium" width="100%"></a>

<sub>Voice Chirag Studio en aichirag.com · las mismas voces que obtienes a través de la API</sub>

<br><br>

[![Get API key](https://img.shields.io/badge/GET%20API%20KEY-E8932A?style=for-the-badge&logoColor=white)](https://aichirag.com/account#api) [![Quick start](https://img.shields.io/badge/QUICK%20START-1D1A47?style=for-the-badge)](#quick-start) [![Try the Studio](https://img.shields.io/badge/TRY%20THE%20STUDIO%20FREE-1D1A47?style=for-the-badge)](https://aichirag.com/studio) [![API docs](https://img.shields.io/badge/API%20DOCS-1D1A47?style=for-the-badge)](https://aichirag.com/developers)

</div>

<a id="hear-it-first"></a>

## Escúchalo primero

Cada muestra fue creada con la API y se dejó sin editar. Las voces gratuitas cuestan 1x; las voces premium usan 3x caracteres.

| Idioma | Voz | Nivel | Escuchar | `lang` · `voice` |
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

Más de 300 voces en estilos de Documental, Noticias, devocional, infantil, suspenso, podcast y anuncios: `npx voice-chirag voices --lang hi` las enumera.

<a id="what-you-can-do"></a>

## Qué puedes hacer

<table>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/studio"><img src="assets/studio.jpg" alt="Biblioteca de voces con categorías"></a><br><b><a href="https://aichirag.com/studio">Elige entre más de 300 voces</a></b><br>Voces gratuitas y premium en 14 idiomas, ordenadas por estilo, cada una con una vista previa.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/help#tags"><img src="assets/tags.jpg" alt="Etiquetas de script y etiquetas automáticas"></a><br><b><a href="https://aichirag.com/help#tags">Dirige la voz con etiquetas</a></b><br>Pausas, ritmo, estado de ánimo y cambios de voz dentro del guion, o deja que la IA agregue las etiquetas sin cambiar tus palabras.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://aichirag.com/verify"><img src="assets/verify.jpg" alt="Licence verification page"></a><br><b><a href="https://aichirag.com/verify">Demuestra que tienes la licencia</a></b><br>Cada clip obtiene un ID de licencia como <code>ACH-XXXX-XXXX</code> que cualquiera, incluyendo YouTube o un cliente, puede verificar.</td>
<td width="50%" valign="top"><a href="https://aichirag.com/developers#credits"><img src="assets/developers.jpg" alt="API credit packs"></a><br><b><a href="https://aichirag.com/developers#credits">Solo paga por lo que usa</a></b><br>Paquetes de crédito únicos en rupias (UPI, tarjeta, netbanking) o dólares (PayPal). No se necesita un plan mensual.</td>
</tr>
</table>

<details>
<summary><b>Más capturas de pantalla</b>: Studio móvil, folleto gratuito, tendencias, página de inicio</summary>
<br>
<table>
<tr>
<td width="30%" valign="top"><img src="assets/mobile.jpg" alt="Voice Chirag Studio en un teléfono"><br><sub>Studio en un teléfono</sub></td>
<td width="70%" valign="top"><img src="assets/booklet.jpg" alt="Folleto gratuito de AI Chirag"><br><sub>Folleto gratuito en 14 idiomas, con PDFs</sub><br><br><img src="assets/trends.jpg" alt="Tendencias de YouTube de hoy con ideas de videos de IA"><br><sub>Tendencias de YouTube India de hoy con ideas de videos de IA</sub></td>
</tr>
</table>
<img src="assets/home.jpg" alt="aichirag.com home page" width="100%"><br><sub>aichirag.com</sub>
</details>

<a id="why-voice-chirag"></a>

## Por qué Voice Chirag

| | Voice Chirag API | TTS global típico |
|---|---|---|
| Idiomas indios | Hindi, Urdu, Bengalí, Marathi, Tamil, Telugu, Gujarati, Punjabi, Kannada, Malayalam, cada uno con voces masculinas y femeninas gratuitas | Hindi en el mejor de los casos, pocas voces indias |
| Precio | Pago por uso desde **₹1.43 por 1,000 caracteres** (aproximadamente un minuto), sin plan mensual | Planes mensuales, con precios en dólares |
| Licencia | Uso comercial incluido; cada clip obtiene un ID de licencia que cualquiera puede verificar | Depende del plan |
| Subtítulos | SRT en la escritura correcta con cada clip | Generalmente trabajo adicional |
| Control de guion | Etiquetas como `[रुकें 2]` (pausa), `[धीरे]` (más lento), `[जोश में]` (emocionado), `[आवाज़: …]` (cambiar voz) | Varía |
| Pago | UPI, tarjetas, banca neta (₹) o PayPal ($) | Tarjetas en dólares |

<a id="quick-start"></a>

## Inicio rápido

**1. Obtén una clave.** Inicia sesión en [aichirag.com](https://aichirag.com) con Google, abre **Mi cuenta → API de desarrolladores** y crea una clave. Tu primera clave viene con **10,000 caracteres gratuitos**. Mantén la clave en tu servidor, nunca en el código del navegador o de la aplicación.

```bash
export AICHIRAG_KEY=ach_live_...
```

**2. Elige cómo quieres llamarla.**

<details open>
<summary><b>Línea de comandos</b> · Node 18+, nada que instalar</summary>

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
<summary><b>Python</b> · 3.10+, solo necesita <code>requests</code></summary>

```python
from voice_chirag import VoiceChirag

vc = VoiceChirag()  # reads AICHIRAG_KEY
clip = vc.save("آج کی کہانی شروع کرتے ہیں۔", "urdu.mp3", lang="ur")  # also writes urdu.srt
print(clip["id"], clip["remainingChars"])
```

Convierte un libro entero en archivos MP3 de capítulos con subtítulos: [`examples/audiobook.py`](examples/audiobook.py).
</details>

<details>
<summary><b>HTTP simple</b> · cualquier lenguaje, n8n, Make, Zapier</summary>

```bash
curl -X POST https://aichirag.com/api/v1/tts \
  -H "Authorization: Bearer $AICHIRAG_KEY" -H "Content-Type: application/json" \
  -d '{"text": "नमस्ते दोस्तों!", "lang": "hi"}'
```

La respuesta contiene la URL de audio, el SRT, el ID de la licencia y los caracteres restantes. Cada campo y error: [aichirag.com/developers](https://aichirag.com/developers).
</details>

<details>
<summary><b>Sin código</b> · en el navegador</summary>

Abre [Voice Chirag Studio](https://aichirag.com/studio), inicia sesión con Google y crea 30 minutos de voz al mes gratis. Guiones largos y libros completos pasan a través de **Capítulos** en el Studio.
</details>

<a id="what-you-can-build"></a>

## Lo que puedes construir

- **Voces en off para YouTube y Reels** en el idioma del espectador, con subtítulos listos para subir.
- **Audiolibros e historias**, capítulo por capítulo, con un narrador y voces de personajes.
- **Lecciones de Edtech y noticieros** en 10 idiomas indios desde una sola línea de producción.
- **Bots de WhatsApp, IVR y aplicaciones de voz** con respuestas cortas en hindi, urdu o tamil, facturadas por carácter.
- **Automatización de video** en n8n, Make o tu propio código, llamando a un único punto final HTTP.

<a id="pricing"></a>

## Precios

| Créditos de API (únicos, válidos 12 meses) | India | Fuera de India | Por 1,000 caracteres |
|---|---|---|---|
| 1 lakh de caracteres (aproximadamente 100 minutos) | ₹199 | $3 | ₹1.99 |
| 6 lakh de caracteres (aproximadamente 600 minutos) | ₹999 | $14 | ₹1.67 |
| 35 lakh de caracteres (aproximadamente 3,500 minutos) | ₹4,999 | $69 | ₹1.43 |

También puedes usar los minutos de un plan Voice Chirag; los créditos se utilizan primero. El precio mostrado es el importe total, sin impuestos añadidos. Los precios actuales siempre están en [aichirag.com/developers](https://aichirag.com/developers#credits).

<a id="documentation"></a>

## Documentación

| Tú quieres | Empieza aquí |
|---|---|
| Ver cada campo, respuesta y error | [API docs](https://aichirag.com/developers) |
| Usa pausas, ritmo, estado de ánimo y cambios de voz | [Script tags guide](https://aichirag.com/help#tags) |
| Verifica una licencia | [aichirag.com/verify](https://aichirag.com/verify) |
| Aprende cada función en tu idioma | [Libro gratuito, 14 idiomas](https://aichirag.com/pustika/es) |
| Reporta un error o solicita una función | [Issues](https://github.com/remjackus-netizen/voice-chirag/issues) · [Contributing](CONTRIBUTING.md) |
| Reporta un problema de seguridad | [Security policy](SECURITY.md) |
| Ve qué ha cambiado | [Changelog](CHANGELOG.md) |

<a id="earn"></a>

## Gana con Voice Chirag

- **[Chirag Partners](https://aichirag.com/partners):** cada cuenta obtiene un enlace de referencia y gana comisiones sobre los planes y créditos que genere.
- **[Chirag Ambassador](https://aichirag.com/ambassador):** los creadores que promocionan Voice Chirag ganan un 35% y un plan de Creador gratuito por cada mes verificado de promoción.
- **[Gana con tu voz](https://aichirag.com/earn):** graba tu voz con consentimiento, publícala en la Community Library y gana cada vez que los usuarios de pago la utilicen.

Hiciste un tutorial o un video con Voice Chirag? [Abre un issue](https://github.com/remjackus-netizen/voice-chirag/issues/new?template=showcase.md) y lo agregaremos aquí.

<a id="more"></a>

## Más de AI Chirag

- **[Tendencias](https://aichirag.com/trends):** lo que India está viendo en YouTube hoy, con ideas de videos con IA.
- **[Revisión de canal](https://aichirag.com/grow):** el progreso de tu canal hacia la monetización, con consejos.
- **[Libro gratuito](https://aichirag.com/pustika/es):** cada función explicada, en 14 idiomas.

<a id="team"></a>

## Equipo

<table>
<tr>
<td align="center" width="260"><a href="https://aichirag.com"><img src="assets/logo.png" alt="Emmanova Digital" width="72"></a><br><b>Emmanova Digital</b><br><sub>Creadores de AI Chirag y Voice Chirag</sub><br><sub>India</sub><br><a href="https://aichirag.com">aichirag.com</a> · <a href="mailto:contact@emmanovadigital.com">Email</a></td>
</tr>
</table>

<a id="licence"></a>

## Licencia y uso responsable

Este SDK tiene licencia [MIT licensed](LICENSE). Las voces son un servicio de pago de [AI Chirag](https://aichirag.com), operado por Emmanova Digital, India, bajo sus [términos](https://aichirag.com/terms). El audio generado se puede utilizar comercialmente bajo esos términos; el audio del plan gratuito necesita la línea de crédito "Voice: Voice Chirag — aichirag.com".

No puedes usar Voice Chirag para suplantar a una persona real, para engañar o defraudar a nadie, o para contenido sexual, odioso o ilegal, y no puedes revender la API bajo tu propio nombre. La clonación de voz solo se ofrece en el Studio, después de una verificación de consentimiento hablado, y las voces de figuras públicas conocidas están bloqueadas. Las cuentas que infrinjan estas reglas se cierran. Preguntas: contact@emmanovadigital.com
