// The page for unknown addresses shows a door that is shut.
document.getElementById('doorway').innerHTML = Doors.door('casier', 0);
Doors.tone('casier').forEach((color, i) => document.body.style.setProperty('--tone' + ['', '-dark', '-light'][i], color));
