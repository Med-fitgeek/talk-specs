# Voix générée pour les répliques : état au 2026-12-25

Besoin : des répliques fictives en français, avec un ton choisi (reproche, déception, moquerie), générées une fois puis embarquées dans l'application.

Chiffres issus d'une recherche web, en partie sur des sites tiers. À revérifier sur les pages officielles avant tout achat. Aucun service n'a été essayé.

| Service | Ton réglable | Français | Prix relevé | Point d'attention |
|---|---|---|---|---|
| Google Gemini-TTS | oui, par consigne écrite | fr-FR disponible (doc officielle) | environ 9 à 20 $ par million de jetons audio selon le modèle (site tiers) | compte Google Cloud ; modèle et tarif à confirmer |
| ElevenLabs | non vérifié | non vérifié | gratuit sans licence commerciale ; Starter 6 $ par mois pour 30 000 crédits (sites tiers) | conditions des voix à lire |
| Cloudflare MeloTTS | non trouvé | oui (doc officielle) | 0,000205 $ par minute | la page officielle annonce un retrait au 2026-11-20 |
| OpenAI gpt-4o-mini-tts | non vérifié | non vérifié | environ 0,015 $ par minute | arrêt annoncé au 2027-01-06 selon des sites tiers : écarté |

Volume estimé (hypothèse) : 400 à 500 répliques, soit une trentaine de minutes d'audio.

Choix proposé : essayer Google Gemini-TTS sur les cinq répliques de [l'essai d'écoute](../maquettes/voix/essai-ecoute.html).

Non vérifié : droits d'usage et de redistribution des sons, chez tous les services.

## Sources

- https://docs.cloud.google.com/text-to-speech/docs/gemini-tts
- https://docs.cloud.google.com/gemini/platform/models/text-to-speech
- https://cloud.google.com/text-to-speech/pricing
- https://developers.cloudflare.com/workers-ai/models/melotts/
- https://www.cartesia.ai/learn/elevenlabs-pricing
- https://community.openai.com/t/tts-shutdown-email-tts-1-gpt-4o-mini-tts-jan-6-2027-isnt-on-the-deprecations-page/1402731
