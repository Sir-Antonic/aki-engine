/* journey.js - the story the progress view tells, one chapter per milestone.

   TO ADD A MILESTONE: add one block to this list. That is the whole job.

     upTo     the short hash of the LAST commit the chapter covers. Every commit since
              the previous chapter is folded into it. Use null for a "what comes next"
              chapter, which always sits at the end.
     title    a few words.
     tagline  one line under the title.
     story    what happened, in plain words. No function names, no addresses.
     inGame   what this piece does when you are actually playing.
     why      why it matters for the project.
     modules  (optional) engine modules to light up, by file name without ".c".
     look     (optional) where the camera goes: "ring", "arena", "screen", or leave out for the ramp.
     media    (optional) pictures the milestone produced, shown on the stage's big screen and as
              thumbnails in the story: [{ file: "name.png", caption: "what it shows" }]. Add a
              picture with  python -I tools/progress/add_media.py SRC.png name.png  (it goes into
              tools/progress/media/, recompressed). Any time a milestone makes something visible
              (a render, a chart, a screenshot), give its chapter a picture.

   Commits newer than the last chapter still show up, gathered into one step marked
   "story not written yet", so nothing goes missing if this file falls behind.
   export.py lists them when it runs.
*/
// No Mercy's share done, worded from data.js (loaded first), so "The road ahead" never goes stale
const AKI_NM_DONE = (() => {
  const g = ((window.AKI_PROGRESS || {}).games || []).find(x => x.id === 'nomercy');
  if (!g || !g.total) return { funcs: 'Much', code: 'much' };
  const cov = g.covered[g.covered.length - 1], size = g.size || [];
  const all = size.reduce((a, b) => a + b, 0), done = cov.reduce((a, i) => a + (size[i] || 0), 0);
  const say = f => f >= 0.95 ? 'nearly all' : f >= 0.9 ? 'over nine tenths' : f >= 0.85 ? 'close to nine tenths' :
    f >= 0.8 ? 'over four fifths' : f >= 0.75 ? 'about three quarters' : f >= 0.65 ? 'about two thirds' :
    f >= 0.45 ? 'about half' : 'part';
  const f = say(cov.length / g.total), c = all ? say(done / all) : 'much';
  return { funcs: f[0].toUpperCase() + f.slice(1), code: c };
})();
window.AKI_JOURNEY = [
  {
    upTo: '6d4c455',
    title: 'Opening the cartridge',
    tagline: 'Before anything can move, the engine has to find its own data.',
    story: 'The project begins by taking Virtual Pro Wrestling 2 apart and learning how the game ' +
           'finds things inside its own cartridge. The first rebuilt pieces can open the game\'s ' +
           'archive, look up any of its 13,090 files and unpack them.',
    inGame: 'Every wrestler, move and arena is stored squeezed down to save space. This is the part ' +
            'that fetches a file and inflates it back to full size before anything else can use it.',
    why: 'Nothing else can be rebuilt until the engine can read the game\'s data. It also sets the ' +
         'rule for the whole project: each new piece is run side by side with the original game ' +
         'and has to give exactly the same answer. A few old hazards were made safe on the way: ' +
         'asking for a file that does not exist used to freeze the console, and now simply reports an error.',
    modules: ['rom', 'lzss', 'filesys'],
  },
  {
    upTo: '01dcbd7',
    title: 'Learning the moves',
    tagline: 'More than six thousand animations, readable one frame at a time.',
    story: 'The engine learns to read the animation library: 6,291 animations in this game alone. ' +
           'It can open any of them, step through it frame by frame and decode the pose stored in each frame.',
    inGame: 'Every punch, grapple, taunt and stagger is one of these animations. This is the part ' +
            'that pulls the right one off the cartridge and plays it back.',
    why: 'The original console could only play four animations at once, because that was all the ' +
         'memory it set aside. The rebuilt version has no such limit.',
    modules: ['anim'],
  },
  {
    upTo: 'bc67a8e',
    title: 'Giving it a skeleton',
    tagline: 'A pose is only numbers until something bends.',
    story: 'The engine can now take a decoded pose and bend a wrestler\'s 20-bone skeleton into it, ' +
           'and blend smoothly from one pose into the next.',
    inGame: 'This is what stops motion from snapping. When a wrestler goes from standing to ' +
            'swinging, the in-between positions come from here.',
    why: 'It is the first point where the data starts to look like a body rather than a file.',
    modules: ['skeleton'],
  },
  {
    upTo: '0f1e52a',
    title: 'Matching the console\'s maths',
    tagline: 'Same sums, same answers, down to the last digit.',
    story: 'The Nintendo 64 had its own way of working out angles and rotations. Those calculations ' +
           'were rebuilt so the results match the console exactly, then used to work out where every ' +
           'bone sits in 3D space.',
    inGame: 'Every joint position you see on screen comes out of this maths, many times per frame.',
    why: 'Tiny rounding differences pile up over thousands of frames. Matching exactly means a ' +
         'rebuilt wrestler moves identically to the original, so any difference that does show up ' +
         'is a real mistake and not background noise.',
    modules: ['mathf'],
  },
  {
    upTo: 'ac59a83',
    title: 'A wrestler comes alive',
    tagline: 'The conductor that runs every single frame.',
    story: 'All the earlier pieces get a conductor. Once per frame it moves the animation forward, ' +
           'blends into the next move, carries the body across the ring, turns the head and scales ' +
           'everything to the wrestler\'s size.',
    inGame: 'This is the heartbeat of a wrestler. Without it you have a library of poses; with it ' +
            'you have someone walking, turning and reacting.',
    why: 'It is the first piece that ties the others together, and it was checked across dozens of ' +
         'randomly chosen wrestlers, comparing the full state after every frame.',
    modules: ['driver'],
  },
  {
    upTo: 'faf8e47',
    title: 'A second game steps in',
    tagline: 'WWF No Mercy is read and rebuilt too.',
    story: 'Everything rebuilt so far from Virtual Pro Wrestling 2 is now also rebuilt from WWF No ' +
           'Mercy, which the same studio released later the same year on the same technology. Each ' +
           'piece is checked against both cartridges.',
    inGame: 'The two games are close relatives with real differences: No Mercy has more bones in ' +
            'its skeleton, an extra body type and thousands more files. Knowing exactly where they ' +
            'differ is what lets their content be merged.',
    why: 'The goal is one new game that holds everything from both, so both have to be understood ' +
         'from the start.',
    look: 'ring',
  },
  {
    upTo: 'ca1de79',
    title: 'Newest code wins',
    tagline: 'One way of doing things, kept from the later game.',
    story: 'Where the two games do the same job in slightly different ways, only the newer game\'s ' +
           'version is kept. A check proves the rebuild is faithful: with No Mercy\'s extras set to ' +
           'zero it gives exactly the older game\'s results, number for number.',
    inGame: 'No Mercy added a body tilt and a height adjustment that the older game never had. In ' +
            'the merged game every wrestler gets them, Virtual Pro Wrestling 2\'s wrestlers too. ' +
            'The zero setting is only for the faithfulness check.',
    why: 'One path through the code means every improvement from the newer game reaches all the ' +
         'content from both.',
    modules: ['driver'],
  },
  {
    upTo: 'cd3e016',
    title: 'Moves with consequences',
    tagline: 'The hidden cue marks inside every animation.',
    story: 'Each animation carries cue marks that say things like "play this sound now", "this is ' +
           'the moment the hit lands" or "start this effect". The engine now reads those cues and ' +
           'fires them at the right frame, and keeps track of which limb is doing the striking.',
    inGame: 'This is the difference between an arm swinging through the air and a chop that ' +
            'connects, makes a noise and gets a reaction.',
    why: 'It is the bridge from animation to gameplay. The cues are also one of the places the two ' +
         'games differ most, and both are handled by the same code.',
    modules: ['toki'],
  },
  {
    upTo: '46f146c',
    title: 'The ropes',
    tagline: 'Twelve ropes that stretch, lean and spring back.',
    story: 'The ring\'s twelve ropes are rebuilt. They can be hit, they lean under weight, they ' +
           'spring back, and their shape is worked out ready to be drawn. They are also wired into ' +
           'the wrestler\'s frame-by-frame update, so a body hitting the ropes moves them.',
    inGame: 'When a wrestler runs the ropes or gets thrown into them, this is what makes them give ' +
            'and bounce. Try it on the ring here: grab a rope and pull.',
    why: 'It is the first piece of the arena itself, not just the wrestler, to come across.',
    modules: ['rope'],
    look: 'ring',
  },
  {
    upTo: 'a839214',
    title: 'Showing the work',
    tagline: 'A pause to tidy the workshop and build this page.',
    story: 'No new game parts this time. The tools used to build the project were tidied up, and ' +
           'this walk-through was added so the journey can be followed by anyone, one step at a time.',
    why: 'A project this long is easier to keep going, and easier to share, when the progress is ' +
         'visible. Every new milestone from here on gets its own chapter.',
    look: 'arena',
  },
  {
    upTo: '64cf949',
    title: 'Bodies from parts',
    tagline: 'Wrestlers are built from their part files.',
    story: 'A wrestler\'s body is a set of separate parts: torso, upper arms, hands, head and so on, ' +
           'plus extras such as hair or coat tails. The rebuilt loader reads each part\'s file, turns ' +
           'it into points ready to draw, hangs the parts together and works out where each bone\'s ' +
           'piece of body sits. Checked against both games on 800 random part lists.',
    inGame: 'This is the step before you can see a wrestler. The bone positions it works out are also ' +
            'what the ropes lean on and what decides which limb touched what.',
    why: 'One loader, No Mercy\'s, reads the parts of either game, so wrestlers from both games can ' +
         'be built the same way and share a ring.',
    modules: ['model'],
    look: 'ring',
  },
  {
    upTo: 'dfafc79',
    title: 'Two cartridges, one game',
    tagline: 'Both games\' content is loaded side by side.',
    story: 'Until now each piece was rebuilt one cartridge at a time. Now both cartridges are opened ' +
           'together and every piece of content is labelled with the game it came from. No Mercy, ' +
           'the newer game, is the base: its systems run everything, whichever game the content ' +
           'came from. Checked on 300 wrestlers built from a random mix of both games\' parts.',
    inGame: 'A wrestler can now be put together from parts of both games at once, say a Virtual Pro ' +
            'Wrestling 2 head on a No Mercy body. Virtual Pro Wrestling 2 parts also get No Mercy\'s ' +
            'larger skeleton, including the bone the older game never had.',
    why: 'This is the foundation of the merged game: one roster, one set of parts and arenas, drawn ' +
         'from both cartridges and running through the newest version of every system.',
    modules: ['content', 'model'],
    look: 'ring',
  },
  {
    upTo: 'addd585',
    title: 'A wrestler you can see',
    tagline: 'For the first time, a body stands up on screen.',
    story: 'Each part file\'s triangles are now read, and the way parts are stitched together at the ' +
           'joints is rebuilt: the edge of an upper arm is drawn with the shoulder\'s position, so ' +
           'nothing splits apart when the body bends. A first viewer then poses a wrestler with No ' +
           'Mercy\'s animation and draws it in plain clay, lit from the shape of each part. Along the ' +
           'way it turned out the game hangs every bone straight off the body\'s centre, not one off ' +
           'another, and the engine now does the same. Both games\' stitching is checked against the ' +
           'originals on 800 bodies.',
    inGame: 'A No Mercy wrestler, a Virtual Pro Wrestling 2 wrestler on No Mercy\'s skeleton and ' +
            'animation, and a mix of the two (a No Mercy body with a Virtual Pro Wrestling 2 head and ' +
            'legs), all standing in the same fighting stance. No textures or ring yet.',
    why: 'It is the first thing anyone can look at, and it shows the merge working: older wrestlers ' +
         'move through the newer game\'s systems. Each game\'s parts keep their own stitching, since ' +
         'the two games built their part files a little differently.',
    modules: ['model', 'driver'],
    look: 'screen',
    media: [
      { file: 'nomercy.png', caption: 'No Mercy\'s default body, front, three-quarter and side, in its fighting stance' },
      { file: 'vpw2.png', caption: 'Virtual Pro Wrestling 2\'s default body on No Mercy\'s skeleton and animation' },
      { file: 'mixed.png', caption: 'One wrestler from both games: No Mercy body, Virtual Pro Wrestling 2 head and legs' },
    ],
  },
  {
    upTo: '31da92e',
    title: 'The real roster',
    tagline: 'The Rock, Stone Cold, the Undertaker: built from the game\'s own wardrobe.',
    story: 'No Mercy keeps every wrestler as a short coded description: build, head, hair, top, ' +
           'trousers, boots, gloves, pads, tattoos, colours. The engine now reads the built-in roster ' +
           '(84 wrestlers, 4 costumes each, names included) and rebuilds the game\'s wardrobe logic that ' +
           'turns a description into the exact list of body parts, textures and palettes to load. It ' +
           'also takes each wrestler\'s height and build from it. Checked against the original on every ' +
           'costume and on more than a thousand edited ones.',
    inGame: 'Real No Mercy wrestlers now stand in the viewer at their own heights and builds: ' +
            'Stone Cold\'s vest, the Undertaker\'s long coat, Mankind\'s shirt, Rikishi\'s size. They ' +
            'are still in plain clay; the textures and colours the wardrobe picks are not drawn yet.',
    why: 'The roster is the heart of a wrestling game, and the same wardrobe logic powers the ' +
         'create-a-wrestler editor. Virtual Pro Wrestling 2\'s roster, with its own larger wardrobe ' +
         'code, comes next, so both rosters can share one ring.',
    modules: ['roster', 'model'],
    look: 'screen',
    media: [
      { file: 'roster_nomercy.png', caption: 'The Rock, Austin, Undertaker, Kane, Mankind, Michaels, Triple H, Benoit, ' +
                                            'Jericho, Angle, Shamrock and Rikishi, built from No Mercy\'s own roster' },
    ],
  },
  {
    upTo: '0284f48',
    title: 'Two rosters, one ring',
    tagline: 'Misawa, Kawada, Baba and Hansen line up beside The Rock.',
    story: 'Virtual Pro Wrestling 2 describes its 115 wrestlers in its own older format, with a ' +
           'second face layout and a much bigger wardrobe routine: 1,400 lines of the original ' +
           'decompiled code. The engine now reads that roster too (names, heights, builds) and ' +
           'rebuilds VPW2\'s wardrobe logic exactly. That includes its mask system, where every mask ' +
           'brings its own models, colours and rules for what it hides. Its coats and add-on parts ' +
           'are rehung on No Mercy\'s attachment points. Every costume and more than 1,500 edited ' +
           'ones match the original. The test bench also got about 30 times faster: the checks run ' +
           'side by side and remember what the original game already answered.',
    inGame: 'Real VPW2 wrestlers now stand on No Mercy\'s engine at their own heights and builds: ' +
            'Giant Baba\'s height and long coat, Kimala\'s size, robes and long tights. Still in plain ' +
            'clay; textures come later.',
    why: 'Both rosters now come out of the same pipeline, so any wrestler from either game can ' +
         'step into one ring. Where VPW2\'s version of a feature is richer, like its masks, the ' +
         'merged game will use it.',
    modules: ['roster', 'model'],
    look: 'screen',
    media: [
      { file: 'roster_vpw2.png', caption: 'Misawa, Kawada, Takayama, Giant Baba, Hansen, Vader, Kimala, ' +
                                         'Amigo Inamura, Scotch Bourbon, Mask de Danger, Doctor Jr. and Harumichi Fubuki, ' +
                                         'built from VPW2\'s own roster on No Mercy\'s engine' },
    ],
  },
  {
    upTo: '7299fe0',
    title: 'Dressed for the ring',
    tagline: 'The wrestlers get their skin, ink and gear.',
    story: 'An N64 wrestler\'s look is painted at load time. The game takes a plain texture for each ' +
           'body part, then stamps layers on top in a set order: shirts, trousers, gloves, tattoos, ' +
           'pads, wristbands, boots, faces, hair and masks. It then recolours them from a table of 32 ' +
           'shades, so one shirt can come in any colour the player picks. The engine now does every ' +
           'step the way No Mercy does, down to its odd habits, like writing whole bytes into ' +
           'half-byte textures. Over 600 wrestlers, including 300 randomly edited ones, came out ' +
           'pixel for pixel and colour for colour the same as the original game\'s.',
    inGame: 'No Mercy\'s wrestlers now appear fully dressed: The Rock\'s trunks, Austin\'s vest, ' +
            'Undertaker\'s coat, Kane\'s mask, Mankind\'s shirt and tie. VPW2\'s wrestlers have their base ' +
            'textures (skin, robes, masks, tights); their own layer routine comes next.',
    why: 'Create-a-wrestler is built on this layering, so getting it exact means every edited ' +
         'costume will look right too, not just the built-in ones.',
    modules: ['model'],
    look: 'screen',
    media: [
      { file: 'textured_nomercy.png', caption: 'No Mercy\'s lineup with every layer and colour applied, ' +
                                              'matching the original pixel for pixel' },
      { file: 'textured_vpw2.png', caption: 'VPW2\'s lineup with base textures; its layer pass is next' },
    ],
  },
  {
    upTo: '24af229',
    title: 'Robes, masks and skin tones',
    tagline: 'VPW2\'s wrestlers get dressed the VPW2 way.',
    story: 'VPW2 paints its wrestlers with its own routine, older than No Mercy\'s but with tricks ' +
           'of its own. Skin tones are swapped in by palette bank, even on the low-colour parts. ' +
           'Gear can be laid over the skin or tucked underneath it. Some textures are flipped left ' +
           'to right. A masked wrestler\'s head takes its skin and colours from separate tables. ' +
           'The engine now follows every step of it. All 460 built-in costumes and 300 randomly ' +
           'edited ones came out pixel for pixel and colour for colour the same as the original ' +
           'game\'s, on the first full run.',
    inGame: 'Both rosters now appear fully dressed: Misawa\'s green gear, Kawada\'s and Giant ' +
            'Baba\'s robes, Vader\'s and Kimala\'s masks, Hansen\'s vest, each wrestler in their own ' +
            'skin tone.',
    why: 'Every wrestler from either game now looks the way its own game drew it. VPW2\'s ' +
         'separate mask colours stay available for the merged game\'s mask system.',
    modules: ['model'],
    look: 'screen',
    media: [
      { file: 'dressed_vpw2.png', caption: 'VPW2\'s lineup fully dressed by its own layer routine, ' +
                                          'matching the original pixel for pixel' },
    ],
  },
  {
    upTo: 'ee243ef',
    title: 'Under the lights',
    tagline: 'The real ring arrives, and this page moves into it.',
    story: 'No Mercy builds its ring out of the same kind of parts as its wrestlers: a mat, an apron ' +
           'dressed in each show\'s artwork, steps, turnbuckles, floor mats and a barricade, with the ' +
           'corners turned a quarter at a time. The engine now builds it the same way. Across all 11 ' +
           'rings and 6 match modes, all 2,368 pieces match the original: every vertex, texture, ' +
           'colour and position. A bug in the viewer that had been mirroring everything is fixed too, ' +
           'so writing on gear reads the right way round. The ring you are looking at on this page is ' +
           'now that ring. The wrestlers standing on the pillars come from both games\' rosters, posed ' +
           'and dressed by the engine. Click any raised square on the mat to see what that function does, ' +
           'how the two games differ there, and which version the merged game will use.',
    inGame: 'The RAW IS WAR ring stands in full: the apron with its logo, padded turnbuckles, floor ' +
            'mats and the entrance aisle. Other shows only change the apron\'s artwork.',
    why: 'The arena is the first piece of the world around the wrestlers. With it built from the ' +
         'game\'s own data, the engine can start drawing a real match scene.',
    modules: ['arena'],
    look: 'ring',
    media: [
      { file: 'ring_rawiswar.png', caption: 'No Mercy\'s RAW IS WAR ring, built by the engine from the game\'s own parts' },
    ],
  },
  {
    upTo: '0d8de4d',
    title: 'Six venues',
    tagline: 'VPW2\'s arenas join No Mercy\'s rings.',
    story: 'VPW2 builds its rings differently from No Mercy. Each arena points to one of six venues, ' +
           'and every venue brings its own set: an entrance stage with light towers, an arena bowl, ' +
           'domed halls, or just four posts. The corner pads change colour per corner, and one venue ' +
           'turns its whole set around. The engine now builds all of them, and all 8 arenas match ' +
           'the original piece for piece. Getting there took one surprise: VPW2 takes the arena number ' +
           'in its second argument, so the first checks had quietly built the same venue every time.',
    inGame: 'Every ring from both games can now be built: No Mercy\'s shows and VPW2\'s venues, ' +
            'with their stages, stands and barricades.',
    why: 'The merged game can offer every arena from both games, each built from its own game\'s data.',
    modules: ['arena'],
    look: 'screen',
    media: [
      { file: 'venues_vpw2.png', caption: 'Two of VPW2\'s venues built by the engine: the entrance stage with ' +
                                         'its light towers, and the arena bowl around the ring' },
    ],
  },
  {
    upTo: 'b351dc2',
    title: 'A full house',
    tagline: 'No Mercy\'s crowd takes its seats.',
    story: 'Once No Mercy finishes the ring it calls two more routines that build the building around it: ' +
           'the upper and lower stands, the front rows waving their signs, the lighting rig hung high over ' +
           'the ring, and the entrance stage with its big screen far down one end. Each show gets its own ' +
           'stage and banners. The engine now builds all of it, and every show in every match mode matches ' +
           'the original piece for piece. Two details had to be right: these pieces hang under a parent ' +
           'object instead of in a flat list, and two of them are placed by their own position (the rig ' +
           '330 units up, the stage 1500 out) rather than by their vertices.',
    inGame: 'Every No Mercy show now has its full arena: stands, crowd, lighting rig and entrance stage.',
    why: 'An arena without its crowd feels empty. This is the set the merged game will put every match in.',
    modules: ['arena'],
    look: 'screen',
    media: [
      { file: 'venue_rawiswar.png', caption: 'The RAW IS WAR arena built by the engine from No Mercy\'s own ' +
                                             'data: stands, the sign-waving front rows, the lighting rig ' +
                                             'and the entrance stage' },
    ],
  },
  {
    upTo: '9fc3a0c',
    title: 'Lights up',
    tagline: 'Both games finish their buildings.',
    story: 'The last routines each game runs after its ring were still being skipped. In No Mercy ' +
           'they hang the lights: four on posts around the ring, two rows of three over it, and a ' +
           'dozen camera flashes kept hidden until the crowd starts taking pictures. Virtual Pro ' +
           'Wrestling 2 uses the same idea for its flashes, and before them builds the rest of each ' +
           'venue: the stands, the stadium\'s light towers and scoreboard, and a lighting truss hung ' +
           'over the ring. Every arena of both games now matches the original piece for piece, ' +
           'nearly ten thousand pieces in all. On the page, Virtual Pro Wrestling 2\'s wrestlers now ' +
           'walk in from a corner of the ring, as they do in that game.',
    inGame: 'Every arena is complete: ring, stands, crowd, lights and flashes, in both games.',
    why: 'With nothing left skipped, the merged game can put any match in any arena from either ' +
         'game, built exactly as the original builds it.',
    modules: ['arena'],
    look: 'arena',
    media: [
      { file: 'venue_vpw2_stadium.png', caption: 'Virtual Pro Wrestling 2\'s stadium built by the engine: ' +
                                                 'the stands, the light towers and the scoreboard' },
    ],
  },
  {
    upTo: 'da20881',
    title: 'Its own window',
    tagline: 'The game runs as a real Windows program for the first time.',
    story: 'Until now every result was a picture or a check. Now the engine runs as its own Windows ' +
           'program. It opens both cartridges side by side and builds any arena of either game. A ' +
           'dressed wrestler from either roster stands in the ring, moved by the engine\'s own ' +
           'animation code. The graphics card draws it all through the plain OpenGL that comes with ' +
           'every copy of Windows. Every line of the engine core built for Windows without a change. ' +
           'You can turn the camera around the ring, step through the arenas and wrestlers of both ' +
           'games, and play their animations. The ropes are not drawn yet.',
    inGame: 'This is the window the merged game will run in: the arena, the wrestlers and the camera.',
    why: 'Everything before this needed the original game, the emulator or the browser page to be seen. ' +
         'This is the first piece of the finished game itself.',
    modules: ['texture', 'arena', 'model'],
    look: 'screen',
    media: [
      { file: 'native_rawiswar.png', caption: 'The native game: No Mercy\'s RAW IS WAR with a wrestler in the ring, ' +
                                              'drawn by the graphics card' },
      { file: 'native_vpw2_stadium.png', caption: 'Virtual Pro Wrestling 2\'s stadium and one of its wrestlers, ' +
                                                  'in the same window' },
    ],
  },
  {
    upTo: 'ae8849b',
    title: 'The opening bell',
    tagline: 'The match itself starts to come across.',
    story: 'The match runs one frame at a time, one wrestler after another. First the pad is read through ' +
           'the player\'s own button setup, and Z with a C button hands the wrestler to the computer or back. ' +
           'The wrestler then takes its turn. The engine now does both, exactly as No Mercy does. It sets up ' +
           'who the wrestler faces and which buttons count this frame. It freezes the controls during a pause, ' +
           'a hold-up or a pin. It moves a falling wrestler. It runs the stun and hold timers and measures the ' +
           'distance and angle to the opponent. Even the game\'s own arctangent is copied to the last bit. ' +
           'What a wrestler then does in each of its 206 states, and how the computer thinks, comes next. ' +
           'The new window also gained its ring ropes, bouncing as the game\'s rope code moves them.',
    inGame: 'Every frame of every match starts here, for every wrestler in the ring.',
    why: 'This is the heart of the game: the loop that the moves, holds and pins all run inside.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: 'dc95fd0',
    title: 'Elbow room',
    tagline: 'Wrestlers bump into each other, and the first state comes across.',
    story: 'Everything a wrestler\'s turn sets going now runs in the engine, exactly as in No Mercy. ' +
           'There is a momentum meter that drifts back to the middle and drops while the opponent is ' +
           'on top. There is collision: every wrestler and prop is an ellipse on the floor, shaped from ' +
           'the wrestler\'s own bones when it is lying down or grappling, and any overlap pushes it ' +
           'back out a little each frame. There is the counter that notices how fast a player mashes ' +
           'a button in a struggle. Then came the first of the game\'s 206 states, the wait for the ' +
           'opening bell, with the small pieces every state uses: changing state, starting a move with ' +
           'its timing read from the move\'s own data, and choosing a stance by fighting style and ' +
           'injury. The checks also found a mistake in the testing itself, which is now fixed.',
    inGame: 'Wrestlers keep their distance, the struggle meters count, and every match starts with the bell.',
    why: 'With the turn complete, what is left is the states themselves: what a wrestler does when ' +
         'standing, walking, grappling, down or pinned.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: '6548c85',
    title: 'On their feet',
    tagline: 'A standing wrestler can now do everything the original lets it do.',
    story: 'The second state, standing, came across whole, along with everything it decides ' +
           'between. Each frame a standing wrestler walks by the stick, at a speed set by its ' +
           'class and how hurt its legs are, and the ring itself pushes back: the ropes, corners ' +
           'and apron are a few hundred little walls that keep a wrestler in, and tell it which ' +
           'way it is leaning on them. Then fourteen checks run in the original\'s order: backing ' +
           'into a corner, climbing the turnbuckle, going through or over the ropes, onto the ' +
           'apron or a ladder, out of the cage, running, striking, grappling, blocking, a tag, a ' +
           'double-team move on a held opponent, picking up a weapon or dropping one. Outside the ' +
           'ring, walking tires a wrestler out and the crowd barrier can shove back. The game\'s ' +
           'own dice decide the same way they did on the console. The checks found two mistakes ' +
           'of our own along the way, a misread instruction order and test runs that started ' +
           'without the ring\'s tables, and both are fixed.',
    inGame: 'A wrestler can stand, walk, run, climb, tag out, grab a weapon and pick a fight, ' +
            'deciding exactly as No Mercy does.',
    why: 'Standing is where every action starts. Next come the moves themselves and the ' +
         'computer opponent that chooses them.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: '816c8d9',
    title: 'A mind of its own',
    tagline: 'The computer opponent now thinks the way No Mercy\'s does.',
    story: 'Each frame, a computer wrestler looks at the match the way the original does, a ' +
           'little blurred by how skilled it is: how far away the opponent is, how hurt each of ' +
           'them is, how much spirit they have left, which way they are facing and what the ' +
           'opponent is busy doing. From that it picks a plan, one of 145, such as walking up, ' +
           'circling, running the ropes, climbing a turnbuckle, going for a weapon or answering a ' +
           'hold, and then it works the pad, pressing the same buttons and pushing the same ' +
           'stick a player would. 136 of those plans now run natively, together with plan 0, the ' +
           'one that chooses between all the others. The choice depends on how the two wrestlers ' +
           'stand, the wrestler\'s own profile, its recent plans so it does not repeat itself, and ' +
           'the game\'s own dice, all tested against the original. Along the way we started a ' +
           'plain-language log of the original games\' own bugs, such as a downed computer ' +
           'wrestler that only ever looks to wrestler 1 for help.',
    inGame: 'A computer opponent sizes you up and chooses what to do next exactly as No Mercy\'s ' +
            'does, pressing the same buttons a player would.',
    why: 'With the decisions in place, what is left of the opponent is a handful of special ' +
         'cases and the last plans. After that come the moves themselves.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: 'ddb5a20',
    title: 'The whole opponent',
    tagline: 'All 145 of the computer\'s plans now run natively.',
    story: 'The last plans came across, and with them the special cases plan 0 saves for odd ' +
           'moments: helping a partner who is down, answering from the ground, timing a run at ' +
           'a corner, and the ones that look for the edge of the ring or the floor under a ' +
           'wrestler outside it. To check those, the tests now build the ring\'s edges the same ' +
           'way the original does before each run. Every plan the computer can pick is now ' +
           'rebuilt and tested against No Mercy itself, over six thousand test frames with no ' +
           'difference, and deliberately broken copies of the code are all caught.',
    inGame: 'Everything a computer opponent decides, from the first step toward you to a ' +
            'partner coming to help, happens exactly as in No Mercy.',
    why: 'The opponent no longer leans on the old console code at all. Next is the player\'s ' +
         'side: turning a real pad into the same buttons and stick the computer presses.',
    modules: ['match', 'cpu'],
    look: 'ring',
  },
  {
    upTo: '697ad82',
    title: 'Plugged in',
    tagline: 'Real controllers and rumble paks, the way both games read them.',
    story: 'The player\'s side began with the pads themselves. Both games\' code for finding ' +
           'the controllers, reading their buttons and stick each frame, and spotting a rumble ' +
           'pak was rebuilt, along with every rumble pattern the games play and the button ' +
           'layouts a player can save. No Mercy and WrestleMania 2000 do this almost the same ' +
           'way, so one version serves both, checked against each game on its own.',
    inGame: 'Plug in a pad and it is found, read and rumbled exactly as on the console, with your ' +
            'saved button layout.',
    why: 'With the pad read, a player\'s presses can reach the same wrestler code the computer ' +
         'uses. Next come the moves that presses start.',
    modules: ['pad'],
    look: 'ring',
  },
  {
    upTo: 'ffa5e59',
    title: 'Lock up',
    tagline: 'A strike, and both sides of a grapple, from the first grab to the last frame.',
    story: 'The first moves came across: a strike thrown on its own, and the grapple, with one ' +
           'wrestler holding and the other held. The one holding walks along a curve to the ' +
           'opponent\'s front or back and turns to face them. A contest decides which move it ' +
           'becomes, and a wrestler with their own version of a move uses theirs. The pair can ' +
           'swap holds, or one can carry the other while the stick turns them both. The one held ' +
           'can mash buttons to wear the hold down, with odds set by their momentum meter. When ' +
           'the move ends, each wrestler is left standing, down or reeling as the move says. The ' +
           'ring\'s edges push the pair together, and a move done on a table or the announce ' +
           'tables can break them, dropping everyone on top to the floor. Every piece was tested ' +
           'against No Mercy itself, and deliberately broken copies of the code were caught.',
    inGame: 'Grab someone and the lock-up, the struggle, the move and the landing all play out ' +
            'as in No Mercy, through to the announce table giving way.',
    why: 'Grapples are the heart of these games. Next are the follow-ups a move can chain into, ' +
         'and the odds behind the rest of a hold\'s outcomes.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: '0ca90cc',
    title: 'After the bump',
    tagline: 'What a move turns into, and where it leaves the one who took it.',
    story: 'A move rarely just ends. The game reads each move\'s record to see what comes next: ' +
           'a pin after a slam, letting go, a submission held in place, a second move chained ' +
           'on, or a chance for the opponent to counter and reverse the whole thing. All of that ' +
           'is rebuilt now, with the odds behind every counter. So are the states it leads to: ' +
           'a move and its counter, a move and the one it is done to, a submission and the one ' +
           'caught in it, knocked down sitting, down and getting up (crawling, or on the apron), ' +
           'and a wrestler busted open by a move, with the bleeding that can follow. The tests ' +
           'now also drive the game\'s own button-mash counters, and on the way they caught a ' +
           'few places where made-up test data had sent the original code reading outside ' +
           'the console\'s memory.',
    inGame: 'Hit a move and it can chain into a pin, a submission or a counter, and the one taking ' +
            'it stays down, sits up, crawls or gets cut exactly as in No Mercy.',
    why: 'These are the states every match passes through. Next are the rest of the ones a move ' +
         'leaves a wrestler in, and the submission struggle itself.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: 'bafff27',
    title: 'On the mat',
    tagline: 'The ground grapple and the pin, from the top and from underneath.',
    story: 'Wrestling is not all on the feet. Grab someone who is down and the game runs two sides ' +
           'of one hold: the wrestler on top, working the head or the legs, turning to face the ' +
           'right way and settling into place beside the ropes, a corner or the furniture; and the ' +
           'one underneath, struggling, answering, being let go or kicking out. Both sides are ' +
           'rebuilt now. On the way here came the states around them: being hung on the ' +
           'turnbuckle, caught up in a corner, staggering while bleeding, lying down after a ' +
           'move, a chained move and the one it is done to, the moves and holds two wrestlers ' +
           'share in a grapple, and how strong a hold starts. The tests now count every way out ' +
           'of each state, so none goes unchecked, and the whole match, all fifteen checks, ' +
           'behaves exactly like No Mercy.',
    inGame: 'Go to the mat on a downed opponent and the hold, the struggle underneath and the ' +
            'pin play out as in No Mercy, whether at the head, at the legs or against a corner.',
    why: 'The pin is how most matches end, so the finish now runs on the original rules. Next ' +
         'are the bigger states a match runs through on the way there.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: '178baab',
    title: 'Every move in the book',
    tagline: 'All of a wrestler\'s states, from the opening bell to the last entrant.',
    story: 'A wrestler in No Mercy is always in one of about two hundred states: standing, ' +
           'walking, striking, grappling, carrying, climbing, staggering, holding a weapon, ' +
           'leaning on the barrier, walking through a backstage door. Every one of them is ' +
           'rebuilt now, along with the props in the ring, the steps, the head turning to look, ' +
           'the Royal Rumble\'s next entrant coming down the ramp, and the packers that save a ' +
           'wrestler\'s settings and moves. Each was checked against the original running in an ' +
           'emulator, case by case, until they behave the same.',
    inGame: 'Whatever a wrestler is doing in a match, from a taunt to a dive off the steps, it ' +
            'now runs on rebuilt code that reacts exactly as in No Mercy.',
    why: 'The states are the heart of the fighting. With all of them in, the rest of the match, ' +
         'the part that runs the show around the wrestlers, could follow.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: '482b640',
    title: 'The whole match',
    tagline: 'Setup, the bell, the count, the decision and the replay.',
    story: 'Around the wrestlers a match has a director. It loads everyone\'s moves and puts ' +
           'them on their starting spots, then each frame it decides who moves first, runs the ' +
           'referee\'s pin count and the count-out, checks every way a match can be won (pin, ' +
           'submission, count-out, time limit, elimination, the last one standing in a rumble), ' +
           'picks the winner and records the result. It also keeps a ten-second recording of ' +
           'every frame for the instant replay and plays it back, and draws the clock and the ' +
           'count on screen. All of that is rebuilt now and checked against the original, ' +
           'including the decision when nobody is pinned: who had more stamina, damage or ' +
           'momentum when the time ran out.',
    inGame: 'A match starts, is counted, ends and is decided the way No Mercy does it, with the ' +
            'same replay of the finish and the same numbers on the scoreboard.',
    why: 'This was the last big piece of the match itself. About half of No Mercy\'s functions ' +
         'are rebuilt now; what remains is mostly the menus, the editor and the sound.',
    modules: ['match'],
    look: 'ring',
  },
  {
    upTo: 'd53cad4',
    title: 'Saved',
    tagline: 'A new save, loading one, and keeping a wrestler or a match setup.',
    story: 'No Mercy keeps everything you change in one packed save: every wrestler\'s four ' +
           'looks and moveset, the options, the button layouts, the rule sets, the stables, the ' +
           'match cards. The code that fills a fresh save from the game\'s built-in data, the ' +
           'code that loads wrestlers back out of it, and the code that stores one edited ' +
           'wrestler or the match you set up are all rebuilt now, and each writes the same ' +
           'bytes as the original. Along the way turned up one more old slip: asked to save a ' +
           'wrestler it does not know, the game would write over the memory just before the save.',
    inGame: 'A save made by the rebuilt code holds exactly what No Mercy would have written.',
    why: 'Saves are where edited wrestlers live, so the editor and the menus can build on this. ' +
         'Writing to a memory card or flash chip is left to the new program, which keeps saves ' +
         'as files.',
    modules: ['save'],
    look: 'ring',
  },
  {
    upTo: 'e4896cd',
    title: 'Behind the menus',
    tagline: 'The screens before and after the bell: picking wrestlers, options, tournaments.',
    story: 'Everything outside the ring lives in three separate chunks of code that No Mercy ' +
           'swaps in and out of memory as you move between screens. Over 600 of their routines ' +
           'are rebuilt now: the wrestler select and its cheat entries, the options and their ' +
           'ranges, button layouts, the records and match history, tournaments and their ' +
           'pairings, the calendar, the career score, the clock and the shaded boxes, lines ' +
           'and textured panels the menus are drawn from. Each one was run side by side with ' +
           'the original on thousands of made-up cases and gives the same answer and leaves ' +
           'the same memory behind.',
    inGame: 'The choices you make before a match, and the screens that sum it up after, now ' +
            'come from rebuilt code that does exactly what No Mercy does.',
    why: 'The menus are what turn the rebuilt match into a game you can play from the title ' +
         'screen. The biggest part, the third of these chunks, is about 40% done; its rest ' +
         'and the editor follow.',
    modules: ['menu_ovl', 'ovl_c'],
    look: 'ring',
  },
  {
    upTo: '46c465e',
    title: 'Seeing the menus',
    tagline: 'The original game\'s screens, drawn by our own tools.',
    story: 'To check the rebuilt menus by eye, the project now needs pictures of what the ' +
           'original draws. A new tool starts No Mercy\'s own code from power-on inside the ' +
           'project\'s emulator, with the console\'s clock, controller and save chip stood in ' +
           'for, and presses buttons on a script. Each frame, the game\'s drawing lists are ' +
           'handed to a small renderer written for this, which paints the textures, text and ' +
           '3D backdrops the way the console\'s graphics chip would. It walks through the legal ' +
           'notice, the title, the Rumble Pak notice and into the exhibition menus.',
    inGame: 'These are No Mercy\'s real screens, made by its original code and drawn without ' +
            'the console or any other emulator.',
    why: 'With the original\'s screens in hand, the rebuilt menus can be drawn the same way ' +
         'and compared picture by picture.',
    media: [
      { file: 'nm_title_emulated.png', caption: 'The title screen, from the original code' },
      { file: 'nm_exhibition_emulated.png', caption: 'Exhibition: the match types over the 3D locker room' },
      { file: 'nm_arena_select_emulated.png', caption: 'Arena select with its preview' },
    ],
    look: 'screen',
  },
  {
    upTo: 'b6c2bfe',
    title: 'Our code inside the game',
    tagline: 'The rebuilt menu code, running inside the original, frame for frame.',
    story: 'The last of the menus\' second code block is now rebuilt, and the project\'s tools got a ' +
           'round of speed-ups: checks that took two hours now take minutes. Then came a new test. ' +
           'The original game runs from power-on in the project\'s emulator, but every routine already ' +
           'rebuilt is handed over to our own version as the game reaches it, working on the game\'s ' +
           'own memory. Through the legal notice, the logos and the opening\'s tunnel of names, ' +
           'thousands of those calls a minute give pictures identical to the original\'s, pixel for pixel.',
    inGame: 'These frames are drawn by the original game with our rebuilt menu routines doing their part ' +
            'of the work. The first try found a mistake the usual checks could not see: some routines ' +
            'handed on the place of a drawing list instead of where to find it. Fixed, every frame matches.',
    why: 'Each routine was already checked on its own. Running them together inside the real game ' +
         'checks how they fit together, which is what the finished engine will need.',
    media: [
      { file: 'intro_native.webp', caption: 'The opening\'s tunnel of names, drawn with our native routines' },
      { file: 'intro_side_by_side.png', caption: 'The original code and ours: the same picture' },
    ],
    look: 'screen',
  },
  {
    upTo: 'b42f891',
    title: 'Through the menus',
    tagline: 'From the title screen to Superstar Select, with our code doing the menu work.',
    story: 'Pressing on through the game with the rebuilt routines in place found three more mistakes ' +
           'the usual checks could not see: the menu code kept talking to the title screen\'s code after ' +
           'the game had swapped in the next screen\'s, and some routines were handed fewer details than ' +
           'they need, which made START skip the Rumble Pak notice. A new tool reads the original code to ' +
           'find every place where that could happen, and the checks now compare those details too. ' +
           'The test can also start from a saved moment instead of switching the console on each time, ' +
           'so a new screen takes seconds to reach.',
    inGame: 'The title, the Rumble Pak notice, the main menu, Exhibition, the player, arena and rules ' +
            'screens and Superstar Select, all drawn with our rebuilt menu routines and identical to ' +
            'the original, pixel for pixel.',
    why: 'Every screen is a new mix of routines working together; each one checked this way is one ' +
         'the finished engine can be trusted to show the same.',
    media: [
      { file: 'menus_native.webp', caption: 'Title to Superstar Select, our menu routines at work' },
      { file: 'superstar_select_native.png', caption: 'Superstar Select, matching the original exactly' },
    ],
    look: 'screen',
  },
  {
    upTo: 'c53c995',
    title: 'The music player',
    tagline: 'No Mercy\'s own music and sound player, rebuilt and checked piece by piece.',
    story: 'The game plays its music from small scores: each voice reads notes, lengths and some forty ' +
           'kinds of instructions (loops, tempo, vibrato, pan sweeps, envelopes, drum maps). Every one of ' +
           'those instructions, the reader that steps through a score, and the player\'s frame that runs ' +
           'all the voices are now rebuilt and compared with the original on thousands of made-up scores. ' +
           'One routine turned out never to be used by the game at all, and was left out.',
    inGame: 'Everything that decides which note sounds when, how loud, where in the stereo field and at ' +
            'what pitch now runs on rebuilt code. What turns those decisions into actual sound (the ' +
            'console\'s audio library) will be replaced by the new engine\'s own mixer.',
    why: 'Music and sound effects will play exactly as they did, note for note, while the part that ' +
         'makes the sound can be new and free of the console\'s limits.',
    look: 'arena',
  },
  {
    upTo: 'd5893bd',
    title: 'Building the arena',
    tagline: 'The game\'s core code that sets the stage: saves, sound start-up, scenery, ring, ropes and lights.',
    story: 'Below the match and the menus sits a layer of shared code the whole game leans on. Its ' +
           'pieces are now rebuilt and checked against the original: writing a save to the cartridge, ' +
           'starting the sound system and loading sound banks, setting up an arena\'s scenery and ' +
           'swapping it when the venue changes, rebuilding the ring for a venue, hanging the three ' +
           'ropes on each side, lighting the models, and keeping the pieces attached to a wrestler ' +
           'in place as they move. What is left of this layer is mostly the console\'s own start-up ' +
           'and threading, which the new engine does its own way.',
    inGame: 'When a match loads, the arena around the ring, the ring itself, its ropes and the light ' +
            'falling on everything are now set up by rebuilt code, exactly as the original does it.',
    why: 'This is the stage every match is played on. With it rebuilt, both games\' arenas can be ' +
         'loaded and mixed by the new engine instead of the console.',
    look: 'arena',
  },
  {
    upTo: '7f7f6c7d',
    title: 'The create-a-wrestler editor',
    tagline: 'All of No Mercy\'s editor code, from the slot screen to the last menu, rebuilt and checked.',
    story: 'The editor is the biggest single block of No Mercy: over three hundred routines for ' +
           'picking a slot, building a wrestler\'s looks part by part, choosing moves and taunts, ' +
           'setting stats and profiles, shopping in the SD Mall and saving to the memory pak. Every ' +
           'one of them is now rebuilt and checked against the original, down to the frame driver ' +
           'that runs the editor screen by screen and the slot screen where wrestlers are edited, ' +
           'copied, swapped, deleted and saved.',
    inGame: 'Opening Create-A-Wrestler, moving through its menus, previewing a wrestler on the ' +
            'stage and saving the result now all run through rebuilt code.',
    why: 'Wrestlers made in the editor are a big part of why people still play No Mercy. With ' +
         'the whole editor rebuilt, it can later open up beyond the console\'s limits: more slots, ' +
         'more parts, and both games\' pieces in one editor.',
    look: 'screen',
  },
  {
    upTo: 'b30ddda5',
    title: 'A match on a modern PC',
    tagline: 'No Mercy boots as a native program and plays a match, step for step the same as the original.',
    story: 'The rebuilt code now runs as its own program on a PC, with its own window, controls and ' +
           'renderer. It boots through the intro, the menus and Superstar select, plays the ' +
           'entrance and then a full player-against-computer match. At every step its memory is ' +
           'compared with the original game running the same inputs, and it stays identical ' +
           'byte for byte. Getting into the ring turned up a handful of places where the original ' +
           'quietly reads leftovers from earlier work (old values on its stack and in its maths ' +
           'unit); the native code now leaves the same leftovers, so the game makes exactly the ' +
           'same choices. Ten thousand frames of game logic run in under a second.',
    inGame: 'Boot, menus, Superstar select, entrances and a match in the arena: all running ' +
            'natively, with only a small part of the match code still interpreted.',
    why: 'This is the first time the rebuilt engine carries a whole match on its own. From here ' +
         'the remaining original code shrinks step by step until no console code is left.',
    look: 'screen',
    media: [
      { file: 'native-match.png', caption: 'A match running natively, memory identical to the original' },
      { file: 'native-match-ramp.png', caption: 'Ringside: the arena drawn by the native renderer' },
      { file: 'native-entrance.png', caption: 'The entrance, reached through the native menus' },
    ],
  },
  {
    upTo: '632aeeee',
    title: 'Sound, saves and no console left running',
    tagline: 'The last emulated instruction is gone; sound, saves and the Controller Pak work natively.',
    story: 'The native program no longer runs any console code through an emulator: every ' +
           'routine is either rebuilt by hand or translated to C ahead of time, and the demo, the ' +
           'menus and a match still leave memory byte-for-byte the same as the original. Sound ' +
           'came next: the game\'s own audio program for the console\'s sound chip is translated to ' +
           'C when the engine is built, checked against a reference chip model (no byte differs), ' +
           'and played through the PC\'s speakers. Saves now go to a file in the same shape as ' +
           'the cartridge\'s save chip, and the Controller Pak works through a model of the ' +
           'console\'s controller bus. Finally the game logic that the match, the menus and the ' +
           'demo still borrowed from the translated code was swapped for checked rebuilt ' +
           'routines: names, themes, weights, movesets, rope bounces, rumble and the crowd.',
    inGame: 'A match with crowd noise and entrance music, rumble, ropes that bounce, and a save ' +
            'file that keeps the game\'s progress between runs.',
    why: 'What is left on the old path is drawing: building and posing the models and turning them ' +
         'into pictures. That is the next step, together with the new renderer for modern graphics cards.',
    look: 'screen',
  },
  {
    upTo: '124e1988',
    title: 'Phase 2 begins: every game routine rebuilt',
    tagline: 'Phase 1 is done. No game routine runs from translated console code any more.',
    story: 'The last of the game\'s own routines that still ran as machine-translated console code ' +
           'were rebuilt by hand and checked one by one against the original: how a wrestler\'s ' +
           'model is put together from an appearance record (colours, body type, head and face, ' +
           'costume parts, title belt), the model\'s textures and recolours, and the small sound ' +
           'helpers behind menu clicks and effects. The demo, the menus and a match still leave ' +
           'memory byte-for-byte the same as the original, and the full test run shows no new ' +
           'differences. What still comes from the console is only its system library: the sound ' +
           'mixer and a few system calls, all answered by the engine itself.',
    inGame: 'The whole game - demo, menus, entrances and matches - runs on rebuilt code.',
    why: 'Phase 2 starts now: running without the original game\'s files and without imitating the ' +
         'console\'s memory, so the engine can grow past the old limits.',
    look: 'screen',
  },
  {
    upTo: '1b87cb85',
    title: 'The sound engine rebuilt',
    tagline: 'The console\'s own sound library now runs as rebuilt code too.',
    story: 'The last big piece of console code the game leaned on was its sound library: the part ' +
           'that turns music and sound effects into the list of mixing jobs for the sound chip. ' +
           'All of it was rebuilt and checked against the original routine by routine: starting and ' +
           'stopping voices, volume and pan fades, pitch, decoding compressed samples, looping, the ' +
           'reverb with its delay lines and filters, and the cache that streams samples from the ' +
           'cartridge. Alongside it came the match\'s sound side: the sounds and camera cues tied to ' +
           'each move\'s frames, crowd reactions and cheers, and the volume that falls off with the ' +
           'camera\'s distance. A 20,000-frame demo now gives byte-for-byte the same sound file ' +
           '(38 MB) and the same memory as before, and so do the menus and a match. Along the way ' +
           'two subtle mistakes were caught that the routine-by-routine checks alone had missed.',
    inGame: 'Music, sound effects, crowd and reverb all come from rebuilt code. Translated console ' +
            'code now runs only a few hundred times in a whole match, down from over 23,000.',
    why: 'With sound rebuilt, the engine can later get its own mixer: better quality sound, more ' +
         'voices and new music, without the old chip\'s limits.',
    look: 'screen',
  },
  {
    upTo: 'a4910b74',
    title: 'No console code left',
    tagline: 'Every routine the game runs is now rebuilt code, and created wrestlers are saved again.',
    story: 'The Controller Pak, where the game keeps created wrestlers, was the last big system still ' +
           'running as translated console code. Its whole file system was rebuilt and checked routine by ' +
           'routine: finding, creating, reading, writing and deleting notes, repairing a damaged pak, ' +
           'and the Transfer Pak calls. A blank pak is now formatted the way the console does it, so ' +
           'saving created wrestlers works again, and each one is also written as its own readable ' +
           'looks and moveset file. The last translated routine, a small menu-start step that reads ' +
           'two values its caller never set, was rebuilt with those values handed over exactly as the ' +
           'original leaves them. The engine is now built without any translated console code at all, ' +
           'including the sound chip\'s program: the demo, the menus, a match and a pak save run ' +
           'entirely on rebuilt code and still give byte-for-byte the same memory and sound.',
    inGame: 'Nothing from the console runs any more: every routine is rebuilt, and created wrestlers ' +
            'save and load from the Controller Pak and their own files.',
    why: 'The next step lifts the console\'s limits: the engine now has eight times the console\'s ' +
         'memory, with room for more wrestlers, moves, music and arenas than the original allowed.',
    look: 'screen',
  },
  {
    upTo: '4cf1cc1f',
    title: 'More wrestlers than the cartridge could hold',
    tagline: 'New wrestlers can be added from a folder, past the original 84 built-in and 18 created ones.',
    story: 'The cartridge fixes its roster at 84 built-in wrestlers plus 18 created ones. Those sizes, and the ' +
           'tables behind them, are now settings in one place instead of numbers spread through the code, and the ' +
           'engine gives the game eight times the console\'s memory to grow into. With the original settings ' +
           'everything still plays byte-for-byte like before. Each new wrestler is a folder with a short text ' +
           'file: a built-in wrestler to start from, names, and the group to show up in on Superstar Select. A ' +
           'saved created wrestler\'s looks and moveset can be dropped in too, so a created wrestler can become a ' +
           'permanent roster member. New groups appear after the game\'s twelve, and new wrestlers can be picked ' +
           'and taken into a match like anyone else. Along the way, 40 more of the game\'s smaller routines were ' +
           'rebuilt, and a new check caught two places where rebuilt code passed too few values to another routine.',
    inGame: 'Superstar Select lists the added wrestlers in their own groups; picked, they walk out with their own ' +
            'names and fight like anyone on the roster.',
    why: 'This is the first of the limits to go. Theme songs, arenas, moves, match types and stories come next, ' +
         'each made to load from folders the same way.',
    look: 'screen',
    media: [
      { file: 'added-wrestlers.png', caption: 'Two added wrestlers in a new NEWCOMERS group' },
      { file: 'added-akitest.png', caption: 'A created wrestler made a permanent roster member from its saved files' },
      { file: 'added-entrance.png', caption: 'An added wrestler\'s entrance card' },
    ],
  },
  {
    upTo: '6c7b1f1e',
    title: 'Your own music',
    tagline: 'Theme songs can be added from a folder, in WAV, MP3, OGG or FLAC.',
    story: 'The cartridge holds a fixed set of theme songs, all in the console\'s own sound format. Now any song ' +
           'dropped into the music folder joins them: WAV, MP3, OGG and FLAC files are read by the engine itself, ' +
           'and there is no cap on how many. An added wrestler can name its theme in its text file, and the ' +
           'Smackdown Mall\'s superstar options list the new songs next to the originals, so any wrestler, ' +
           'created ones included, can walk out to them. Edits made to added wrestlers are now saved with the ' +
           'game, each in its own folder under the wrestler\'s name.',
    inGame: 'The Music list in the superstar options shows the added songs after the original ones; pick one ' +
            'and that wrestler enters to it.',
    why: 'Theme songs were the second limit to go. Arenas are next, then moves, match types and stories.',
    look: 'screen',
    media: [
      { file: 'own-music.png', caption: 'Added songs (ZZ EXTRA, T) in the superstar options Music list' },
    ],
  },
  {
    upTo: '66b8e21e',
    title: 'Your own arenas',
    tagline: 'New arenas can be added from a folder, with their own look, ropes and music.',
    story: 'Arenas were the third limit to go. An added arena is a folder of pictures with a short text file: ' +
           'its name, its rope colours, the songs that can play there, and the textures for the ring, the ' +
           'turnbuckle pads, the posts and the barricades. The arena list now scrolls past the screen, and ' +
           'the names are drawn in the game\'s own menu lettering, which was redrawn and cleaned up for every ' +
           'letter, digit and sign so any name looks right.',
    inGame: 'Added arenas show up in the arena list next to the original ones; pick one and the match is ' +
            'played in it, with its ring and ropes.',
    why: 'Arenas were the third limit to go; moves, match types and stories came next.',
    look: 'arena',
  },
  {
    upTo: '556dd823',
    title: 'Added content works everywhere',
    tagline: 'Added wrestlers and moves now work in every mode, and Create a Superstar has more pages.',
    story: 'Added wrestlers are no longer just for a plain exhibition: random picks, the Royal Rumble, ' +
           'Survival and the computer\'s own picks all use them, including wrestlers who join a Rumble late. ' +
           'Create a Superstar gains extra Edit Work pages past the original 18 slots, filled from spare added ' +
           'wrestlers, and renaming a created wrestler in the game updates its text file. Added wrestlers can ' +
           'have their own face pictures, and the number of portraits grew from 28 to 896. New moves can be ' +
           'added from files too, with no cap on how many.',
    inGame: 'Pick added wrestlers in any mode, give them added moves, and see their own faces in the editor.',
    why: 'A new feature only counts if it works everywhere the original content does.',
    look: 'screen',
  },
  {
    upTo: '7186a9dc',
    title: 'Your own stories',
    tagline: 'Write a story in a text file and play it from Single Play, with the game\'s own cutscenes.',
    story: 'Single Play now has a Custom Stories menu. A story is a text file with chapters. Each chapter ' +
           'names its match by type (one on one, tag, triple threat, handicap, cage, ladder, guest referee, ' +
           'four way, iron man or Royal Rumble), the opponents, the partner and the referee, and an arena, ' +
           'added arenas included. A Royal Rumble can set exact entry numbers, such as a surprise wrestler ' +
           'at number 30. Between matches the game\'s own cutscenes play, with your own lines and your own ' +
           'cast. Run-ins can happen at a set time, and in-match promos stop the match: the camera swings to ' +
           'the speaker, who talks into the game\'s own microphone in a speech bubble, then drops it, and the ' +
           'camera follows them to the ring.',
    inGame: 'Single Play > Custom Stories lists the stories in the stories folder; pick one and play its ' +
            'chapters in order.',
    why: 'Stories were the fourth limit to go. Championships, match types and bigger matches are left.',
    look: 'screen',
    media: [
      { file: 'custom-stories-menu.png', caption: 'The Custom Stories list in Single Play' },
      { file: 'custom-story-line.png', caption: 'A cutscene line from a custom story' },
    ],
  },
  {
    upTo: '0f0f73c8',
    title: 'Every routine ported',
    tagline: 'The original game\'s code no longer runs at all: every routine is accounted for.',
    story: 'All 3,493 of No Mercy\'s routines are now accounted for. Each one is either rewritten by hand in ' +
           'C and tested against the original running in an emulator, routine by routine; or answered by the ' +
           'engine\'s own runtime (the console\'s operating-system pieces: threads, cartridge reads, ' +
           'messages); or proven never to run, with the reason written down. A profiled run of 8,000 frames ' +
           '(title screens, menus, a full match, music and sound) executed zero instructions of the original ' +
           'game\'s code, and the automatic translation fallback is now empty. The last stretch ported about ' +
           '30 main-code routines and 11 from the overlays, such as the check that a wrestler\'s parts are ' +
           'ready and the pick of the entrance theme. Every gap the mutation tests found was closed, and the ' +
           'test suite got about five times faster.',
    inGame: 'Nothing looks different: that is the point. The match on screen runs entirely on new code.',
    why: 'This is the end of the porting phase. From here the game is ours to change.',
    look: 'screen',
    media: [
      { file: 'zero-original-code-match.png', caption: 'A match running with none of the original game\'s code' },
    ],
  },
  {
    upTo: null,
    title: 'The road ahead',
    tagline: 'Where the journey stands today.',
    story: 'No Mercy is fully ported: every routine is rebuilt in new code, answered by the engine\'s own ' +
           'runtime, or proven never to run, and the game runs without any of its original code. ' +
           AKI_NM_DONE.funcs + ' of its functions, and ' + AKI_NM_DONE.code + ' of its code, are also checked ' +
           'routine by routine against the original by the tests; Virtual Pro Wrestling 2 is further behind. ' +
           'On the ring, each small square is one function; the raised, bright ones are the tested ones. ' +
           'Click one to see what it does.',
    inGame: 'Next: the game running without the cartridge\'s data in memory, saves of its own, and the last ' +
            'of the console\'s limits (stories, championships, match types, bigger matches); then ' +
            'enhancements such as widescreen, higher frame rates and better sound; then Virtual Pro ' +
            'Wrestling 2 on the same engine.',
    why: 'The finish line is one new game for a modern computer: the wrestlers, arenas, editor ' +
         'parts and systems of both games together, each running through the newest version of ' +
         'every system, free of the old console\'s limits.',
    look: 'arena',
  },
];
