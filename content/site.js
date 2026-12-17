/* Ossuary Works site content. Edit with editor.html, or by hand: this is plain JSON after the "=". */
window.OW_CONTENT = {
  "site": {
    "wordmark": "img/logo-wordmark.svg",
    "nav": [
      {
        "label": "Home",
        "url": "#top",
        "note": ""
      },
      {
        "label": "Games",
        "url": "#vault",
        "note": ""
      },
      {
        "label": "Patch notes",
        "url": "#patch-notes",
        "note": ""
      }
    ],
    "ctaLabel": "Ossuary Works on itch.io",
    "ctaShort": "itch.io",
    "ctaUrl": "https://mellowmartin.itch.io/"
  },
  "sections": [
    {
      "id": "s-hero",
      "type": "hero",
      "anchor": "top",
      "hidden": false,
      "variant": "text-left",
      "height": "medium",
      "autoplay": 8,
      "slides": [
        {
          "eyebrow": "Katabasis",
          "title": "Thrown from\nthe mountain",
          "blurb": "You climbed to kill the wyrm, and lost. You wake at the foot of the mountain with nothing but a lantern. The game is the climb back up.",
          "meta": "Turn-based RPG · Browser & mobile · Free",
          "accent": "#e8742a",
          "image": "img/hero-katabasis.jpg",
          "pos": "58% 24%",
          "posMobile": "66% 24%",
          "pixelated": true,
          "playLabel": "Play now",
          "playUrl": "https://mellow-martin.github.io/Katabasis/",
          "action": "none",
          "actionLabel": "Watch the title reel",
          "actionVideo": "img/katabasis-reel.mp4",
          "actionGame": ""
        },
        {
          "eyebrow": "Oathless",
          "title": "A knight\nwithout oath",
          "blurb": "Turn-based longsword combat across the ruined realm of Morrowmere. Gear is forged, never bought. Fight on, or leave the field.",
          "meta": "Turn-based RPG · PC browser · Free",
          "accent": "#b9c7dc",
          "image": "img/hero-oathless-action.jpg",
          "pos": "72% 48%",
          "posMobile": "75% 44%",
          "pixelated": false,
          "playLabel": "Play now",
          "playUrl": "https://mellow-martin.github.io/Oathless/",
          "action": "none",
          "actionLabel": "Find it in the vault",
          "actionVideo": "",
          "actionGame": "Oathless"
        },
        {
          "eyebrow": "Catacomb Raider",
          "title": "Hold the\nossuary",
          "blurb": "The dead pour in and your weapons fire on their own. Your only job is where you stand. Endless waves, four bosses, and a Blood Moon past wave twenty.",
          "meta": "Survivors-like · Desktop & mobile · Free",
          "accent": "#d9b56a",
          "image": "img/hero-catacomb-2.jpg",
          "pos": "53% 45%",
          "posMobile": "55% 63%",
          "pixelated": true,
          "playLabel": "Play now",
          "playUrl": "https://mellow-martin.github.io/Catacomb-Raider/",
          "action": "none",
          "actionLabel": "Find it in the vault",
          "actionVideo": "",
          "actionGame": "Catacomb Raider"
        }
      ]
    },
    {
      "id": "s-vault",
      "type": "vault",
      "anchor": "vault",
      "hidden": false,
      "variant": "open",
      "title": "The vault",
      "hint": "Scroll, drag or use ← → to browse",
      "filters": [
        {
          "key": "turn",
          "label": "Turn-based"
        },
        {
          "key": "action",
          "label": "Action"
        },
        {
          "key": "forge",
          "label": "In the forge"
        }
      ],
      "games": [
        {
          "title": "Katabasis",
          "code": "OW-001",
          "tags": "turn",
          "accent": "#e8742a",
          "sub": "Turn-based RPG · Browser & mobile",
          "year": "2026 · In development",
          "url": "https://mellow-martin.github.io/Katabasis/",
          "playLabel": "Play now",
          "sealed": false,
          "cover": "img/front-katabasis-cover.jpg",
          "coverPos": "50% 50%",
          "logo": "img/logo-katabasis.png",
          "logoWidth": 84,
          "logoTop": 40,
          "tagline": "Thrown from the mountain. Climb back up.",
          "sticker": true,
          "stickerText": "Free\nto play",
          "stickerTop": 68,
          "spineImage": "img/hero-katabasis.jpg",
          "spinePos": "62% 50%",
          "spineLogo": "img/logo-katabasis.png",
          "spineLogoSize": 80,
          "spineText": ""
        },
        {
          "title": "Oathless",
          "code": "OW-002",
          "tags": "turn",
          "accent": "#b9c7dc",
          "sub": "Turn-based RPG · PC browser",
          "year": "2026 · In development",
          "url": "https://mellow-martin.github.io/Oathless/",
          "playLabel": "Play now",
          "sealed": false,
          "cover": "img/front-oathless.jpg",
          "coverPos": "50% 50%",
          "logo": "img/logo-oathless.svg",
          "logoWidth": 88,
          "logoTop": 36,
          "tagline": "A knight without oath, in the ruins of Morrowmere.",
          "sticker": true,
          "stickerText": "Free\nto play",
          "stickerTop": 29,
          "spineImage": "img/front-oathless.jpg",
          "spinePos": "50% 50%",
          "spineLogo": "img/logo-oathless-spine.svg",
          "spineLogoSize": 82,
          "spineText": ""
        },
        {
          "title": "Catacomb Raider",
          "code": "OW-003",
          "tags": "action",
          "accent": "#d9b56a",
          "sub": "Survivors-like · Desktop & mobile",
          "year": "2026 · Work in progress, fully playable",
          "url": "https://mellow-martin.github.io/Catacomb-Raider/",
          "playLabel": "Play now",
          "sealed": false,
          "cover": "img/front-catacomb.jpg",
          "coverPos": "50% 50%",
          "logo": "img/logo-catacomb-2.svg",
          "logoWidth": 64,
          "logoTop": 42,
          "tagline": "Hold the ossuary. The dead don't stop.",
          "sticker": true,
          "stickerText": "Free\nto play",
          "stickerTop": 52,
          "spineImage": "img/front-catacomb.jpg",
          "spinePos": "45% 50%",
          "spineLogo": "img/logo-catacomb-2-spine.svg",
          "spineLogoSize": 42,
          "spineText": ""
        },
        {
          "title": "Sealed tape",
          "code": "OW-004",
          "tags": "forge",
          "accent": "#6d675f",
          "sub": "In the forge",
          "year": "Unearthing soon",
          "url": "",
          "playLabel": "Play now",
          "sealed": true,
          "cover": "",
          "coverPos": "50% 50%",
          "logo": "",
          "logoWidth": 84,
          "logoTop": 40,
          "tagline": "",
          "sticker": false,
          "stickerText": "",
          "stickerTop": 29,
          "spineImage": "",
          "spinePos": "50% 50%",
          "spineLogo": "",
          "spineLogoSize": 60,
          "spineText": "In the forge"
        },
        {
          "title": "Sealed tape",
          "code": "OW-005",
          "tags": "forge",
          "accent": "#6d675f",
          "sub": "In the forge",
          "year": "Unearthing soon",
          "url": "",
          "playLabel": "Play now",
          "sealed": true,
          "cover": "",
          "coverPos": "50% 50%",
          "logo": "",
          "logoWidth": 84,
          "logoTop": 40,
          "tagline": "",
          "sticker": false,
          "stickerText": "",
          "stickerTop": 29,
          "spineImage": "",
          "spinePos": "50% 50%",
          "spineLogo": "",
          "spineLogoSize": 60,
          "spineText": "In the forge"
        }
      ]
    },
    {
      "id": "s-oathless-gallery",
      "type": "gallery",
      "anchor": "inside-oathless",
      "hidden": true,
      "variant": "strip",
      "game": "Oathless",
      "accent": "",
      "eyebrow": "Inside Oathless",
      "title": "Gather at camp,\nforge at the workshop",
      "intro": "Between fights, everything in Oathless comes from two loops: work the land at camp, then turn what you bring back into gear, draughts and meals.",
      "shots": [
        {
          "image": "img/oathless-workshop.jpg",
          "pos": "50% 50%",
          "title": "The workshop",
          "caption": "Forge, apothecary and hearth, each with its own skill to level.",
          "alt": "The Oathless workshop with a forge, a cauldron and a hearth"
        },
        {
          "image": "img/oathless-forge.jpg",
          "pos": "50% 50%",
          "title": "The forge",
          "caption": "Longswords and armour, unlocked region by region and made from the ore found there. Tempering raises a weapon's quality.",
          "alt": "Forge recipe list with the Duskiron Longsword selected"
        },
        {
          "image": "img/oathless-forged.jpg",
          "pos": "50% 40%",
          "title": "Forged, never bought",
          "caption": "Each new piece is weighed against what you wear before you equip it.",
          "alt": "A freshly forged Duskiron Longsword compared with the current weapon"
        },
        {
          "image": "img/oathless-apothecary.jpg",
          "pos": "50% 50%",
          "title": "The apothecary",
          "caption": "Healing draughts, blade oils and warding tonics brewed from the herbs you gather.",
          "alt": "Apothecary recipe list with the Mending Draught selected"
        },
        {
          "image": "img/oathless-hearth.jpg",
          "pos": "50% 50%",
          "title": "The hearth",
          "caption": "What you hunt becomes meals that heal between fights.",
          "alt": "Hearth recipe list with Roast Hare selected"
        },
        {
          "image": "img/oathless-camp-gather.jpg",
          "pos": "50% 50%",
          "title": "Make camp",
          "caption": "Work ore, herb and game spots by hand. Every haul feeds a gathering skill.",
          "alt": "The Grey Fen camp with a Grave-iron spot being mined"
        },
        {
          "image": "img/oathless-camp-hirelings.jpg",
          "pos": "50% 50%",
          "title": "Hirelings",
          "caption": "Hire a miner, herb-wife, trapper and seam-cutter who keep gathering while you are away.",
          "alt": "The Grey Fen camp with the hirelings panel open"
        }
      ]
    },
    {
      "id": "s-patch",
      "type": "patchnotes",
      "anchor": "patch-notes",
      "hidden": false,
      "variant": "columns",
      "title": "Patch notes",
      "intro": "",
      "show": 4,
      "entries": [
        {
          "date": "Dec 16, 2026",
          "version": "4.0",
          "game": "Katabasis",
          "title": "",
          "notes": "- "
        }
      ]
    }
  ]
};
