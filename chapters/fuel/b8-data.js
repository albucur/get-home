/* GET HOME · Build 8 Data: Code the Rover Brain (Leg 3 · Sol 72 Morning)
   Canon: Full Game Script Rev 2 (pp. 48-51).
   Player-facing text uses Yo (never Yohan) and zero banned words. */
window.GH_B8 = {
  kicker: 'LEG 3',
  kickerSub: 'BUILD 8 · SOL 72 MORNING',
  title: 'CODE THE ROVER BRAIN',

  stage1: {
    art: {
      img: 'assets/art/fuel/b8_rover_console.jpg',
      alt: 'Rover console inside the Mars docking bay. Ada’s calm indigo waveform glows beside KAY’s cyan hologram next to a 16 by 12 Mars terrain map showing four Hermes-drop crates A, B, C, and D ringed by boulders and soft sand, with the rover and its small US flag behind.',
      badgeTop: 'ROVER DOCKING BAY · SOL 72',
      badgeSub: 'ADA-01 CORE · 4 HERMES-DROP CRATES'
    },
    adaAvatar: 'assets/art/ada/ada_neutral.jpg',
    sfxCue: 'Rover docking bay servo hum · Ada’s indigo core chime · console grid boot pulse',
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s1_avi1.mp3',
        text: 'Okay, Ada—we need four parts sitting in four different crates 18 km out, and the ridge blocks live joystick driving. We have to code your autonomous brain to run the loop itself.' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_neutral.jpg', voice: 'assets/audio/voice/b8_s1_ada1.mp3',
        text: 'Ready, {P}. Before we write the first function, Yo asked why my core is stamped ADA-01.' },
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/b8_s1_yo1.mp3',
        text: 'Yeah! Why not Rover-Bot-3000?!' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_warm.jpg', voice: 'assets/audio/voice/b8_s1_ada2.mp3',
        text: 'Your mother named this core after Ada Lovelace. In 1843, she wrote the first published algorithm for a computing machine that hadn’t even been built yet—realizing a machine could follow general step-by-step rules, not just crunch numbers. Turning a clear plan into reusable code is literally what we are about to do.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s1_avi2.mp3',
        text: 'Okay, that’s actually awesome. Also—tell me the rover doesn’t only play disco.' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_skeptical.jpg', voice: 'assets/audio/voice/b8_s1_ada3.mp3',
        text: 'Negative. Your father archived classic rock and one playlist labeled “Yo Hockey Warmup.” We do not speak of track four.' },
      { who: 'DAD MEMORY', cls: 'dad', voice: 'assets/audio/voice/b8_s1_dad1.mp3',
        text: 'Dad tapping the flight plan: “Stay ahead of the airplane, {P}. Think about what happens next before it happens. Don’t let the ship surprise you.”' }
    ],
    pickerPrompt: 'Grab what you need from the docking-bay rack to code Ada’s autonomous Hermes-drop run:',
    picker: [
      { id: 'cable', label: '18 km Joystick Tether', ok: false,
        why: 'Eighteen kilometers of cable dragged over a rocky Mars ridge would snag and snap before kilometer one.' },
      { id: 'disco', label: 'Track Four on Max Volume', ok: false,
        why: 'Ada made it crystal clear: we do not speak of track four.' },
      { id: 'core', label: 'ADA-01 Nav Core & Terrain Grid', ok: true,
        why: 'Right pick! Swappable search logic, a 16×12 Mars terrain cost grid, and a checksum-guarded waypoint radio.' },
      { id: 'marker', label: 'Dry-Erase Marker for Boulders', ok: false,
        why: 'Save the marker for Yo—wiping ink off glass never moved a three-ton Martian rock.' }
    ]
  },

  stage2: {
    sfxCue: 'Frontier step ticks · LIFO canyon backtrack beep · A* target lock chime',
    /* 16 cols x 12 rows: .=dust(1), g=gravel(3), s=sand(8), #=boulder(wall), S=start, G=goal */
    grid: [
      '................',
      '......sss.......',
      '.S....sss.....G.',
      '......sss...gg..',
      '.....#sss..#gg..',
      '.....#.....#....',
      '................',
      '....ggg...ggg...',
      '....ggg...ggg...',
      '................',
      '................',
      '................'
    ],
    lines: [
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s2_avi1.mp3',
        text: 'Let’s test what happens when I swap the frontier container! First, LIFO Stack—last in, first out. Whoa, the rover dives straight down one dead-end canyon like a tunnel rat and has to backtrack!' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_neutral.jpg', voice: 'assets/audio/voice/b8_s2_ada1.mp3',
        text: 'Now switch to FIFO Queue—first in, first out. Notice how a queue processes squares strictly in arrival order, rippling outward evenly until it hits the crate—unless something stalls the front of the line.' },
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b8_s2_kay1.mp3',
        text: 'Ooh, clean ripple! That’s Breadth-First Search—finds the fewest squares, though it checks a lot of empty dust and ignores soft sand traps.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s2_avi2.mp3',
        text: 'Now swap in Dijkstra for terrain cost—dust is 1, gravel is 3, soft sand is 8—and then A* with a distance-to-goal heuristic! Boom! A* cuts checked squares by 70% and skirts every sand pit!' }
    ]
  },

  stage3: {
    art: {
      img: 'assets/art/fuel/b8_yo_marker.jpg',
      alt: 'Inside the rover docking bay, 9-year-old Yo grins while holding a dry-erase marker over a boulder on the route tablet while Avi laughs and points at the sand-trap warning on the rover monitor.',
      badgeTop: 'YO’S QA STRESS TEST',
      badgeSub: 'DRY-ERASE SHORTCUT · BAD HEURISTIC'
    },
    sfxCue: 'Dry-erase squeak on glass · boulder collision thud · sand-trap traction alarm',
    lines: [
      { who: 'YO', cls: 'yo', voice: 'assets/audio/voice/b8_s3_yo1.mp3',
        text: 'Wait—I drew a shortcut on your tablet by erasing this boulder with a dry-erase marker! Why won’t A* drive straight through the rock?!' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s3_avi1.mp3',
        text: 'Haha, erasing a boulder on the glass doesn’t move a three-ton rock on Mars, buddy! Watch what happens if I give A* a bad heuristic that overestimates distance—boom, it panics and wanders straight into a sand trap!' }
    ]
  },

  stage4: {
    sfxCue: 'Route plot clicks · crossing-loop battery warning · 2-opt green lock chime',
    /* Map coords (in 520x250 SVG space): Hab + 4 Hermes-drop crates A, B, C, D.
       Order A -> C -> B -> D crosses in a clear X; swapping B & C gives A -> B -> C -> D with 0 crossings. */
    hab: { id: 'HAB', label: 'HAB BAY', x: 70, y: 128 },
    crates: {
      A: { id: 'A', label: 'CRATE A', sub: 'Catalyst Cartridge', x: 205, y: 52 },
      B: { id: 'B', label: 'CRATE B', sub: 'Cryo Valve Seals', x: 430, y: 58 },
      C: { id: 'C', label: 'CRATE C', sub: 'Relay Board', x: 435, y: 196 },
      D: { id: 'D', label: 'CRATE D', sub: 'Thermal Sensor', x: 210, y: 202 }
    },
    greedyOrder: ['A', 'C', 'B', 'D'],
    untangledOrder: ['A', 'B', 'C', 'D'],
    previewOrders: [
      ['A', 'C', 'B', 'D'],
      ['A', 'D', 'B', 'C'],
      ['B', 'D', 'A', 'C'],
      ['A', 'B', 'D', 'C'],
      ['A', 'B', 'C', 'D']
    ],
    lines: [
      { who: 'KAY', cls: 'kay', voice: 'assets/audio/voice/b8_s4_kay1.mp3',
        text: 'One rover battery, four scattered crates (A, B, C, D), then back to hab. Try “Nearest-Neighbor Greedy” first—just drive to whichever crate is closest next.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s4_avi1.mp3',
        text: 'Hey—look at the orange line! Greedy makes the rover cross its own tracks in a big X and drains the battery to 4%! What if I swap the order of Crates B and C to untangle the crossing?' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_warm.jpg', voice: 'assets/audio/voice/b8_s4_ada1.mp3',
        text: 'You just solved a qualitative Traveling Salesman problem. Checking every possible order explodes fast as stops grow—four stops is manageable, twenty stops is astronomical—so spotting crossings and swapping pairs gets you a great route fast.' }
    ]
  },

  stage5: {
    sfxCue: 'Ridge radio static crackle · waypoint cliff alarm · checksum verified green chime',
    lines: [
      { who: 'HAB ALARM', cls: 'alarm', voice: 'assets/audio/voice/b8_s5_hab1.mp3',
        text: 'RIDGE RADIO STATIC BURST · PACKET CORRUPTED: WAYPOINT X = 48 RECEIVED AS X = 98 (CRATER CLIFF!).' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s5_avi1.mp3',
        text: 'WHOA! Hold the rover! One flipped digit almost drove Ada off a cliff! How do we make Ada catch a corrupted packet automatically?' },
      { who: 'ADA', cls: 'ada', avatar: 'assets/art/ada/ada_concerned.jpg', voice: 'assets/audio/voice/b8_s5_ada1.mp3',
        text: 'Attach a checksum—a tiny math fingerprint at the end of every packet. Sum the waypoint digits and send the last digit (mod 10). When I receive the packet, I recompute the sum. If my digit doesn’t match yours, I reject the packet and ask for a resend.' },
      { who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s5_avi2.mp3',
        text: 'Let’s test it! Send X = 48, Y = 12 → digit sum 4 + 8 + 1 + 2 = 15 → checksum 5. Now inject ridge static so 48 turns into 98 → Ada computes 9 + 8 + 1 + 2 = 20 → checksum 0 ≠ 5 → PACKET REJECTED, RESEND REQUESTED!' }
    ],
    commitLine: {
      who: 'AVI', cls: '', voice: 'assets/audio/voice/b8_s5_avi3.mp3',
      text: 'Zero chance I skip checksums after watching X = 98 point straight off a cliff. Nice flying, Ada.'
    },
    options: [
      {
        id: 'A',
        title: 'Enable Mod-10 Checksum + Resend',
        tag: 'RECOMMENDED · CLOSED R-07',
        summary: 'Attach a mod-10 digit-sum checksum to every waypoint packet and auto-resend on mismatch. Tiny radio overhead; closes R-07 immediately.',
        risk: {
          code: 'R-07',
          state: 'CLOSED',
          title: 'Corrupted rover waypoint risk',
          body: 'Mod-10 checksum + automatic resend caught the static-flipped X = 98 cliff waypoint before Ada’s wheels turned. All 4 Hermes-drop crates recovered cleanly (+6 parts).'
        }
      },
      {
        id: 'B',
        title: 'Skip Checksum to Rush the Run',
        tag: 'OPEN RISK R-07 · +1 SOL',
        summary: 'Transmit raw waypoints with no integrity check to shave seconds off ridge radio time. Logs OPEN Risk Card R-07 (+1 sol rover recovery).',
        risk: {
          code: 'R-07',
          state: 'OPEN',
          title: 'Corrupted rover waypoint risk',
          body: 'Waypoints beamed over the noisy Mars ridge without checksum verification. A single flipped digit can send the rover off-course and cost +1 sol for recovery.'
        }
      }
    ]
  },

  stage6: {
    introVoice: 'assets/audio/voice/b8_s6_kay1.mp3',
    gotIt: {
      prompt: 'So, what goes in your Got It notes?',
      /* SCRAMBLED: Right Principle is at index 2 (never index 0!) */
      opts: [
        { id: 'close', right: false, tag: 'CLOSE, NOT QUITE',
          text: 'Always drive to whichever crate is closest next; greedy always gives the shortest total loop.',
          why: 'KAY: “Nearest-neighbor can cross its own tracks and waste battery—untangling the full loop beats greedy.”' },
        { id: 'irrel', right: false, tag: 'TRUE, NOT THE PRINCIPLE',
          text: 'Ada Lovelace lived in nineteenth-century London.',
          why: 'KAY: “Great history—and why Ada has her name—but not the three coding tools you just built.”' },
        { id: 'right', right: true, tag: 'RIGHT PRINCIPLE',
          text: 'Good search heuristics save steps, untangling multi-stop loops saves energy, and checksums catch corrupted data before hardware obeys a lie.',
          why: 'Filed to Got It notes! All three tools—A*, 2-opt untangling, and mod-10 checksums—brought +6 parts home safely.' },
        { id: 'goofy', right: false, tag: 'NICE TRY',
          text: 'Erase boulders on the tablet map so the rover can drive in a straight line.',
          why: 'KAY: “Yo tried that. The Martian rocks refused to cooperate.”' }
      ]
    },
    moreNotes: [
      {
        id: 'mn_qs',
        concept: 'CONCEPT · FIFO QUEUE (BFS) VS. LIFO STACK (DFS)',
        q: 'Why does a FIFO Queue explore the grid in an even expanding ripple while a LIFO Stack dives deep down one corridor?',
        /* SCRAMBLED: Right at index 1 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE',
            text: 'A stack always finds the shortest path faster.',
            why: 'DFS can wander down a long dead-end before finding a crate right next door.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE',
            text: 'A queue checks the oldest discovered squares first (layer by layer); a stack checks the newest square first (depth first).',
            why: 'Clean intuition—and zero Big-O jargon needed.' },
          { id: 'irrel', right: false, tag: 'TRUE, NOT THE REASON',
            text: 'Queues use less RAM on Mars.',
            why: 'Actually BFS queues can hold more frontier squares than DFS stacks.' },
          { id: 'goofy', right: false, tag: 'NICE TRY',
            text: 'Stacks are afraid of wide open spaces.',
            why: 'Data structures don’t have agoraphobia.' }
        ]
      },
      {
        id: 'mn_tsp',
        concept: 'CONCEPT · QUALITATIVE TRAVELING SALESMAN (TSP)',
        q: 'You see two segments of your 4-crate rover loop crossing each other in an X. What usually happens when you uncross them?',
        /* SCRAMBLED: Right at index 2 */
        opts: [
          { id: 'irrel', right: false, tag: 'NOT THIS ONE',
            text: 'The crates get lighter.',
            why: 'Crate mass doesn’t change; distance driven does.' },
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE',
            text: 'You have to visit fewer crates.',
            why: 'Same 4 crates, smarter order.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE',
            text: 'The total loop distance gets shorter and saves rover battery.',
            why: 'Right—by the triangle inequality, uncrossing an X almost always trims distance.' },
          { id: 'goofy', right: false, tag: 'NICE TRY',
            text: 'The rover unlocks turbo drift mode.',
            why: 'Save drifting for video games.' }
        ]
      },
      {
        id: 'mn_chk',
        concept: 'CONCEPT · CHECKSUMS (DATA INTEGRITY)',
        q: 'A waypoint packet “48, 12” carries a mod-10 digit-sum checksum of 5 (4 + 8 + 1 + 2 = 15 → 5). Static flips it to “98, 12” with checksum 5. What does Ada do?',
        /* SCRAMBLED: Right at index 3 */
        opts: [
          { id: 'close', right: false, tag: 'CLOSE, NOT QUITE',
            text: 'She automatically guesses the original number was 48.',
            why: 'A simple checksum detects the error so you can resend; it doesn’t guess the fix.' },
          { id: 'irrel', right: false, tag: 'NOT THIS ONE',
            text: 'She drives to 98, 12 slowly.',
            why: 'Driving slowly off a cliff is still driving off a cliff.' },
          { id: 'goofy', right: false, tag: 'NICE TRY',
            text: 'She plays track four of Yo’s hockey playlist.',
            why: 'We agreed never to speak of track four.' },
          { id: 'right', right: true, tag: 'RIGHT PRINCIPLE',
            text: 'She computes 9 + 8 + 1 + 2 = 20 (last digit 0 ≠ 5), rejects the corrupted packet, and requests a resend.',
            why: 'Exact—cheap math catches dangerous radio flips.' }
        ]
      }
    ]
  },

  stage7: {
    law: {
      num: 'CODE LAW #15',
      name: 'Route Search Function & Checksum Integrity',
      eq: 'f(n) = g(n) + h(n) · checksum = (Σ digits) mod 10',
      tools: ['route', 'checksum']
    }
  }
};
