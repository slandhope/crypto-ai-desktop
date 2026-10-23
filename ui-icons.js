// Line-icon set used to replace the emoji that were serving as UI icons.
// Emoji render as flat multicolor OS glyphs that fight the rest of the chrome;
// these are single-stroke, inherit currentColor, and stay legible at 13-16px.

(function () {
  const P = {
    chart:      '<path d="M3 21h18"/><path d="M6.5 21V12"/><path d="M12 21V6"/><path d="M17.5 21v-5"/>',
    trendUp:    '<path d="M3 16.5 9.5 10l4 4L21 6.5"/><path d="M15 6.5h6v6"/>',
    trendDown:  '<path d="M3 7.5 9.5 14l4-4L21 16.5"/><path d="M15 16.5h6v-6"/>',
    wallet:     '<path d="M3 8.5A2.5 2.5 0 0 1 5.5 6H18a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><circle cx="17" cy="12.5" r="1.1"/>',
    coins:      '<ellipse cx="12" cy="6.8" rx="7" ry="3"/><path d="M5 6.8v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/><path d="M5 11.8v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
    dollar:     '<path d="M12 2.5v19"/><path d="M16.5 6.5H9.8a3.3 3.3 0 0 0 0 6.5h4.4a3.3 3.3 0 0 1 0 6.5H7"/>',
    card:       '<rect x="2.5" y="5" width="19" height="14" rx="2.8"/><path d="M2.5 10h19"/>',
    exchange:   '<path d="M4 8h13l-3-3"/><path d="M20 16H7l3 3"/>',
    shield:     '<path d="M12 3 4.5 6v6c0 4.4 3.1 7.6 7.5 9 4.4-1.4 7.5-4.6 7.5-9V6z"/>',
    shieldOk:   '<path d="M12 3 4.5 6v6c0 4.4 3.1 7.6 7.5 9 4.4-1.4 7.5-4.6 7.5-9V6z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
    lock:       '<rect x="4.5" y="10.5" width="15" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    key:        '<circle cx="8.5" cy="14.5" r="4"/><path d="m11.4 11.6 8-8"/><path d="m16.6 4.4 2.2 2.2"/><path d="m14.2 6.8 2.2 2.2"/>',
    cpu:        '<rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
    spark:      '<path d="M12 3.2 13.8 9 19.6 10.8 13.8 12.6 12 18.4 10.2 12.6 4.4 10.8 10.2 9z"/><path d="m18.6 15.4.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7z"/>',
    link:       '<path d="M10 13.4a4 4 0 0 0 5.7.3l3-3a4 4 0 1 0-5.7-5.7l-1.5 1.5"/><path d="M14 10.6a4 4 0 0 0-5.7-.3l-3 3a4 4 0 1 0 5.7 5.7l1.5-1.5"/>',
    bell:       '<path d="M18 9.5a6 6 0 1 0-12 0c0 4.8-2 6-2 6h16s-2-1.2-2-6"/><path d="M13.7 19a2 2 0 0 1-3.4 0"/>',
    megaphone:  '<path d="M3.5 10.5v3A1.5 1.5 0 0 0 5 15h2l7 4.5v-15L7 9H5a1.5 1.5 0 0 0-1.5 1.5z"/><path d="M17.5 9.5a4 4 0 0 1 0 5"/>',
    gear:       '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1M18.7 18.7l-2.1-2.1M7.4 7.4 5.3 5.3"/>',
    sliders:    '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    check:      '<path d="m5 12.5 5 5L19 7"/>',
    checkRing:  '<circle cx="12" cy="12" r="9"/><path d="m8.4 12 2.6 2.6 4.6-5.2"/>',
    x:          '<path d="m6 6 12 12M18 6 6 18"/>',
    xRing:      '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    ban:        '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    alert:      '<path d="M12 4 2.9 19.4h18.2z"/><path d="M12 10v4"/><circle cx="12" cy="17" r=".7" fill="currentColor" stroke="none"/>',
    siren:      '<path d="M6 18v-4a6 6 0 0 1 12 0v4"/><rect x="3.5" y="18" width="17" height="3" rx="1.2"/><path d="M12 4V2M4.5 7 3 5.8M19.5 7 21 5.8"/>',
    octagon:    '<path d="M8.4 3h7.2L21 8.4v7.2L15.6 21H8.4L3 15.6V8.4z"/><path d="m9.2 9.2 5.6 5.6M14.8 9.2l-5.6 5.6"/>',
    clipboard:  '<rect x="5" y="4.5" width="14" height="16.5" rx="2.2"/><rect x="9" y="2.5" width="6" height="3.6" rx="1.2"/><path d="M8.8 11.5h6.4M8.8 15.5h4.4"/>',
    list:       '<path d="M4 7h1M4 12h1M4 17h1M9 7h11M9 12h11M9 17h11"/>',
    save:       '<path d="M5 4h11l4 4v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z"/><path d="M8.5 4v5h6.5V4"/><rect x="8" y="13" width="8" height="7" rx="1"/>',
    target:     '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    palette:    '<path d="M12 3.2a8.8 8.8 0 0 0 0 17.6 2.1 2.1 0 0 0 1.7-3.4 2.1 2.1 0 0 1 1.7-3.4h1.9a3 3 0 0 0 3-3A8.8 8.8 0 0 0 12 3.2z"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="7.6" r="1" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1" fill="currentColor" stroke="none"/>',
    bot:        '<rect x="4" y="8" width="16" height="12" rx="3.2"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1.2"/><circle cx="9.2" cy="13.6" r="1" fill="currentColor" stroke="none"/><circle cx="14.8" cy="13.6" r="1" fill="currentColor" stroke="none"/>',
    image:      '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="m4.5 17.5 4.6-4.6 3.4 3.4 2.6-2.6 4.4 4.4"/>',
    camera:     '<path d="M3.5 9a2 2 0 0 1 2-2h1.8l1.2-2h7l1.2 2h1.8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.4"/>',
    ribbon:     '<path d="M12 12.4C8.6 7.2 4.4 7.8 4.8 11.6c.4 3.2 3.6 4.4 7.2 4.4"/><path d="M12 12.4c3.4-5.2 7.6-4.6 7.2-0.8-.4 3.2-3.6 4.4-7.2 4.4"/><path d="M12 16v5.2"/><path d="M12 16 8.4 21.2"/><path d="m12 16 3.6 5.2"/>',
    mute:       '<path d="M4 9.6h3.4L12 5.6v12.8L7.4 14.4H4z"/><path d="m16 9.4 5 5M21 9.4l-5 5"/>',
    micOff:     '<rect x="9.4" y="2.6" width="5.2" height="10.8" rx="2.6"/><path d="M5.6 11.4a6.4 6.4 0 0 0 8.4 5.2"/><path d="M12 17.8v3.6"/><path d="m4.6 4.6 14.8 14.8"/>',
    gamepad:    '<rect x="2.5" y="7.5" width="19" height="9" rx="4.4"/><path d="M7 10.4v3.2M5.4 12h3.2"/><circle cx="15.8" cy="10.8" r=".95" fill="currentColor" stroke="none"/><circle cx="18" cy="13.4" r=".95" fill="currentColor" stroke="none"/>',
    glasses:    '<circle cx="6.8" cy="14" r="3.6"/><circle cx="17.2" cy="14" r="3.6"/><path d="M10.4 13.6a2 2 0 0 1 3.2 0"/><path d="M3.2 12 4.8 7.6h2.8M20.8 12 19.2 7.6h-2.8"/>',
    heart:      '<path d="M12 20.2S4.2 15.4 4.2 10.4A4.2 4.2 0 0 1 12 7.9a4.2 4.2 0 0 1 7.8 2.5c0 5-7.8 9.8-7.8 9.8z"/>',
    flower:     '<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6c0-2.6-.9-4.6-2.6-4.6S6.6 6.6 8 8.6"/><path d="M14.4 12c2.6 0 4.6-.9 4.6-2.6S17.4 6.6 15.4 8"/><path d="M12 14.4c0 2.6.9 4.6 2.6 4.6s2.8-1.6 1.4-3.6"/><path d="M9.6 12c-2.6 0-4.6.9-4.6 2.6S6.6 17.4 8.6 16"/>',
    globe:      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3z"/>',
    pulse:      '<path d="M3 12h4l2.4-6.4L14.2 18l2.4-6H21"/>',
    dot:        '<circle cx="12" cy="12" r="5.2" fill="currentColor" stroke="none"/>',
    ring:       '<circle cx="12" cy="12" r="6"/>',
    wrench:     '<path d="M15.2 3.2a5.6 5.6 0 0 0-4.9 8.4l-6.8 6.8a2 2 0 0 0 2.8 2.8l6.8-6.8a5.6 5.6 0 0 0 6.7-7.3l-2.9 2.9-2.6-2.6z"/>',
    pen:        '<path d="M4 20h4L18.6 9.4a2.4 2.4 0 0 0-3.4-3.4L4.6 16.6z"/><path d="m14.6 7.4 3.4 3.4"/>',
    book:       '<path d="M4 5.6A2.6 2.6 0 0 1 6.6 3H19.5v15.4H6.6A2.6 2.6 0 0 0 4 21z"/><path d="M4 18.4A2.6 2.6 0 0 1 6.6 15.8H19.5"/>',
    message:    '<path d="M4 6.6A2.6 2.6 0 0 1 6.6 4h10.8A2.6 2.6 0 0 1 20 6.6v6.8a2.6 2.6 0 0 1-2.6 2.6H9l-5 3.8z"/>',
    send:       '<path d="M21 3 11.4 21l-2.2-7.4L2 11.4z"/><path d="M21 3 9.2 13.6"/>',
    mail:       '<rect x="3" y="5.5" width="18" height="13" rx="2.4"/><path d="m3.6 7.4 8.4 5.6 8.4-5.6"/>',
    scale:      '<path d="M12 4.4v15.2M7.5 19.6h9"/><path d="M4 8.4h16"/><path d="M6.4 8.4 3.4 14.4h6zM17.6 8.4l-3 6h6z"/>',
    calculator: '<rect x="5" y="2.8" width="14" height="18.4" rx="2.4"/><rect x="8" y="6" width="8" height="3.4" rx="1"/><circle cx="9.2" cy="13.6" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="13.6" r=".9" fill="currentColor" stroke="none"/><circle cx="14.8" cy="13.6" r=".9" fill="currentColor" stroke="none"/><circle cx="9.2" cy="17.4" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="17.4" r=".9" fill="currentColor" stroke="none"/><circle cx="14.8" cy="17.4" r=".9" fill="currentColor" stroke="none"/>',
    flask:      '<path d="M10 3v6.6l-5 8.4a1.9 1.9 0 0 0 1.6 2.9h10.8a1.9 1.9 0 0 0 1.6-2.9l-5-8.4V3"/><path d="M9 3h6"/><path d="M7.4 14.4h9.2"/>',
    flame:      '<path d="M12 21a6 6 0 0 0 6-6c0-4-3-5.6-3-9.2 0 0-3.1 1.6-3.1 5.1 0 1.6-1.1 2.1-1.6 1.3-.6-.9-1.1-2.4-1.1-2.4A7.7 7.7 0 0 0 6 15a6 6 0 0 0 6 6z"/>',
    search:     '<circle cx="11" cy="11" r="6.4"/><path d="m15.8 15.8 4.7 4.7"/>',
    refresh:    '<path d="M20.2 11.2A8.2 8.2 0 0 0 6.3 6.3L3.2 9.2"/><path d="M3.2 4.4v4.8H8"/><path d="M3.8 12.8a8.2 8.2 0 0 0 13.9 4.9l3.1-2.9"/><path d="M20.8 19.6v-4.8H16"/>',
    package:    '<path d="M12 2.8 20.5 7v10L12 21.2 3.5 17V7z"/><path d="M3.5 7 12 11.4 20.5 7"/><path d="M12 11.4v9.8"/>',
    signal:     '<path d="M4 18.5A11 11 0 0 1 15 7.5"/><path d="M4 18.5A6.6 6.6 0 0 1 10.6 12"/><circle cx="4.6" cy="18.6" r="1.5" fill="currentColor" stroke="none"/>',
    cloud:      '<path d="M6.8 18.5A3.8 3.8 0 0 1 6.2 11a5.2 5.2 0 0 1 9.9-1.6 3.9 3.9 0 0 1 2 7.1z"/>',
    user:       '<circle cx="12" cy="8" r="3.8"/><path d="M4.8 20.2a7.2 7.2 0 0 1 14.4 0"/>',
    users:      '<circle cx="9.4" cy="8.4" r="3.4"/><path d="M3.4 20a6 6 0 0 1 12 0"/><path d="M16 5.4a3.4 3.4 0 0 1 0 6.6M17.4 14.4a6 6 0 0 1 3.4 5.6"/>',
    crown:      '<path d="M4.5 18.5h15"/><path d="m3.4 7 4.2 3.8L12 4.6l4.4 6.2L20.6 7l-1.5 8.6H4.9z"/>',
    ticket:     '<path d="M3 8.6A1.6 1.6 0 0 1 4.6 7h14.8A1.6 1.6 0 0 1 21 8.6v1.9a2 2 0 0 0 0 3v1.9a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 15.4v-1.9a2 2 0 0 0 0-3z"/><path d="M13 7v10"/>',
    cap:        '<path d="M12 4 2.6 8.4 12 12.8l9.4-4.4z"/><path d="M6.6 10.6v4.8c0 1.7 2.4 3 5.4 3s5.4-1.3 5.4-3v-4.8"/>',
    trophy:     '<path d="M8 4h8v5.4a4 4 0 0 1-8 0z"/><path d="M8 5.6H5.2a2.8 2.8 0 0 0 2.8 4M16 5.6h2.8a2.8 2.8 0 0 1-2.8 4"/><path d="M12 13.4V17M8.6 20.4h6.8"/>',
    rocket:     '<path d="M12 2.8c3.4 2.4 5.2 6 5.2 10.2L14.6 16H9.4l-2.6-3c0-4.2 1.8-7.8 5.2-10.2z"/><circle cx="12" cy="10" r="1.9"/><path d="M9.4 16 7 20.6l3.4-1.4M14.6 16l2.4 4.6-3.4-1.4"/>',
    bolt:       '<path d="M13.6 2.5 4.6 14h6l-1 7.5L19.4 10h-6z"/>',
    briefcase:  '<rect x="3" y="7.4" width="18" height="12.6" rx="2.4"/><path d="M8.6 7.4V6a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.4"/><path d="M3 12.6h18"/>',
    calendar:   '<rect x="3.5" y="5" width="17" height="15.5" rx="2.4"/><path d="M3.5 10h17M8.5 2.8v4M15.5 2.8v4"/>',
    file:       '<path d="M13.6 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.4z"/><path d="M13.4 3v5.4H19"/>',
    folder:     '<path d="M3 6.6A2 2 0 0 1 5 4.6h4l2 2.4h8a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    news:       '<rect x="3" y="5" width="14" height="14" rx="2"/><path d="M17 9h2.6a1.4 1.4 0 0 1 1.4 1.4v6.2a2.4 2.4 0 0 1-4.8 0"/><path d="M6.4 9h7M6.4 12.4h7M6.4 15.6h4"/>',
    phone:      '<rect x="6.5" y="2.5" width="11" height="19" rx="2.8"/><path d="M10.6 18.6h2.8"/>',
    trash:      '<path d="M4.5 6.6h15"/><path d="M9.4 6.6V4.8a1.4 1.4 0 0 1 1.4-1.4h2.4a1.4 1.4 0 0 1 1.4 1.4v1.8"/><path d="M6.6 6.6 7.6 20a1.6 1.6 0 0 0 1.6 1.4h5.6a1.6 1.6 0 0 0 1.6-1.4l1-13.4"/>',
    pin:        '<path d="M12 21.4V14"/><path d="M8 3.4h8l-1 5.4 2.6 2.6H6.4L9 8.8z"/>',
    download:   '<path d="M12 3.4v11.4"/><path d="m7.4 10.4 4.6 4.6 4.6-4.6"/><path d="M4.4 19.6h15.2"/>',
    upload:     '<path d="M12 15.4V4"/><path d="m7.4 8.6 4.6-4.6 4.6 4.6"/><path d="M4.4 19.6h15.2"/>',
    arrowUp:    '<path d="M12 20.4V4.6"/><path d="m6 10.6 6-6 6 6"/>',
    eye:        '<path d="M2.6 12S6.4 5.6 12 5.6 21.4 12 21.4 12 17.6 18.4 12 18.4 2.6 12 2.6 12z"/><circle cx="12" cy="12" r="3"/>',
    crystal:    '<path d="M12 3.4a7.6 7.6 0 0 1 5.4 13l-.8 2.4H7.4l-.8-2.4A7.6 7.6 0 0 1 12 3.4z"/><path d="M8 20.6h8"/>',
    volume:     '<path d="M4 9.6h3.4L12 5.6v12.8L7.4 14.4H4z"/><path d="M15.6 9.6a3.6 3.6 0 0 1 0 4.8"/>',
    mic:        '<rect x="9.4" y="2.6" width="5.2" height="10.8" rx="2.6"/><path d="M5.6 11.4a6.4 6.4 0 0 0 12.8 0"/><path d="M12 17.8v3.6"/>',
    compass:    '<circle cx="12" cy="12" r="9"/><path d="m15.4 8.6-1.9 4.9-4.9 1.9 1.9-4.9z"/>',
    puzzle:     '<path d="M10 4.6a2 2 0 0 1 4 0V7h3.4a1 1 0 0 1 1 1v3.2h2a2 2 0 0 1 0 4h-2V18a1 1 0 0 1-1 1H14v-2.4a2 2 0 0 0-4 0V19H6.6a1 1 0 0 1-1-1v-3.4H8a2 2 0 0 0 0-4H5.6V8a1 1 0 0 1 1-1H10z"/>',
    snowflake:  '<path d="M12 2.6v18.8M4.1 7.3l15.8 9.4M19.9 7.3 4.1 16.7"/><path d="m9.4 4.4 2.6 2.6 2.6-2.6M9.4 19.6l2.6-2.6 2.6 2.6"/>',
    wind:       '<path d="M4 7.4h11.4a2.6 2.6 0 1 0-2.6-2.6"/><path d="M4 12h14a2.6 2.6 0 1 1-2.6 2.6"/><path d="M4 16.6h7.4a2.4 2.4 0 1 1-2.4 2.4"/>',
    sun:        '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.6M12 18.8v2.6M21.4 12h-2.6M5.2 12H2.6M18.6 5.4l-1.8 1.8M7.2 16.8l-1.8 1.8M18.6 18.6l-1.8-1.8M7.2 7.2 5.4 5.4"/>',
    moon:       '<path d="M20 14.4A8.6 8.6 0 0 1 9.6 4 8.8 8.8 0 1 0 20 14.4z"/>',
    sunrise:    '<path d="M2.6 18.6h18.8M6 14.6a6 6 0 0 1 12 0"/><path d="M12 3v3.4M4.8 7.2l1.8 1.8M19.2 7.2l-1.8 1.8"/>',
    seedling:   '<path d="M12 21v-7.4"/><path d="M12 13.6C12 9.8 15 7 18.8 7c0 3.8-3 6.6-6.8 6.6z"/><path d="M12 15.4C12 12.6 9.6 10.4 6.4 10.4c0 2.8 2.4 5 5.6 5z"/>',
    chair:      '<path d="M7 4v7.4M17 4v7.4M5.2 11.4h13.6M8 11.4V20M16 11.4V20M8 16.2h8"/>',
    thread:     '<circle cx="12" cy="12" r="8.6"/><path d="M8.4 15.6c1.8-4.8 3.6-7.2 5.4-7.2"/>',
    shirt:      '<path d="M8.6 3 12 6l3.4-3 5 2.6-2 4.4-1.8-.8V21H6.4V9.2l-1.8.8-2-4.4z"/>',
    hat:        '<path d="M8 4.4h8v8.2H8z"/><path d="M3.4 12.6h17.2v3.2H3.4z"/>',
    tie:        '<path d="M12 3 8.6 6.4 12 21l3.4-14.6z"/><path d="M8.6 6.4 6 8.2M15.4 6.4 18 8.2"/>',
    glass:      '<path d="M6 4h12l-6 7z"/><path d="M12 11v7M8.4 18h7.2"/>',
    fish:       '<path d="M3 12c3.4-4.4 7-6.6 10.6-6.6 3 0 5.4 1.8 7.4 4.6-2 2.8-4.4 4.6-7.4 4.6C10 14.6 6.4 14 3 12z"/><path d="M3 12c1.4 2.6 2.8 4.6 4.2 6 .6-1.6.8-3.4.6-5.4"/><circle cx="16.6" cy="10.4" r=".8" fill="currentColor" stroke="none"/>',
    bento:      '<rect x="3" y="6" width="18" height="12" rx="2.4"/><path d="M9.4 6v12M9.4 12H21"/>',
    building:   '<path d="M4 21V5.4A1.4 1.4 0 0 1 5.4 4h7.2A1.4 1.4 0 0 1 14 5.4V21"/><path d="M14 10h4.6A1.4 1.4 0 0 1 20 11.4V21"/><path d="M2.6 21h18.8"/><path d="M7 8h4M7 12h4M7 16h4"/>',
    dumbbell:   '<path d="M3 10v4M6 8v8M18 8v8M21 10v4M6 12h12"/>',
    mask:       '<path d="M4 6.4c2.6-1 5.2-1 7.8 0 2.6-1 5.2-1 7.8 0v5.2c0 4.4-3.4 8-7.8 8s-7.8-3.6-7.8-8z"/><circle cx="9" cy="11" r="1.1" fill="currentColor" stroke="none"/><circle cx="15" cy="11" r="1.1" fill="currentColor" stroke="none"/>',
    clapper:    '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="m3.4 9 2.8-4.6 16 2.2-.6 3.4"/><path d="m9 4.8 1.6 4M14.4 5.6l1.6 4"/>',
    party:      '<path d="M3.4 20.6 8 8.4l7.6 7.6z"/><path d="M16 3.4v2.4M20.6 8h-2.4M19.4 4.6 17.8 6.2"/>',
    balloon:    '<path d="M12 15.4a5.4 6.6 0 1 0 0-13.2 5.4 6.6 0 0 0 0 13.2z"/><path d="M12 15.4v1.8c-1.6 1.4 1.6 2.6 0 4.4"/>',
    wand:       '<path d="m4 20 11.4-11.4"/><path d="m16.6 3.4.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9z"/>',
    medal:      '<circle cx="12" cy="15" r="5.4"/><path d="M8.6 10.2 6 3h4l2.4 4.6M15.4 10.2 18 3h-4l-1.2 2.4"/>',
    sword:      '<path d="M14.4 4.6h5v5L9.8 19.2l-5-5z"/><path d="m4.6 19.4 2-2M13.4 5.6l5 5"/>',
    hand:       '<path d="M8.6 11V4.8a1.6 1.6 0 0 1 3.2 0V11"/><path d="M11.8 10.4V6.2a1.6 1.6 0 0 1 3.2 0V11"/><path d="M15 11V8a1.6 1.6 0 0 1 3.2 0v6.4a7 7 0 0 1-7 7H10a6 6 0 0 1-4.6-2.2L3 16.2a1.7 1.7 0 0 1 2.6-2.2l3 2.6"/>',
    square:     '<rect x="4.6" y="4.6" width="14.8" height="14.8" rx="2.4"/>',
  };

  // Several emoji legitimately collapse onto one icon — the goal is a coherent
  // set, not a 1:1 translation of every glyph.
  const MAP = {
    '📊': 'chart', '📈': 'trendUp', '📉': 'trendDown', '🪙': 'coins',
    '💰': 'dollar', '💳': 'card', '💱': 'exchange', '💼': 'briefcase',
    '🛡': 'shield', '🔒': 'lock', '🔐': 'lock', '🔑': 'key',
    '🧠': 'cpu', '🦾': 'cpu', '🤖': 'bot',
    '✨': 'spark', '🪄': 'wand', '🔮': 'crystal',
    '🔗': 'link', '🔔': 'bell', '🔊': 'volume', '🔇': 'mute', '🎙': 'mic', '🎤': 'mic',
    '📣': 'megaphone', '📡': 'signal',
    '⚙': 'gear', '🛠': 'wrench', '🧵': 'thread',
    '✅': 'checkRing', '✓': 'check', '❌': 'xRing', '✕': 'x',
    '🚫': 'ban', '⚠': 'alert', '🚨': 'siren', '🛑': 'octagon',
    '📋': 'clipboard', '📜': 'list', '📝': 'pen', '✏': 'pen',
    '💾': 'save', '🎯': 'target', '🎨': 'palette',
    '🖼': 'image', '🖼️': 'image', '📸': 'camera', '📷': 'camera', '🕹': 'gamepad', '🎮': 'gamepad',
    '🎀': 'ribbon',
    '🕶': 'glasses', '👁': 'eye', '👀': 'eye', '🔍': 'search', '🔎': 'search',
    '💕': 'heart', '💞': 'heart', '💗': 'heart', '🩵': 'heart', '🌸': 'flower',
    '🌐': 'globe', '🌍': 'globe', '🩺': 'pulse',
    '🟡': 'dot', '🟢': 'dot', '🔵': 'dot', '🔴': 'dot', '⚪': 'ring', '⬜': 'square',
    '📚': 'book', '📖': 'book', '📔': 'book', '📄': 'file', '📁': 'folder',
    '💬': 'message', '💭': 'cloud', '🐦': 'send', '📧': 'mail',
    '📤': 'upload', '📥': 'download', '⬆': 'arrowUp',
    '⚖': 'scale', '🧮': 'calculator', '🧪': 'flask',
    '🔥': 'flame', '🔄': 'refresh', '📦': 'package',
    '👤': 'user', '👥': 'users', '👑': 'crown', '🎫': 'ticket', '🎓': 'cap',
    '🏆': 'trophy', '🥇': 'medal', '🥈': 'medal', '🥉': 'medal',
    '🚀': 'rocket', '⚡': 'bolt', '📅': 'calendar', '📰': 'news',
    '📱': 'phone', '🗑': 'trash', '📌': 'pin',
    '🧭': 'compass', '🧩': 'puzzle', '🧊': 'snowflake', '🌪': 'wind',
    '☀': 'sun', '☾': 'moon', '🌅': 'sunrise', '🌱': 'seedling',
    '🪑': 'chair', '🧥': 'shirt', '👘': 'shirt', '👗': 'shirt',
    '🎩': 'hat', '🤵': 'tie', '🥂': 'glass', '🍱': 'bento',
    '🐟': 'fish', '🏢': 'building', '🏋': 'dumbbell',
    '🎭': 'mask', '🎬': 'clapper', '🎉': 'party', '🎈': 'balloon',
    '⚔': 'sword', '✋': 'hand',
  };

  // Mood/character emoji stay as-is: they carry tone, not navigation meaning.
  const KEEP = new Set(['😬', '😌', '😊', '🦊', '👻']);

  function icon(name, size) {
    const d = P[name];
    if (!d) return '';
    const s = size || 15;
    return `<svg class="ui-ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
      aria-hidden="true">${d}</svg>`;
  }

  const LEADING = /^[\s]*([\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{2190}-\u{21FF}])\u{FE0F}?[\s]*/u;
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'SVG', 'CODE', 'PRE']);

  // Only a leading emoji is treated as an icon ("📊 Portfolio"). Emoji sitting
  // inside a sentence are content and are left untouched.
  function replaceLeadingEmoji(root) {
    const scope = root || document.body;
    if (!scope) return;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    const hits = [];
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || SKIP_TAGS.has(parent.tagName)) continue;
      if (parent.closest('[data-no-icon]')) continue;
      if (node.previousSibling) continue;
      const m = node.nodeValue.match(LEADING);
      if (!m) continue;
      const em = m[1];
      if (KEEP.has(em) || !MAP[em]) continue;
      hits.push({ node, em, len: m[0].length });
    }
    hits.forEach(({ node, em, len }) => {
      const svg = document.createElement('span');
      svg.className = 'ui-ico-wrap';
      svg.innerHTML = icon(MAP[em]);
      node.nodeValue = node.nodeValue.slice(len);
      node.parentNode.insertBefore(svg, node);
    });
  }

  function setBtnIcon(el, name, size) {
    if (!el) return;
    el.innerHTML = icon(name, size || 18);
  }

  window.uiIcon = icon;
  window.setBtnIcon = setBtnIcon;
  window.replaceLeadingEmoji = replaceLeadingEmoji;

  // Much of the dashboard renders after load via innerHTML, so a single pass
  // would only catch the static markup.
  function watch() {
    replaceLeadingEmoji();
    let queued = null;
    const observer = new MutationObserver(muts => {
      const roots = [];
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeType === 1) roots.push(n);
        }
      }
      if (!roots.length || queued) return;
      queued = requestAnimationFrame(() => {
        queued = null;
        roots.forEach(r => { if (r.isConnected) replaceLeadingEmoji(r); });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watch);
  } else {
    watch();
  }
})();
