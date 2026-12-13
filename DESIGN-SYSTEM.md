# Relay design implementation

Original bright Relay wordmark/symbol; white and soft neutral surfaces; #168FF0 primary blue; #3154E8 secondary blue; #181A29 ink; #E3E7EF borders. Inter is locally hosted for UI, Instrument Serif italic for selected marketing phrases. OFL licence copies are in licenses/. Fonts are pinned through package-lock.json.

`app/globals.css` implements tokens, buttons, inputs, forms, panels, tables, navigation, dialogs, badges, avatars, message bubbles, product cards, basket controls, typing-free deterministic states, error notices and responsive shells. The desktop inbox uses three columns; narrow layouts switch between conversation index, active thread and commercial context. Reduced-motion preferences remove transitions. Modal focus containment and visible focus styles are implemented but not fully audited.

The actual Sendblue desktop website was inspected; notes remain in DESIGN-REFERENCE.md. Relay uses an original overlapping dashboard/phone hero and controlled blue depth. The hero and marketing industry preview are labelled illustrative. The real demo consumes the application API.

All included product SVGs are original illustrations generated for this project. No Sendblue source/artwork/branding was copied. Photographic product assets and full responsive visual regression evidence remain outstanding. The marketing homepage was visually inspected; that alone does not prove the merchant UI meets the final design quality target.
