// Line Apartment. The dining table faces the stair, with a clear aisle
// between the end chair and the sliding glass screen.
function veldLine(box) {
    const ink=0x202126, oak=0xb88b63, white=0xfaf8f5, wool=0xaba9a6;
    box(-4.8,-.19,-5,10.4,.19,9.6,0xc9a98c,2);
    for(let i=0;i<38;i++)box(-4.8,.001,-4.96+i*.25,10.4,.002,.006,0xa58a71);
    box(-4.8,0,-5,10.4,3.2,.12,white);
    // Joinery, stone worktop and open end shelves.
    box(-.5,0,-4.88,2.52,.88,.65,oak,1);
    box(-.52,.88,-4.89,2.56,.055,.7,white);
    for(let i=0;i<5;i++)box(-.49+i*.5,1.52,-4.87,.49,.89,.44,i<3?white:oak,1);
    box(.48,.94,-4.66,.61,.018,.34,ink);
    box(.76,.94,-4.7,.029,.31,.03,ink);
    box(.76,1.23,-4.7,.029,.03,.21,ink);
    box(.95,.01,-3.69,1.01,.88,1.94,oak,1);
    box(.9,.89,-3.74,1.11,.048,2.29,white);
    box(.98,.08,-1.75,.95,.77,.02,0x443329);
    for(let i=0;i<=5;i++)box(.95+i*.196,.05,-1.74,.03,i===0||i===5?.84:.46,.27,oak);
    for(const y of [.05,.2,.35,.5])box(.95,y,-1.74,1.01,.026,.27,oak);
    for(const z of [-3.34,-2.62,-1.9]){
        box(1.46,2.01,z,.015,1.19,.015,ink);
        box(1.355,1.83,z-.105,.22,.21,.22,ink);
    }
    // Lounge beyond the oak screen.
    box(2,0,-4.85,3.6,3.2,.1,0x77533d,2);
    box(2.04,0,-4.64,.12,3.2,3.98,white);
    box(2.25,.01,-4.18,3.28,.03,3.2,0xc6beb1);
    box(2.39,.06,-4.65,2.8,.43,.48,ink);
    box(3.43,.5,-4.43,.93,1.18,.06,0x42566c);
    box(3.68,.64,-4.36,.46,.91,.025,0x8296a0);
    box(3.26,.09,-2.31,2.24,.38,1.13,white);
    box(3.26,.47,-1.45,2.24,.42,.27,white);
    box(3.26,.47,-2.31,.27,.39,.86,white);
    box(2,0,-.8,1.49,3.17,.13,0x543a2a);
    for(let i=0;i<20;i++)box(2+i*.075,0,-.67,.057,3.17,.08,oak,1);
    for(const z of [-.6,1.32,3.3,4.52])box(2,0,z,.045,3.19,.044,ink);
    for(const y of [.012,3.13])box(2,y,-.61,.055,.05,5.21,ink);
    // Large-format grey panels behind the oak treads.
    box(-4.77,0,-1.66,4.94,3.95,.51,0x69696a);
    for(let i=0;i<10;i++){
        const split=i%2?.98:1.55;
        for(const [y,h] of [[0,split],[split,1.64],[split+1.64,2.3-split]])
            box(-4.77+i*.494,y,-1.15,.486,h-.009,.035,i%3?0xbab9b8:0xb4b3b2);
    }
    for(let i=0;i<16;i++){
        const x=-.09-i*.29, y=.19+i*.193;
        box(x-.29,y,-1.1,.29,.047,.89,0xbd986f);
        box(x-.29,y-.104,-.26,.29,.13,.06,ink);
        if(i%3===0)box(x-.15,y,-.2,.014,.85,.014,ink);
    }
    // Black dining table, upholstered seats and ceiling track.
    for(const x of [-2.94,.39])for(const z of [1.12,1.88])box(x,0,z,.078,.75,.078,ink);
    box(-3.15,.75,1,3.84,.074,1.08,ink);
    for(const [x,z,side] of [[-2.6,.64,-1],[-1.42,.64,-1],[-.24,.64,-1],
        [-2.6,2.43,1],[-1.42,2.43,1],[-.24,2.43,1],[.98,1.54,0]]){
        for(const dx of [-.21,.19])for(const dz of [-.21,.19])box(x+dx,0,z+dz,.028,.44,.028,0x646466);
        box(x-.26,.43,z-.26,.52,.085,.52,wool);
        if(side)box(x-.26,.51,z+side*.225-.032,.52,.31,.064,wool);
        else box(x+.21,.51,z-.26,.062,.31,.52,wool);
    }
    box(-3.65,3.12,1.44,3.19,.04,.05,ink);
    for(const x of [-3.31,-2.12,-.78])box(x,2.99,1.44,.085,.13,.09,ink);
}

// Courtyard House. The upper gallery runs along X, the kitchen along Z.
// The route enters the deck between the corner post and the dining table.
function veldCourt(box) {
    const iron=0x20232b, oak=0xa8653a, pale=0xffedd2, render=0xc6cad5, glow=0xffdfad;
    // Stair hall and the two-storey wing.
    box(-8,-.25,-5,15,.25,5,0xe2cbae);
    box(-8,0,-5,15,3.35,.17,pale);
    box(-8,0,-5,.18,3.35,5,render);
    for(let i=0;i<15;i++) box(-.8+i*.19,i*.214,-3.6,.21,.21,1.12,0xd6ac78);
    for(const x of [-1.4,.15,1.7,3.25])box(x,0,-.07,.065,3.35,.09,iron);
    box(-8,0,-4.95,6.6,3.35,4.99,0x513b36,4);
    box(-7.12,0,.05,1.26,2.52,.1,iron);
    box(-7,.11,.16,1.02,2.31,.025,glow);
    box(-5.1,1.15,.05,3.45,.98,.11,iron);
    box(-5,1.25,.17,3.25,.78,.024,0xffbc69);
    box(-3.52,1.25,.2,.04,.78,.02,iron);
    box(-8,3.31,-5,15,.12,5.08,iron);
    box(-5.38,3.43,-4.7,9.98,3.6,4.86,render);
    box(-5.4,3.34,.16,10,.39,.86,iron);
    box(-5.4,6.62,.16,10,.43,.86,iron);
    box(-5.4,3.72,.16,.47,2.9,.86,iron);
    box(4.23,3.72,.16,.37,2.9,.86,iron);
    box(-4.93,3.72,.17,9.16,2.9,.08,glow);
    for(let i=0;i<16;i++){
        const x=-4.93+i*.57;
        box(x,3.72,.25,.082,2.9,.69,iron);
        box(x+.13,6.58,.53,.23,.04,.19,0xffedb5);
    }
    box(-5.41,5.24,-3.72,.04,.58,2.64,iron);
    box(-5.42,5.32,-3.6,.01,.42,2.4,glow);
    // Kitchen with open sliding panels and a timber-lined end wall.
    box(1,-.28,0,6,.28,7.4,0x574039,4);
    box(1,.001,0,6,.03,7.4,0xe4c6a2,2);
    box(6.88,0,-5,.14,3.39,12.4,pale);
    box(4.44,0,7.22,2.58,3.38,.18,render);
    box(4.67,.42,7.41,2.07,2.6,.04,iron);
    box(4.78,.53,7.46,1.85,2.38,.02,glow);
    box(5.68,.52,7.49,.07,2.4,.02,iron);
    box(4.41,0,5.92,.17,3.27,1.44,oak,4);
    for(const z of [3.1,5.56,5.7,5.84])box(4.4,0,z,.075,3.3,.055,iron);
    box(6.18,.03,-3,.68,.91,7,oak,4);
    box(6.1,.94,-3,.79,.09,7.04,pale);
    box(6.45,1.94,-3,.44,1.3,7,0xe3cbaa);
    box(6.23,1.04,-.94,.56,.02,1.18,iron);
    for(let i=0;i<10;i++){
        const z=-2.98+i*.7;
        box(6.16,.06,z,.03,.86,.021,0x684031);
        box(6.43,1.94,z,.025,1.3,.018,0xa28465);
    }
    box(4.02,0,-4.83,2.77,3.32,.68,oak,4);
    for(const y of [.46,1.24]){
        box(4.28,y,-4.13,1.04,.74,.05,iron);
        box(4.37,y+.08,-4.07,.86,.43,.01,0x423e3d);
        box(4.36,y+.55,-4.06,.88,.036,.055,render);
    }
    box(5.14,.04,-3.39,1,.91,2.42,0xbd986e);
    box(5.05,.95,-3.46,1.13,.09,2.56,pale);
    box(5.31,1.04,-2.62,.65,.025,.78,0x605752);
    box(5.28,1.05,-2.25,.04,.4,.04,iron);
    box(5.28,1.42,-2.25,.29,.04,.04,iron);
    for(const z of [-3,-1.68]){
        box(4.68,.04,z,.36,.04,.36,iron);
        box(4.83,.08,z+.15,.06,.57,.06,iron);
        box(4.62,.65,z-.06,.48,.08,.48,oak);
    }
    // Outdoor table and six chairs.
    for(const x of [1.69,3.34])for(const z of [3.36,4.3,5.24]){
        for(const a of [x,x+.46])for(const b of [z,z+.45])box(a,.03,b,.036,.49,.036,iron);
        box(x,.49,z,.5,.065,.49,0x9b866f);
        box(x+(x<2?0:.45),.55,z,.05,.46,.49,0x705e50);
    }
    for(const x of [2.28,3.16])for(const z of [3.29,5.62])box(x,.03,z,.06,.75,.06,iron);
    box(2.15,.78,3.14,1.2,.085,2.66,0xe9cc9d);
    box(3.21,.04,6.45,1.1,1,.74,iron);
    box(3.19,1.04,6.41,1.14,.2,.78,0x64666c);
    for(const z of [.06,2.84,7.26])box(1.02,.03,z,.094,3.21,.094,iron);
    for(const z of [2.86,4.3,5.74,7.26])box(1.04,0,z,.036,1,.036,iron);
    box(1.04,.99,2.86,.042,.042,4.46,iron);
    box(1,3.23,0,6.04,.48,7.46,0x393136,4);
    box(1.05,3.18,.05,5.89,.05,7.33,0xffe6bc);
    for(const z of [1,3.4,6.6])for(const x of [1.44,3.88,5.6])box(x,3.14,z,.14,.04,.14,0xffffee);
    for(const z of [1.32,4.75])box(2.07,3.165,z,1.28,.016,1.06,0xc0c7dc);
    box(2.74,2.89,3.84,.05,.3,.05,iron);
    box(2.04,2.87,3.78,1.46,.04,.14,iron);
    box(2.7,2.87,3.12,.14,.04,1.46,iron);
    box(.48,-.23,.52,.52,.12,1.98,0xb5815f);
}

// Dune's street elevation. Both views share the same openings and setbacks.
// The garden is at negative Z. Leave a clear route through the recessed entry.
function veldDune(box, model) {
    const white=0xf4f3ef, steel=0x535f70, frame=0x202530, cedar=0xa45b3e;
    function windowBay(x,y,z,w,h,n,solid) {
        box(x,y,z,w,.075,.14,frame);
        box(x,y+h-.075,z,w,.075,.14,frame);
        if(model || solid) box(x,y+.07,z+.01,w,h-.14,.035,0x40536b);
        box(x,y+h*.78,z+.05,w,h*.19,.025,solid?0x9caabd:0xb8b8ae);
        for(let i=0;i<=n;i++)box(x+(w-.065)*i/n,y,z+.08,.065,h,.075,frame);
    }
    // Sheltered terrace, upper floor projecting 1.65 m past the glazing.
    box(-5.55,-.25,-7.8,11.1,.24,10.3,0xcecbc2);
    box(-5.55,3.38,-7.65,11.9,3.1,9.95,white);
    box(-5.58,6.48,-7.68,11.96,.07,10.01,frame);
    if(model) box(-5.55,0,-6,11.9,3.38,8.3,white);
    else {
        for(const x of [-5.55,5.4])box(x,0,-6,.16,3.38,8.3,white);
        box(5.56,0,-6,.79,3.38,8.3,white);
        box(-5.5,0,-6,11,.015,8.35,0xdac6b1,2);
        box(-5.5,3.32,-7.6,11,.06,9.9,0xc8916d,2);
        for(let i=0;i<=8;i++)box(-5.5+i*1.37,0,-6,.065,3.38,.1,frame);
    }
    windowBay(-5.24,4.02,2.3,4.44,1.48,4,true);
    box(4.31,0,2.3,2.04,6.48,.57,white);
    windowBay(4.34,3.86,2.87,1.87,2.12,2,true);
    windowBay(4.34,.16,2.87,1.87,3,2,true);
    box(-5.55,0,2.3,4.8,3.38,1.46,white);
    box(-5.55,3.38,2.3,4.8,.07,1.48,steel);
    box(-5.32,-.23,3.76,3.68,2.91,.055,frame);
    box(-1.27,2.01,3.77,.27,.39,.09,steel);
    box(-1.22,2.07,3.86,.17,.27,.01,0xffe6bc);
    // Horizontal timber battens wrap around the corner of the bedroom screen.
    box(-.75,3.35,2.31,5.06,3.82,.79,cedar,3);
    box(3.55,-.22,2.31,.76,3.57,.79,cedar,3);
    if(model) {
        for(let i=0;i<32;i++)box(-.75,3.39+i*.117,3.1,5.06,.018,.012,0xcd8862);
        for(let i=0;i<30;i++)box(3.55,-.18+i*.117,3.1,.76,.018,.012,0xcd8862);
    }
    box(.63,0,2.3,.28,3.35,.38,white);
    box(.89,2.86,2.3,2.66,.49,.38,white);
    windowBay(.9,0,2.58,2.65,2.87,3,false);
    if(model) {
        box(-.75,0,2.31,1.38,3.1,.08,frame);
        box(.39,.84,2.4,.04,1.28,.05,0xdad7ce);
    } else {
        box(-.74,0,1.02,.08,3.12,1.36,frame);
        box(-.64,.85,1.17,.045,1.28,.045,0xdad7ce);
    }
    box(-.76,-.24,2.34,4.36,.24,1.39,cedar,2);
    for(let i=0;i<3;i++)box(-.76,-.24,3.73+i*.27,1.62,.18-.06*i,.27,cedar,2);
    box(-.86,3.04,2.31,4.55,.14,1.57,0x80472f,2);
    box(-.89,3.12,3.1,4.6,.89,.8,steel);
    for(let i=1;i<6;i++)box(-.89+i*.77,3.12,3.9,.012,.89,.01,0x8892a0);
    box(3.35,-.24,3.07,.36,3.36,.83,steel);
    box(-5.54,-.24,3.83,3.98,.025,4.78,0x98989a);
    for(let i=0;i<5;i++){
        box(-.78,-.24,4.6+i*.82,1.66,.038,.72,0xd5d4ce);
        for(const x of [-1.17,1.02])box(x,-.24,4.68+i*.82,.23,.31,.25,0x586629);
    }
    for(const [x,z] of [[4.5,4.6],[3.3,7.1]]) {
        box(x,-.24,z,1.22,.47,.86,0x3c444e);
        box(x+.06,.23,z+.06,1.1,.14,.74,0x64752f);
    }
}

// Both renderers use this plan in metres. The cutaway omits the two near
// walls and ceiling. The window and the opening onto the deck face north.
function veldStillRoom(box, cutaway, cushion = box) {
    const wall=0xfffefa, frame=0x232527, linen=0xfffdf7, grey=0x979594;
    const dark=0x424542, oak=0xae865f, metal=0x282829;
    box(-1.9,-.14,-3,3.8,.14,6,0xa7a3a1);
    box(-1.9,0,-3,.10,2.7,6,wall);
    if (!cutaway) {
        box(1.8,0,-3,.1,2.7,6,wall);
        box(-1.9,2.7,-3,3.8,.12,6,wall);
        box(-1.8,0,2.98,3.6,2.7,.1,wall);
        for(let i=0;i<6;i++)box(-1.78+i*.594,0,2.82,.582,2.67,.14,0xe3ded3);
    }
    box(-1.8,2.38,-3,3.6,.32,.13,wall);
    box(-1.8,0,-3,2.62,.06,.12,frame);
    if(cutaway)box(-1.8,.05,-2.99,2.6,2.32,.035,0xacc4bf);
    for(let i=0;i<5;i++)box(-1.8+i*.63,0,-2.94,.09,2.4,.11,frame);
    box(-1.8,2.31,-2.94,2.61,.08,.11,frame);
    for(let i=0;i<9;i++)box(.36+i*.05,.01,-2.8+(i%2)*.045,.056,2.39,.075,i%2?0xa9a7a5:0xd3d0c9);
    box(1.72,0,-3,.08,2.39,.14,frame);
    box(.81,0,-2.85,.055,2.34,.83,wall);
    box(.86,1,-2.19,.07,.042,.14,metal);
    // Two bedside tables with a vase and a low pendant on the garden side.
    function table(z) {
        for(const x of [-1.76,-1.34])for(const a of [z,z+.42])box(x,0,a,.033,.52,.033,metal);
        for(const y of [.22,.5])box(-1.78,y,z-.02,.5,.036,.5,metal);
    }
    table(-1.39);
    box(-1.54,1.08,-1.2,.012,1.62,.012,metal);
    box(-1.58,1.04,-1.24,.09,.13,.09,0xbba68c);
    box(-1.61,.54,-1.23,.16,.18,.16,0x918777);
    for(let i=0;i<5;i++)box(-1.65+i*.05,.7,-1.21,.044,.12+.14*Math.sin(i*.77),.08,0x526047);
    // Upholstered bed, dark back cushions, linen and a grey folded throw.
    box(-1.79,0,-.8,.15,1.23,1.9,grey);
    box(-1.65,.05,-.76,2.08,.32,1.82,0xdfdcd5);
    box(-1.64,.37,-.76,2.07,.2,1.82,linen);
    for(const z of [-.72,.17]){
        cushion(-1.63,.57,z,.21,.53,.83,dark);
        cushion(-1.42,.57,z,.24,.31,.81,linen);
        cushion(-1.19,.57,z+.11,.2,.39,.56,0x96948f);
    }
    box(-.97,.56,-.8,1.44,.125,1.9,linen);
    box(.43,.11,-.8,.047,.55,1.9,linen);
    box(-.96,.68,-.81,.21,.07,1.92,0xfffcf6);
    box(-.65,.685,-.82,.66,.036,1.94,0x979493);
    for(const z of [-.82,1.11])box(-.65,.23,z,.66,.46,.017,0x979493);
    table(1.23);
    box(-1.7,.54,1.34,.32,.03,.22,0xe1d7bc);
    box(-1.6,.57,1.33,.13,.1,.13,0x704733);
    // Charcoal reading chair and pale cushion opposite the foot of the bed.
    for(const x of [1.01,1.54])for(const z of [.86,1.52])box(x,0,z,.055,.34,.055,oak);
    cushion(.91,.29,.8,.79,.18,.83,dark);
    cushion(1.54,.46,.8,.16,.56,.83,dark);
    cushion(1.32,.47,.9,.23,.43,.58,linen);
    for(const z of [.8,1.56])cushion(.95,.47,z,.64,.14,.08,dark);
}

/* Small orthographic studies for the four example projects. Units are metres.
   Faces are ordered back to front for a limited, positive camera azimuth. */
(() => {
    if (!('IntersectionObserver' in window) || !('ResizeObserver' in window)) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const palettes = {
        courtyard: ['#9ca69b','#e2dfcd','#aeb39e'],
        dune: ['#a7bac0','#f4e3c9','#ccb797'],
        line: ['#9c978e','#dfd8cc','#a59d91'],
        still: ['#b2ada0','#f3e5d2','#bcac9a']
    };
    function paint(canvas, name, t) {
        const c = canvas.getContext('2d', {alpha:false});
        const w = canvas.width, h = canvas.height;
        const outside = name === 'courtyard' || name === 'dune';
        const dune = name === 'dune', still = name === 'still';
        const angle = (dune || still ? .65 - .28*t : .28 + .32*t);
        const co = Math.cos(angle), si = Math.sin(angle);
        const tilt = (outside ? .39 : .48) - .07*t;
        const scale = Math.min(w/(dune ? 19.8 : outside ? 21.5 : 12.6), h/(dune ? 13.5 : outside ? 14 : 9.7)) * (.93 + .07*t);
        const point = (x,y,z) => [w/2 + scale*(x*co-z*si),
            h*(outside ? .65 : .655) + scale*((x*si+z*co)*Math.sin(tilt)-y*Math.cos(tilt))];
        function gradient(y, end, a,b) {
            const g=c.createLinearGradient(0,y,0,end);
            g.addColorStop(0,a); g.addColorStop(1,b); return g;
        }
        const [sky,haze,ground]=palettes[name];
        const bg=gradient(0,h,sky,ground); bg.addColorStop(.52,haze);
        c.fillStyle=bg; c.fillRect(0,0,w,h);
        function face(color,...points) {
            c.beginPath();
            points.forEach(([x,y],i)=>i ? c.lineTo(x,y) : c.moveTo(x,y));
            c.closePath(); c.fillStyle=color; c.fill();
        }
        const stone=['#faf4e5','#d8ccba','#978d7e'];
        const oak=['#dbb888','#b07b50','#684635'];
        const coal=['#50534c','#282f2c','#151a19'];
        const linen=['#fffaf0','#e9dfcc','#b7ab96'];
        function box(x,y,z,a,b,d,mat) {
            const X=x+a,Y=y+b,Z=z+d;
            const l=point(x,Y,Z), r=point(X,Y,Z), e=point(X,Y,z);
            face(mat[2],r,e,point(X,y,z),point(X,y,Z));
            face(mat[1],l,r,point(X,y,Z),point(x,y,Z));
            face(mat[0],point(x,Y,z),e,r,l);
        }
        function mat(x,z,a,d,color,y=.012) {
            face(color,point(x,y,z),point(x+a,y,z),point(x+a,y,z+d),point(x,y,z+d));
        }
        function shadow(x,z,rx,rz) {
            const [a,b]=point(x,0,z);
            c.save(); c.translate(a,b); c.scale(rx*scale,rz*scale);
            const g=c.createRadialGradient(0,0,0,0,0,1);
            g.addColorStop(0,'#1c190fa6'); g.addColorStop(1,'#24170200');
            c.fillStyle=g; c.fillRect(-1,-1,2,2); c.restore();
        }
        function glass(x,y,z,width,height,count) {
            const top=point(x,y+height,z)[1], bottom=point(x+width,y,z)[1];
            const pane=gradient(top,bottom,'#192924','#a5aea0');
            box(x,y,z,width,height,.08,[pane,pane,'#202623']);
            for(let i=0;i<count;i++){
                const u=x+i*width/count;
                if(i%3===1) box(u,y,z+.08,width/count,height,.01,
                    [oak[0],gradient(top,bottom,'#503827','#ffdb95'),oak[2]]);
                face('#fff2',point(u,y+height,z+.1),point(u+width/count*.52,y+height,z+.1),
                    point(u+width/count*.18,y,z+.1),point(u,y,z+.1));
            }
            for(let i=0;i<=count;i++) box(x+i*width/count-.03,y,z+.1,.065,height,.09,coal);
        }
        function screen(x,y,z,n,height,step=.16) {
            for(let i=0;i<n;i++) box(x+i*step,y,z,step*.59,height,.19,oak);
        }
        let seed=37;
        function rand(){ seed=seed*16807%2147483647; return seed/2147483647; }
        function tree(x,z,size) {
            shadow(x+.45,z,1.35*size,.29*size);
            box(x,0,z,.11*size,2.4*size,.11*size,oak);
            for(let i=0;i<200;i++){
                const dx=rand()*2-1,dy=rand()*2-1,dz=rand()*2-1;
                if(dx*dx+dy*dy+dz*dz>1)continue;
                const [u,v]=point(x+dx*size,(2.75+dy*1.25)*size,z+dz*size);
                c.fillStyle=['#354339','#506047','#788253','#9c9f61'][Math.max(0,Math.min(3,Math.floor(1.7+dy-dx+rand()*.45)))];
                c.beginPath(); c.arc(u,v,scale*size*(.09+rand()*.21),0,Math.PI*2); c.fill();
            }
        }
        shadow(.4,.6,8,2.85);
        if(dune) {
            box(-6.3,-.55,-8,13.2,.31,16.75,['#899751','#666f44','#525b37']);
            mat(-5.8,2.4,11.9,1.68,'#41462e77',-.234);
            veldDune((x,y,z,w,h,d,color)=>{
                const shade=k=>'#'+[16,8,0].map(shift=>Math.min(255,Math.round(((color>>shift)&255)*k)).toString(16).padStart(2,'0')).join('');
                box(x,y,z,w,h,d,[shade(1.09),shade(.95),shade(.72)]);
            },true);
        } else if(outside){
            box(-8.6,-.54,-5.7,16.4,.3,15,['#617345','#48503a','#343e32']);
            veldCourt((x,y,z,w,h,d,color)=>{
                const shade=k=>'#'+[16,8,0].map(shift=>Math.min(255,Math.round(((color>>shift)&255)*k)).toString(16).padStart(2,'0')).join('');
                box(x,y,z,w,h,d,[shade(1.09),shade(.95),shade(.72)]);
            });
            tree(-2.45,3.2,2.38);
        } else if (still) {
            veldStillRoom((x,y,z,w,h,d,color)=>{
                const shade=k=>'#'+[16,8,0].map(shift=>Math.min(255,Math.round(((color>>shift)&255)*k)).toString(16).padStart(2,'0')).join('');
                box(x*1.52,y*1.52,z*1.52,w*1.52,h*1.52,d*1.52,[shade(1.06),shade(.91),shade(.77)]);
            },true);
        } else {
            veldLine((x,y,z,w,h,d,color)=>{
                const shade=k=>'#'+[16,8,0].map(shift=>Math.min(255,Math.round(((color>>shift)&255)*k)).toString(16).padStart(2,'0')).join('');
                box(x*.84,y*.84,z*.84,w*.84,h*.84,d*.84,[shade(1.06),shade(.94),shade(.71)]);
            });
        }
    }
    const models=new Map();
    const seen=new Set();
    let frame=0, last=0;
    function draw(m) {
        const {canvas,host}=m;
        const ratio=Math.min(devicePixelRatio,1.5,1100/host.clientWidth);
        const width=Math.round(host.clientWidth*ratio),height=Math.round(host.clientHeight*ratio);
        if (!width || !height) return;
        if(canvas.width!==width || canvas.height!==height){
            canvas.width=width; canvas.height=height;
        }
        const progress=(1-Math.cos(Math.PI*m.time/3900))/2;
        paint(canvas,m.name,progress);
        host.classList.add('rendered');
    }
    function tick(now) {
        frame=0;
        if (document.hidden || reduce.matches) return;
        const dt=now-last;
        let running=false;
        for (const m of seen) {
            if(m.time>=3900 || ['tour','overview'].includes(m.host.dataset.mode) || m.host.classList.contains('original')) continue;
            if(dt>=32) {
                m.time=Math.min(3900,m.time+Math.min(dt,80));
                draw(m);
            }
            if(m.time<3900) running=true;
        }
        if(dt>=32) last=now;
        if(running) frame=requestAnimationFrame(tick);
    }
    function wake(){
        if(!frame && seen.size && !document.hidden && !reduce.matches) frame=requestAnimationFrame(tick);
    }
    const observer=new IntersectionObserver(entries=>{
        for(const entry of entries){
            const m=models.get(entry.target);
            if(!entry.isIntersecting) {seen.delete(m);continue;}
            seen.add(m);
            if(reduce.matches) m.time=3900;
            draw(m);
        }
        wake();
    });
    const resize=new ResizeObserver(entries=>{
        for(const entry of entries){
            const m=models.get(entry.target);
            if(seen.has(m)) draw(m);
        }
    });
    for (const img of document.querySelectorAll('.page > img')) {
        const name=new URL(img.src).pathname.split('/').pop().split('.')[0];
        const asset=new URL(img.src);
        if(!Object.hasOwn(palettes,name) || !asset.pathname.endsWith('/'+name+'.webp')
            || asset.pathname.includes('/uploads/')) continue;
        const canvas=document.createElement('canvas');
        if(!canvas.getContext('2d',{alpha:false})) continue;
        const host=document.createElement('div');
        img.replaceWith(host);
        host.append(img);
        host.className='study';
        const toggle=document.createElement('button');
        toggle.type='button';
        toggle.textContent='Show photograph';
        toggle.onclick=()=>{
            const original=host.classList.toggle('original');
            toggle.textContent=original?'Show model':'Show photograph';
            if(!original) wake();
        };
        host.append(toggle);
        host.classList.add('model');
        canvas.setAttribute('role','img');
        canvas.setAttribute('aria-label','Architectural study of '+document.querySelector('h1').textContent.trim());
        host.append(canvas);
        const m={host,canvas,name,time:0};
        models.set(host,m);
        observer.observe(host);
        resize.observe(host);
    }
    document.addEventListener('visibilitychange',wake);
    document.addEventListener('veld-model',wake);
    reduce.addEventListener('change',()=>{
        if(reduce.matches) for(const m of seen){m.time=3900;draw(m);}
    });
    const reveal=new IntersectionObserver(entries=>{
        for(const {target,isIntersecting} of entries) if(isIntersecting){
            reveal.unobserve(target);
            if(!reduce.matches && target.getBoundingClientRect().top>0) {
                target.animate([{opacity:.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],
                    {duration:620,easing:'cubic-bezier(.22,.7,.25,1)'});
            }
        }
    },{threshold:.06});
    document.querySelectorAll('#work .toolbar,.card,#about > *,#services h2,#services details').forEach(el=>reveal.observe(el));
})();
