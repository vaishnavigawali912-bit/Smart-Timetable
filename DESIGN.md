# Design Brief

## Purpose & Tone
Calm, organized productivity interface. Soft OKLCH pastels reduce cognitive load. Approachable, modern, peaceful yet functional.

## Visual Direction
Card-based weekly timetable grid with soft pastel class cards. Warm peachy-orange primary actions. Live countdown timers and status indicators. Minimal shadows, soft rounded corners. Mobile-first responsive layout.

## Color Palette

| Use | Token | Light OKLCH | Dark OKLCH |
|---|---|---|---|
| Background | `--background` | `0.97 0.01 70` | `0.145 0.01 70` |
| Foreground | `--foreground` | `0.15 0.01 70` | `0.95 0.01 70` |
| Card | `--card` | `0.99 0.01 70` | `0.18 0.01 70` |
| Primary (CTA/Today) | `--primary` | `0.68 0.13 45` | `0.75 0.12 45` |
| Secondary (On-time) | `--secondary` | `0.73 0.11 140` | `0.7 0.12 140` |
| Accent | `--accent` | `0.68 0.13 45` | `0.75 0.12 45` |
| Muted | `--muted` | `0.92 0.02 70` | `0.22 0.01 70` |
| Chart-1 (Peach) | `--chart-1` | `0.7 0.15 50` | `0.65 0.18 50` |
| Chart-2 (Lavender) | `--chart-2` | `0.72 0.14 280` | `0.68 0.16 280` |
| Chart-3 (Mint) | `--chart-3` | `0.73 0.11 140` | `0.65 0.15 140` |
| Chart-4 (Lilac) | `--chart-4` | `0.75 0.12 25` | `0.7 0.14 25` |
| Chart-5 (Citrine) | `--chart-5` | `0.68 0.13 45` | `0.72 0.14 45` |

## Typography
- **Display**: Space Grotesk (geometric, modern, headers and titles)
- **Body**: DM Sans (humanist, highly readable, small-size optimized for time slots)
- **Mono**: Geist Mono (code, structured time data display)

## Structural Zones

| Zone | Treatment |
|---|---|
| Header | `bg-card` with `border-b border-border`, app title in display font |
| Weekly Grid | `bg-background`, 7-column layout (mobile: scrollable), class cards use chart colors |
| Today Card | `bg-card` with `shadow-card`, live indicator using primary color |
| Reminders | `bg-muted/5`, countdown timers with animated pulse, sorted by proximity |
| Footer | `bg-muted/5` with `border-t border-border`, minimal |

## Spacing & Rhythm
- Card padding: `p-3` (12px) for class cards, `p-4` for major sections
- Gap: `gap-2` (8px) between grid cells, `gap-3` (12px) between sections
- Border radius: `rounded-lg` (10px) for cards, `rounded-md` (8px) for buttons

## Component Patterns
- **Class Card**: `class-card` utility (`rounded-lg p-3 transition-smooth hover:shadow-elevated`)
- **Status Indicator**: `status-pulse` animation on today's indicator
- **Countdown Timer**: `animate-countdown` on time remaining display
- **Button**: Primary actions use `bg-primary text-primary-foreground`, secondary use `bg-muted`

## Motion
- **Transitions**: `transition-smooth` (0.3s cubic-bezier for interactive elements)
- **Pulse**: Subtle 2s pulse on live status indicator
- **Countdown**: 1s scale animation on timer updates

## Differentiation
Multi-color class card palette (chart-1 through chart-5) enables visual scanning. Each class type assigned distinct OKLCH pastel. Live countdown timers create sense of urgency. Warm primary color conveys action and warmth.

## Constraints
- No gradients, no glow effects, no heavy shadows
- OKLCH-only color definitions; no hex/rgb literals
- Soft, muted chroma (0.01–0.15 max) maintains calm aesthetic
- Touch targets min 44px for mobile accessibility
