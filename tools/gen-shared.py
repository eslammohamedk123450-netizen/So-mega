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
  app-repo/.../core/SpeedTest.kt   -> speed-test endpoint, bounds, gauge geometry
  app-repo/app/build.gradle*       -> version name and code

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
# The colours live in Palette.kt as two SoMegaPalette values: LightPalette is the measured set,
# DarkPalette is the one derived from it by a written rule. Both are read here, token by token,
# so the web can switch between them without owning a copy of either.
def palette(name):
    block = re.search(name + r" = SoMegaPalette\((.*?)\n\)", read(JAVA / "ui/theme/Palette.kt"), re.S)
    if not block:
        return {}
    return {m.group(1): "#" + m.group(2).upper()
            for m in re.finditer(r"(\w+) = Color\(0xFF([0-9A-Fa-f]{6})\)", block.group(1))}

colors = palette("LightPalette")
colors_dark = palette("DarkPalette")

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
# Android's own escapes in a string resource are not part of the text a person reads: `\'` is an
# apostrophe, `\"` a quote, `\n` a newline. They are resolved here, once, so no screen has to
# unescape them and no English line ever reaches the page with a backslash in it.
ESCAPES = {"'": "'", '"': '"', "\\": "\\", "n": "\n", "t": "\t", "@": "@", "?": "?"}

def android_text(text):
    return re.sub(r"\\(.)", lambda m: ESCAPES.get(m.group(1), m.group(0)), text or "")

strings = {}
for el in ET.parse(REPO / "app/src/main/res/values/strings.xml").getroot():
    if el.tag == "string":
        strings[el.get("name")] = android_text(el.text)

# English copy, straight out of values-en. Nothing here is translated by hand: a key the app
# has no English for stays absent, and the page falls back the way Android falls back to the
# default resource, which is the app's own behaviour.
strings_en = {}
for el in ET.parse(REPO / "app/src/main/res/values-en/strings.xml").getroot():
    if el.tag == "string":
        strings_en[el.get("name")] = android_text(el.text)

def string_array(path, name):
    for el in ET.parse(path).getroot():
        if el.tag == "string-array" and el.get("name") == name:
            return [android_text(i.text) for i in el]
    return []

# Month names are a string-array in both languages (Format.monthName reads it).
months = string_array(REPO / "app/src/main/res/values/strings.xml", "month_names")
months_en = string_array(REPO / "app/src/main/res/values-en/strings.xml", "month_names")

# ---- fixtures ------------------------------------------------------------
# Every fixture number is read from the app's own FakeUsage.kt. Nothing here is
# hand-tuned: if the app changes its fixture, the web changes with it.
fake = read(JAVA / "data/FakeUsage.kt")
apps = [(m.group(1), float(m.group(2))) for m in re.finditer(r'AppUsage\("([^"]+)", ([\d.]+)f\)', fake)]
pattern = [float(v.strip().rstrip("f")) for v in
           re.search(r"dailyPattern = listOf\((.*?)\)", fake, re.S).group(1).split(",") if v.strip()]
days_in_cycle = int(re.search(r"val daysInCycle = (\d+)", fake).group(1))
cycle_day = int(re.search(r"val cycleDay = (\d+)", fake).group(1))
today_gb = float(re.search(r"day == cycleDay -> ([\d.]+)f", fake).group(1))
# The app stopped carrying otherAppsGb (contract v23): the rest row is now what the used total
# has left after the five named rows. Derived here the same way, so the web cannot drift from it.
used_gb = float(re.search(r"usedGb = ([\d.]+)f", fake).group(1))
_m = re.search(r"otherAppsGb = ([\d.]+)f", fake)
other_gb = float(_m.group(1)) if _m else round(used_gb - sum(v for _, v in apps), 1)
plan_gb = float(re.search(r"planTotalGb = totalGbOverride \?: ([\d.]+)f", fake).group(1))
download_gb = float(re.search(r"downloadGb = ([\d.]+)f", fake).group(1))
upload_gb = float(re.search(r"uploadGb = ([\d.]+)f", fake).group(1))

# The series the app draws, day by day: the pattern for the days before today,
# today's own value, and zero for the days still ahead. Same loop as FakeUsage.
daily = []
for day in range(1, days_in_cycle + 1):
    if day < cycle_day:
        gb = pattern[day - 1] if day - 1 < len(pattern) else 1.0
    elif day == cycle_day:
        gb = today_gb
    else:
        gb = 0.0
    daily.append({"day": day, "gb": gb, "today": day == cycle_day})

# The app names its operators by string resource now (contract v24), so resolve through strings.xml
# rather than copying a literal that would silently drift from the app's own label.
operators = [{"id": m.group(1), "name": strings.get(m.group(2), ""), "labelKey": m.group(2)}
             for m in re.finditer(r'Operator\("(\w+)", R\.string\.(\w+)\)',
                                  read(JAVA / "data/PlanSettings.kt"))]

# ---- speed test ----------------------------------------------------------
# The screen measures for real, in the browser as on the phone, so the web needs the endpoint,
# the two payload modes and the stopping rule the app uses. All of it is read out of the app's
# own sources rather than retyped: the host, the two URLs and every timeout from core/SpeedTest.kt,
# the two ceilings from its Mode enum, and the warm-up, window and convergence numbers from
# core/SpeedMeter.kt, which is the rule itself.
speed_src = read(JAVA / "core/SpeedTest.kt")
meter_src = read(JAVA / "core/SpeedMeter.kt")


def kstr(name):
    m = re.search(name + r' = "([^"]+)"', speed_src)
    if not m:
        raise SystemExit("gen-shared: SpeedTest.kt has no " + name)
    return m.group(1)


def kint(name, src):
    m = re.search(name + r" = ([\d_]+)L?", src)
    if not m:
        raise SystemExit("gen-shared: no " + name)
    return int(m.group(1).replace("_", ""))


def one(pattern, src, cast=int):
    m = re.search(pattern, src)
    if not m:
        raise SystemExit("gen-shared: not found in the app source: " + pattern)
    return cast(m.group(1))


# The two modes, straight from `enum class Mode(...)`: FULL for an unmetered link, LIGHT for
# cellular or anything the platform calls metered.
modes = {}
for m in re.finditer(r"(FULL|LIGHT)\((\d+), (\d+), ([\d_]+), ([\d_]+)\)", speed_src):
    modes[m.group(1).lower()] = {
        "pings": int(m.group(2)),
        "minPings": int(m.group(3)),
        "downBytes": int(m.group(4).replace("_", "")),
        "upBytes": int(m.group(5).replace("_", "")),
    }
if set(modes) != {"full", "light"}:
    raise SystemExit("gen-shared: SpeedTest.Mode did not parse into FULL and LIGHT")

# The stopping rule from SpeedMeter.kt: how much is thrown away as warm-up, how often a window
# closes, and the four conditions that let it stop early.
meter = {
    "warmupDivisor": one(r"warmupBytes = ceilingBytes / (\d+)", meter_src),
    "windowDivisor": one(r"windowBytes = \(ceilingBytes / (\d+)\)", meter_src),
    "minMeasuredPercent": one(r"minMeasuredBytes = ceilingBytes \* (\d+) / 100", meter_src),
    "minWindows": one(r"windows < (\d+)", meter_src),
    "minEstimates": one(r"estimates\.size < (\d+)", meter_src),
    "settleTolerance": one(r"\(hi - lo\) / hi <= ([\d.]+)", meter_src, float),
    "warmupMs": kint("WARMUP_MS", meter_src),
    "windowMs": kint("WINDOW_MS", meter_src),
    "minMeasuredMs": kint("MIN_MEASURED_MS", meter_src),
    "budgetMs": kint("BUDGET_MS", meter_src),
}

# The arch is drawn from the numbers in SpeedTestScreen.kt's Gauge, not from a copy of them.
screen_src = read(JAVA / "ui/speedtest/SpeedTestScreen.kt")


def sone(pattern, cast=float):
    m = re.search(pattern, screen_src)
    if not m:
        raise SystemExit("gen-shared: SpeedTestScreen.kt has no " + pattern)
    return cast(m.group(1))


gauge = {
    "boxHeightDp": sone(r"fillMaxWidth\(\)\.height\((\d+)\.dp\)", int),
    "valueTopDp": sone(r"padding\(top = (\d+)\.dp\)", int),
    "strokeDp": sone(r"val stroke = (\d+)\.dp", int),
    "radiusDp": sone(r"val radius = (\d+)\.dp", int),
    "centerYDp": sone(r"size\.width / 2f, (\d+)\.dp", int),
    "startAngle": sone(r"startAngle = ([\d.]+)f"),
    "sweepAngle": sone(r"sweepAngle = ([\d.]+)f"),
}

# The results table's four header cells: the app names the key, the weight and the alignment.
header_cells = [{"key": m.group(1), "weight": float(m.group(2)), "align": m.group(3)}
                for m in re.finditer(r"HeaderCell\(context\.getString\(R\.string\.(\w+)\), "
                                     r"([\d.]+)f, TextAlign\.(\w+)\)", screen_src)]

speed = {
    "host": kstr("HOST"),
    "downloadUrl": kstr("DOWNLOAD_URL"),
    "uploadUrl": kstr("UPLOAD_URL"),
    "agent": kstr("AGENT"),
    "modes": modes,
    "meter": meter,
    "connectTimeoutMs": kint("CONNECT_TIMEOUT_MS", speed_src),
    "readTimeoutMs": kint("READ_TIMEOUT_MS", speed_src),
    "chunk": one(r"CHUNK = (\d+) \* (\d+)", speed_src) * one(r"CHUNK = \d+ \* (\d+)", speed_src),
    "gauge": gauge,
    "headerCells": header_cells,
}

# The version row reads BuildConfig at runtime; the web reads the same two fields from the build.
gradle = read(sorted((REPO / "app").glob("build.gradle*"))[0])
version = {
    "name": re.search(r'versionName = "([^"]+)"', gradle).group(1),
    "code": int(re.search(r"versionCode = (\d+)", gradle).group(1)),
}

shared = {
    "_generated_by": "web/tools/gen-shared.py - do not edit by hand",
    "colors": colors,
    "colorsDark": colors_dark,
    "spacing": dimens.get("spacing", {}),
    "radius": dimens.get("radius", {}),
    "sizes": dimens.get("sizes", {}),
    "type": type_scale,
    "strings": strings,
    "stringsEn": strings_en,
    "months": months,
    "monthsEn": months_en,
    "fixtures": {
        # لا أرقام. FakeUsage.kt في التطبيق ملف ميت مفيش كود بينده عليه، وأي رقم
        # منه على الويب هو محتوى التطبيق نفسه مش بيرسمه. اللي بيفضل هنا حاجات
        # حقيقية: الشركات من PlanSettings، وثوابت اختبار السرعة، ورقم النسخة.
        "operators": operators,
        "apps": [],
        "otherAppsGb": None,
        "daily": [],
        "daysInCycle": 0,
        "cycleDay": 0,
        "planTotalGb": None,
        "usedGb": None,
        "downloadGb": None,
        "uploadGb": None,
        "renewalDay": None,
        "speed": speed,
        "version": version,
    },
}

# ---- palette.css ---------------------------------------------------------
# The same two palettes, written out as CSS custom properties so the stylesheet never holds a
# colour of its own and the dark block is not a second hand-typed copy. The dark block is keyed on
# prefers-color-scheme because SoMegaTheme(darkTheme = isSystemInDarkTheme()) is what the app does.
CSS_VARS = [
    ("primary", "--blue"), ("primaryDark", "--blue-deep"), ("primarySoft", "--primary-soft"),
    ("textPrimary", "--navy"), ("textSecondary", "--muted"), ("pageBackground", "--ground"),
    ("cardSurface", "--card"), ("hairline", "--line"), ("lineSoft", "--line-soft"),
    ("seg", "--seg"), ("tile", "--tile"), ("blueSoft", "--blue-soft"), ("amber", "--amber"),
    ("barPale", "--bar-pale"), ("proSurface", "--pro-surface"), ("onProSurface", "--on-pro"),
    ("thumb", "--thumb"),
]

def palette_css(name, pal, extra):
    lines = [name + "{"]
    for token, var in CSS_VARS:
        if token in pal:
            lines.append("  %s:%s;" % (var, pal[token]))
    for var, value in extra:
        lines.append("  %s:%s;" % (var, value))
    lines.append("}")
    return "\n".join(lines)

# onPrimary is the palette's cardSurface (Theme.kt), so a filled button's label is the card
# colour: white in light, the dark card in dark. Not a guess, the app's own pairing.
# --shell is the review page behind the 390x844 frame, which the app does not have at all. It is
# the ground taken one step darker in each theme, so the frame still reads as a screen.
light_extra = [
    ("--nav-off", "var(--muted)"),
    ("--navy-38", "color-mix(in srgb, var(--navy) 38%, transparent)"),
    ("--on-blue", colors.get("cardSurface", "#FFFFFF")),
    ("--shell", "#E7EAF3"),
]
dark_extra = [
    ("--nav-off", "var(--muted)"),
    ("--navy-38", "color-mix(in srgb, var(--navy) 38%, transparent)"),
    ("--on-blue", colors_dark.get("cardSurface", "#171B2A")),
    ("--shell", "#090B12"),
]
css = ("/* palette.css - GENERATED by web/tools/gen-shared.py from ui/theme/Palette.kt.\n"
       "   Do not edit by hand. Light is the measured palette; dark is the one the app derives\n"
       "   by the rule written in Palette.kt, and the web only carries it. */\n"
       + palette_css(":root", colors, light_extra) + "\n\n"
       + "@media (prefers-color-scheme: dark){\n"
       + "\n".join("  " + l for l in palette_css(":root", colors_dark, dark_extra).split("\n"))
       + "\n}\n")
css_out = HERE / "data/palette.css"
css_out.write_text(css, encoding="utf-8")
print("wrote", css_out, len(css), "bytes")

out = HERE / "data/shared.js"
out.write_text("window.SO_MEGA = " + json.dumps(shared, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
print("wrote", out, len(out.read_text(encoding="utf-8")), "bytes")
print("speed", speed["host"], "full", speed["modes"]["full"]["downBytes"], "/", speed["modes"]["full"]["upBytes"],
      "| light", speed["modes"]["light"]["downBytes"], "/", speed["modes"]["light"]["upBytes"],
      "| version", version["name"],
      "(" + str(version["code"]) + ") | cells", len(header_cells))
print("colors", len(colors), "| strings", len(strings), "| en", len(strings_en),
      "| months", len(months), "/", len(months_en), "| apps", len(apps),
      "| pattern", len(pattern), "sum", round(sum(pattern), 1), "| operators", len(operators))
