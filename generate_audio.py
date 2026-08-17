import os
import asyncio
import edge_tts
import re

VOICE_ES = "es-ES-AlvaroNeural"      # Voz cinematográfica de documental en español
VOICE_EN = "en-GB-RyanNeural"        # Voz británica impecable de la BBC

with open("js/data.js", "r", encoding="utf-8") as f:
    text = f.read()

# Extraer cada objeto de parada
stops = []
pattern = re.compile(
    r'id:\s*(\d+).*?code:\s*"([^"]+)".*?nameEs:\s*"([^"]+)".*?nameEn:\s*"([^"]+)".*?narrativeEs:\s*`([^`]+)`.*?narrativeEn:\s*`([^`]+)`',
    re.DOTALL
)

for match in pattern.finditer(text):
    stops.append({
        "id": int(match.group(1)),
        "code": match.group(2),
        "nameEs": match.group(3),
        "nameEn": match.group(4),
        "narrativeEs": match.group(5).strip(),
        "narrativeEn": match.group(6).strip()
    })

print(f"Detectadas {len(stops)} paradas:")
for s in stops:
    print(f" - #{s['id']}: {s['nameEs']} / {s['nameEn']}")

os.makedirs("audio/es", exist_ok=True)
os.makedirs("audio/en", exist_ok=True)

async def generate():
    for s in stops:
        sid = s["id"]
        
        # Español
        text_es = f"{s['nameEs']}. {s['narrativeEs']}"
        text_es = text_es.replace("**", "").replace("\n\n", " ").replace("\n", " ")
        file_es = f"audio/es/{sid}.mp3"
        print(f"Generando ES [{sid}]...")
        comm_es = edge_tts.Communicate(text_es, VOICE_ES)
        await comm_es.save(file_es)

        # Inglés
        text_en = f"{s['nameEn']}. {s['narrativeEn']}"
        text_en = text_en.replace("**", "").replace("\n\n", " ").replace("\n", " ")
        file_en = f"audio/en/{sid}.mp3"
        print(f"Generando EN [{sid}]...")
        comm_en = edge_tts.Communicate(text_en, VOICE_EN)
        await comm_en.save(file_en)

    print("¡COMPLETADO! Todos los 26 archivos MP3 generados con éxito.")

if __name__ == "__main__":
    asyncio.run(generate())
