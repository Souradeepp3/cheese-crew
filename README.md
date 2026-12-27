# Cheese Crew

A puzzle-stealth game for the browser. Rob a cheese museum in short time loops: each run you save replays as a past self that holds doors open or grabs cheese for the next one. 100 rooms in ten chapters, unlocked one by one.

## Play

Open `index.html` in a browser. The whole game is in that one file, with nothing to install or build.

## Controls

| Key | Action |
| --- | --- |
| Arrows or WASD | Move. On a touchscreen, use the arrow pad. Dragging on the room works too |
| 1–5 | Pick a crew member |
| R or Space | Save this run |
| Z | Undo the last saved run |
| T | Retry the run |
| X | Restart the room |
| P or Esc | Pause and resume |

Best times are saved in the browser you play in.

## Testing

Add `?test` to the address to open every room. Nothing is saved in test mode.

## Difficulty

Rooms are ordered by a measured score, not by hand. A simulated player who reacts late and steers a little off plays each room many times. The score grows with the number of tries it needs, the runs and crew members involved, the guards and how tight the clock is. Each chapter climbs from easier to harder, and the next one opens a little below where the last one ended.
