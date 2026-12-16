# IRIS Buddy

Open `index.html` to meet a palm-sized enamel robot. Buddy watches the pointer, blinks, toddles between hops and waves back when you hover or open chat. Use the skin picker to change its finish.

| Skin | Finish |
| --- | --- |
| Dark | Apricot enamel, a glass face and an antenna bead |
| Light | Pearl and mint with a little leaf sprout |
| Cyberpunk | Lavender enamel, mint visor and receiver fins |
| Old school | Honey enamel, bandanna and western hat |

## Play

- Click or tap Buddy to open its anchored chat. Try a camera, traffic or alerts prompt for a sample answer. Escape closes the chat and restores focus.
- Drag Buddy to pin it. Shake it horizontally four times within 800 ms to release it. The roam button provides a keyboard alternative.
- Use the skin picker with the keyboard, mouse or touch. Skin and placement persist locally under `freeui.iris-buddy.v1`. Messages live in memory.
- Selecting a chat module dispatches `iris-buddy:module` from the mascot button. The event bubbles and exposes the module name as `event.detail.label`.

The chubby mascot is original FreeUI vector artwork. Its roaming, pinning, skin choices and chat interactions grew from the Mangalore IRIS copilot. Reduced motion pauses roaming, blinking and gaze movement. Background tabs pause movement too.

Copy this directory to use the component offline. The included `freeui-picker.js` provides FreeUI's shared keyboard-accessible skin menu.
