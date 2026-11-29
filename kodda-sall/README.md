# Kodda Sall : l'histoire derrière son arrestation

Documentaire vertical en motion design (1080×1920, 30 i/s, environ 3 min 20 s), réalisé avec Remotion pour AroSoft.

## Livrables (`out/`)
- `kodda_sall_documentaire.mp4` : vidéo finale, H.264 + AAC, avec la voix off, les sous-titres incrustés et le design sonore.
- `couverture.png` / `couverture.jpg` : couverture pour les réseaux sociaux, au format 9:16.

## Chaîne de production
1. **Voix off** : ElevenLabs, voix « Brian – Deep, Resonant » (modèle `eleven_multilingual_v2`), fichier `public/audio/vo_brian.mp3`. Le texte est dans `scripts/narration.txt`. La première prise (voix « Tony », `vo_a.mp3`) a été remplacée à la demande d'AroSoft.
2. **Horodatage** : transcription ElevenLabs Scribe, qui donne les temps mot à mot (`src/words.json`). Elle sert à caler les scènes et les sous-titres karaoké. `src/warp.json` fait correspondre, mot à mot, les repères écrits sur la première prise avec la prise actuelle. Pour changer de voix, il suffit de regénérer `words.json` et `warp.json`.
3. **Design sonore** : `scripts/sound.py`. Tout est synthétisé de façon procédurale, sans aucun sample tiers : nappes, pulsations, rembobinage, cloches, impacts. La musique est automatiquement abaissée sous la voix. Musique environ 19 dB sous la voix pendant la narration ; mix à -15,4 LUFS, crête à -1,2 dBFS (`public/audio/mix.wav`).
4. **Animation** : Remotion (`src/`), avec 11 scènes synchronisées sur les temps réels de la voix.
5. **Rendu** : `npx remotion render src/index.ts Main out/....mp4 --codec=h264 --audio-codec=aac`.

## Choix éditoriaux et vérification
- **Faits recoupés dans plusieurs médias** :
  - convocation puis garde à vue le vendredi 27/11/2026 par la brigade chargée de la cybercriminalité ;
  - libération le samedi 28/11/2026 ;
  - excuses publiques et « message pour la paix » ;
  - rassemblements à Nouakchott.
- **Motif juridique** : non rendu public. La vidéo le signale explicitement et ne présente pas la libération comme la fin de la procédure.
- **Vocabulaire** : la narration emploie « interpellé » plutôt qu'« arrêté », plus fidèle à une garde à vue.
- **Audience** : « des millions d'abonnés » est attribué à la presse. Aucun chiffre précis n'est inventé.
- **Données historiques** :
  - indépendance le 28/11/1960 ;
  - Inal : 28 militaires exécutés dans la nuit du 27 au 28/11/1990 ;
  - loi d'amnistie n° 93-23 du 14 juin 1993 ;
  - Maaouiya Ould Taya au pouvoir de 1984 à 2005.
- **Drapeau** : celui de 1960 (sans bandes rouges) pour la période historique, et le drapeau actuel, adopté en 2017, pour la conclusion.
- **Images authentiques** (toutes créditées à l'écran) :
  - vidéo d'origine de Kodda Sall (repost TikTok @diaspomedia) ;
  - capture FRANCE 24 Afrique ;
  - captures TikTok : Ribé officiel, l'invisible, Haynah TV.
- **Mentions sur les captures** : celles des réseaux sociaux portent la mention « non vérifiées » ou « lieu et date de tournage non vérifiés ».
- **Images écartées** : les visuels marqués « générés par IA » par TikTok et les montages visiblement fabriqués.
- **Illustrations et reconstitutions** (drapeaux, silhouettes, bougies, document de loi) : elles portent toutes une étiquette « Illustration », « Représentation symbolique » ou « Reconstitution graphique ».
- **Représentation d'Inal** : aucune image de violence. Elle est uniquement symbolique (silhouettes, puis bougies).

## À fournir / à vérifier par AroSoft
- **Vignette récapitulative** (fournie par AroSoft) : affichée 8,5 s après la narration, avant le générique. Son ancien logo a été masqué au profit du logo officiel, et la photo « Inal – 1990 » est étiquetée « image d'illustration · authenticité non établie ».
- **Logo** : logo officiel AroSoft, fond supprimé (`public/img/arosoft_logo.png`), en miniature en haut à droite.
- **Droits** : vérifiez les droits d'utilisation des captures TikTok et FRANCE 24 avant une diffusion commerciale.

## Sources
- RFI, repris par Cridem : libération de Kodda Sall
- FRANCE 24 Afrique : convocation, vidéo vue plus de 1,8 million de fois
- Info Plus : interpellation et libération
- DËKBI : contexte historique du massacre d'Inal
- Nations unies : communication relative aux violations des droits humains
- UPR Info : témoignage de l'Alliance des orphelins de Mauritanie
- Afriksoir, Guinee360, Benin Web TV, Sunugal24, Afreeque

Informations actualisées au 29 novembre 2026.
