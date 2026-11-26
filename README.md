[![news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/didinska21/the-world-26-november-2026/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/didinska21/the-world-26-november-2026/reward.svg)](https://make.fun/bounty/news-image-20261126)

# THE WORLD — Thursday 26 November 2026

One day of world news, one picture: a full newspaper front page for Thursday
26 November 2026, drawn entirely in code (Python + PIL) so every headline
stays perfectly legible.

**24 date-checked stories · 8 regions — every one happened or was first
reported on this Thursday.**

## The leads

- Thanksgiving Day: the 100th Macy's parade year, moved to Saturday by
  storms (North America)
- Asia shares bounce; Wall Street pares its early losses (East Asia)
- Oil extends gains Thursday — Brent $94.71, WTI $84.03 (Middle East)
- Sánchez seeks re-election in Spain as wallets stay squeezed (Europe)
- Hong Kong marks the first anniversary of the Wang Fuk Court fire
  (East Asia)
- Europeans ready to talk to Putin again as the EU Council meets (Europe)

`main.ts` (Node 22, standard library only) copies the bundled `entry.png`
to the output directory, byte for byte, on every run.

## How it was made

The front page is drawn, not photographed: six lead panels with hand-drawn
scenes (Thanksgiving parade balloon, rising stock chart, oil derrick,
Spanish ballot box, Hong Kong memorial candle, EU Council flags), 18 brief
cards with seven more drawn scenes (chess board, golf flag, Otago flood
waves, rugby ball, ambulance, king-tide wave, container ship), an
eight-region colour key, a UTC timeline strip, and a date footer. Every
story was checked against a report dated Thursday 26 November 2026 before
it made the page — a story counts only if it happened or was first
reported on that Thursday; Wednesday's news, however widely republished
on Thursday, was left out. Items still to come that day (chess Game 3,
the Argentina CGT march, the Chile funeral, the New Zealand special-vote
result) are labelled as due or scheduled, never as already happened.

## Story count by region

North America 2, Latin America 2, Europe 3, East Asia 3, South Asia 2,
Oceania 10, Middle East 1, Global 1 — 24 stories in total across
8 regions and 13 fields (Markets, Technology, Politics, Business,
Energy, Culture, Labour, Weather, Health, Sport, Justice, Diplomacy,
Trade).

Sources behind the page include Reuters, the Associated Press, Le Monde,
the Australian Broadcasting Corporation, Radio New Zealand, The Guardian,
IANS, Chess.com, the Hong Kong Free Press, and the Macy's Thanksgiving
Day Parade organisers — each story traced to a report dated Thursday
26 November 2026, with the full source list kept alongside the build.

