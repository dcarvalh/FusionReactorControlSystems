<div align="center">

# Fusion Reactor Control Systems

**An interactive map of a tokamak: what its main parts do and how they are controlled.**<br>
Inspired by TCV, the *Tokamak à Configuration Variable* at EPFL's Swiss Plasma Center.

### [Open the live page →](https://dcarvalh.github.io/FusionReactorControlSystems/)

<img src="docs/tour.gif" width="100%" alt="Screen recording of the page: clicking the shaping coils, plasma, central solenoid and toroidal field coils in the 3D view opens a panel for each one, then the plasma changes shape">

</div>

> [!NOTE]
> This is a simplified illustration for learning. It is not an official representation of TCV or EPFL, and nothing is drawn to scale.

## What you can do

- **Explore the machine.** Click a part in the 3D cutaway or in the cross-section. Both views stay in sync.
- **Choose the depth.** *Simple* explains a part in a few lines. *Complete* adds numbers, testing and monitoring where a source supports them.
- **Follow the loop.** Block diagrams show how measurements become coil commands.
- **Shape the plasma.** Switch between eight plasma shapes that TCV has made.

## The four parts

| Part | What it does |
|---|---|
| **Plasma** | The hot gas being controlled. It carries its own current, up to 1 MA on TCV. |
| **Toroidal field coils** | Make the main magnetic field, which runs the long way round the doughnut. |
| **Shaping coils** | Set the plasma's position and shape. TCV has 16, each with its own power supply, plus a fast coil inside the vessel. |
| **Central solenoid** | Acts as a transformer: changing its current induces the current in the plasma. |

Holding a shape is a feedback loop:

```mermaid
flowchart LR
    S[Magnetic sensors] --> E[Estimate shape] --> C[Controller] --> P[Power supplies] --> K[Coils] --> X[Plasma]
    X -. feedback .-> S
```

It has to be fast. Tall plasmas are vertically unstable, and TCV has stabilised growth rates of up to 4400 per second ([Hofmann et al., 1997](https://www.osti.gov/etdeweb/biblio/587784)).

## Shape the plasma

<table>
<tr>
<td width="42%"><img src="docs/cross-section.gif" width="100%" alt="The plasma cross-section morphing through eight shapes inside the vacuum vessel"></td>
<td>

| Shape | What to look for |
|---|---|
| **Limited** | The edge rests on a wall surface |
| **Diverted** | An X-point sets the edge; legs carry exhaust heat away |
| **Elongated** | Stretched tall, so it needs fast feedback |
| **Positive triangularity** | The classic D |
| **Negative triangularity** | The D reversed |
| **Double null** | Two X-points, above and below |
| **Snowflake** | Extra legs spread the heat; first produced on TCV |
| **Droplets** | Two separate plasmas in one vessel |

</td>
</tr>
</table>

The same shape drives both views:

<img src="docs/plasma-shapes.gif" width="100%" alt="The shape picker: each choice changes the plasma in the 3D cutaway">

The shapes are drawn geometry. The morph blends one outline into the next; it does not compute a plasma or show how TCV moves between shapes.

## Sources

Every panel lists its sources: peer-reviewed papers, preprints, EPFL's own pages and Wikipedia. Claims that could not be confirmed were removed, which is why some panels are shorter than others. Found a mistake? Please [open an issue](https://github.com/dcarvalh/FusionReactorControlSystems/issues).

## Run it locally

Plain HTML, CSS and JavaScript: no framework, no build step, nothing to install.

```sh
git clone https://github.com/dcarvalh/FusionReactorControlSystems.git
cd FusionReactorControlSystems
python3 -m http.server
```

Then open http://localhost:8000.

<details>
<summary><b>What each file holds</b></summary>

| File | What it holds |
|---|---|
| `index.html` | Page structure and the cross-section SVG |
| `content.js` | All text and sources |
| `app.js` | Views, cross-section, panel, block diagrams, shape picker |
| `shapes.js` | Plasma shape geometry (pure functions) |
| `overview.js` | 3D cutaway (ES module, three.js) |
| `style.css` | Design tokens and layout |
| `docs/` | Recordings used in this README |
| `vendor/` | three.js r160 (MIT), self-hosted |
| `archive/` | Removed content kept for reference (not loaded by the page) |

</details>

---

Built by [David Carvalho](https://davidcarvalho.work).
