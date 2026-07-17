import json
import random

OUTPUT_FILE = "recipes.json"
TARGET_COUNT = 1000

# ---------------------------------------------------------
# 1. LOGICA MANUALE (CORE GAMEPLAY)
# ---------------------------------------------------------
# Queste assicurano che il gioco sia divertente e logico all'inizio.
MANUAL_RECIPES = {
    # Base Elements
    ("Water", "Fire"): "Steam",
    ("Water", "Earth"): "Mud",
    ("Water", "Wind"): "Wave",
    ("Fire", "Earth"): "Lava",
    ("Fire", "Wind"): "Smoke",
    ("Earth", "Wind"): "Dust",
    ("Earth", "Earth"): "Mountain",
    ("Water", "Water"): "Lake",
    ("Fire", "Fire"): "Volcano",
    ("Wind", "Wind"): "Tornado",
    
    # Level 2
    ("Lake", "Water"): "Ocean",
    ("Ocean", "Water"): "Sea",
    ("Lava", "Water"): "Stone",
    ("Stone", "Wind"): "Sand",
    ("Sand", "Fire"): "Glass",
    ("Steam", "Earth"): "Geyser",
    ("Dust", "Fire"): "Ash",
    ("Ash", "Water"): "Puddle",
    
    # Life Branch
    ("Earth", "Water"): "Plant",
    ("Plant", "Water"): "Swamp",
    ("Plant", "Sun"): "Flower",
    ("Plant", "Plant"): "Tree",
    ("Tree", "Tree"): "Forest",
    ("Swamp", "Energy"): "Life",
    ("Life", "Earth"): "Human",
    ("Human", "Plant"): "Farmer",
    ("Human", "Stone"): "Statue",
    
    # Tech / Civ
    ("Human", "Fire"): "Firefighter",
    ("Human", "Tree"): "Lumberjack",
    ("Stone", "Human"): "House",
    ("House", "House"): "Village",
    ("Village", "Village"): "City",
    ("Sand", "Fire"): "Glass",
    ("Glass", "Metal"): "Screen",
    
    # Space / Victory Path
    ("Fire", "Wind"): "Energy",
    ("Fire", "Energy"): "Sun",
    ("Sun", "Stone"): "Meteor",
    ("Meteor", "Earth"): "Moon",
    ("Sun", "Energy"): "Star",         # <--- WIN
    ("Star", "Star"): "Galaxy",
    ("Galaxy", "Galaxy"): "Universe",
    ("Universe", "Universe"): "Multiverse",
    ("Star", "Human"): "Astronaut",
    ("Astronaut", "Galaxy"): "Alien",
    
    # Time / Abstract
    ("Sun", "Moon"): "Eclipse",
    ("Sand", "Glass"): "Hourglass",
    ("Hourglass", "Energy"): "Time",
}

# Modificatori che moltiplicano le combinazioni
MODIFIERS = ["Super", "Mega", "Dark", "Holy", "Cyber", "Space", "King", "God", "Big", "Small"]

# Icone generiche per il riempitivo
GENERIC_ICONS = ["📦", "✨", "💠", "🔸", "🔹", "🔺", "🟥", "🟢", "🔷", "🔮"]

# ---------------------------------------------------------
# 2. MOTORE PROCEDURALE
# ---------------------------------------------------------

dataset = {
    "starting_elements": ["Water", "Fire", "Earth", "Wind"],
    "elements": {
        "Water": {"icon": "💧", "label": "Water", "color": "blue"},
        "Fire":  {"icon": "🔥", "label": "Fire", "color": "red"},
        "Earth": {"icon": "🌱", "label": "Earth", "color": "green"},
        "Wind":  {"icon": "💨", "label": "Wind", "color": "gray"},
        "Energy": {"icon": "⚡", "label": "Energy", "color": "yellow"} # Helper start
    },
    "recipes": []
}

# Track what we have created to avoid duplicates
created_items = set(dataset["elements"].keys())
# Queue of items available to be combined
available_items = list(dataset["elements"].keys())

def get_icon(name):
    # Logica semplice per assegnare icone basate sul nome
    if "Fire" in name: return "🔥"
    if "Water" in name: return "💧"
    if "Stone" in name: return "🪨"
    if "Human" in name: return "🧑"
    if "Star" in name: return "🌟"
    if "Dark" in name: return "⚫"
    if "Super" in name: return "🦸"
    if "Cyber" in name: return "🤖"
    return random.choice(GENERIC_ICONS)

print("🚀 Generazione Massiva Iniziata...")

# 1. INSERISCI LE RICETTE MANUALI
for inputs, result in MANUAL_RECIPES.items():
    item1, item2 = inputs
    
    # Aggiungi ricetta
    dataset["recipes"].append({
        "inputs": sorted([item1, item2]),
        "output": result
    })
    
    # Aggiungi elemento se nuovo
    if result not in created_items:
        dataset["elements"][result] = {
            "icon": get_icon(result),
            "label": result,
            "color": "gray"
        }
        created_items.add(result)
        available_items.append(result)

print(f"✅ Base Logica completata: {len(dataset['recipes'])} ricette.")

# 2. GENERAZIONE PROCEDURALE FINO A 1000
attempts = 0
while len(dataset["recipes"]) < TARGET_COUNT and attempts < 50000:
    attempts += 1
    
    # Prendi due item a caso da quelli disponibili
    item1 = random.choice(available_items)
    item2 = random.choice(available_items)
    
    # Ordina per chiave univoca
    inputs = sorted([item1, item2])
    
    # Controlla se esiste già
    exists = False
    for r in dataset["recipes"]:
        if r["inputs"] == inputs:
            exists = True
            break
    if exists: continue

    new_result = None

    # --- REGOLE PROCEDURALI ---
    
    # Regola 1: Modificatori (Es: "Super" + "Man" = "Super Man")
    if item1 in MODIFIERS and item2 not in MODIFIERS:
        new_result = f"{item1} {item2}"
    elif item2 in MODIFIERS and item1 not in MODIFIERS:
        new_result = f"{item2} {item1}"
        
    # Regola 2: Fusione nomi corti (Es: "Sun" + "Flower" = "Sunflower")
    elif len(item1) <= 4 and len(item2) <= 5:
        new_result = item1 + item2
        
    # Regola 3: "Of" Logic (Es: "God" + "Fire" = "God of Fire")
    elif "God" in item1 or "King" in item1:
        new_result = f"{item1} of {item2}"
    
    # Regola 4: Random Filler (Solo se siamo disperati per raggiungere 1000)
    elif len(dataset["recipes"]) > 800:
        # Crea combinazioni tipo "Fire-Water"
        new_result = f"{item1}-{item2}"

    # Se abbiamo generato qualcosa di valido
    if new_result and new_result not in created_items:
        
        # Aggiungi al DB
        dataset["elements"][new_result] = {
            "icon": get_icon(new_result),
            "label": new_result,
            "color": "gray"
        }
        dataset["recipes"].append({
            "inputs": inputs,
            "output": new_result
        })
        
        created_items.add(new_result)
        available_items.append(new_result) # Ora può essere usato per nuove combo!
        
        if len(dataset["recipes"]) % 100 == 0:
            print(f"⚡ Generato {len(dataset['recipes'])} combinazioni...")

# 3. ASSICURA CHE I MODIFICATORI SIANO DISPONIBILI
# Aggiungiamo ricette per creare i modificatori da elementi base, altrimenti la catena non parte
dataset["recipes"].append({"inputs": ["Energy", "Fire"], "output": "Super"}) # Esempio
dataset["elements"]["Super"] = {"icon": "🦸", "label": "Super", "color": "gold"}
available_items.append("Super")

# Salvataggio
with open(OUTPUT_FILE, "w", encoding='utf-8') as f:
    json.dump(dataset, f, indent=2, ensure_ascii=False)

print(f"\n🎉 SUCCESSO! Generato {OUTPUT_FILE}")
print(f"📊 Totale Elementi: {len(dataset['elements'])}")
print(f"🔗 Totale Ricette: {len(dataset['recipes'])}")