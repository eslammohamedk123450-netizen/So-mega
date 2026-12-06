#!/usr/bin/env python3
"""
Builds web/data/shared.js from the Android sources, so the web build never keeps a
second copy of the tokens, the Arabic copy or the fixture numbers.

Reads:
  app-repo/.../ui/theme/Color.kt   -> colour tokens
  app-repo/.../ui/theme/Dimens.kt  -> spacing / radius / size scale
  app-repo/.../ui/theme/Type.kt    -> type scale
  app-repo/app/src/main/res/values/strings.xml -> Arabic copy
  app-repo/.../data/FakeUsage.kt   -> fixture rows, daily pattern
  app-repo/.../data/PlanSettings.kt -> operator list

Writes: web/data/shared.js  (a plain <script> include, so index.html also works from file://)

Run: python3 tools/gen-shared.py
"""
import json, pathlib, re, xml.etree.ElementTree as ET

HERE = pathlib.Path(__file__).resolve().parent.parent
REPO = HERE.parent / "app-repo"
JAVA = REPO / "app/src/main/java/com/example/somega"

def read(p):
    return p.read_text(encoding="utf-8")

# ---- colours -------------------------------------------------------------
colors = {m.group(1): "#" + m.group(2).upper()
          for m in re.finditer(r"val (\w+) = Color\(0xFF([0-9A-Fa-f]{6})\)", read(JAVA / "ui/theme/Color.kt"))}

# ---- spacing / radius / sizes -------------------------------------------
dimens = {}
for block in re.finditer(r"object (\w+) \{(.*?)\n\}", read(JAVA / "ui/theme/Dimens.kt"), re.S):
    group = block.group(1).lower()
    for m in re.finditer(r"val (\w+) = (\d+)\.dp", block.group(2)):
        dimens.setdefault(group, {})[m.group(1)] = int(m.group(2))

# ---- type scale ----------------------------------------------------------
type_scale = {}
for m in re.finditer(r"(\w+) = TextStyle\(fontSize = (\d+)\.sp, lineHeight = (\d+)\.sp(?:, fontWeight = FontWeight\.(\w+))?",
                     read(JAVA / "ui/theme/Type.kt")):
    type_scale[m.group(1)] = {"size": int(m.group(2)), "line": int(m.group(3)),
                              "weight": (m.group(4) or "Normal")}

# ---- Arabic copy ---------------------------------------------------------
strings = {}
for el in ET.parse(REPO / "app/src/main/res/values/strings.xml").getroot():
    if el.tag == "string":
        strings[el.get("name")] = el.text or ""

# ---- fixtures ------------------------------------------------------------
fake = read(JAVA / "data/FakeUsage.kt")
apps = [(m.group(1), float(m.group(2))) for m in re.finditer(r'AppUsage\("([^"]+)", ([\d.]+)f\)', fake)]
raw = re.search(r"dailyPattern = listOf\((.*?)\)", fake, re.S).group(1)
pattern = [float(v.strip().rstrip("f")) for v in raw.split(",") if v.strip()]
total_gb = float(re.search(r"planTotalGb = totalGbOverride \?: ([\d.]+)f", fake).group(1))
used_gb = float(re.search(r"usedGb = ([\d.]+)f", fake).group(1))

# The mockup's bars must add up to the mockup's total, or the screen contradicts itself.
# The pattern is trimmed to the cycle day the mockup shows (24 past days) and the largest
# bar absorbs the rounding, so the sum is exactly the fixture total.
# The Android fixture's bars add up to less than its own total, so the pattern is scaled
# to the fixture total and the residual is absorbed by the largest bar. That keeps the
# web screen self-consistent: the bars always add up to the number above them.
cycle_day = 24
pattern = pattern[:cycle_day]
factor = used_gb / sum(pattern)
pattern = [round(v * factor, 1) for v in pattern]
drift = round(used_gb - sum(pattern), 1)
if drift:
    big = pattern.index(max(pattern))
    pattern[big] = round(pattern[big] + drift, 1)

operators = [{"id": m.group(1), "name": m.group(2)}
             for m in re.finditer(r'Operator\("(\w+)", "([^"]+)"\)', read(JAVA / "data/PlanSettings.kt"))]

shared = {
    "_generated_by": "web/tools/gen-shared.py - do not edit by hand",
    "colors": colors,
    "spacing": dimens.get("spacing", {}),
    "radius": dimens.get("radius", {}),
    "sizes": dimens.get("sizes", {}),
    "type": type_scale,
    "strings": strings,
    "fixtures": {
        "operators": operators,
        "apps": [{"label": l, "gb": v} for l, v in apps],
        "dailyPattern": pattern,
        "planTotalGb": total_gb,
        "usedGb": used_gb,
        # Mockup state: 30-day cycle, today is cycle day 25, so the renewal day is 12.
        "renewalDay": 12,
        "cycleDay": 25,
        "downloadFraction": round(40.6 / 47.2, 4),
        "wifiFactor": 0.12,
    },
}

out = HERE / "data/shared.js"
out.write_text("window.SO_MEGA = " + json.dumps(shared, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print("wrote", out, len(out.read_text(encoding="utf-8")), "bytes")
print("colors", len(colors), "| strings", len(strings), "| apps", len(apps),
      "| pattern", len(pattern), "sum", round(sum(pattern), 1), "| operators", len(operators))
