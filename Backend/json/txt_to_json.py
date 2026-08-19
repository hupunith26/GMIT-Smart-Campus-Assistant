import json
import os
import re

base_dir = os.path.dirname(os.path.abspath(__file__))
input_path = os.path.join(base_dir, "sam.txt")
output_path = os.path.join(base_dir, "sam.json")

# Read lines from the text file
with open(input_path, "r", encoding="utf-8") as f:
    lines = f.readlines()

structured_data = []

for line in lines:
    line = line.strip()
    if line and not line.endswith(":"):
        # Extract title before ' is ' or use first 40 chars
        match = re.match(r"(.+?)\s+is\s+(?:a|an|the)?\s*", line, re.IGNORECASE)
        name = match.group(1).strip() if match else line[:40].strip()

        structured_data.append({
            "title": name,
            "text": line
        })

# Save to JSON file
with open(output_path, "w", encoding="utf-8") as f:
    json.dump(structured_data, f, indent=2, ensure_ascii=False)

print(f"Converted {len(structured_data)} entries to JSON format.")