"""Render the Markdown tool catalogue and domain matrix as a static site page."""

from html import escape
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
CATALOGUE = ROOT / "TOOL_CATALOGUE.md"
README = ROOT / "README.md"
OUTPUT = ROOT / "catalogue.html"
STAGES = [
    ("S", "Specification"), ("P", "Prescription"), ("I", "Iteration"),
    ("R", "Review"), ("A", "Application"), ("L", "Lookout"),
    ("E", "Evolution"),
]


def cells(line: str) -> list[str]:
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def render_table(lines: list[str]) -> str:
    header = cells(lines[0])
    body = [cells(line) for line in lines[2:]]
    parts = ['<div class="table-scroll"><table class="catalogue-table"><thead><tr>']
    parts.extend(f"<th scope=\"col\">{escape(cell)}</th>" for cell in header)
    parts.append("</tr></thead><tbody>")
    for row in body:
        parts.append("<tr>")
        parts.extend(f"<td>{escape(cell)}</td>" for cell in row)
        parts.append("</tr>")
    parts.append("</tbody></table></div>")
    return "".join(parts)


def render_catalogue() -> tuple[str, int]:
    lines = CATALOGUE.read_text(encoding="utf-8").splitlines()
    parts = []
    row_count = 0
    open_section = False
    index = 0
    while index < len(lines):
        line = lines[index].strip()
        if line.startswith("## "):
            if open_section:
                parts.append("</section>")
            match = re.match(r"## ([SPIRALE]) — (.+)", line)
            if not match:
                raise ValueError(f"Unexpected stage heading: {line}")
            letter, name = match.groups()
            parts.append(f'<section class="catalogue-stage" id="{name.lower()}"><p class="kicker">Stage {letter}</p><h2>{escape(name)}</h2>')
            open_section = True
        elif line.startswith("| "):
            table = []
            while index < len(lines) and lines[index].strip().startswith("|"):
                table.append(lines[index])
                index += 1
            row_count += len(table) - 2
            parts.append(render_table(table))
            continue
        elif line and not line.startswith("#") and open_section:
            parts.append(f"<p class=\"catalogue-note\">{escape(line)}</p>")
        index += 1
    if open_section:
        parts.append("</section>")
    return "\n".join(parts), row_count


def render_domain_matrix() -> str:
    source = README.read_text(encoding="utf-8")
    block = source.split("## 5. Example toolchains by domain", 1)[1].split("## 6.", 1)[0]
    lines = [line for line in block.splitlines() if line.strip().startswith("|")]
    return render_table(lines)


stage_content, count = render_catalogue()
stage_nav = "".join(
    f'<a href="#{name.lower()}"><b>{letter}</b> {name}</a>' for letter, name in STAGES
)
page = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f2f0e9">
  <meta name="description" content="Explore candidate tools, their capabilities and concrete roles in the seven SPIRALE stages.">
  <title>SPIRALE — Tool catalogue</title>
  <link rel="stylesheet" href="styles.css">
  <script src="catalogue.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#catalogue-main">Skip to the catalogue</a>
  <header class="topbar wrap"><a class="wordmark" href="index.html">SPIRALE<span class="wordmark-dot">.</span></a><nav aria-label="Main navigation"><a href="index.html#explorer">Scenarios</a><a href="#toolchains">Toolchains</a><a href="https://github.com/chahmeldine/Spirale-framework">Specification ↗</a></nav></header>
  <main id="catalogue-main" class="catalogue-page wrap">
    <div class="catalogue-intro"><p class="kicker">The EnginOps cycle · v0.3.0-draft</p><h1>Choose the capability. <em>Then the tool.</em></h1><p>{count} candidate tool and solution roles across seven stages. These are illustrative options, not required dependencies, validated integrations or claims about current availability.</p></div>
    <nav class="catalogue-nav" aria-label="Catalogue stages">{stage_nav}</nav>
    <div class="catalogue-search"><label for="tool-search">Find a tool, capability or role</label><input id="tool-search" type="search" placeholder="Try Playwright, feedback, recovery…"><p id="search-count" aria-live="polite"></p></div>
    {stage_content}
    <section class="domain-toolchains" id="toolchains"><p class="kicker">Eight illustrative domains</p><h2>Example toolchains by domain.</h2><p>These combinations show possible capabilities at each step. They are not integration recipes.</p>{render_domain_matrix()}</section>
    <p class="catalogue-back"><a class="under-link" href="index.html#explorer">Return to the scenarios ↗</a></p>
  </main>
  <footer class="footer wrap"><span>SPIRALE / EnginOps</span><span>Specify · Prescribe · Iterate · Review · Apply · Observe · Evolve</span><a href="https://github.com/chahmeldine/Spirale-framework">GitHub ↗</a></footer>
</body>
</html>
'''
OUTPUT.write_text(page, encoding="utf-8")
print(f"Wrote {OUTPUT.name} with {count} stage tool roles")

