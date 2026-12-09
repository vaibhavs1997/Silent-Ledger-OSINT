# Design Token Inventory

Phase 2 uses semantic CSS variables so the approved identity can support both themes without changing component markup.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--color-obsidian` | `#101419` | `#E7E5DC` | Page background |
| `--color-slate` | `#1B222A` | `#F1EFE7` | Surfaces and cards |
| `--color-muted-gold` | `#D6B16C` | `#8D6B2F` | Accent, links, active states |
| `--color-ivory` | `#E7E5DC` | `#101419` | Primary text |
| `--color-steel` | `#8996A5` | `#526171` | Secondary text and metadata |
| `--color-border` | `#3B4652` | `#B8B5AA` | Dividers and controls |
| `--color-focus` | `#F0CC85` | `#6E531F` | Keyboard focus |

Semantic Tailwind aliases (`charcoal`, `surface`, `amber`, `ink`, `muted`, and `border`) resolve to these variables. Typography uses Merriweather for editorial reading and JetBrains Mono for interface metadata. Motion is reduced when the user requests reduced motion.
