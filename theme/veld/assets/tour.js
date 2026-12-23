// Veld Studio: a short, guided walk through the four illustrative models.
// One static triangle buffer, in metres. Only the camera moves.
(() => {
    const host = document.querySelector('.study.model');
    if (!host) return;
    const id = host.querySelector('img').src.split('/').pop().split('.')[0];
    const dune = id === 'dune', line = id === 'line', still = id === 'still';
    const court=id==='courtyard', house=dune || court;
    const view = document.createElement('canvas');
    const gl = view.getContext('webgl', {alpha:false, preserveDrawingBuffer:true, antialias:true, powerPreference:'low-power'});
    if (!gl) return; // Keep the original model and photograph switcher.
    const data = [];
    let seed = 59;
    function random() { seed=seed*16807%2147483647; return seed/2147483647; }
    const plaster=0xeee4d1, concrete=0xc6bba9, black=0x343632;
    const timber=0xcfaa7a;
    const green=court?0x506436:dune?0x8b994a:0x788052;
    function tri(a,b,c,color,shade,grain=0) {
        const rgb=[color>>16,(color>>8)&255,color&255].map(n=>n*shade/255);
        for (const p of [a,b,c]) data.push(...p,...rgb,grain);
    }
    function quad(a,b,c,d,color,shade,grain) {
        tri(a,b,c,color,shade,grain);
        tri(a,c,d,color,shade,grain);
    }
    function box(x,y,z,w,h,d,color,grain=0,s=1) {
        const X=x+w, Y=y+h, Z=z+d;
        const a=[x,y,z], b=[X,y,z], c=[X,y,Z], e=[x,y,Z];
        const A=[x,Y,z], B=[X,Y,z], C=[X,Y,Z], E=[x,Y,Z];
        quad(A,B,C,E,color,s*1.08,grain);
        quad(a,b,c,e,color,s*.57,grain);
        quad(a,b,B,A,color,s*.76,grain);
        quad(e,c,C,E,color,s*.94,grain);
        quad(a,e,E,A,color,s*.64,grain);
        quad(b,c,C,B,color,s*.86,grain);
    }
    function globe(x,y,z,w,h,d,color,n=8){
        const point=(i,j)=>{
            const a=i*Math.PI*2/n,b=j*Math.PI/6;
            return [x+w*Math.cos(a)*Math.cos(b), y+h*Math.sin(b),z+d*Math.sin(a)*Math.cos(b)];
        };
        for(let i=0;i<n;i++) for(let j=-3;j<3;j++){
            const light=.84+.08*j+.11*Math.cos(i*2*Math.PI/n)+random()*.065;
            quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),color,light);
        }
    }
    function tree(x,z,h){
        box(x-.09,-.25,z-.09,.18,h*.81,.18,0x645344);
        for(let i=0;i<6;i++) {
            const r=h*(.15+.09*random());
            globe(x+h*(random()-.5)*.37,h*(.56+.31*random()),z+h*(random()-.5)*.4,
                r,r*1.24,r,[0x557054,0x7d884f,0x465f49,0x8c955b][i%4],6);
        }
    }
    function pendant(x,z,drop) {
        box(x,drop,z,.016,3.55-drop,.016,black);
        globe(x,drop,z,.29,.16,.29,black,12);
        globe(x,drop-.12,z,.18,.085,.18,0xffe6a3,10);
    }
    function plant(x,z) {
        box(x-.23,.01,z-.23,.46,.54,.46,0xb38468);
        for(let i=0;i<8;i++){
            const a=i*2.39;
            globe(x+.21*Math.cos(a),.66+random()*.48,z+.21*Math.sin(a),.135,.38,.14,0x617957,5);
        }
    }

    // Leave only the outer shell out of the elevated cutaway.
    let cutawayStart=0;
    if(line){
        box(-4.81,0,4.6,10.43,3.2,.12,0xfffcf8);
        for(const x of [-4.91,5.6])box(x,0,-5,.12,3.96,9.6,0xfffcf8);
        box(-4.8,3.2,-5,10.4,.15,3.34,0xffffff,0,1.53);
        box(-4.8,3.2,-.18,10.4,.15,4.78,0xffffff,0,1.53);
        box(.17,3.2,-1.66,5.43,.15,1.48,0xffffff,0,1.53);
        box(-4.8,3.95,-1.66,5,.12,1.48,0xfefdfa);
        box(3.43,3.18,.54,1.66,.018,1.88,0xffffff,0,1.53);
        cutawayStart=data.length/7;
        veldLine(box);
        // Steel stair stringer and continuous fine handrail.
        for(const [y,h] of [[.02,.16],[1,.023]]){
            const a=[-.09,y,-.19],b=[-4.73,y+3.09,-.19];
            quad(a,b,[b[0],b[1]+h,b[2]],[a[0],a[1]+h,a[2]],0x1d1e22,1);
        }
        globe(-.87,.996,1.52,.144,.21,.144,0x697467,14);
        globe(-.45,.862,1.6,.21,.043,.15,0xfaf9f4,16);
        for(let i=0;i<19;i++){
            const a=i*2.4,x=-.87+Math.sin(a)*.3,z=1.52+Math.cos(a)*.23,y=1.21+random()*.56;
            quad([-.88,1.05,1.51],[-.86,1.05,1.51],[x+.012,y,z],[x,y,z],0x526132,1);
            globe(x,y,z,.063,.151,.065,[0x485927,0x233d27,0x768143,0x613342,0xd4c399][i%5],6);
        }
        for(const z of [-3.34,-2.62,-1.9])globe(1.46,1.89,z,.14,.12,.14,0x262528);
    } else {
        box(-60,-.48,-60,120,.24,120,green,2);
        for(let i=0;i<30;i++){
            const a=i*2.4,r=(court ? 30 : dune ? 24 : 16)+random()*11;
            tree(r*Math.sin(a),r*Math.cos(a),4+random()*6);
        }
    }
    if(still) {
        // Rounded upholstery with a slight lean towards the backrest.
        function cushion(x,y,z,w,h,d,color){
            const soft=v=>Math.sign(v)*Math.pow(Math.abs(v),.52);
            function point(i,j){
                const a=i*Math.PI/8, b=j*Math.PI/8;
                const r=soft(Math.cos(b)), v=soft(Math.sin(b));
                const lean=h>w ? Math.sign(x)*.085*v : 0;
                return [x+w*(.5+.55*r*soft(Math.cos(a)))+lean,
                    y+h*(.5+.52*v),z+d*(.5+.51*r*soft(Math.sin(a)))];
            }
            for(let i=0;i<16;i++)for(let j=-4;j<4;j++){
                const light=.84+.055*j+.09*Math.sin((i+.5)*Math.PI/8);
                quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),color,light);
            }
        }
        veldStillRoom(box,false,cushion);
        for(let i=0;i<18;i++)box(-3.4,-.14,-3.18-i*.185,6.8,.12,.177,0x83796b,2);
        for(let i=0;i<10;i++)tree(-10+i*2.35,-8.5-random()*3,4+random()*3);
        box(-4,-.3,-7,8,.56,.24,0x86836e);
        for(const x of [-3.6,3.4])box(x,-.3,-7,.2,1.08,5.1,green);
    } else if(court) {
        veldCourt(box);
        for(const x of [-9,8.7]){
            box(x,-.25,-8,.14,1.93,24,0x272833);
            for(let i=0;i<5;i++)tree(x*1.48,-7+i*3.1,6+random()*3);
        }
        for(let i=0;i<7;i++)tree(-8+i*2.7,-9,8+random()*3);
        for(let i=0;i<12;i++)box(7.23,-.25,i*.67,.83,.035,.47,0x918e8b);
        for(let i=0;i<4;i++){
            box(8.15,-.25,i*2,.55,.44,1.6,0x624638);
            globe(8.43,.24,i*2+.8,.31,.26,.7,0x4c603c);
        }
        // Tapered, forked trunk, with the crown above the sightline to the gallery.
        function limb(a,b,r,s){
            const rim=(p,r,i)=>[p[0]+r*Math.cos(i*Math.PI/5),p[1],p[2]+r*Math.sin(i*Math.PI/5)];
            for(let i=0;i<10;i++)quad(rim(a,r,i),rim(a,r,i+1),rim(b,s,i+1),rim(b,s,i),
                i%3===0?0x817872:0x958e84,.72+.26*Math.cos(i*.628+1.6),1);
        }
        const fork=[-2.36,3.55,3.21],top=[-1.85,5.94,3.32];
        limb([-2.45,-.28,3.2],fork,.5,.34);
        limb(fork,top,.34,.28);
        limb(fork,[-3.34,6,3.64],.19,.12);
        for(let i=0;i<9;i++){
            const a=i*2.4,r=2.7+random()*2;
            const tip=[-2+r*Math.cos(a),8.6+random()*1.5,3.6+r*Math.sin(a)];
            const joint=[-2+r*.46*Math.cos(a),7.3,3.5+r*.46*Math.sin(a)];
            limb(i===4?[-3.34,6,3.64]:top,joint,.16,.11);
            limb(joint,tip,.11,.045);
            for(let j=0;j<5;j++)globe(tip[0]+random()*2-1,tip[1]+random(),tip[2]+random()*2-1,
                1.65,.78+random()*.5,1.64,[0x34483f,0x405540,0x273c37,0x52654d,0x445848][j],7);
        }
        for(const z of [-2.9,-1.34])pendant(5.5,z,2.13);
        plant(-1.07,-.93);
    } else if(dune) {
            veldDune(box,false);
            for(const x of [-7,7]){
                box(x,-.24,-10,.12,1.56,24,0x35383b);
                tree(x*.75,-10,5);
            }
        box(-2.07,0,-5.99,4.14,3.45,.22,plaster);
        {
            box(-1.5,.26,-5.48,3,.44,.49,black);
            box(-1.17,.71,-5.43,2.34,.74,.1,0x302a25);
            for(let i=0;i<14;i++)box(-1.04+i*.154,.75,-5.32,.132,.04+random()*.16,.04,0xffb255);
        }
        plant(-4.64,-5.04); plant(4.6,.02);
        // Alternate room layouts keep each project recognisable from eye level.
        {
            const textile=0xc9ae87;
            box(-4.84,.01,-4.86,3.94,.04,5,0xa69a83);
            box(-4.65,.12,-4.41,1.39,.38,4.21,textile);
            box(-4.69,.47,-4.42,.34,.64,4.23,textile);
            for(let i=0;i<3;i++) {
                box(-4.35,.49,-4.35+i*1.38,1.13,.19,1.34,textile);
                globe(-4.12,.87,-3.75+i*1.38,.22,.38,.57,i===1?0x9c6a48:textile);
            }
            for(const z of [-3.17,-1.56])box(-2.6,.05,z,.7,.41,.19,black);
            box(-2.86,.46,-3.52,1.24,.099,2.58,timber,2);
            box(-2.38,.56,-2.61,.51,.067,.73,0xeee7d4);
            pendant(-2.35,-2.3,2.25);
        }
        {
            box(4.66,0,-4.75,.73,.92,4.62,timber,1);
            box(4.6,.92,-4.8,.85,.1,4.72,plaster);
            for(let i=0;i<8;i++)box(4.64,0,-4.71+i*.57,.026,.89,.53,timber,1);
        }
        {
        const table=timber;
        for(const x of [1.73,2.94])for(const z of [-3.61,-1.19])box(x,0,z,.095,.85,.095,table);
        box(1.52,.85,-3.95,1.76,.105,3.13,table,2);
        for(const x of [1.02,3.34])for(const z of [-3.59,-2.62,-1.65]){
            for(const X of [x,x+.42])for(const Z of [z,z+.42])box(X,0,Z,.048,.5,.048,black);
            box(x,.49,z,.48,.06,.48,timber);
            box(x+(x<2?0:.42),.55,z,.06,.5,.48,timber);
        }
        for(let i=0;i<3;i++)pendant(2.42,-3.35+i,2.14);
        globe(2.34,1.12,-2.33,.16,.24,.16,plaster);
        }
    }

    const program=gl.createProgram();
    function shader(type,source) {
        const part=gl.createShader(type);
        gl.shaderSource(part,source); gl.compileShader(part);
        if(!gl.getShaderParameter(part,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(part));
        gl.attachShader(program,part);
    }
    shader(gl.VERTEX_SHADER,`
        attribute vec3 pos, color;
        attribute float grain;
        uniform vec3 eye, right, up, forward;
        uniform vec2 lens;
        varying vec3 world, tint;
        varying float material;
        void main(){
            vec3 d=pos-eye;
            float depth=dot(d,forward);
            gl_Position=vec4(dot(d,right)*lens.x,dot(d,up)*lens.y,depth*1.001-0.09,depth);
            world=pos; tint=color; material=grain;
        }`);
    shader(gl.FRAGMENT_SHADER,(still ? "#define STILL_ROOM\n" : line ? "#define LINE_FLAT\n" : court ? "#define COURT\n" : dune ? "#define DUNE\n" : "")+`
        precision highp float;
        varying vec3 world,tint;
        varying float material;
        uniform vec3 eye;
        uniform vec2 resolution;
        void main(){
            vec3 p=world;
            vec3 c=tint;
            if(material>3.5 && p.y<3.7) {
                c*=.64+.36*smoothstep(.02,.15,fract((p.x+p.z)*6.));
            } else if(material>2.5 && material<3.5) {
                float slat=fract(p.y*10.);
                c*=.81+.19*smoothstep(.02,.18,slat)+.18*smoothstep(.81,1.,slat);
            } else if(material>0.5) {
                float u=material<1.5?p.x+p.z:p.z;
                c*=1.+.027*sin(u*88.+sin(p.y*4.+p.x)*2.)+.018*sin(u*212.);
            }
            #ifdef STILL_ROOM
            c*=1.08;
            if(p.z > -3. && p.z < 3. && abs(p.x)<1.9) {
                c*=vec3(1.,1.02,1.045)*(.91+.15*smoothstep(-2.,2.8,-p.z));
                if(p.y<.01){
                    float bed=max(abs(p.z-.15)-.91,abs(p.x+.69)-1.12);
                    c*=.53+.47*smoothstep(-.05,.34,bed);
                    float stripe=smoothstep(.04,.1,abs(fract((p.x-.38*(p.z+3.))/.63)-.5));
                    c+=vec3(.21,.19,.16)*stripe*smoothstep(.35,2.8,-p.z);
                }
            }
            #elif defined(LINE_FLAT)
            c*=vec3(1.,.997,1.01);
            if(p.y<.015){
                vec2 edge=abs(p.xz-vec2(-1.23,1.54))-vec2(1.8,.47);
                c*=.64+.36*smoothstep(0.,.77,length(max(edge,0.)));
                float band=abs(fract((p.z+.64*p.x)/1.94)-.5);
                c+=vec3(.27,.246,.197)*smoothstep(.015,.07,band)*smoothstep(-.4,2.,p.x)*smoothstep(-1.,1.,p.z);
            } else if(p.z < -1.12 && p.x < .17){
                c*=.83+.18*smoothstep(-4.5,.1,p.x);
            }
            #elif defined(COURT)
            float lit=smoothstep(.7,1.3,p.x)*smoothstep(-7.6,-7.2,-p.z);
            if(p.y<-.01){
                float trunk=length(p.xz-vec2(-2.45,3.2));
                c*=.58+.39*smoothstep(.4,2.6,trunk);
                c+=vec3(.17,.115,.045)*exp(-abs(p.x-1.)*1.6)*step(p.z,7.4);
            } else if(p.y<3.32 && p.z<7.4){
                float wash=.09*lit+.08*smoothstep(-.8,.4,-p.z);
                if(p.y<.05){
                    float table=length((p.xz-vec2(2.75,4.5))*vec2(.8,.6));
                    c*=.53+.4*smoothstep(.35,1.45,table);
                }
                c*=vec3(1.,.98,.93)*(1.+wash);
                c+=vec3(.05,.033,.014)*lit;
            } else if(p.y>3.7 && p.z<.3 && p.z>.16){
                c*=.84+.24*smoothstep(3.7,6.6,p.y);
            }
            #else
            float inside=step(abs(p.x),5.48)*step(p.z,2.4)*step(-6.,p.z)*step(p.y,3.44);
            c*=1.-inside*(.10+.11*smoothstep(1.,5.5,abs(p.x)));
            if(p.y<.06){
                float shadow=smoothstep(-6.4,-5.6,p.z)*smoothstep(-6.2,-5.4,p.x)*smoothstep(-5.9,-5.1,-p.x)*smoothstep(-3.6,-2.9,-p.z);
                c*=1.-shadow*.23;
                if(inside>.5){
                    float beam=smoothstep(.03,.11,abs(fract((p.x+.54*p.z)/1.16)-.5));
                    c+=vec3(.21,.17,.105)*beam*smoothstep(-3.,.5,p.z);
                    float rug=length((p.xz-vec2(-2.28,-2.3))*vec2(.93,.55));
                    float dining=length((p.xz-vec2(2.4,-2.36))*vec2(.66,.45));
                    c*=.64+.36*smoothstep(.2,1.3,min(rug,dining));
                }
            }
            #endif
            #ifdef DUNE
            if (p.y < .03 && p.z < -5.95 && abs(p.x)<5.55) c*=.64+.36*smoothstep(7.35,7.85,-p.z);
            if (p.y < .03 && p.z > 3. && p.x > -.85 && p.x < 3.7)
                c*=.62+.38*smoothstep(3.84,4.15,p.z);
            if (eye.z > 2.7 && p.z < 2.6) {
                vec3 ray=eye+(p-eye)*((eye.z-2.6)/(eye.z-p.z));
                if (ray.x>.9 && ray.x<3.55 && ray.y<2.87)
                    c=mix(c*.58,vec3(.18,.22,.28),.38);
            }
            #endif
            float fog=smoothstep(7.,45.,distance(eye,p));
            c=mix(c,vec3(.89,.88,.81),fog*.69);
            vec2 uv=gl_FragCoord.xy/resolution-.5;
            gl_FragColor=vec4(c*(1.-dot(uv,uv)*.22),1.);
        }`);
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
    const count=data.length/7;
    data.length=0;
    for(const [key,n,offset] of [['pos',3,0],['color',3,12],['grain',1,24]]){
        const loc=gl.getAttribLocation(program,key);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,offset);
    }
    const uniform=key=>gl.getUniformLocation(program,key);
    const U=Object.fromEntries(['eye','forward','right','up','resolution','lens'].map(k=>[k,uniform(k)]));
    gl.enable(gl.DEPTH_TEST);
    if(line)gl.clearColor(.89,.875,.84,1);
    else if(court)gl.clearColor(.65,.71,.85,1);
    else if(dune)gl.clearColor(.49,.65,.87,1);
    else gl.clearColor(.73,.82,.84,1);
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const labels=still?['Bedroom','Window','Terrace']:court?['Courtyard','Terrace','Kitchen']:dune?['Front lawn','Entrance','Living room']:['Dining room','Staircase','Kitchen'];
    const targets=court ? [[14.8,.55,.105],[1.5,2.59,-.18],[.3,.19,-.18]] : dune ? [[11.4,.61,.19],[1.73,0,-.095],[-1.32,-1.25,-.17]] : still ? [[2.74,0,-.162],[-1.28,-.45,-.04],[-5.65,-Math.PI+.25,-.06]] : [[3.85,.055,.025],[.22,-1.12,.04],[-.91,.24,-.115]];
    let current=0, camera=[...targets[0]], handle=0, move=null, drag=null, active=true;
    // Each interactive study and walkthrough draw the same buffer, including the interior.
    const overview=line ? [0,-.31,-.57] : [0,.44,-.35];
    function draw(){
        handle=0;
        const model=host.dataset.mode==='overview';
        if(!active || (!model && host.dataset.mode!=='tour') || document.hidden)return;
        if(!model && move){
            const t=Math.min(1,(performance.now()-move.start)/move.duration);
            camera=move.from.map((v,i)=>v+(move.to[i]-v)*t*t*(3-2*t));
            if(t<1) requestDraw(); else move=null;
        }
        const [z,yaw,pitch]=model ? overview : camera, cx=Math.cos(yaw), sx=Math.sin(yaw);
        const cp=Math.cos(pitch),sp=Math.sin(pitch);
        const aspect=view.width/view.height;
        const f=line ? (model ? Math.min(1.96,1.49*aspect) : Math.min(1.57+.29*Math.max(0,z/3.85),1.25*aspect)) : model ? Math.min(2.12,1.58*aspect) : court ? Math.min(1.48+1.02*Math.min(1,Math.max(0,(z-2)/12.8)),1.44*aspect) : dune && z>4 ? Math.min(1.42+.48*Math.min(1,(z-4)/7.4),1.17*aspect) : still ? Math.min(1.8,1.13*aspect) : Math.min(1.42,1.17*aspect);
        gl.viewport(0,0,view.width,view.height);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(U.resolution,view.width,view.height);
        gl.uniform2f(U.lens,f/aspect,f);
        // Follow the clear aisle beside the bed, then pass through the open door.
        const aisle=Math.min(1,Math.max(0,(2.74-z)/1.72));
        const door=Math.min(1,Math.max(0,(.72-z)/2.2));
        if(model && line)gl.uniform3f(U.eye,.3-14*sx*cp,1-14*sp,-.1+14*cx*cp);
        else if(line){
            const x=z>2.91 ? (3.85-z)*1.69 : z>.22 ? 1.59 : 1.59+(z-.22)*.91;
            gl.uniform3f(U.eye,x,1.39,z);
        }
        else if(model && court)gl.uniform3f(U.eye,-21*sx*cp,3.2-21*sp,1.6+21*cx*cp);
        else if(court){
            const x=z>1.5 ? 1.55-(z-1.5)*9.05/13.3 : 1.55+(1.5-z)*2.65;
            gl.uniform3f(U.eye,x,1.57-.26*Math.min(1,Math.max(0,1.1-x)),z);
        }
        else if(model)gl.uniform3f(U.eye,.3-18*sx*cp,2.4-18*sp,1+18*cx*cp);
        else if(still)gl.uniform3f(U.eye,-.05+.77*aisle+.57*door,1.09+.31*aisle,z);
        else if(dune){
            // Approach from the driveway, then turn onto the steps before the porch.
            const t=Math.max(0,Math.min(1,(z-5)/6.4));
            gl.uniform3f(U.eye,-4.85*t*t*(3-2*t),1.56-.24*Math.max(0,Math.min(1,(z-3.73)/.81)),z);
        }
        else gl.uniform3f(U.eye,0,1.56,z);
        gl.uniform3f(U.forward,sx*cp,sp,-cx*cp);
        gl.uniform3f(U.right,cx,0,sx);
        gl.uniform3f(U.up,-sx*sp,cp,cx*sp);
        const first=model ? cutawayStart : 0;
        gl.drawArrays(gl.TRIANGLES,first,count-first);
    }
    function requestDraw(){if(!handle)handle=requestAnimationFrame(draw);}
    const oldButton=host.querySelector('button');
    oldButton.hidden=true;
    const bar=document.createElement('div');
    bar.className='walkbar';
    bar.innerHTML='<div class="stops" role="group" aria-label="Viewpoints"></div><div class="modes" role="group" aria-label="Project view"></div>';
    host.after(bar);
    const ui=document.createElement('div');
    ui.className='walk-ui';
    ui.innerHTML='<span class="look">Drag to look around</span><button type="button" class="reset" aria-label="Reset camera" title="Reset camera">&#8635;</button><button type="button" class="advance"></button>';
    host.append(view,ui);
    view.className='walk';
    view.tabIndex=0;
    view.setAttribute('aria-label','3D tour. Drag or use arrow keys to look around. W and S change viewpoint. Home resets the view.');
    const tourLabel=view.getAttribute("aria-label");
    const next=ui.querySelector('.advance');
    function button(container,text,click){
        const b=document.createElement('button');
        b.type='button'; b.textContent=text; b.onclick=click;
        bar.querySelector(container).append(b);
        return b;
    }
    const stops=labels.map((label,i)=>button('.stops',label,()=>go(i)));
    const modes=['Tour','Model','Photo'].map(label=>button('.modes',label,()=>mode(label.toLowerCase())));
    function mode(which){
        const model=(house || line) && which==='model';
        host.dataset.mode=model ? 'overview' : which;
        if(house || line){
            view.setAttribute('aria-label',model ? '3D model. Drag or use arrow keys to orbit. Home resets the view.' : tourLabel);
            ui.querySelector('.look').textContent=model ? 'Drag to rotate' : 'Drag to look around';
        }
        if(host.classList.contains('original')!==(which==='photo'))oldButton.click();
        modes.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent.toLowerCase()===which)));
        if(which==='tour' || model) requestDraw();
        if(which==='model' && !model) document.dispatchEvent(new Event('veld-model'));
    }
    function go(index,instant=false) {
        if(!instant && host.getBoundingClientRect().top<65) {
            host.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
        }
        const from=camera.slice(),to=targets[index].slice();
        to[1]=from[1]+Math.atan2(Math.sin(to[1]-from[1]),Math.cos(to[1]-from[1]));
        move=null;
        if(instant || reduced.matches)camera=to;
        else move={from,to,start:performance.now(),duration:index===current?450:Math.abs(to[0]-from[0])>10?1500:1150};
        current=index;
        stops.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
        next.textContent=line ? ['Walk to staircase →','Enter kitchen →','← Back to dining room'][index] : court ? ['Step onto terrace →','Enter kitchen →','← Back to courtyard'][index] : still ? ['Walk to window →','Step outside →','← Back to bedroom'][index] : [house?'Enter house →':'Step inside →','Explore '+labels[2].toLowerCase()+' →','← Go outside'][index];
        mode('tour');
    }
    function resetView(){
        if(host.dataset.mode!=='overview')return go(current);
        overview[1]=line ? -.31 : .44; overview[2]=line ? -.57 : -.35;
        requestDraw();
    }
    ui.querySelector('.reset').onclick=resetView;
    next.onclick=()=>go((current+1)%3);
    function look(x,y){
        if(host.dataset.mode==='overview'){
            overview[1]=Math.max(-.84,Math.min(.84,overview[1]-x));
            overview[2]=Math.max(-.65,Math.min(-.12,overview[2]+y));
            requestDraw();
            return;
        }
        move=null;
        camera[1]+=x;
        camera[2]=Math.max(-1.15,Math.min(1.15,camera[2]+y));
        requestDraw();
    }
    view.onpointerdown=e=>{
        if(!e.isPrimary || e.button!==0)return;
        view.setPointerCapture(e.pointerId);
        drag=[e.clientX,e.clientY];
    };
    view.onpointermove=e=>{
        if(!drag || !view.hasPointerCapture(e.pointerId))return;
        const gain=2.7/Math.max(360,view.clientWidth);
        look((drag[0]-e.clientX)*gain,(e.clientY-drag[1])*gain);
        drag=[e.clientX,e.clientY];
    };
    view.onlostpointercapture=()=>{drag=null;};
    view.onkeydown=e=>{
        const actions={ArrowLeft:()=>look(-.14,0),ArrowRight:()=>look(.14,0),ArrowUp:()=>look(0,.1),
            ArrowDown:()=>look(0,-.1),Home:resetView,w:()=>go(Math.min(current+1,2)),s:()=>go(Math.max(0,current-1))};
        if(!e.altKey && !e.ctrlKey && !e.metaKey && Object.hasOwn(actions,e.key)){
            e.preventDefault(); actions[e.key]();
        }
    };
    new ResizeObserver(()=>{
        const scale=Math.min(1.5,devicePixelRatio,1440/host.clientWidth);
        view.width=Math.max(1,Math.round(host.clientWidth*scale));
        view.height=Math.max(1,Math.round(host.clientHeight*scale));
        requestDraw();
    }).observe(host);
    new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)requestDraw();}).observe(host);
    document.addEventListener('visibilitychange',requestDraw);
    view.addEventListener('webglcontextlost',()=>{
        host.removeAttribute('data-mode');
        view.remove(); ui.remove(); bar.remove(); oldButton.hidden=false;
    });
    go(0,true);
})();
