<!-- Exported from the online Page https://cursor.com/canvas/store-5f025835-dcb6-4c2b-9584-53e6ea5b2d8f/484f93ee-9ea1-4026-8acc-5b6144471923 on Dec 16 2026. Images embedded in the page are saved beside this file; images stored as page assets could not be exported and are named in brackets. -->

# GET HOME: interface kit

*Every screen element as the Nostos hab's own systems would draw it: tokens, live components in every state, one assembled iPad screen, and the rules that keep it on-atmosphere.*

> **Type and colour** Barlow Semi Condensed for labels and dialogue, IBM Plex Mono for every number, Allerta Stencil only for painted hull labels. Navy #0B1426 and near-black #060A14 for panels. Orange #FF6A1A is the primary action, amber #F2A93B a warning, red #F0525A critical, and cyan #4FD8EB belongs to KAY alone. The HTML, CSS and SVG source is saved in /workspace/get-home/ui-kit/.

## 1. Tokens

SURFACES · dark navy and near-black

**Void**#060A14Scrims, art letterbox, KAY panel base

**Navy**#0B1426Screen background

**Panel**#121D33Panel face

**Raised**#1A2844Keys, inputs, hovered rows

**Hair**#24314DHairlines, grid

**Line**#34466BControl borders

INK

**Text**#E6ECF5Primary text, readouts

**Dim**#8A9AB8Labels, secondary text

**Faint**#5C6C8EDecor only: serials, screws, stencils

**Nominal**#BCD0EESteel-white. All fine. There is no green.

SIGNALS · each colour has exactly one job

**Orange**#FF6A1APRIMARY ACTION only. One per screen.

**Amber**#F2A93BWARNING: act soon

**Red**#F0525ACRITICAL: act now

**Cyan**#4FD8EBKAY only. Nothing else may be cyan.

WORLD · art and sim data, never UI state

**Rust**#B9775AMars, desaturated

**Rust dark**#6B4333Mars shadow, regolith

**Earth**#9CC4F2Earth, Earth-side data

**Paper**#F3EFE6Anything recorded on Earth: parent reminders

TYPE PAIRING · free web fonts (SIL OFL)

SANS · BARLOW SEMI CONDENSED 400 / 600

Scrubber bed A is saturating

Technical, narrow and sturdy. Labels, buttons, dialogue. Its roots are road and aircraft signage, so it reads at a glance and never looks like a consumer app.

MONO · IBM PLEX MONO 400 / 500

14:22

T² ∝ a³ · 3,050 ppm · −131 dBm · Δv +412 m/s

Every number, clock, unit and serial. Tabular figures, so readouts never jitter. The dotted zero is a small hab-system tell.

DECOR ONLY · ALLERTA STENCIL

CB-07 · NOSTOS

Painted-on hull and wall labels. Never for reading text.

TYPE SCALE · px = iPad pt

Token

Size

Use

--gh-t-micro

12

Mono caps labels, +0.14em

--gh-t-label

14

Captions, hints

--gh-t-small

15

Secondary text

--gh-t-body

17

Body, dialogue (minimum for reading)

--gh-t-h3

20

Panel titles

--gh-t-h2

26

Screen sections

--gh-t-h1

34

Build titles

--gh-t-read

28

Mono readouts

--gh-t-display

52

Mono clocks

SPACING · 4-pt scale

Touch target: --gh-hit 48. Floor is 44 pt; nothing tappable goes under it.

RADII

STROKES

SHADOWS AND GLOWS

Glows follow the colour law: orange glow on the primary key only, cyan glow on KAY only.

MOTION · tap to replay

press90ms

fast140ms

standard220ms

slow420ms

Ease: cubic-bezier(.2,.8,.2,1); key snap (.3,0,0,1). Hologram flicker steps at 90 ms. Critical pulse 1.8 s. The reduced-motion setting zeroes everything.

## 2. Components

Everything below is live. Tap, drag, type and flip; each demo logs what it did in a small line at its foot.

## Buttons



DEFAULT

PRESSED

DISABLED

PRIMARY

Send to Houston

Send to Houston

Commit plan

SECONDARY

Hold

Hold

Hold

QUIET

Skip

Skip

Skip

DANGER

Vent cabin

Vent cabin

Vent cabin

−

+

Swap cartridge 2 kg

Keys are 48 pt tall, uppercase, tracked. Press = 2 px drop and an inset shadow in 90 ms. Disabled = hatched and dashed, never just faded.

tap any key

## Sliders, switches, steppers, dropdowns, tabs

FAN SPEED · SCRUBBER BED A

62%

0255075100

Fill turns amber above 85 % and red above 95 %, the point where the fan starts costing more power than it clears.

RESUPPLY · TRANSIT TIME vs CARGO

220 d

◀ FAST

Bigger burn, less cargo

SLOW ▶

Cheap transfer, full hold

ARRIVES

SOL 289

CARGO

kg

EXTRA Δv

m/s

CARGO kg

Lands in time for Build 11.

Fastest

Balanced

Cheapest

ILLUSTRATIVE FIGURES. Real curve comes from the rocket equation in Build 5.

TOGGLES

SCRUBBER BED A

RUNNING · 3.1 kW

GARDEN LIGHTS

OFF

CABIN FAN B

LOCKED OUT · BEARING FAULT

flip a switch

BREAKERS AND GUARDED SWITCH

CB-03 COMMS

CB-07 SCRUBBER A

CB-11 POD COOLANT

VENT CABIN GUARDED

Breakers are the quiet kind of switch: no confirmation. The guarded switch needs two deliberate moves, lift the cover then throw it.

throw a breaker

STEPPERS

CARTRIDGES TO SWAP

−

2

+

DISH AZIMUTH

−

112.4

+

NUMERIC INPUT

CABIN PRESSURE SETPOINT

kPa

Allowed 60 to 101. Alarm above 95.

type or step a value

DROPDOWN

REGOLITH · BAY 2

Options are 48 pt rows. The open list sits on the hab's raised plate and closes on any outside tap.

open the list

TABS

Life support

Power

Comms

Propellant

## Dialogs, toasts, alerts

DIALOGS · tap one

Confirm

Warning

Critical

Transmission

TOASTS · tap one

Nominal

Warning

Critical

KAY

ALERT BANNERS · stay until acknowledged

DISH LOCKED ON EARTH

High-gain, −131 dBm, one-way light time 14:22.

POWER MARGIN 0.4 kW

Dusk. Solar is falling. Garden lights are the next load to shed.

Acknowledge

CABIN PRESSURE FALLING

68.1 kPa and dropping 0.2 per minute. Find the leak.

Acknowledge

open a dialog, fire a toast

## Gauges, tanks, progress

RADIAL GAUGE · CO₂

PPM

CABIN CO₂

Drag to simulate. Arc turns amber at 4,000 and red at the 5,000 ppm alarm.

TANK LEVEL · PROPELLANT

CH₄ TANK A

kg

62% of kg

Draw 15 %

Fill 15 %

Level, graduations, and the amber/red thresholds sit on the tank itself, like a sight glass.

draw it down

BAR GAUGES

BATTERY · 120 kWh62%

PROGRESS BARS

CARTRIDGE BAKE-OUT40%

SORBENT STOCK LOW18%

SEARCHING FOR EARTH···

KAY MEMORY RESTORE38%

Run bake-out

## Go/No-Go, KAY, replies, reminders, budget, hints

GO / NO-GO · LAUNCH READINESS

tap a row to cycle

Propellant loaded TANK A, TANK B · 100 %PROPULSION

Engine static fire 6.0 s · CHAMBER PRESSURE NOMINALPROPULSION

Ascent guidance code SIM RUN 3 OF 5 · PITCH-OVER LATECONTROL

Cabin seals LEAK RATE 0.01 kPa/hLIFE SUPPORT

Pod power on ascent BATTERY MARGIN −0.6 kWPOWER

3 / 5 GO · 1 NO-GO · 1 HOLD

Call Go / No-Go

clear every row to enable the call

![KAY, hologram](img-kit/IMGS_kay_neutral.jpg)

KAYLINK STABLE



Stable

Partial

Glitch

Next line

AVRAM · REPLY

AIt's full of CO₂. It can't hold any more.

BIt's broken.

CBallpark first: how much do four people breathe out?

pick a reply

PARENT REMINDER · scheduler fault

Mom

Dad

SCHEDULER FAULT

EARTH RECORDING

From Mom

Avram, drink some water. And bed by eleven, mister.

— MOM · RECORDED BEFORE HIBERNATION

Start pod check

Later

Paper means Earth. This is the only warm-white surface in the kit, and the only one that is not a screen.

answer your parents

RESOURCE BUDGET · TIME AND MATERIALS

TIME · BUILD 02 HOURS/ H

H left after this choice

MATERIALS · PARTS AND CONSUMABLES/ KG

KG left after this choice

PREVIEW A DESIGN

Repair bed A

Salvage swap

Fabricate new

Pick a design to see its cost before you commit.

HINT · COSTS LIGHT-DELAY TIME

Ask Houston for a hintA human answers. Light has to go there and back first. −22 MIN

## Table and graph

DATA TABLE · SALVAGE INVENTORY

tap a header to sort

Part

Qty

Mass kg

Source

Status

Turbopump, CH₄

1

LANDER STAGE 2

DAMAGED

Tank, CH₄ (A)

1

LANDER STAGE 2

INTACT

Oxidizer line, 12 mm

6

SALVAGE

INTACT

Reaction wheel

3

HAB

MISSING

Landing leg

4

LANDER

INTACT

Igniter, torch

2

STORES

DAMAGED

select a row

GRAPH FRAME · CABIN CO₂

drag across the plot

CO₂ ppm

SOL

ALARM 5,000

SCRUBBERS ONLY

WITH GARDEN

Two scenarios from the same slider. Series colours are world colours (Mars rust, Earth blue). Amber is reserved for the limit line.

## Boot, loading, chrome

MISSION PATCH SLOT

NOSTOS

HAB CONTROL · COLD START

BOOT 0%

Replay

Enter hab control

LOADING STATES

LINK ESTABLISHING

Ring for short waits, bars for anything that crosses space.

STATUS LEDS

LABELS, STENCILS, SERIALS

CB-07SN NHC-0412-B · REV C · LOT 3 INSPECTED SOL 0 · DO NOT PAINTSCRUBBER A

BRACKETS

Corner brackets frame anything live: sims, KAY, art.

SCREWS

Four slotted screws, each at its own angle.



SCAN LINES + SWEEP

3 px lines, 5 % white, slow sweep. Never over text.



WEAR

Noise and scratch overlay at 50 %, soft-light.

GRID

24 pt grid for sim and graph backgrounds.

DOTS

Dot field for map and orbit views.

HATCH

Previews and disabled areas.

HAZARD STRIPE

Amber stripes: guards and warning dialogs only.

## 3. Sample screen: Build 2, Breathe



PATCH SLOT

NOSTOS HAB CONTROL

BUILD 02 · BREATHE

PWR AIR COMMS KAY

MISSION CLOCK

SOL 6 · :

LIGHT TIME

11:01

▲ SCHEDULER

![Hab deck, art panel placeholder](img-kit/IMGS_art_hab_deck.jpg)

ART PANEL · SIM VIEW

PPM

CO₂ · PROJECTED AT SOL +30

GARDEN RACK 1

Margin holds. The garden is carrying part of the load.

AIR PLAN · WHO CARRIES THE CO₂ LOAD

10% GARDEN

◀ SCRUBBER BED A

Burns sorbent

GARDEN ▶

Burns power

RACK AREA

9 m²

LIGHTS

kW

PWR MARGIN

kW

SORBENT

167 sols

TIME · DEADLINE IS SOFT+ / SOLS

SOLS left after this choice

MATERIALS+ / KG

KG left after this choice

![KAY, hologram](img-kit/IMGS_kay_neutral.jpg)

KAYLINK STABLE



AVRAM · REPLY

APlants. A garden.

BNothing. Only a scrubber can.

CBallpark first: how much CO₂ does one person breathe out?

Ask Houston for a hint −22 MIN

BUILD 02 EXIT CHECKS · LIVE

Cabin CO₂ stays under 4,000 ppmGO

Power margin at least 1 kWGO

Sorbent lasts 150 solsGO

NHC-0412-B · BUILD 02 · SCREEN 02/07

Save draft

Commit air plan

## 4. Do and don't
