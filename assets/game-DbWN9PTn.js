import{n as e,r as t,t as n}from"./index-CuLvqkq0.js";import{$ as r,$n as i,A as a,An as o,B as s,Bn as c,C as l,Cn as u,Ct as d,D as f,Dn as p,Dt as m,E as h,En as g,F as _,Fn as v,G as y,Gn as b,H as x,Hn as S,I as C,J as w,Jn as T,K as E,Kn as ee,L as D,Ln as O,M as te,Mn as k,N as ne,Nn as re,O as A,On as j,Ot as ie,P as M,Q as ae,Qn as N,Rn as P,S as oe,T as se,Tn as ce,Un as le,V as ue,Vn as F,W as de,Wn as fe,X as pe,Xn as me,Y as he,Yn as ge,Z as _e,Zn as ve,_ as ye,_n as be,_t as xe,a as Se,an as Ce,at as we,b as Te,bn as Ee,bt as De,c as Oe,cn as ke,ct as Ae,d as je,dn as Me,dt as Ne,er as Pe,et as I,ft as Fe,g as Ie,gn as Le,gt as Re,h as ze,ht as Be,i as Ve,in as He,ir as Ue,it as L,j as We,jn as R,k as Ge,kn as z,l as Ke,ln as qe,lt as Je,m as Ye,mt as Xe,n as Ze,nr as Qe,nt as B,o as V,on as $e,ot as et,p as tt,pt as nt,q as rt,qn as H,rr as U,rt as it,s as at,st as ot,tr as st,tt as ct,un as lt,ut as W,v as ut,vn as dt,vt as ft,w as pt,wn as mt,x as ht,xt as gt,y as _t,yn as vt,yt,z as bt,zn as xt}from"./GLTFLoader-DyOdt9av.js";import{_ as St,a as Ct,c as G,d as wt,f as Tt,g as Et,h as Dt,i as Ot,l as K,m as kt,n as At,p as jt,r as Mt,s as Nt,t as Pt,u as q,v as Ft,y as It}from"./heroGlb-DZ5Y1EEK.js";import{i as Lt,n as Rt,t as zt}from"./runGlb-qGMJRTWj.js";import{t as Bt}from"./cleanerGlb-BVSHzsfl.js";function Vt(e,t,n){let r=e+t;return r<0?0:r>n-1?n-1:r}function Ht(e,t,n){return(e-(t-1)/2)*n}var Ut=[`magnet`,`shield`,`dash`,`double`,`jump`];function Wt(){return{cursor:0,taken:[],blocked:-1}}function Gt(){return{magnet:0,shield:0,dash:0,double:0,jump:0}}function Kt(e,t,n=0){let r=t.bonus;return(e===`magnet`?r.magnetTime:e===`shield`?r.shieldTime:e===`dash`?r.dashTime:e===`double`?r.doubleTime:r.jumpTime)*(1+t.economy.upgradeStep*n)}var qt=.9,Jt=1.9;function Yt(e,t,n){if(e.slot!==``)return null;for(let r=n.cursor;r<t.length;r++){let i=t[r].d-e.distance;if(i>=30)break;if(i>-.7&&!n.taken[r])return t[r]}return null}function Xt(e,t,n,r,i){let{count:a,width:o}=i.lanes;for(let i=r.cursor;i<n.length;i++){let s=n[i],c=s.d-e.distance;if(c>1.5)break;if(c<-3.7){i===r.cursor&&r.cursor++;continue}if(r.taken[i]||e.dead)continue;let l=Ht(s.lane,a,o);if(s.d>=t-.7&&s.d<=e.distance+.7&&Math.abs(l-e.x)<qt&&e.y<Jt){if(e.slot!==``){r.blocked=i;continue}return r.taken[i]=1,e.slot=s.kind,i}}return-1}var J={lanes:{count:3,width:2.2,switchTime:.12},run:{startSpeed:15,kneeSpeed:30,maxSpeed:30,accel:.083,tailAccel:.03,accelBy:1,stepsPerSecond:5.2},jump:{height:1.3,apexTime:.28,fallGravity:1.25,dropSpeed:16},roll:{duration:.55},input:{buffer:.12},hit:{halfWidth:.25,halfDepth:.15,height:1.45,rollHeight:.75},stumble:{slow:.6,recover:1.2,invuln:1,stagger:.4,hitStop:.06},cleaner:{lead:14,hitCost:10,regain:1,nearMiss:1,show:9,back:2.7},nearMiss:{margin:.3},crash:{on:1,clip:.3,feet:.5,grace:300,twoLanes:.9,afterJump:.8,afterLong:.5},obstacles:{wall:{halfWidth:.95,depth:.4,yMin:0,yMax:2,length:0,ramp:0,walk:0},bar:{halfWidth:.95,depth:.45,yMin:0,yMax:.6,length:0,ramp:0,walk:0},gate:{halfWidth:.95,depth:.35,yMin:1.05,yMax:2.8,length:0,ramp:0,walk:0},hop:{halfWidth:.95,depth:.4,yMin:0,yMax:2,length:0,ramp:0,walk:0},cabinet:{halfWidth:.95,depth:.4,yMin:0,yMax:1.6,length:14,ramp:0,walk:1},ramp:{halfWidth:.95,depth:.4,yMin:0,yMax:1.6,length:18,ramp:4.5,walk:1},shelf:{halfWidth:.95,depth:.35,yMin:1.05,yMax:2.8,length:9,ramp:0,walk:0},packet:{halfWidth:.95,depth:.6,yMin:0,yMax:2,length:0,ramp:0,walk:0},gap:{halfWidth:1.1,depth:3.6,yMin:-1,yMax:.05,length:0,ramp:0,walk:0},shift:{halfWidth:.95,depth:1.4,yMin:-1,yMax:.05,length:0,ramp:0,walk:0}},zone:{hopAt:26,hopSlide:8,stepUp:.4,packetRatio:.6,packetAhead:18},track:{lead:24,gapStart:1.15,gapEnd:.8,gapMeters:12,gapMin:.6,rest:1.45,tier2:300,tier3:1050,tier4:2600,tier5:4500,fresh:3,keep:2,byteEvery:2.8,byteCount:7,byteArc:5,byteStep:.1,byteTwin:.5,byteFan:.65},bonus:{first:20,every:16,magnetTime:10,magnetReach:5,shieldTime:15,shieldGrace:.6,dashTime:2.5,dashBoost:.4,doubleTime:10,jumpTime:10,jumpHeight:2.6},prank:{warn:1,popupTime:3,popupSize:.34,slowTime:2.5,slowBy:.2,freezeTime:.5,flipTime:4,flipAll:0},economy:{hero2:500,hero3:1e3,hero4:2e3,hero5:3500,upgradeBase:250,upgradeGrowth:1.6,upgradeLevels:5,upgradeRound:50,upgradeStep:.2},heroes:{txtRegain:1.5,txtBonus:.85,mp3NearBytes:3,mp3NearLead:3,mp3Recover:1.5,zipBytes:1.5,zipRegain:.75,jpgSpare:1,jpgSwitch:1.4,exeBonus:1.25},startup:{window:3,step:250,price1:1e3,price2:1500,price3:2500,price4:4e3,speed:150,rampIn:40,rampOut:80,grace:1},story:{pace:1,skipHold:.7,countStep:.7,barkShow:3.2,barkGap:8,barkIdle:20,shortRun:150,farRun:1e3,finish:5e3},difficulty:{novice:.6,hardcore:1.6,chaosMin:10,chaosMax:18,chaosClear:.8},revive:{price:100,growth:2,grace:2,clear:12},camera:{height:2.6,distance:5,pitchDeg:14,fov:62,fovMax:76,follow:.5,clearNear:4,clearFar:9},speedFx:{from:15,lines:.6,turbo:.35},curve:{on:1,bend:5e-4,side:35e-5,swayPeriod:900,reach:180}},Zt=new Set([`wall`,`hop`,`packet`,`cabinet`]),Qt={"lanes.switchTime":[.04,.3,.01],"run.startSpeed":[5,24,.5],"run.kneeSpeed":[9,40,.5],"run.maxSpeed":[9,40,.5],"run.accel":[0,.5,.01],"run.tailAccel":[0,.2,.005],"jump.height":[.8,2.2,.05],"jump.apexTime":[.15,.5,.01],"jump.fallGravity":[1,2.5,.05],"jump.dropSpeed":[6,30,1],"roll.duration":[.25,1.2,.05],"input.buffer":[0,.3,.01],"stumble.slow":[.3,1,.05],"stumble.recover":[.2,3,.1],"stumble.invuln":[.2,3,.1],"stumble.hitStop":[0,.15,.01],"crash.on":[0,1,1],"crash.clip":[0,1,.05],"crash.feet":[0,1,.05],"crash.grace":[0,1e3,50],"crash.twoLanes":[.6,1.4,.05],"crash.afterJump":[.6,1.4,.05],"crash.afterLong":[0,1.5,.05],"cleaner.lead":[6,30,1],"cleaner.hitCost":[2,20,1],"cleaner.regain":[0,4,.1],"cleaner.nearMiss":[0,6,.5],"cleaner.show":[2,20,.5],"cleaner.back":[1,4,.1],"track.gapStart":[.7,2,.05],"track.gapEnd":[.5,1.5,.05],"track.rest":[1,3,.05],"track.gapMeters":[0,24,.5],"track.gapMin":[.4,1.2,.05],"track.tier2":[50,1e3,10],"track.tier3":[100,3e3,50],"track.tier4":[200,6e3,100],"track.tier5":[300,9e3,100],"track.fresh":[1,6,.5],"track.byteEvery":[.6,6,.1],"track.byteCount":[3,14,1],"track.byteArc":[3,8,1],"track.byteStep":[.06,.2,.01],"track.byteTwin":[0,1,.05],"track.byteFan":[0,1,.05],"curve.on":[0,1,1],"curve.bend":[0,.002,5e-5],"curve.side":[0,.0015,5e-5],"curve.swayPeriod":[200,3e3,50],"curve.reach":[60,400,10],"bonus.first":[3,60,1],"bonus.every":[4,40,1],"bonus.magnetTime":[2,20,.5],"bonus.magnetReach":[1,6,.5],"bonus.shieldTime":[2,30,1],"bonus.shieldGrace":[0,2,.1],"bonus.dashTime":[.5,4,.1],"bonus.dashBoost":[.1,1,.05],"bonus.doubleTime":[2,20,.5],"bonus.jumpTime":[2,20,.5],"bonus.jumpHeight":[1.4,3.6,.1],"prank.warn":[.5,3,.1],"prank.popupTime":[1,8,.5],"prank.popupSize":[.15,.6,.05],"prank.slowTime":[1,8,.5],"prank.slowBy":[.05,.6,.05],"prank.freezeTime":[.2,2,.1],"prank.flipTime":[1,10,.5],"prank.flipAll":[0,1,1],"economy.hero2":[100,3e3,50],"economy.hero3":[100,5e3,50],"economy.hero4":[100,8e3,100],"economy.hero5":[100,12e3,100],"economy.upgradeBase":[50,1e3,50],"economy.upgradeGrowth":[1,3,.05],"economy.upgradeLevels":[1,8,1],"economy.upgradeRound":[1,100,1],"economy.upgradeStep":[.05,.5,.05],"heroes.txtRegain":[1,3,.1],"heroes.txtBonus":[.3,1,.05],"heroes.mp3NearBytes":[0,10,1],"heroes.mp3NearLead":[1,6,.5],"heroes.mp3Recover":[1,3,.1],"heroes.zipBytes":[1,3,.1],"heroes.zipRegain":[.3,1,.05],"heroes.jpgSpare":[0,3,1],"heroes.jpgSwitch":[1,2.5,.1],"heroes.exeBonus":[1,2.5,.1],"startup.window":[1,8,.5],"startup.step":[50,1e3,50],"startup.price1":[0,5e3,50],"startup.price2":[0,5e3,50],"startup.price3":[0,8e3,50],"startup.price4":[0,1e4,50],"startup.speed":[40,300,5],"startup.rampIn":[5,150,5],"startup.rampOut":[5,200,5],"startup.grace":[0,3,.1],"story.pace":[.5,2,.1],"story.skipHold":[.2,1.5,.1],"story.countStep":[.3,1.5,.05],"story.barkShow":[1.5,6,.1],"story.barkGap":[2,20,1],"story.barkIdle":[8,40,1],"story.finish":[200,6e3,50],"zone.hopAt":[12,40,1],"zone.hopSlide":[2,16,.5],"zone.packetRatio":[0,1.5,.1],"zone.packetAhead":[0,30,1],"camera.fov":[45,80,1],"camera.fovMax":[45,95,1],"camera.height":[1.5,4.5,.1],"camera.distance":[3,9,.1],"camera.follow":[0,1,.05],"speedFx.from":[5,30,.5],"speedFx.lines":[0,1,.05],"speedFx.turbo":[0,1,.05],"difficulty.novice":[.3,1,.05],"difficulty.hardcore":[1,3,.05],"difficulty.chaosMin":[3,40,1],"difficulty.chaosMax":[3,60,1],"difficulty.chaosClear":[0,2,.1],"revive.price":[0,1e3,10],"revive.growth":[1,4,.25],"revive.grace":[0,5,.25],"revive.clear":[0,40,1]},$t={"track.gapMeters":0},en={"economy.hero2":250,"economy.hero3":500,"economy.hero4":1e3,"economy.hero5":1750,"economy.upgradeBase":125},tn={"heroes.txtRegain":2.5,"heroes.mp3NearBytes":6,"heroes.zipBytes":2.5,"heroes.jpgSpare":2,"heroes.jpgSwitch":1.8,"heroes.exeBonus":1.5},nn={"startup.window":5,"startup.step":500,"startup.speed":250},rn={"story.pace":1.3,"story.barkGap":4,"story.barkIdle":10},an=[{id:`desktop`,name:`Рабочий стол`,from:0,intro:[]},{id:`docs`,name:`Мои документы`,from:1500,intro:[`ярлык уходит`,`папка-трамплин`,`ярлык навстречу`,`картотека`,`полка`,`трамплин сбоку`]},{id:`net`,name:`Сеть`,from:3500,intro:[`пакет сбоку`,`мостик`,`пакет`,`разрыв`,`стрелка`,`стрелка в окно`]}];function on(e){let t=1;for(let n=1;n<an.length;n++)e>=an[n].from&&(t=n+1);return t}var sn={regain:1,bonusTime:1,nearBytes:0,nearLead:1,recover:1,bytes:1,spare:0,switchTime:1};function cn(e,t){let n=t.heroes;switch(e){case`txt`:return{...sn,regain:n.txtRegain,bonusTime:n.txtBonus};case`mp3`:return{...sn,nearBytes:n.mp3NearBytes,nearLead:n.mp3NearLead,recover:n.mp3Recover};case`zip`:return{...sn,bytes:n.zipBytes,regain:n.zipRegain};case`jpg`:return{...sn,spare:n.jpgSpare,switchTime:n.jpgSwitch};case`exe`:return{...sn,bonusTime:n.exeBonus};default:return sn}}function ln(e,t,n){e.hero=t,e.spare=cn(t,n).spare}function un(e,t,n,r){let i=e*cn(n,r).bytes+t,a=Math.floor(i+1e-9);return[a,Math.max(0,i-a)]}function dn(e,t,n){return Kt(t,n,e.levels[t])*cn(e.hero,n).bonusTime}var fn=[`popup`,`slow`,`freeze`,`flip`];function pn(){return{popup:0,slow:0,freeze:0,flip:0}}function mn(e,t){let n=t.prank;return e===`popup`?n.popupTime:e===`slow`?n.slowTime:e===`freeze`?n.freezeTime:n.flipTime}function hn(e,t){return e===`left`?`right`:e===`right`?`left`:t.prank.flipAll<1?e:e===`jump`?`roll`:e===`roll`?`jump`:e}function gn(e,t,n,r){e.dead||e.omens.push({kind:t,from:n,left:r.prank.warn,fresh:!0})}var _n=1,vn=2,yn=4,bn=8,xn=[],Sn=.7;function Cn(e){let t=Math.floor(e.lanes.count/2);return{time:0,distance:0,speed:e.run.startSpeed,lane:t,fromLane:t,x:Ht(t,e.lanes.count,e.lanes.width),y:0,vy:0,airborne:!1,dropping:!1,arc:e.jump.height,rollLeft:0,jumpBuffer:0,rollBuffer:0,staggerLeft:0,invulnLeft:0,lead:e.cleaner.lead,slowLeft:0,graceTo:e.crash.grace,dead:!1,cursor:0,flags:[],stumbles:0,nearMisses:0,slot:``,boost:Gt(),startup:0,startupLeft:0,bootFrom:0,bootTo:0,hero:``,spare:0,levels:Gt(),omens:[],hex:pn(),events:[]}}function wn(e){let{startSpeed:t,kneeSpeed:n,maxSpeed:r,accel:i,tailAccel:a,accelBy:o}=e.run;return[{to:Math.min(Math.max(n,t),r),accel:i*o},{to:r,accel:a*o}]}function Tn(e,t,n){for(let r of wn(n)){if(e>=r.to)continue;if(r.accel<=0)return e;let n=(r.to*r.to-e*e)/(2*r.accel);if(t<n)return Math.sqrt(e*e+2*r.accel*t);t-=n,e=r.to}return e}function En(e,t){return Tn(t.run.startSpeed,e,t)}function Dn(e,t){let n=(e.boost.dash>0?1+t.bonus.dashBoost:1)*(e.hex.slow>0?1-t.prank.slowBy:1),r=e.speed*n;if(e.slowLeft>0){let n=t.stumble.recover*cn(e.hero,t).recover;r*=1-(1-t.stumble.slow)*Math.min(1,e.slowLeft/n)}if(e.bootTo<=0)return r;let i=t.startup,a=Math.min(1,(e.distance-e.bootFrom)/Math.max(1,i.rampIn),(e.bootTo-e.distance)/Math.max(1,i.rampOut)),o=a<=0?0:a*a*(3-2*a);return Math.max(r,r+(i.speed-r)*o)}function On(e){return e.boost.dash>0||e.bootTo>0}function kn(e){return e.bootTo<=0?0:Math.min(1,Math.max(0,(e.bootTo-e.distance)/Math.max(1,e.bootTo-e.bootFrom)))}function An(e){return e.jump.apexTime*(1+1/Math.sqrt(e.jump.fallGravity))}function jn(e,t){return e.rollLeft>0?Math.min(t.hit.height,t.hit.rollHeight):t.hit.height}function Mn(e,t,n){if(e.kind!==`hop`||e.to===void 0)return 0;let r=(t-(e.d-n.zone.hopAt))/n.zone.hopSlide;return r<=0?0:r>=1?1:r*r*(3-2*r)}function Nn(e,t,n){let{count:r,width:i}=n.lanes,a=Ht(e.lane,r,i);return e.kind!==`hop`||e.to===void 0?a:a+(Ht(e.to,r,i)-a)*Mn(e,t,n)}function Pn(e,t,n){return e.kind===`packet`?e.d+Math.min(n.zone.packetAhead,(e.d-t)*n.zone.packetRatio):e.d}function Fn(e,t){let n=t.obstacles[e.kind];return e.d+Math.max(n.depth/2,n.length)}function In(e,t,n){let r=n.obstacles[e.kind];if(r.ramp<=0)return r.yMax;let i=(t-(e.d-r.depth/2))/r.ramp;return r.yMax*Math.min(1,Math.max(0,i))}function Ln(e,t){e.arc=e.boost.jump>0?t.bonus.jumpHeight:t.jump.height,e.vy=2*e.arc/t.jump.apexTime,e.airborne=!0,e.dropping=!1,e.rollLeft=0,e.jumpBuffer=0,e.events.push({type:`jump`})}function Rn(e,t){e.rollLeft=t.roll.duration,e.rollBuffer=0,e.events.push({type:`roll`})}function zn(e,t,n){let r=[];if(!e.dead)return r;e.dead=!1,e.lead=n.cleaner.lead,e.invulnLeft=Math.max(e.invulnLeft,n.revive.grace),e.slowLeft=e.staggerLeft=0,e.graceTo=Math.max(e.graceTo,e.distance+n.crash.grace),e.events.length=0;for(let i=e.cursor;i<t.length;i++){let a=t[i];if(a.d-n.obstacles[a.kind].depth/2>e.distance+n.revive.clear)break;Fn(a,n)<e.distance-n.hit.halfDepth||(e.flags[i]??0)&yn||a.kind!==`gap`&&(e.flags[i]=(e.flags[i]??0)|6,r.push(i))}return r}function Bn(e,t){let n=e.slot;n!==``&&(e.slot=``,e.boost[n]=dn(e,n,t),n===`dash`&&(e.slowLeft=e.staggerLeft=0),e.events.push({type:`bonus`,kind:n}))}function Vn(e,t,n,r,i){if(e.events.length=0,e.dead)return;e.time+=i;let a=cn(e.hero,r),o=r.hit.halfWidth,s=0,c=!1;for(let t=e.cursor;t<n.length;t++){let i=n[t],a=r.obstacles[i.kind];if(i.d-a.depth/2>e.distance+1)break;if(a.length<=0||(e.flags[t]??0)&yn||Math.abs(e.x-Nn(i,e.distance,r))>=a.halfWidth+o)continue;let l=i.d-a.depth/2,u=i.d+a.length;if(a.walk>0){if(e.distance<l||e.distance>u)continue;let t=In(i,e.distance,r);e.y>=t-r.zone.stepUp&&(s=Math.max(s,t))}else a.yMin>0&&e.distance>l-Sn&&e.distance<u+Sn&&(c=!0)}e.jumpBuffer=Math.max(0,e.jumpBuffer-i),e.rollBuffer=Math.max(0,e.rollBuffer-i),e.rollLeft=Math.max(c&&e.rollLeft>0?i:0,e.rollLeft-i),e.staggerLeft=Math.max(0,e.staggerLeft-i),e.invulnLeft=Math.max(0,e.invulnLeft-i),e.slowLeft=Math.max(0,e.slowLeft-i),e.startup>0&&(e.startupLeft-=i,e.startupLeft<=0&&(e.startup=0)),e.lead=Math.min(r.cleaner.lead,e.lead+r.cleaner.regain*a.regain*i);for(let t of Ut)e.boost[t]<=0||(e.boost[t]=Math.max(0,e.boost[t]-i),e.boost[t]===0&&e.events.push({type:`bonusEnd`,kind:t}));for(let t of fn)e.hex[t]<=0||(e.hex[t]=Math.max(0,e.hex[t]-i),e.hex[t]===0&&e.events.push({type:`prankEnd`,kind:t}));for(let t=0;t<e.omens.length;t++){let n=e.omens[t];n.fresh&&(n.fresh=!1,e.events.push({type:`omen`,kind:n.kind,from:n.from})),n.left-=i,n.left>0||(e.omens.splice(t--,1),e.boost.shield>0?(e.boost.shield=0,e.events.push({type:`prankBlocked`,kind:n.kind,from:n.from})):(e.hex[n.kind]=mn(n.kind,r),e.events.push({type:`prank`,kind:n.kind,from:n.from})))}let{count:l,width:u}=r.lanes,d=e.hex.freeze>0;d&&t.length>0&&e.events.push({type:`frozen`});let f=e.hex.flip>0;Bn(e,r);for(let n of d?xn:t){let t=f?hn(n,r):n;if(t===`left`||t===`right`){let n=t===`left`?-1:1,r=Vt(e.lane,n,l);r===e.lane?e.events.push({type:`bump`,dir:n}):(e.fromLane=e.lane,e.lane=r,e.events.push({type:`lane`,dir:n}))}else if(t===`use`){if(e.slot===``&&e.startup>0){let t=e.startup;e.startup=0,e.startupLeft=0,e.bootFrom=e.distance,e.bootTo=e.distance+t,e.slowLeft=e.staggerLeft=0,e.graceTo=Math.max(e.graceTo,e.bootTo+r.crash.grace),e.events.push({type:`startup`,meters:t})}else e.slot===``?e.events.push({type:`noBonus`}):Bn(e,r)}else t===`jump`?(e.rollBuffer=0,e.airborne?e.jumpBuffer=r.input.buffer:Ln(e,r)):(e.jumpBuffer=0,e.airborne?(e.rollBuffer=1/0,e.dropping||(e.dropping=!0,e.vy=Math.min(e.vy,-r.jump.dropSpeed),e.events.push({type:`drop`}))):Rn(e,r))}if(e.airborne){let t=2*e.arc/(r.jump.apexTime*r.jump.apexTime),n=e.vy>0?t:t*r.jump.fallGravity;e.y+=e.vy*i-.5*n*i*i,e.vy-=n*i,e.y<=s&&e.vy<=0&&(e.y=s,e.vy=0,e.airborne=!1,e.dropping=!1,e.events.push({type:`land`}),e.rollBuffer>0?Rn(e,r):e.jumpBuffer>0&&Ln(e,r))}else e.y>s+r.zone.stepUp?(e.airborne=!0,e.dropping=!1,e.vy=0,e.arc=r.jump.height):e.y=s;let p=e.x,m=Ht(e.lane,l,u),h=u/(r.lanes.switchTime*a.switchTime)*i,g=m-e.x;e.x+=Math.abs(g)<=h?g:Math.sign(g)*h;let _=e.distance,v=Dn(e,r)*i;e.distance+=v,e.speed=Tn(e.speed,v,r),e.bootTo>0&&e.distance>=e.bootTo&&(e.bootTo=0,e.invulnLeft=Math.max(e.invulnLeft,r.startup.grace),e.events.push({type:`startupEnd`}));let y=r.hit.halfDepth,b=r.nearMiss.margin,x=e.y+jn(e,r),S=_-y,C=e.distance+y;for(let t=e.cursor;t<n.length;t++){let s=n[t],c=r.obstacles[s.kind],l=s.d-c.depth/2,u=Fn(s,r);if(l>C+1)break;let d=e.flags[t]??0;if(u<S){d&bn||(e.flags[t]=d|bn,d===_n&&(e.nearMisses++,e.lead=Math.min(r.cleaner.lead,e.lead+r.cleaner.nearMiss*a.nearLead),e.events.push({type:`nearMiss`,index:t}))),t===e.cursor&&e.cursor++;continue}if(l>C||d&vn)continue;let f=Math.abs(e.x-Nn(s,e.distance,r))-c.halfWidth-o,h=c.walk>0?In(s,e.distance,r)-r.zone.stepUp:c.yMax,g=e.y<h&&x>c.yMin;if(f<0&&g){if(e.flags[t]=vn,s.kind===`shift`){if(s.to!==void 0&&s.to!==e.lane){let t=s.to<e.lane?-1:1;e.fromLane=e.lane,e.lane=s.to,e.events.push({type:`lane`,dir:t})}e.events.push({type:`shift`,index:t});continue}if(On(e)){s.kind!==`gap`&&(e.flags[t]=6,e.events.push({type:`smash`,index:t}));continue}let n=(s.to!==void 0&&Mn(s,e.distance,r)>=.5?s.to:s.lane)===e.lane&&e.fromLane!==e.lane&&(e.x!==m||p!==e.x),o=r.crash.on>0&&Zt.has(s.kind)&&!n&&-f>r.crash.clip&&e.y<c.yMax-r.crash.feet&&e.distance>=e.graceTo;if(c.length>0&&!n&&!o&&(c.walk>0?(e.y=Math.max(e.y,c.yMax),e.vy=0,e.airborne=!1,e.dropping=!1):c.yMin>0&&!e.airborne&&(e.rollLeft=Math.max(e.rollLeft,i))),e.invulnLeft>0)continue;if(e.boost.shield>0){e.boost.shield=0,e.invulnLeft=r.bonus.shieldGrace,e.events.push({type:`shield`,index:t});continue}if(o&&e.spare<=0){e.events.push({type:`crash`,index:t}),e.lead=0,e.dead=!0,e.events.push({type:`caught`,index:t});return}if(e.spare>0?(e.spare--,e.events.push({type:`spare`,index:t})):e.lead-=r.cleaner.hitCost,e.lead<.01){e.lead=0,e.dead=!0,e.events.push({type:`caught`,index:t});return}if(n){let t=e.fromLane;e.fromLane=e.lane,e.lane=t}e.stumbles++,e.staggerLeft=r.stumble.stagger,e.invulnLeft=r.stumble.invuln,e.slowLeft=r.stumble.recover*a.recover,e.events.push({type:`hit`,index:t,side:n})}else f<b&&e.y<c.yMax+b&&x>c.yMin-b&&!(c.walk>0&&f<0)&&s.kind!==`shift`&&(e.flags[t]=_n)}}var Hn=[`novice`,`normal`,`hardcore`,`chaos`];function Un(e,t){return e===`novice`?t.difficulty.novice:e===`normal`?1:t.difficulty.hardcore}function Wn(e,t){let{chaosMin:n,chaosMax:r}=t.difficulty;return n+Math.max(0,r-n)*e}function Gn(e,t,n){let r=Dn(e,n),i=e.distance+n.prank.warn*r,a=i+n.difficulty.chaosClear*r;for(let r=e.cursor;r<t.length;r++){let e=t[r],o=e.d-n.obstacles[e.kind].depth/2;if(o>a+2)break;if(o<=a&&Fn(e,n)>=i)return!1}return!0}function Kn(e){let t=e.startup;return[t.price1,t.price2,t.price3,t.price4]}function qn(e){return Kn(e).length}function Jn(e,t){return e>=qn(t)?null:Kn(t)[Math.max(0,e)]}function Yn(e,t){return Math.max(0,Math.min(e,qn(t)))*t.startup.step}function Xn(e,t,n){let r=Yn(e,n);return r<=0?!1:(t.startup=r,t.startupLeft=n.startup.window,!0)}var Zn=[`txt`,`mp3`,`zip`,`jpg`,`exe`],Qn=`CS04`,$n=e=>e.seen.includes(Qn),er=[`CS02`,`CS03`,`CS04`];function tr(){return{v:1,bytes:0,heroes:[Zn[0]],hero:Zn[0],levels:Gt(),best:0,runs:0,intro:!1,last:-1,lastRecord:!1,seen:[],startup:0,mode:`story`,difficulty:`normal`}}function nr(e,t){let n=t.economy;return[0,n.hero2,n.hero3,n.hero4,n.hero5][Zn.indexOf(e)]}function rr(e,t){let n=t.economy,r=Math.max(1,n.upgradeRound);return Math.max(r,Math.round(n.upgradeBase*n.upgradeGrowth**e/r)*r)}function ir(e,t,n){if(t.type===`hero`)return e.heroes.includes(t.id)?null:nr(t.id,n);if(t.type===`startup`)return Jn(e.startup,n);let r=e.levels[t.kind];return r>=n.economy.upgradeLevels?null:rr(r,n)}function ar(e,t,n){let r=ir(e,t,n);return r===null?`owned`:e.bytes<r?`poor`:(e.bytes-=r,t.type===`hero`?(e.heroes=Zn.filter(n=>n===t.id||e.heroes.includes(n)),e.hero=t.id):t.type===`startup`?e.startup++:e.levels[t.kind]++,`ok`)}function or(e,t){return e.heroes.includes(t)?(e.hero=t,!0):!1}function sr(e){return Zn.find(t=>!e.heroes.includes(t))??null}function cr(e,t){return[...Zn.map(e=>({type:`hero`,id:e})),...Ut.map(e=>({type:`upgrade`,kind:e})),{type:`startup`}].some(n=>{let r=ir(e,n,t);return r!==null&&r<=e.bytes})}function lr(e,t){e.runs++;let n=Math.floor(t),r=e.best>0&&n>e.best;return e.best=Math.max(e.best,n),r}var ur=(e,t=2**53-1)=>typeof e==`number`&&Number.isFinite(e)?Math.min(t,Math.max(0,Math.floor(e))):0;function dr(e,t){let n=tr();if(!e)return n;let r;try{r=JSON.parse(e)}catch{return n}if(typeof r!=`object`||!r)return n;let i=r;if(i.v!==1)return n;n.bytes=ur(i.bytes),n.best=ur(i.best),n.runs=ur(i.runs),n.intro=i.intro===!0,n.last=typeof i.last==`number`&&i.last>=0?ur(i.last):-1,n.lastRecord=i.lastRecord===!0;let a=Array.isArray(i.seen)?i.seen:[];n.seen=er.filter(e=>a.includes(e)),n.startup=ur(i.startup,qn(t)),i.mode===`endless`&&$n(n)&&(n.mode=`endless`);let o=Hn.find(e=>e===i.difficulty);o&&(n.difficulty=o);let s=Array.isArray(i.heroes)?i.heroes:[];n.heroes=Zn.filter((e,t)=>t===0||s.includes(e));let c=n.heroes.find(e=>e===i.hero);c&&(n.hero=c);let l=typeof i.levels==`object`&&i.levels!==null?i.levels:{};for(let e of Ut)n.levels[e]=ur(l[e],t.economy.upgradeLevels);return n}function fr(e,t){let n=t.revive;return Math.max(0,Math.round(n.price*n.growth**Math.max(0,e)))}function pr(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var mr=1/60;function hr(e,t){let n=0,r=performance.now();function i(a){for(n+=Math.min((a-r)/1e3,.25),r=a;n>=mr;)e(mr),n-=mr;t(n/mr),requestAnimationFrame(i)}requestAnimationFrame(i)}var gr=`Музыка пережата в OGG, выровнена по громкости и зациклена`,_r=[`base`,`lead`,`alarm`],vr={name:`Без музыки`,menu:{file:``,gain:0},run:{dir:``,parts:{},zones:[``,``,``],finale:``,end:``,turbo:``},credit:[],silent:!0},yr={brkAt:750,blAt:200,hit:{depth:.7,down:.12,up:.33},death:{time:1.4,rate:.05},win:{stop:.25,gap:.05,hold:3.2},turbo:{chops:8,low:.12},danger:{smooth:.35,calm:13e3}},br={cutoff:700,gain:0};function xr(){return vr.credit}var Sr=`dialup-dash.settings`,Cr={music:.6,sfx:.8,shake:!0},wr=(e,t)=>typeof e==`number`&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):t;function Tr(e){let t=null;try{t=e?JSON.parse(e):null}catch{}let n=typeof t==`object`&&t?t:{};return{music:wr(n.music,Cr.music),sfx:wr(n.sfx,Cr.sfx),shake:typeof n.shake==`boolean`?n.shake:Cr.shake}}function Er(){try{return Tr(localStorage.getItem(Sr))}catch{return{...Cr}}}var Dr=Er(),Or=[];function kr(e){Or.push(e)}function Ar(e){Object.assign(Dr,e);try{localStorage.setItem(Sr,JSON.stringify(Dr))}catch{}for(let e of Or)e()}function jr(...e){return Mr.play(...e)}var Mr={volume:.3,sampleRate:44100,audioContext:new AudioContext,play:function(...e){return this.playSamples([this.buildSamples(...e)])},playSamples:function(e,t=1,n=1,r=0,i=!1){let a=e.length,o=e[0].length,s=this.audioContext.createBuffer(a,o,this.sampleRate),c=this.audioContext.createBufferSource();e.forEach((e,t)=>s.getChannelData(t).set(e)),c.buffer=s,c.playbackRate.value=n,c.loop=i;let l=this.audioContext.createGain();l.gain.value=this.volume*t,l.connect(this.audioContext.destination),c.gainNode=l;let u=new StereoPannerNode(this.audioContext,{pan:r});return c.connect(u).connect(l),c.start(),c},buildSamples:function(e=1,t=.05,n=220,r=0,i=0,a=.1,o=0,s=1,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=1,v=0,y=0,b=0){let x=this.sampleRate,S=Math.PI*2,C=Math.abs,w=e=>e<0?-1:1,T=c*=500*S/x/x,E=n*=(1+t*2*Math.random()-t)*S/x,ee=0,D=0,O=0,te=1,k,ne,re=0,A=0,j=0,ie,M=S*C(b)*2/x,ae=Math.cos(M),N=Math.sin(M)/2/2,P=1+N,oe=-2*ae/P,se=(1-N)/P,ce=(1+w(b)*ae)/2/P,le=-(w(b)+ae)/P,ue=ce,F=0,de=0,fe=0,pe=0;for(r=r*x||9,v*=x,i*=x,a*=x,g*=x,l*=500*S/x**3,m*=S/x,u*=S/x,d*=x,f=f*x|0,k=r+v+i+a+g|0,ne=new Float32Array(k>0?k:0);A<k;ne[A++]=j*e)++O%(h*100|0)||(j=o?o>1?o>2?o>3?o>4?re/S%1<s/2?1:-1:Math.sin(re**3):Math.max(Math.min(Math.tan(re),1),-1):1-(2*re/S%2+2)%2:1-4*C(Math.round(re/S)-re/S):Math.sin(re),j=(f?1-y+y*Math.sin(S*A/f):1)*(o>4?j:w(j)*C(j)**s)*(A<r?A/r:A<r+v?1-(A-r)/v*(1-_):A<r+v+i?_:A<k-g?(k-A-g)/a*_:0),j=g?j/2+(g>A?0:(A<k-g?1:(k-A)/g)*ne[A-g|0]/2/e):j,b&&(j=pe=ue*F+le*(F=de)+ce*(de=j)-se*fe-oe*(fe=pe))),ie=(n+=c+=l)*Math.cos(m*ee++),re+=ie+ie*p*(A*A*S%2-1),te&&++te>d&&(n+=u,E+=u,te=0),f&&!(++D%f)&&(n=E,c=T,te||=1);return ne},getNote:function(e=0,t=440){return t*2**(e/12)}},Nr={lane:{volume:.5,randomness:.02,frequency:520,attack:.005,sustain:.01,release:.05,slide:6},bump:{volume:.35,randomness:0,frequency:160,sustain:.01,release:.05,shape:4},jump:{volume:.7,randomness:.02,frequency:330,attack:.01,sustain:.04,release:.12,shape:1,slide:5},land:{volume:.6,randomness:.04,frequency:150,attack:.002,sustain:.015,release:.09,shape:0,slide:-1.2,pitchJump:-40,pitchJumpTime:.02},roll:{volume:.5,randomness:.02,frequency:260,attack:.01,sustain:.12,release:.2,slide:-1.6,noise:.6},drop:{volume:.4,randomness:0,frequency:700,sustain:.03,release:.08,slide:-14},modem:{volume:.22,randomness:0,frequency:1250,attack:.02,sustain:.7,release:.35,shape:2,pitchJump:-420,pitchJumpTime:.11,repeatTime:.17,tremolo:.35,bitCrush:.25},shift:{volume:.45,randomness:0,frequency:380,sustain:.05,release:.12,slide:11},hit:{volume:1,randomness:0,frequency:190,attack:.005,sustain:.09,release:.22,shape:1,shapeCurve:.4,pitchJump:-60,pitchJumpTime:.07,bitCrush:.2},nearMiss:{volume:.5,randomness:0,frequency:1320,sustain:.03,release:.14,pitchJump:440,pitchJumpTime:.04},byte:{volume:.35,randomness:.01,frequency:990,sustain:.02,release:.09,shape:1,pitchJump:330,pitchJumpTime:.035},caught:{volume:1,randomness:0,frequency:392,attack:.01,sustain:.22,release:.5,shape:1,slide:-.9,pitchJump:-98,pitchJumpTime:.13,repeatTime:.13},revive:{volume:.8,randomness:0,frequency:392,attack:.01,sustain:.18,release:.4,shape:1,slide:1.2,pitchJump:131,pitchJumpTime:.09,repeatTime:.09},brush:{volume:.28,randomness:.04,frequency:210,sustain:.005,release:.045,shape:4,slide:-3},grumble:{volume:.4,randomness:.04,frequency:104,attack:.01,sustain:.07,release:.12,shape:2,slide:-.35,pitchJump:26,pitchJumpTime:.07},tier:{volume:.5,randomness:0,frequency:660,attack:.01,sustain:.08,release:.3,shape:1,pitchJump:330,pitchJumpTime:.09},count:{volume:.45,randomness:0,frequency:520,sustain:.03,release:.09,shape:1},bonusPick:{volume:.55,randomness:0,frequency:587,attack:.005,sustain:.05,release:.14,shape:1,pitchJump:294,pitchJumpTime:.07},bonusUse:{volume:.6,randomness:0,frequency:330,attack:.01,sustain:.1,release:.22,shape:1,slide:9},bonusEnd:{volume:.35,randomness:0,frequency:520,sustain:.03,release:.12,shape:1,slide:-7},shieldBreak:{volume:.6,randomness:.02,frequency:880,sustain:.02,release:.2,shape:1,slide:-9,noise:.2},prankThrow:{volume:.5,randomness:0,frequency:392,attack:.01,sustain:.06,release:.18,shape:2,slide:14},prankOmen:{volume:.6,randomness:0,frequency:740,attack:.005,sustain:.09,release:.12,shape:2,pitchJump:-185,pitchJumpTime:.05,repeatTime:.1},prankHit:{volume:.6,randomness:.02,frequency:233,attack:.01,sustain:.1,release:.3,shape:2,slide:-6},smash:{volume:.5,randomness:.05,frequency:150,sustain:.02,release:.14,shape:4,slide:-3},tally:{volume:.22,randomness:0,frequency:1180,sustain:.008,release:.03,shape:1},swish:{volume:.3,randomness:0,frequency:260,sustain:.07,release:.16,slide:7},buy:{volume:.6,randomness:0,frequency:523,attack:.005,sustain:.09,release:.28,shape:1,pitchJump:262,pitchJumpTime:.07,repeatTime:.07},deny:{volume:.4,randomness:0,frequency:150,sustain:.05,release:.1,shape:2,slide:-1},choose:{volume:.35,randomness:0,frequency:700,sustain:.015,release:.05,shape:1},chirp:{volume:.4,randomness:.03,frequency:860,attack:.004,sustain:.03,release:.07,shape:1,slide:2,pitchJump:240,pitchJumpTime:.05},gulp:{volume:.5,randomness:.03,frequency:190,attack:.005,sustain:.03,release:.16,shape:2,slide:-5},restart:{volume:.5,randomness:0,frequency:440,sustain:.05,release:.15,shape:1,pitchJump:220,pitchJumpTime:.06},win:{volume:.7,randomness:0,frequency:523,attack:.01,sustain:.22,release:.5,shape:1,pitchJump:262,pitchJumpTime:.1,repeatTime:.1,sustainVolume:.8},pause:{volume:.35,randomness:0,frequency:520,sustain:.03,release:.1,shape:1,slide:-3}},Pr={gap:.35,steps:[0,2,4,5,7,9,11,12]},Fr={},Ir=[`volume`,`randomness`,`frequency`,`attack`,`sustain`,`release`,`shape`,`shapeCurve`,`slide`,`deltaSlide`,`pitchJump`,`pitchJumpTime`,`repeatTime`,`noise`,`modulation`,`bitCrush`,`delay`,`sustainVolume`,`decay`,`tremolo`,`filter`],Lr=.3/.8;function Y(e,t=1){if(Fr[e]=(Fr[e]??0)+1,Mr.audioContext.state!==`running`||Dr.sfx<=0)return;Mr.volume=Lr*Dr.sfx;let n=Nr[e];jr(...Ir.map(e=>t!==1&&(e===`frequency`||e===`pitchJump`)&&n[e]!==void 0?n[e]*t:n[e]))}var Rr=[];function zr(e){Rr.push(e)}function Br(){let e=Mr.audioContext;e.state===`suspended`&&e.resume().then(()=>{for(let e of Rr)e()})}var Vr=()=>Mr.audioContext,Hr=.7,Ur=.25,Wr=2,Gr=.12,Kr=50,qr={track:``,music:vr.name,started:0,section:``,bridges:0,hits:0},Jr=null;function Yr(){if(Jr)return Jr;let e=Vr(),t=e.createGain();t.gain.value=0,t.connect(e.destination);let n=e.createBiquadFilter();n.type=`lowpass`,n.frequency.value=2e4,n.Q.value=.7,n.connect(t);let r=e.createGain();r.connect(n);let i={};for(let t of _r)i[t]=e.createGain(),i[t].gain.value=t===`alarm`?0:1,i[t].connect(r);let a=e.createGain();return a.gain.value=Wr,a.connect(n),Jr={master:t,filter:n,gate:r,layers:i,shots:a},Jr}var Xr=new Map,Zr=new Map;function Qr(e){let t=Zr.get(e);return t||(t=fetch(`./${e}`).then(e=>e.ok?e.arrayBuffer():Promise.reject(Error())).then(e=>Vr().decodeAudioData(e)).catch(()=>null).then(t=>(Xr.set(e,t),t)),Zr.set(e,t)),t}var $r=vr.run;vr.silent||Qr(`music/${vr.menu.file}`);var ei=e=>Object.keys(e.parts);function ti(e,t=$r){let{file:n}=t.parts[e];return t.layers?t.layers.map(e=>[e,`${t.dir}${n}-${e}.ogg`]):[[`base`,`${t.dir}${n}.ogg`]]}var ni=e=>`${$r.dir}${e}.ogg`,ri=e=>`${e}.ogg`,ii=e=>Xr.get(e)??null,ai=!1;function oi(){if(ai||vr.silent)return;ai=!0;let e=Promise.resolve(),t=[...new Set(ei($r).map(e=>$r.parts[e].file))];for(let n of t){let t=ei($r).find(e=>$r.parts[e].file===n)??``;e=e.then(()=>Promise.all(ti(t).map(([,e])=>Qr(e))).then(()=>{}))}let n=[...Object.values($r.bridges??{}),...Object.values($r.entry??{})].map(e=>ni(e??``)),r=[$r.end,$r.turbo].map(ri);e.then(()=>Promise.all([...n,...r].map(Qr)))}var si=e=>ii(ti(e)[0][1])!==null,X={on:!1,cur:null,next:null,until:0,after:`z1`,bent:!1,afterBar:null,target:`z1`,over:null,distance:0,danger:0,shots:[],timer:0},ci=0,li=e=>ei($r).indexOf(e);function ui(e,t,n){let r=Vr(),i=Yr(),a=$r.parts[e],o=a.rate??1,s=n??a.from??0,c={section:e,start:t,len:0,bar:0,rate:o,firstBar:s,sources:[],gains:[]};for(let[n,l]of ti(e)){let e=ii(l);if(!e)continue;let u=e.duration/a.bars,d=s*u,f=r.createBufferSource();f.buffer=e,f.playbackRate.value=o;let p=r.createGain();f.connect(p).connect(i.layers[n]),f.start(t,d),c.sources.push(f),c.gains.push(p),n===`base`&&(c.len=(e.duration-d)/o,c.bar=u/o)}if(!c.len){for(let e of c.sources)e.stop();return null}return c}function di(e,t,n=.015){let r=Vr().currentTime,i=Math.max(t,r+n);for(let t of e.gains)t.gain.cancelScheduledValues(r),t.gain.setValueAtTime(t.gain.value,Math.max(r,i-n)),t.gain.linearRampToValueAtTime(0,i);for(let t of e.sources)t.stop(i+.01)}function fi(e,t,n=!0){let r=ii(e);if(!r)return 0;let i=Vr().createBufferSource();return i.buffer=r,i.connect(Yr().shots),i.start(t),n&&(X.shots.push(i),i.onended=()=>X.shots=X.shots.filter(e=>e!==i)),r.duration}var pi=()=>[X.cur,X.next].filter(e=>e!==null);function mi(e){let t=Vr().currentTime;for(let n of pi())di(n,t+e,e);for(let n of X.shots)n.stop(t+e);X.shots=[],X.cur=X.next=null,qr.section=``,X.bent=!1,X.afterBar=null}function hi(){let e=Vr();if(!X.on||X.over||e.state!==`running`)return;let t=e.currentTime;if(X.next&&t>=X.next.start&&(X.cur=X.next,X.next=null,qr.section=X.cur.section),!X.cur&&!X.next){if(!si(X.target))return;let e=t+.05;if(X.cur=ui(X.target,e,0),!X.cur)return;let n=$r.entry?.[X.target];n&&fi(ni(n),e),X.until=e+X.cur.len,X.after=X.target,qr.section=X.target;return}let n=X.next??X.cur;if(n&&!X.bent&&li(X.target)>li(n.section)&&si(X.target)){let e=Math.max(0,Math.ceil((t+Gr-n.start)/n.bar)),r=n.start+e*n.bar,i=$r.bridges?.[`${n.section}>${X.target}`],a=i?.015:$r.fade??.015;n===X.next&&e===0?(di(n,t,.005),X.next=null):di(n,r+a,a),X.until=r+(i?fi(ni(i),r):0),i&&qr.bridges++;let o=$r.parts[n.section].cycle,s=$r.parts[X.target].cycle;X.afterBar=!i&&o&&o===s?(n.firstBar+e)%s:null,X.after=X.target,X.bent=!0}if(!X.next&&t+Gr>=X.until){let e=Math.max(X.until,t+.01),n=ui(X.after,e,X.afterBar??void 0);if(X.afterBar=null,!n)return;if(X.bent){let t=$r.entry?.[X.after];t&&fi(ni(t),e)}X.next=n,X.until=e+n.len,X.bent=!1}}function gi(){X.on=!0,X.over=null,X.distance=0;let e=Yr();e.gate.gain.cancelScheduledValues(0),e.gate.gain.value=1,clearInterval(X.timer),X.timer=window.setInterval(hi,Kr),qr.track=`run`,qr.started++}function _i(e){X.on=!1,clearInterval(X.timer),mi(e),X.over=null,qr.section=``}function vi(e){return $r.last&&e.toFinish!==null&&e.toFinish<=yr.blAt?$r.last:e.toFinish!==null&&e.toFinish<=yr.brkAt?$r.finale:$r.zones[Math.min(on(e.distance),3)-1]}function yi(e){if(!X.on)return;e.distance<X.distance-5&&(mi(.2),X.over=null),X.distance=e.distance,X.target=vi(e),e.dead&&!X.over?bi():!e.dead&&X.over===`dead`&&(X.over=null);let t=Math.min(1,Math.max(0,e.dead?0:e.danger));Math.abs(t-X.danger)>.01&&(X.danger=t,Ti()),hi()}function bi(){X.over=`dead`;let e=Vr().currentTime,{time:t,rate:n}=yr.death;X.next&&X.next.start>e&&(di(X.next,e,.005),X.next=null);for(let r of pi()){for(let i of r.sources)i.playbackRate.cancelScheduledValues(e),i.playbackRate.setValueAtTime(i.playbackRate.value,e),i.playbackRate.exponentialRampToValueAtTime(n,e+t);di(r,e+t,t*.6)}for(let t of X.shots)t.stop(e+.3);X.shots=[],X.cur=X.next=null,qr.section=``}function xi(){if(!X.on||X.over||!X.cur)return;let e=Vr().currentTime,{depth:t,down:n,up:r}=yr.hit;X.next&&X.next.start>e&&(di(X.next,e,.005),X.next=null);for(let i of pi())for(let a of i.sources){let o=a.playbackRate;o.cancelScheduledValues(e),o.setValueAtTime(o.value,e),o.linearRampToValueAtTime(t*i.rate,e+n),o.linearRampToValueAtTime(i.rate,e+n+r)}let i=(1-t)*(n+r)/2;X.bent||(X.cur.start+=i,X.until+=i),qr.hits++}function Si(){let e=X.cur;if(!X.on||X.over||!e)return;let t=Vr().currentTime;fi(ri($r.turbo),t);let n=e.bar/16,r=e.start+Math.ceil((t+.02-e.start)/n)*n,i=Yr().gate.gain,{chops:a,low:o}=yr.turbo;i.cancelScheduledValues(t),i.setValueAtTime(1,t);for(let e=0;e<a;e++)i.setValueAtTime(e%2?o:1,r+e*n/2);i.setValueAtTime(1,r+a*n/2)}function Ci(){if(!X.on||X.over||!X.cur||!ii(ri($r.end)))return!1;X.over=`won`;let e=Vr().currentTime,{stop:t,gap:n,hold:r}=yr.win;X.next&&X.next.start>e+t&&(di(X.next,e,.005),X.next=null);for(let n of pi()){for(let r of n.sources)r.playbackRate.cancelScheduledValues(e),r.playbackRate.setValueAtTime(r.playbackRate.value,e),r.playbackRate.linearRampToValueAtTime(.02,e+t);di(n,e+t,t*.5)}for(let n of X.shots)n.stop(e+t);return X.shots=[],X.cur=X.next=null,qr.section=``,fi(ri($r.end),e+t+n,!1),ci=e+t+n+r,!0}var wi={wanted:null,ducked:!1,playing:null,waiting:0};function Ti(){let e=Vr();if(e.state!==`running`)return;let t=e.currentTime,n=Yr();oi(),n.master.gain.setTargetAtTime(Dr.music*Ur*(wi.ducked?br.gain:1),t,Hr/4);let r=X.on?yr.danger.calm+(2e4-yr.danger.calm)*X.danger:2e4;n.filter.frequency.setTargetAtTime(wi.ducked?br.cutoff:r,t,yr.danger.smooth/3),n.layers.alarm.gain.setTargetAtTime(X.danger,t,yr.danger.smooth/3);let i=vr.silent?null:wi.wanted;if(X.on&&i!==`run`&&_i(Hr),wi.playing?.name===i||i===`run`&&X.on)return;let a=wi.playing;if(wi.playing=null,a&&(a.gain.gain.setTargetAtTime(0,t,Hr/4),a.source.stop(t+Hr)),!i)return;if(t<ci){clearTimeout(wi.waiting),wi.waiting=window.setTimeout(Ti,(ci-t)*1e3+20);return}if(i===`run`){gi();return}qr.track=``;let o=i===`menu`?vr.menu:null;o&&Qr(`music/${o.file}`).then(t=>{if(!t||wi.wanted!==i||wi.playing)return;let r=e.createBufferSource();r.buffer=t,r.loop=!0,r.loopStart=o.loopFrom??0,r.loopEnd=t.duration;let s=e.createGain();s.gain.value=0,s.gain.setTargetAtTime(o.gain,e.currentTime,a?Hr/4:.005),r.connect(s).connect(n.filter);let c=e.currentTime;r.start(c),wi.playing={name:i,source:r,gain:s,at:c},qr.track=i,qr.started++})}function Ei(e){wi.wanted!==e&&(wi.wanted=e,Ti())}function Di(e){wi.ducked!==e&&(wi.ducked=e,Ti())}kr(Ti),zr(Ti);var Oi=`dialup-dash.save`;function ki(){let e=null;try{e=localStorage.getItem(Oi)}catch{}return dr(e,J)}function Ai(e){try{return localStorage.setItem(Oi,JSON.stringify(e)),!0}catch{return!1}}function ji(){try{localStorage.removeItem(Oi)}catch{}}var Mi={start:{wait:`show`,lines:[{text:`Очистка диска запущена. Ничего личного.`},{text:`Свободно ноль байт. Начнём с тебя.`},{text:`Беги, беги. Я никуда не тороплюсь.`},{text:`Опять уборка. Опять всё на мне.`},{text:`Стой смирно, я аккуратно.`},{text:`У меня план: минус один файл до обеда.`},{text:`Забег номер {run}. Я веду журнал.`,from:6},{text:`Восстановился? Быстро. Я запомнил.`,on:2},{text:`Третий раз. Упорный листок.`,on:3},{text:`Пятый забег. Я уже узнаю твой шрифт.`,on:5},{text:`Десятый. Заведу на тебя ярлык.`,on:10},{text:`Двадцать забегов. Пора завести тебе папку.`,on:20},{text:`Пятьдесят. Мы с тобой почти коллеги.`,on:50},{text:`Сотый забег. Хозяин бы так работал.`,on:100},{text:`В прошлый раз — {last} м. Разминка?`,tag:`short`},{text:`Прошлый забег был короче моей щётки.`,tag:`short`},{text:`{last} м в прошлый раз. Я запыхался. Шучу.`,tag:`far`},{text:`Так далеко — и всё равно в Корзину. Обидно.`,tag:`far`},{text:`Твой рекорд я записал. Мету быстрее.`,tag:`record`},{text:`После того рекорда мне влетело от хозяина.`,tag:`record`}]},hit:{wait:`none`,lines:[{text:`Осторожнее. Там же написано: ошибка.`},{text:`Споткнулся? Я подожду. Шучу, не подожду.`},{text:`Вот так и теряют данные.`},{text:`Тише, тише. Я уже рядом.`},{text:`Ещё одна такая — и в Корзину.`},{text:`Меня самого не открывали с 2004-го.`,from:30}]},close:{wait:`none`,lines:[{text:`Второй раз. Третьего не будет.`},{text:`Я уже вижу твоё расширение.`},{text:`Щётка в сантиметре. Не оборачивайся.`},{text:`Совсем близко. Даже неловко.`}]},away:{wait:`gap`,lines:[{text:`Ладно. Беги пока.`},{text:`Отстал. Бак полный, вот и всё.`},{text:`Не радуйся, я просто перевожу дух.`},{text:`Далеко ушёл. Пора менять щётку.`}]},nearMiss:{wait:`gap`,lines:[{text:`Впритирку! Пожалей мои нервы.`},{text:`Ты это нарочно, да?`},{text:`Красиво. Но я всё равно догоню.`},{text:`Ещё чуть — и я бы прибрался.`}]},tier:{wait:`gap`,lines:[{text:`Дальше завалы погуще. Мне нравится.`},{text:`Трасса сложнее. Убирать стало больше.`},{text:`Тут у хозяина давно не прибрано.`}]},record:{wait:`gap`,lines:[{text:`Рекорд. Запишу в журнал очистки.`},{text:`Так далеко от меня ещё не убегали.`},{text:`Личный рекорд. Поздравляю. Стой.`}]},clean:{wait:`idle`,lines:[{text:`Что-то ты давно не спотыкался.`},{text:`Бегаешь чисто. Подозрительно.`},{text:`Я не устаю. У меня шнур длинный.`},{text:`Место само себя не освободит.`},{text:`Ну ошибись уже. Обед скоро.`}]},caught:{wait:`none`,lines:[{text:`Файл удалён. Ничего личного.`},{text:`Плюс четыре килобайта. Спасибо.`},{text:`Готово. Хочешь — восстанавливайся.`},{text:`Чисто. Люблю, когда чисто.`},{text:`В Корзине тепло, не переживай.`}]},revive:{wait:`none`,lines:[{text:`Из Корзины?! Так нечестно.`},{text:`Кто-то нажал «Восстановить». Зря.`},{text:`Откупился байтами? Я записал.`},{text:`Опять ты. Я же только прибрался.`},{text:`Корзину надо было очистить. Моя ошибка.`}]},prank:{wait:`gap`,lines:[{text:`Не влезай — убьёт. Это я про себя.`},{text:`Лови подарок. Без вирусов. Почти.`},{text:`Это не я. Это обновление системы.`},{text:`Немного помех, чтобы не скучал.`},{text:`Сюрприз от службы очистки.`}]}},Z={sky:`#3A8DFF`,skyDeep:`#1E6FD9`,haze:`#BFE4FF`,grass:`#5DBB2F`,grassLight:`#7CCB45`,grassDeep:`#46A324`,trackA:`#EAF4FF`,trackB:`#CFE6FF`,white:`#FFFFFF`,line:`#9DB9E8`,steel:`#C9D6EA`,blue:`#3A8DFF`,deepBlue:`#0A3FA8`,ink:`#16296B`,byte:`#FFD23F`,byteDeep:`#F2B200`,danger:`#FF5A1F`,prank:`#8E44FF`,cyan:`#19C6D1`,sun:`#FFF1D0`,magenta:`#F0479A`,skyGel:`#6CC8F0`,gold:`#FFC21F`,lime:`#8EDC2A`},Ni={magnet:{name:`Магнит`,hint:`байты со всех полос летят к вам`,color:Z.magenta},shield:{name:`Антивирус`,hint:`отобьёт один удар`,color:Z.cyan},dash:{name:`Турбо`,hint:`рывок сквозь препятствия`,color:Z.skyGel},double:{name:`Двойной клик`,hint:`каждый байт — за два`,color:Z.gold},jump:{name:`Page Up`,hint:`прыжок выше окон ошибок`,color:Z.lime}},Pi={novice:{name:`Новичок`,hint:`разгон медленнее`},normal:{name:`Нормальная`,hint:`как задумано`},hardcore:{name:`Хардкор`,hint:`разгон быстрее`},chaos:{name:`Не влезай`,hint:`хардкор + пакости`}},Fi=[{name:`Тэкс`,ext:`.txt`,face:{eyes:`oval`,mouth:`smile`},accent:Z.blue,about:`блокнотный листок`,says:`бегу бегу бегу только не в корзину`,intro:[`ой ой ой это же про нас`,`бегу бегу бегу только не в корзину`],ending:`добежал добежал добежал копируй меня скорей`,trait:{name:`Черновик`,plus:`отрыв от Чистильщика возвращается быстрее`,minus:`бонусы действуют короче`}},{name:`Бит`,ext:`.mp3`,face:{eyes:`happy`,mouth:`open`},accent:Z.cyan,about:`музыкальный файл`,says:`Раз-два — и я за дверь, поймай меня теперь!`,intro:[`Тук-тук — что за звук? Щётки стук!`,`Раз-два — и я за дверь, поймай меня теперь!`],ending:`Раз-два — и я в сети, попробуй-ка смети!`,trait:{name:`В ритме`,plus:`проход впритирку даёт байты и больше отрыва`,minus:`после удара дольше приходит в себя`}},{name:`Зип`,ext:`.zip`,face:{eyes:`sleepy`,mouth:`flat`},accent:Z.byte,about:`архив, ужат до предела`,says:`Кор. гов.: не дог.!`,intro:[`Вним.: очист. диска. Это за нами.`,`Кор. гов.: не дог.!`],ending:`Цель дост. Нач. копир.`,trait:{name:`Плотный архив`,plus:`каждый байт считается за полтора`,minus:`отрыв возвращается медленнее`}},{name:`Снимок`,ext:`.jpg`,face:{eyes:`shiny`,mouth:`grin`},accent:Z.grass,about:`фото с отпуска`,says:`Я единственный кадр с того лета, меня нельзя стирать.`,intro:[`Опять уборка? Я же единственный кадр с лета.`,`Меня нельзя стирать. Меня ещё не досмотрели.`],ending:`Пусть меня увидит кто-нибудь ещё.`,trait:{name:`Вспышка`,plus:`первый удар за забег не отнимает отрыв`,minus:`медленнее меняет полосу`}},{name:`Экзе`,ext:`.exe`,face:{eyes:`sharp`,mouth:`smirk`},accent:Z.deepBlue,about:`программа с характером`,says:`Я запускаюсь с первого раза. В отличие от некоторых.`,intro:[`Спокойно. Программы не удаляют. Наверное.`,`Запускаю бег. С первого раза, как всегда.`],ending:`Запускаю копирование. С первого раза.`,trait:{name:`Фоновый режим`,plus:`бонусы действуют на 25 % дольше`}},{name:`Док`,ext:`.doc`,accent:Z.steel,face:{eyes:`round`,mouth:`tiny`}},{name:`Гиф`,ext:`.gif`,accent:Z.byteDeep,face:{eyes:`uneven`,mouth:`teeth`}},{name:`Лог`,ext:`.log`,accent:Z.ink,face:{eyes:`dot`,mouth:`wave`}}];function Ii(e){return Fi.find(t=>t.ext===`.${e}`)??Fi[0]}var Li=`cubic-bezier(0.45, 0, 0.2, 1)`,Ri={transform:`none`,opacity:`1`},zi={transform:`translateX(-6%) scale(1.16)`,opacity:`0`},Bi={transform:`translateX(6%) scale(1.16)`,opacity:`1`};function Vi(e,t,n){let r=t?`in`:`out`;if((e.dataset.glide??(e.hidden?`out`:`in`))===r)return;e.dataset.glide=r;let i=getComputedStyle(e),a=e.hidden?n:{transform:i.transform,opacity:i.opacity};for(let t of e.getAnimations())t.cancel();e.hidden=!1;let o=e.animate([a,t?Ri:n],{duration:700,easing:Li,fill:`forwards`});o.onfinish=()=>{e.dataset.glide===`out`&&(e.hidden=!0)}}var Hi=[`blue`,`white`,`green`,`blue`,`white`,`blue`,`green`],Ui=360,Wi=45,Gi=380,Ki=60,qi=`-104%`,Ji=`-17%`,Yi=`74%`,Xi=(Hi.length-1)/2*Wi,Zi=Ui+Xi;function Qi(e,t={}){let{dir:n=1,slow:r=1,done:i}=t,a=document.createElement(`div`);a.className=`curtain`,n<0&&(a.style.scale=`-1 1`),document.body.append(a);let o=Hi.length,s=Hi.map((e,t)=>{let n=document.createElement(`div`);return n.className=`curtain-band ${e}`,n.style.top=`calc(${t*100/o}% - 6px)`,n.style.height=`calc(${100/o}% + 12px)`,n.style.translate=`${qi} 0`,a.append(n),{el:n,lag:Math.abs(t-(o-1)/2)*Wi}}),c=[],l=(e,t)=>void c.push(window.setTimeout(t,e*r)),u=(e,t,n,i)=>{for(let{el:a,lag:o}of s)a.animate([{translate:`${e} 0`},{translate:`${t} 0`}],{duration:n*r,delay:o*r,easing:i,fill:`both`});Y(`swish`)},d=!1,f=!1,p=()=>{d||e(),d=!0},m=e=>{f||(f=!0,c.forEach(clearTimeout),p(),a.remove(),e&&i?.())};return u(qi,Ji,Ui,`cubic-bezier(0.2, 0.9, 0.3, 1.05)`),l(Zi,p),l(Zi+Ki,()=>{for(let{el:e}of s)for(let t of e.getAnimations())t.cancel();u(Ji,Yi,Gi,`cubic-bezier(0.6, 0, 0.8, 0.4)`)}),l(Zi+Ki+Gi+Xi,()=>m(!0)),{finish:()=>m(!1)}}var $i=[`menu`,`settings`],ea={menu:zi,settings:Bi},ta=300,na=Object.fromEntries($i.map(e=>[e,{el:null,on:!1}])),ra=new Set,ia=Number(new URLSearchParams(location.search).get(`fxslow`)??1),aa=null,oa=!1,sa=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches;function ca(e,t,n=1){aa?.finish();let r=()=>{oa=!0,e(),queueMicrotask(()=>oa=!1)};if(sa()){r(),t();return}let i={finish(){aa===i&&(aa=null,a.finish(),t())}};aa=i;let a=Qi(r,{dir:n,slow:ia,done:()=>i.finish()})}function la(e,t){na[e].el=t}function ua(e,t){let n=na[e];n.el&&n.on!==t&&(n.on=t,ra.size||queueMicrotask(da),ra.add(e))}function da(){let e=[...ra];if(ra.clear(),oa){for(let t of e){let{el:e,on:n}=na[t];for(let t of e.getAnimations())t.cancel();e.style.transform=``,e.hidden=!n,e.dataset.glide=n?`in`:`out`}return}aa?.finish();let t=e.filter(e=>!na[e].on),n=e.filter(e=>na[e].on);if(t.length===1&&n.length===1&&!sa())ma(t[0],n[0]);else{fa(ta,!0);for(let t of e)Vi(na[t].el,na[t].on,ea[t])}}function fa(e,t){let n=document.documentElement.style;n.setProperty(`--enter-delay`,`${e}ms`),n.setProperty(`--enter-shift`,t?`56px`:`0px`)}function pa(){for(let e of $i){let{el:t,on:n}=na[e];if(t){for(let e of t.getAnimations())e.cancel();t.style.transform=``,t.hidden=!n,t.dataset.glide=n?`in`:`out`}}aa=null}function ma(e,t){let n=na[e].el,r=na[t].el;for(let e of[n,r])for(let t of e.getAnimations())t.cancel();n.hidden=!1,r.hidden=!0,fa(Zi,!1);for(let e of document.querySelectorAll(`.gym-dialog`))e.style.animation=`none`,e.offsetWidth,e.style.animation=``;let i={finish(){aa===i&&(a.finish(),pa())}};aa=i;let a=Qi(()=>{n.hidden=!0,r.hidden=!1},{dir:t===`menu`?-1:1,slow:ia,done:()=>i.finish()})}var ha=e=>{let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)},ga=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},_a=[`#ffd23f`,`#8e44ff`,`#19c6d1`,`#ff7a2f`,`#3a8dff`,`#5dbb2f`],va={confetti:28,pixels:24,dust:14,speed:1,glow:1};function ya(e){let t=document.createElement(`i`);return t.className=e,t}function ba(e,t,n){let r=ya(`comic-fx comic-fx-${e.kind}`);e.color&&r.style.setProperty(`--glow`,e.color),t.append(r);let i=Array.from({length:va[e.kind]},(t,n)=>{let i=ya(`comic-p`);return e.kind===`confetti`&&(i.style.background=_a[n%_a.length]),r.append(i),i});return{fx:e,frame(t,a,o,s,c){let l=t-e.at,u=l>=0&&l<e.len;if(r.hidden=!u,!u)return;let d=1-ga((l-e.len+.4)/.4);if(r.style.opacity=String(d),e.kind===`glow`){let t=(e.size??6)/100*s,n=.75+.25*Math.sin(l*9);r.style.transform=`translate(${a-t}px, ${o-t}px) scale(${ga(l/.5)*n})`,r.style.width=r.style.height=`${t*2}px`}else e.kind===`speed`?(r.style.setProperty(`--sx`,`${a/s*100}%`),r.style.setProperty(`--sy`,`${o/c*100}%`),i[0].style.transform=`translate(${a}px, ${o}px) rotate(${Math.floor(l*14)*3.7}deg)`,r.style.opacity=String(d*ga(l/.15)*.85)):i.forEach((t,r)=>{let i=ha(n*97+r),u=ha(n*97+r+.5),d=ha(n*97+r+.25),f,p,m=0,h=1,g;if(e.kind===`confetti`){let e=2.6+u*1.6,t=(l+d*e)%e/e;f=i*s+Math.sin(t*9+r)*s*.03,p=-.08*c+t*c*1.15,m=t*720*(u>.5?1:-1),g=.7+d*.6}else if(e.kind===`pixels`){let e=i*Math.PI*2,t=(.12+u*.28)*s,n=Math.min(1,l/(.9+d*.8));f=a+Math.cos(e)*t*Math.sqrt(n),p=o+Math.sin(e)*t*Math.sqrt(n)-n*c*.05,h=1-n,g=.5+d*.9}else{let e=Math.PI+i*Math.PI,t=Math.min(1,l/(.7+u*.6)),n=(.08+d*.16)*s;f=a+Math.cos(e)*n*Math.sqrt(t),p=o+Math.sin(e)*n*.45*Math.sqrt(t),h=(1-t)*.9,g=.6+t*1.6+d*.5}t.style.transform=`translate(${f}px, ${p}px) rotate(${m}deg) scale(${g})`,t.style.opacity=String(h)})}}}function xa(e){let t={sky:ya(`comic-mood comic-mood-sky`),alarm:ya(`comic-mood comic-mood-alarm`),run:ya(`comic-mood comic-mood-run`)},n=Array.from({length:3},()=>ya(`comic-sheen`));t.sky.append(...n);let r=ya(`comic-rays`);t.alarm.append(r);let i=Array.from({length:9},()=>ya(`comic-streak`));t.run.append(ya(`comic-goal`),...i);let a=ya(`comic-orbs`),o=Array.from({length:14},()=>ya(`comic-orb`));return a.append(...o),e.append(t.sky,t.alarm,t.run,a),{frame(e,a){for(let e of Object.keys(t))t[e].hidden=a[e]<=.001,t[e].style.opacity=String(a[e]);o.forEach((t,n)=>{let r=14+ha(n+1)*10,i=(e+ha(n+7)*r)%r/r,a=ha(n+11)*100+Math.sin(i*6+n)*3,o=110-i*125;t.style.transform=`translate(${a}vw, ${o}vh) scale(${.35+ha(n+13)*1.1})`}),a.sky>0&&n.forEach((t,n)=>{let r=(e*(.05+ha(n+21)*.04)+ha(n+23))%1;t.style.transform=`translate(${-80+r*200}vw, ${15+n*28}vh)`,t.style.opacity=String(Math.sin(r*Math.PI))}),a.alarm>0&&(r.style.transform=`translate(-50%, -50%) rotate(${e*10}deg)`),a.run>0&&i.forEach((t,n)=>{let r=(e*(.5+ha(n)*.4)+ha(n+2))%1;t.style.transform=`translate(${-20+r*140}vw, ${6+ha(n+4)*88}vh)`,t.style.opacity=String(Math.sin(r*Math.PI)*.8)})}}}var Sa=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},Ca=e=>{let t=Math.min(1,Math.max(0,e));return 1+2.70158*(t-1)**3+1.70158*(t-1)**2},wa=(e,t,n)=>e+(t-e)*n,Ta=e=>1-(1-Math.min(1,Math.max(0,e)))**3,Ea={from:[92,96],to:[70,63],move:[.25,.8],click:1.3},Da={bright:.62,sat:.55},Oa=.92;function ka(e,t,n=``){let r=document.createElement(e);return r.className=t,n&&(r.textContent=n),r}function Aa(){let e=ka(`div`,`comic`);e.hidden=!0,document.body.append(e);let t=xa(e),n=null,r=[],i=!1;function a(e,t){let n=ka(`span`,``),r=ka(`span`,`comic-rest`,t);return e.append(n,r),{text:t,shown:n,rest:r,count:-1}}function o(n,i,o,c){e.replaceChildren(),t=xa(e),r=n.pages.map((t,r)=>{let l=ka(`div`,`comic-page`);l.style.gridTemplate=t.grid;let u=t.panels.map((e,t)=>{let a=ka(`div`,`comic-panel`);a.style.gridArea=e.area;let c=null;e.img?(c=new Image,c.decoding=`async`,c.alt=``,c.src=`${n.dir}/${e.img.replace(`{hero}`,i)}.webp`,c.decode().catch(()=>void 0),a.append(c)):a.append(s(e.win??`clean`,o));let u=(e.fx??[]).map((e,n)=>ba(e,a,r*10+t*3+n)),d=ka(`i`,`comic-flash`);return a.append(d),l.append(a),{box:a,img:c,flash:d,fx:u}}),d=t.marks.map(e=>{let t=ka(`div`,`comic-${e.kind}`),n=e.byHero?.[i];t.style.cssText=n?.[0]??e.place;let r=e.text??``;if(e.line!==void 0){let i=c(e.line);if(r=i.text,e.kind===`bubble`){let r=ka(`b`,``,i.name);r.style.setProperty(`--who`,i.color),t.append(r),t.style.setProperty(`--tail`,`${n?.[1]??e.tail??30}%`),e.up&&t.classList.add(`up`)}}let o=[],s=null;return e.kind===`sfx`?(o=[...r].map(e=>ka(`span`,`comic-letter`,e)),t.append(...o)):e.kind!==`shake`&&(s=a(t,r)),e.tilt&&t.style.setProperty(`--tilt`,`${e.tilt}deg`),e.kind!==`shake`&&u[e.panel].box.append(t),{node:t,typed:s,letters:o}});return e.append(l),{page:l,panels:u,marks:d}})}function s(e,t){let n=ka(`div`,`comic-sys`),r=e=>`<div class="win"><div class="win-title">${e}<span class="win-dots"><i></i><i></i><i></i></span></div>`;if(e===`clean`)return n.innerHTML=r(`Недостаточно места`)+`<div class="win-body"><b>На диске C: свободно 0 байт из 40 ГБ.</b>Удалить ненужные файлы?<span class="comic-meter"><i></i></span><span class="comic-btns"><span>Отмена</span><span class="go">Очистить диск</span></span></div></div><span class="comic-cursor"><svg viewBox="0 0 12 19" width="100%" height="100%"><path d="M1 1v15l3.6-3.4 2.6 5.6 2.4-1.1-2.6-5.5H12z" fill="#fff" stroke="#16296b" stroke-width="1.2" stroke-linejoin="round"/></svg></span>`,n;let i=e===`done`;return n.innerHTML=r(i?`Копирование завершено`:`Копирование`)+`<div class="win-body"><b></b>Скопировано: <span class="comic-pct">${i?100:0}</span> %<span class="comic-meter ${e}"><i></i></span>`+(i?`<span class="comic-btns"><span class="go">Готово</span></span>`:``)+`</div></div>`,n.querySelector(`b`).textContent=`${t} → Интернет`,n}function c(e,t,n,r,i){let a=n.page.offsetWidth,o=n.page.offsetHeight,s={x:a/2,y:o/2,z:1},c=e=>{if(e<0)return s;let r=n.panels[e].box,i=Math.min(a/r.offsetWidth,o/r.offsetHeight)*Oa;return{x:r.offsetLeft+r.offsetWidth/2,y:r.offsetTop+r.offsetHeight/2,z:Math.max(1,Math.min(t.panels[e].zoom??1.3,i))}},l=t.panels.map((e,t)=>({at:e.at,panel:t}));l.push({at:i-e.overview,panel:-1});let u=0;l.forEach((e,t)=>{r>=e.at&&(u=t)});let d=c(u>0?l[u-1].panel:l[0].panel),f=c(l[u].panel),p=u>0?Ta((r-l[u].at)/e.cam):1,m=wa(d.z,f.z,p),h={x:a/2-wa(d.x,f.x,p)*m,y:o/2-wa(d.y,f.y,p)*m,z:m},g=u>0?l[u-1].panel:l[0].panel;return{cam:h,focus:l[u].panel,was:g,k:p}}function l(e,t,n,r,i){let a=e.box.offsetWidth,o=e.box.offsetHeight,s=e.img;if(!s||!s.naturalWidth)return{x:t/100*a,y:n/100*o,w:a,h:o};let c=Math.max(a/s.naturalWidth,o/s.naturalHeight),l=s.naturalWidth*c,u=s.naturalHeight*c,d=(a-l)/2,f=(o-u)*i/100,p=d+l*t/100,m=f+u*n/100;return{x:a*.5+(p-a*.5)*r,y:o*.45+(m-o*.45)*r,w:a,h:o}}return{show(t,r,i,a){n=t,o(t,r,i,a),e.hidden=!1,e.style.transition=``,e.style.opacity=`1`},frame(a){if(!n)return;let o=n,s={sky:0,alarm:0,run:0};o.pages.forEach((e,t)=>{let n=o.pages[t+1]?.at??o.end,i=r[t],u=t===0?1:Sa((a-e.at)/o.turn),d=t===o.pages.length-1?0:Sa((a-n)/o.turn);s[e.mood]+=u-d;let f=1-u-d,p=(t===0||a>=e.at)&&a<n+o.turn;if(i.page.hidden=!p,!p)return;i.page.style.opacity=String(1-Sa((a-o.end)/o.dip));let{cam:m,focus:h,was:g,k:_}=c(o,e,i,a,n);i.page.style.transform=`translateX(${f*110}%) rotate(${f*4}deg) translate(${m.x}px, ${m.y}px) scale(${m.z})`,e.panels.forEach((t,r)=>{let s=i.panels[r],{box:c,img:u}=s,d=(a-t.at)/.45;c.style.opacity=String(Sa(d*1.6));let f=d>=1?1:.9+.1*Ca(d),p=e.marks.filter(e=>e.panel===r&&e.kind===`shake`&&a>=e.at).reduce((e,t)=>Math.min(e,a-t.at),1/0),m=p<.4?(1-p/.4)*7:0,v=m*Math.sin(p*70),y=m*Math.cos(p*55)*.6;s.flash.style.opacity=String(p<.2?(1-p/.2)*.75:0),c.style.transform=`translate(${v}px, ${y+(1-Sa(d))*24}px) scale(${f}) rotate(${t.tilt??0}deg)`;let b=e=>+(e<0||e===r),x=wa(b(g),b(h),_);c.style.filter=x>=1?``:`brightness(${wa(Da.bright,1,x)}) saturate(${wa(Da.sat,1,x)})`;let S=1,C=50;if(!u&&t.win===`copy`){let e=.9*Ta((a-t.at-o.cam)/(n-t.at-o.cam));c.querySelector(`.comic-meter i`).style.width=`${e*100}%`;let r=c.querySelector(`.comic-pct`),i=String(Math.round(e*100));r.textContent!==i&&(r.textContent=i)}else if(u||t.win!==`done`){if(!u){let e=Sa((a-t.at-Ea.move[0])/Ea.move[1]),n=c.querySelector(`.comic-cursor`);n.style.left=`${wa(Ea.from[0],Ea.to[0],e)}%`,n.style.top=`${wa(Ea.from[1],Ea.to[1],e)}%`;let r=a-t.at-Ea.click;c.querySelector(`.go`).classList.toggle(`pressed`,r>=0&&r<.25),c.querySelector(`.comic-meter`).classList.toggle(`run`,r>=0)}else if(S=1.1-.1*Sa((a-t.at)/Math.max(1,n+o.turn-t.at)),u.style.transform=`scale(${S})`,t.pan){let e=Sa((a-t.at-.3)/t.pan[2]);C=wa(t.pan[0],t.pan[1],e),u.style.objectPosition=`50% ${C}%`}}for(let e of s.fx){let t=l(s,e.fx.x,e.fx.y,S,C);e.frame(a,t.x,t.y,t.w,t.h)}}),e.marks.forEach((e,t)=>{if(e.kind===`shake`)return;let{node:n,typed:r,letters:s}=i.marks[t],c=(a-e.at)/.35;if(n.style.opacity=String(Sa(c*2)),n.style.setProperty(`--pop`,String(c<=0?.3:c>=1?1:.3+.7*Ca(c))),r){let t=Math.max(0,Math.min(r.text.length,Math.floor((a-e.at)*o.type)));t!==r.count&&(r.count=t,r.shown.textContent=r.text.slice(0,t),r.rest.textContent=r.text.slice(t))}s.forEach((t,n)=>{let r=(a-e.at-n*.045)/.3,i=r<=0?0:r>=1?1:Ca(r),o=Math.sin(a*7+n*1.3)*5,s=Math.sin(a*9+n)*.04;t.style.transform=`translateY(${s}em) rotate(${o}deg) scale(${i})`})})}),t.frame(a,s),e.style.opacity=String(1-Sa((a-o.end-o.dip)/o.fade)),i=a<o.end+o.dip},covers:()=>i,preload(e,t){for(let n of e.pages)for(let r of n.panels){if(!r.img)continue;let n=new Image;n.src=`${e.dir}/${r.img.replace(`{hero}`,t)}.webp`,n.decode().catch(()=>void 0)}},fade(t){let r=n;i=!1,e.style.transition=`opacity ${t}ms`,e.style.opacity=`0`,window.setTimeout(()=>{n===r&&this.hide()},t)},hide(){e.style.transition=``,e.hidden=!0,e.replaceChildren(),n=null,r=[],i=!1}}}var ja=null,Ma=()=>ja?.covers()??!1;function Na(){return ja??=Aa(),ja}var Pa=.7;function Fa(e,t){let n=document.createElement(`div`);n.className=`room-count`,document.body.append(n);let r=[],i=(e,t)=>void r.push(window.setTimeout(t,e*1e3)),a=e=>{n.textContent=e,n.classList.remove(`on`),n.offsetWidth,n.classList.add(`on`)};return[3,2,1].forEach((t,n)=>i(n*e,()=>{a(String(t)),Y(`count`)})),i(3*e,()=>{a(`Беги!`),t()}),i(3*e+Pa,()=>n.remove()),{cancel(){r.forEach(clearTimeout),n.remove()}}}var Ia=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"/></svg>`,La=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z"/></svg>`,Ra=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M237.94,107.21a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z"/></svg>`,za=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M223.68,66.15,135.68,18a15.88,15.88,0,0,0-15.36,0l-88,48.17a16,16,0,0,0-8.32,14v95.64a16,16,0,0,0,8.32,14l88,48.17a15.88,15.88,0,0,0,15.36,0l88-48.17a16,16,0,0,0,8.32-14V80.18A16,16,0,0,0,223.68,66.15ZM128,120,47.65,76,128,32l80.35,44Zm8,99.64V133.83l80-43.78v85.76Z"/></svg>`,Ba=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M227.32,48.75A8,8,0,0,0,218.76,50c-28,24.22-51.72,12.48-79.21-1.13C111.07,34.76,78.78,18.79,42.76,50h0A8,8,0,0,0,40,56V224a8,8,0,0,0,16,0V179.77c26.79-21.16,49.87-9.75,76.45,3.41,16.4,8.11,34.06,16.85,53,16.85,13.93,0,28.54-4.75,43.82-18a8,8,0,0,0,2.76-6V56A8,8,0,0,0,227.32,48.75ZM56,160.44V109.88c16.85-11.28,32.64-11.59,48-7.34v51.74C88.87,150.47,72.87,150.71,56,160.44ZM104,50.87c9.25,2.83,18.61,7.45,28.45,12.32,11.26,5.57,23.11,11.43,35.55,14.56v51.74c15.35,4.25,31.14,3.94,48-7.35v50.11c-16.87,13.32-32.27,13.72-48,8.91V129.49c-21.62-6-42.38-21-64-26.95Z"/></svg>`,Va=[`aero`,`mini`,`vitrina`],Ha=new URLSearchParams(location.search).get(`style`),Ua=Ha&&Va.includes(Ha)?Ha:`aero`;window.addEventListener(`keydown`,e=>{if(e.code!==`F8`)return;e.preventDefault();let t=new URL(location.href);t.searchParams.set(`style`,Va[(Va.indexOf(Ua)+1)%Va.length]),location.href=t.href});function Wa(){let e=document.createElement(`span`);return e.className=`byte-chip`,e.innerHTML=za,e}var Ga=.7;function Ka(){return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--frame-y`))||32}function qa(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}function Ja(e,t,n){let r=qa(e,`${t} lv-fx`.trim(),n);return r.dataset.text=n,r}var Ya=`#0b1e5b`,Xa={byte:`<svg viewBox="0 0 64 64"><g stroke="${Ya}" stroke-width="5" stroke-linejoin="round">
    <path d="M32 5 58 18 32 31 6 18Z" fill="#ffe680"/>
    <path d="M6 18 32 31V59L6 46Z" fill="#ffd000"/>
    <path d="M58 18 32 31V59L58 46Z" fill="#e09a00"/></g></svg>`,flag:`<svg viewBox="0 0 64 64"><g stroke="${Ya}" stroke-width="5" stroke-linejoin="round">
    <path d="M12 6V60" stroke-linecap="round"/>
    <path d="M12 8H56V36H12Z" fill="#fff"/></g>
    <g fill="${Ya}"><path d="M23 8H34V22H23ZM45 8H56V22H45ZM12 22H23V36H12ZM34 22H45V36H34Z"/></g></svg>`},Za={Играть:`<svg viewBox="0 0 64 64"><path d="M20 10 54 32 20 54Z" fill="#fff" stroke="${Ya}" stroke-width="6" stroke-linejoin="round"/></svg>`,Магазин:Xa.byte,Настройки:`<svg viewBox="0 0 64 64"><path fill="#fff" stroke="${Ya}" stroke-width="5" stroke-linejoin="round" d="M27 4h10l2 8 6 3 7-4 7 7-4 7 3 6 8 2v10l-8 2-3 6 4 7-7 7-7-4-6 3-2 8H27l-2-8-6-3-7 4-7-7 4-7-3-6-8-2V27l8-2 3-6-4-7 7-7 7 4 6-3Z"/><circle cx="32" cy="32" r="9" fill="${Ya}"/></svg>`};Ua!==`vitrina`&&(Object.assign(Xa,{byte:za,flag:Ba}),Object.assign(Za,{Играть:Ia,Магазин:La,Настройки:Ra}));function Qa(e,t){let n=document.createElement(`span`);n.innerHTML=t;let r=n.firstElementChild;return r.setAttribute(`class`,e),r}var $a=`<svg class="lv-emblem" viewBox="0 0 560 210" preserveAspectRatio="none"><g stroke="${Ya}" stroke-width="8" stroke-linejoin="round">
  <path d="M20 18H482L552 88V188Q552 202 538 202H20Q6 202 6 188V32Q6 18 20 18Z" fill="${Ya}" vector-effect="non-scaling-stroke"/>
  <path d="M20 6H482L552 76V174Q552 188 538 188H20Q6 188 6 174V20Q6 6 20 6Z" fill="#2e7bf0" vector-effect="non-scaling-stroke"/>
  <path d="M10 70V20Q10 10 20 10H478L520 52V70Z" fill="#4a90f0" stroke="none"/>
  <path d="M482 6V64Q482 76 494 76H552Z" fill="#bfe4ff" vector-effect="non-scaling-stroke"/></g></svg>`;function eo(t,n){let r=qa(`div`,`menu-layer`),i=qa(`div`,`win gym-dialog menu`),a=qa(`div`,`win-title`),o=qa(`span`),s=qa(`span`,`win-dots`);s.append(qa(`i`),qa(`i`),qa(`i`)),a.append(o,s);let c=qa(`div`,`win-body`);i.append(a,c),r.append(i),r.hidden=!0,t.append(r);let l=qa(`div`,`menu-live style-${Ua}`),u=qa(`h1`,`lv-logo`),d=qa(`span`,`lv-ribbon`),f=qa(`span`,`lv-ribbon-face`);f.append(Ja(`span`,``,`в бегах`)),d.append(f),u.append(Qa(`lv-emblem`,$a),Ja(`b`,``,`Файлы`),d),u.setAttribute(`aria-label`,`Файлы в бегах`);let p=qa(`div`,`lv-rows`),m=qa(`div`,`lv-hud`),h=qa(`div`,`lv-hint`);h.append(qa(`span`,`lv-key`,`↑`),qa(`span`,`lv-key`,`↓`),qa(`span`,``,`выбор`),qa(`span`,`lv-dot`,`·`),qa(`span`,`lv-key`,`Enter`),qa(`span`,``,`— выбрать`));let g=qa(`div`,`lv-foot`),_=qa(`div`,`lv-copy`,`© 2004 Файлы в бегах · Dial-Up Dash`),v=qa(`div`,`lv-keys`);v.append(g,h),l.append(u,p,m,v,_,qa(`div`,`lv-checker`)),r.append(l);function y(){if(r.hidden)return;i.style.scale=``,i.style.maxHeight=`none`;let t=e().h-2*Ka(),n=Math.min(1,Math.max(Ga,t/i.offsetHeight));n<1&&(i.style.scale=n.toFixed(3)),i.style.maxHeight=`${Math.floor(t/n)}px`}let b=[],x=null,S=!1,C={x:-1,y:-1},w=document.getElementById(`loader`)!==null;function T(){let e=b[b.length-1];if(!e){r.hidden=!0,x=null,w=!1,l.classList.remove(`lv-calm`);return}x=e.build();let t=x.rows;e.cursor=Math.min(Math.max(0,e.cursor),Math.max(0,t.length-1)),t[e.cursor]?.off&&(e.cursor=Math.max(0,t.findIndex(e=>!e.off))),r.hidden=!1;let i=x.logo===!0;i||(w=!1),l.classList.toggle(`lv-calm`,w),r.classList.toggle(`live`,i),r.classList.toggle(`side`,!i&&(x.side===!0||S)),o.textContent=x.title;let a=[];x.head&&a.push(qa(`b`,`menu-head`,x.head)),x.sub&&a.push(qa(`div`,`menu-sub`,x.sub)),x.body&&a.push(x.body);let s=i?p:qa(`div`,`menu-rows`),u=t.map((t,r)=>{let a=qa(`div`,`menu-row${r===e.cursor?` on`:``}${t.main?` main`:``}${t.adjust?` adjust`:``}${t.off?` off`:``}`);if(i&&Za[t.text]&&a.append(Qa(`lv-row-icon`,Za[t.text])),a.append(i?Ja(`span`,`menu-text`,t.text):qa(`span`,`menu-text`,t.text)),t.adjust){let n=qa(`span`,`menu-arrow`,`◀`),i=qa(`span`,`menu-arrow`,`▶`);n.addEventListener(`click`,t=>{t.stopPropagation(),e.cursor=r,D(-1)}),i.addEventListener(`click`,t=>{t.stopPropagation(),e.cursor=r,D(1)});let o=qa(`span`,`menu-value`);if(t.level!==void 0){let e=qa(`span`,`menu-level`),n=qa(`i`);n.style.width=`${Math.round(t.level*100)}%`,e.append(n),o.append(e)}else o.textContent=t.value??``;a.append(n,o,i)}else t.value&&a.append(qa(`span`,`menu-value`,t.value));return t.key&&a.append(qa(`span`,`keycap menu-key${t.key.length>1?` wide`:``}`,t.key)),a.addEventListener(`pointermove`,n=>{(n.clientX!==C.x||n.clientY!==C.y)&&(C.x=n.clientX,C.y=n.clientY,e.cursor===r||t.off||(e.cursor=r,s.querySelector(`.menu-row.on`)?.classList.remove(`on`),a.classList.add(`on`)))}),a.addEventListener(`click`,()=>{n.touch(),t.off||(e.cursor=r,O())}),a});if(s.replaceChildren(...u),i)E(x),c.replaceChildren();else{if(a.push(s),x.tiles?.length){let e=qa(`div`,`menu-tiles`);for(let t of x.tiles){let n=qa(`div`,`menu-tile ${t.icon}`),r=qa(`span`,`menu-tile-text`);r.append(qa(`strong`,``,t.value),qa(`small`,``,t.label)),n.append(t.icon===`byte`?Wa():qa(`span`,`flag-chip`),r),e.append(n)}a.push(e)}x.foot&&a.push(qa(`div`,`menu-foot`,x.foot)),c.replaceChildren(...a),y()}}function E(e){m.replaceChildren(...(e.tiles??[]).map(e=>{let t=qa(`div`,`lv-plaque ${e.icon}`);return t.title=e.label,t.append(Qa(`lv-icon`,Xa[e.icon]),Ja(`strong`,``,e.value)),t})),g.textContent=e.foot??``,g.hidden=!e.foot}function ee(e){let t=b[b.length-1],r=x?.rows??[],i=r.length;if(!(!t||r.filter(e=>!e.off).length<2)){do t.cursor=(t.cursor+e+i)%i;while(r[t.cursor].off);n.move(),T()}}function D(e){let t=b[b.length-1],r=t&&x?.rows[t.cursor];r?.adjust&&(r.adjust(e),n.move(),T())}function O(){let e=b[b.length-1],t=e&&x?.rows[e.cursor];t&&!t.off&&(t.act?(n.act(),t.act()):t.adjust&&D(1))}function te(){if(x){if(x.back)x.back();else if(b.length>1)b.pop(),T();else return;n.act()}}return window.addEventListener(`keydown`,e=>{if(!r.hidden&&!(e.ctrlKey||e.altKey||e.metaKey||/^F\d+$/.test(e.code))&&(e.stopImmediatePropagation(),n.touch(),!e.repeat||[`ArrowLeft`,`ArrowRight`,`KeyA`,`KeyD`].includes(e.code))){switch(e.code){case`ArrowUp`:case`KeyW`:ee(-1);break;case`ArrowDown`:case`KeyS`:ee(1);break;case`ArrowLeft`:case`KeyA`:D(-1);break;case`ArrowRight`:case`KeyD`:D(1);break;case`Enter`:case`NumpadEnter`:case`Space`:O();break;case`Escape`:te();break;default:{let t=b[b.length-1],n=x?.rows.findIndex(t=>t.code===e.code&&!t.off)??-1;if(!t||n<0)return;t.cursor=n,O()}}e.preventDefault()}}),{get open(){return!r.hidden},show(e,t=0){b.length=0,b.push({build:e,cursor:t}),T()},push(e,t=0){b.push({build:e,cursor:t}),T()},pop(){b.pop(),T()},close(){b.length=0,T()},setSide(e){S=e},refresh(){b.length&&T()}}}var to=[[.32,.9,`rgba(160,230,255,0.22)`,`hex`],[.55,.45,`rgba(190,255,190,0.26)`,`dot`],[.8,1.6,`rgba(255,214,150,0.16)`,`hex`],[1.12,.7,`rgba(200,170,255,0.2)`,`dot`],[1.45,2.6,`rgba(170,215,255,0.14)`,`ring`]],no=[[0,0]];for(let e=0;e<8;e++){let t=e/8*Math.PI*2;no.push([Math.cos(t)*.45,Math.sin(t)*.45],[Math.cos(t+.4)*.85,Math.sin(t+.4)*.85])}var ro=7;function io(e,t,n,r){let i=document.createElement(`div`);return i.style.cssText=`position:absolute;left:${e}%;top:${t}%;width:${n}%;aspect-ratio:1;transform:translate(-50%,-50%);${r}`,i}async function ao(e){if(await e.decode().catch(()=>{}),!e.naturalWidth)return null;let t=Math.max(1,Math.round(e.naturalHeight/e.naturalWidth*96)),n=document.createElement(`canvas`);n.width=96,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(e,0,0,96,t);let i=r.getImageData(0,0,96,t).data,a=new Uint8ClampedArray(96*t);for(let e=0;e<a.length;e++)a[e]=i[e*4+3];return{w:96,h:t,a}}function oo(e,t){let{x:n,y:r,size:i}=t,a=t.glare??1,o=document.createDocumentFragment();o.append(io(n,r,i*7,`border-radius:50%;background:radial-gradient(circle,rgba(255,250,228,0.55) 0,rgba(255,250,228,0.18) 35%,rgba(255,250,228,0) 70%)`),io(n,r,i,`border-radius:50%;background:radial-gradient(circle,#fff 0 58%,#fff8dc 72%,rgba(255,241,208,0) 100%)`));let s=document.createElement(`div`);s.style.cssText=`position:absolute;inset:0;mix-blend-mode:screen;pointer-events:none;opacity:${a}`;let c=io(n,r,i*9,`border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,248,215,0.42) 0 3deg,rgba(255,248,215,0) 5deg 14deg);-webkit-mask:radial-gradient(circle,#000 6%,rgba(0,0,0,0.5) 25%,transparent 62%);mask:radial-gradient(circle,#000 6%,rgba(0,0,0,0.5) 25%,transparent 62%)`);c.className=`menu-sun-rays`,s.append(c,io(n,r,i*3.2,`border-radius:50%;background:radial-gradient(circle,rgba(255,255,245,0.95) 0,rgba(255,250,225,0.5) 30%,rgba(255,250,225,0) 70%)`));for(let[e,t,a,o]of to){let c=n+(50-n)*e,l=r+(50-r)*e,u=o===`hex`?`background:${a};clip-path:polygon(25% 6%,75% 6%,100% 50%,75% 94%,25% 94%,0 50%)`:o===`ring`?`border-radius:50%;background:radial-gradient(circle,transparent 58%,${a} 64%,transparent 72%)`:`border-radius:50%;background:radial-gradient(circle,${a} 0,${a} 45%,transparent 70%)`;s.append(io(c,l,i*t,u))}c.animate([{transform:`translate(-50%,-50%) rotate(0deg)`},{transform:`translate(-50%,-50%) rotate(360deg)`}],{duration:14e4,iterations:1/0});function l(t){let o=t.map(async e=>({...e,mask:await ao(e.img)}));Promise.all(o).then(t=>{let o=1,c=performance.now(),l=!1,u=d=>{if(!e.isConnected){if(l)return;requestAnimationFrame(u);return}l=!0;let f=Math.min(.1,(d-c)/1e3);c=d;let p=e.getBoundingClientRect(),m=p.left+n/100*p.width,h=p.top+r/100*p.height,g=i/100*p.width/2,_=0,v=t.map(e=>e.img.getBoundingClientRect());for(let[e,n]of no){let r=m+e*g,i=h+n*g,a=1;t.forEach((e,t)=>{let n=v[t];if(!e.mask||r<n.left||r>=n.right||i<n.top||i>=n.bottom)return;let o=(r-n.left)/n.width;e.img.style.transform.includes(`scaleX(-1)`)&&(o=1-o);let s=(i-n.top)/n.height,c=e.mask.a[Math.floor(s*e.mask.h)*e.mask.w+Math.floor(o*e.mask.w)]/255;a*=1-c*e.opacity}),_+=1-a}let y=1-_/no.length;o+=(y-o)*Math.min(1,f*ro),s.style.opacity=String(a*(.08+.92*o)),requestAnimationFrame(u)};requestAnimationFrame(u)})}return{under:o,over:s,watch:l}}var so=null,co=!1,lo=null;function uo(){ua(`menu`,co&&!lo)}async function fo(e){let t=`./menu-video/${e}`,n=await(await fetch(`${t}layers.json`)).json(),r=document.createElement(`div`);r.style.cssText=`position:absolute;inset:0;overflow:hidden`;let i=(e,n)=>{let r=new Image;return r.src=t+e,r.alt=``,r.style.cssText=n,r},a=`position:absolute;inset:0;width:100%;height:100%`;n.base&&r.append(i(n.base,a));let o=n.sun?oo(r,n.sun):null;o&&r.append(o.under);let s=[],{pad:c,seconds:l,clouds:u}=n.stream??{pad:0,seconds:1,clouds:[]},d=l*1e3*(100+c)/100;return[...new Set(u.map(e=>e.depth??1))].sort((e,t)=>e-t).flatMap(e=>u.filter(t=>(t.depth??1)===e)).forEach(e=>{let t=u.filter(t=>(t.depth??1)===(e.depth??1)),a=t.indexOf(e),o=d/(e.depth??1),l=document.createElement(`div`);l.style.cssText=`position:absolute;left:0;top:${e.top}%;width:100%;height:0;opacity:${e.opacity};will-change:transform`;let f=e.flip?`;transform:scaleX(-1)`:``,p=i(e.src,`position:absolute;top:0;left:${-e.width}%;width:${e.width}%${f}`);s.push({img:p,opacity:e.opacity}),l.append(p),r.append(l),l.animate([{transform:`translateX(0)`},{transform:`translateX(calc(100% + ${c}%))`}],{duration:o,delay:-a/t.length*o,iterations:1/0,direction:n.toLeft?`reverse`:`normal`})}),o&&(r.append(o.over),o.watch(s)),n.front&&r.append(i(n.front,a)),{frame:r,layers:n}}function po(){so=document.createElement(`div`),so.style.cssText=`position:fixed;inset:0;z-index:7;pointer-events:none`,so.hidden=!0,document.body.append(so),la(`menu`,so)}function mo(e){e!==lo&&(lo=e,uo())}function ho(e){so||po(),co=e,uo()}function go(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _o(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var vo={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new ze(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new I}},envmap:{envMap:{value:null},envMapRotation:{value:new I},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new I}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new I}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new I},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new I},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new I},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new I}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new I}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new I}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ze(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0},uvTransform:{value:new I}},sprite:{diffuse:{value:new ze(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new I},alphaMap:{value:null},alphaMapTransform:{value:new I},alphaTest:{value:0}}},yo={basic:{uniforms:st([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:vo.meshbasic_vert,fragmentShader:vo.meshbasic_frag},lambert:{uniforms:st([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:vo.meshlambert_vert,fragmentShader:vo.meshlambert_frag},phong:{uniforms:st([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vo.meshphong_vert,fragmentShader:vo.meshphong_frag},standard:{uniforms:st([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vo.meshphysical_vert,fragmentShader:vo.meshphysical_frag},toon:{uniforms:st([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new ze(0)}}]),vertexShader:vo.meshtoon_vert,fragmentShader:vo.meshtoon_frag},matcap:{uniforms:st([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:vo.meshmatcap_vert,fragmentShader:vo.meshmatcap_frag},points:{uniforms:st([Q.points,Q.fog]),vertexShader:vo.points_vert,fragmentShader:vo.points_frag},dashed:{uniforms:st([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vo.linedashed_vert,fragmentShader:vo.linedashed_frag},depth:{uniforms:st([Q.common,Q.displacementmap]),vertexShader:vo.depth_vert,fragmentShader:vo.depth_frag},normal:{uniforms:st([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:vo.meshnormal_vert,fragmentShader:vo.meshnormal_frag},sprite:{uniforms:st([Q.sprite,Q.fog]),vertexShader:vo.sprite_vert,fragmentShader:vo.sprite_frag},background:{uniforms:{uvTransform:{value:new I},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vo.background_vert,fragmentShader:vo.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new I}},vertexShader:vo.backgroundCube_vert,fragmentShader:vo.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vo.cube_vert,fragmentShader:vo.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vo.equirect_vert,fragmentShader:vo.equirect_frag},distance:{uniforms:st([Q.common,Q.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vo.distance_vert,fragmentShader:vo.distance_frag},shadow:{uniforms:st([Q.lights,Q.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:vo.shadow_vert,fragmentShader:vo.shadow_frag}};yo.physical={uniforms:st([yo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new I},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new I},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new I},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new I},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new I},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new I},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new I},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new I},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new I},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new I},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new I},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new I},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new I}}]),vertexShader:vo.meshphysical_vert,fragmentShader:vo.meshphysical_frag};var bo={r:0,b:0,g:0},xo=new ct,So=new I;So.set(-1,0,0,0,1,0,0,0,1);function Co(e,t,n,r,a,o){let s=new ze(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function h(t){let r=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,o),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let i=m(n);i&&i.isCubeTexture?(u===void 0&&(u=new B(new at(1,1,1),new vt({name:`BackgroundCubeMaterial`,uniforms:H(yo.backgroundCube.uniforms),vertexShader:yo.backgroundCube.vertexShader,fragmentShader:yo.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=i,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(So),u.material.toneMapped=Ie.getTransfer(i.colorSpace)!==be,(d!==i||f!==i.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):i&&i.isTexture&&(l===void 0&&(l=new B(new xe(2,2),new vt({name:`BackgroundMaterial`,uniforms:H(yo.background.uniforms),vertexShader:yo.background.vertexShader,fragmentShader:yo.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=i,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(i.colorSpace)!==be,i.matrixAutoUpdate===!0&&i.updateMatrix(),l.material.uniforms.uvTransform.value.copy(i.matrix),(d!==i||f!==i.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=i,f=i.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,r){t.getRGB(bo,i(e)),n.buffers.color.setClear(bo.r,bo.g,bo.b,r,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function wo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function To(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Eo(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&U(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Do(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Re,s=new I,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Oo=class extends b{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Te(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new at(5,5,5),i=new vt({name:`CubemapFromEquirect`,uniforms:H(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=rt),new ut(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ko=256,Ao=3,jo=20,Mo=256,No=16,Po=3,Fo=new S,Io=new ze,Lo=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ut(1,10,null),this._boxMesh=new B(new at(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Fo}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Io));let h=new ut(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ko,ve(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ko:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ro(e,!1,!1),n=Math.log2(e)-Ao;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ro(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bo(),this._integrationMaterial=Vo());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/No);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Po)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Mo*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ho());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ro(e,t,n){return new Oo(e,{minFilter:w,generateMipmaps:t,type:s,colorSpace:pe,depthBuffer:n})}function zo(e,t,n){return new vt({name:e,uniforms:t,vertexShader:vo.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Bo(){return zo(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mo}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vo(){return zo(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:No}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ho(){return zo(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jo}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Uo(){return zo(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wo(){return zo(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Go(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Oo(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Lo(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Lo(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ko(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ue(`WebGLRenderer: `+e+` extension not supported.`),t}}}function qo(e,t,n,r){let i={},a=new WeakMap,s=new FinalizationRegistry(e=>delete i[e]);function c(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,c),delete i[e.id],s.unregister(e);let o=a.get(e);o&&(t.remove(o),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,c),i[t.id]=new WeakRef(t),s.register(t,t.id,t),n.memory.geometries++),t}function d(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function f(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let s=n===null?r.array.length/3-1:n.array.length,c=new(r.count>=65535?o:z)(Math.ceil(s/3)*6,1),l=c.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{i=r.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=i;let u=a.get(e);u&&t.remove(u),a.set(e,c)}function p(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return a.get(e)}function m(){for(let e in i){let t=i[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function Jo(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Yo(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:me(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Xo(e,t,n){let r=new WeakMap,i=new le;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new pt(h,p,m,u);g.type=M,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new F(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Zo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Qo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function $o(e,t,n,r,i,a){let o=new b(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new Ke;d.setAttribute(`position`,new ne([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new ne([0,2,0,0,2,0],2));let p=new $e({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new B(d,p),h=new Xe(-1,1,1,-1,0,1),g=null,_=null,y=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){o.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=o.width,n=o.height;C.length>0&&c===null&&(c=new b(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}),l=new b(t,n,{type:s,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new A(t,n),a===!0&&(u.format=f,u.type=v)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(y||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(o),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,y=!0;let n=o,r=c;for(let i=0;i<C.length;i++){let a=C[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===c?l:c))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,p.defines={},Ie.getTransfer(g)===`srgb`&&(p.defines.SRGB_TRANSFER=``);let t=Qo[_];t&&(p.defines[t]=``),p.needsUpdate=!0}p.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(m,h),S=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var es=new g,ts=new A(1,1),ns=new _t(1),rs=new pt,is=new l,as=new Te,os=[],ss=[],cs=new Float32Array(16),ls=new Float32Array(9),us=new Float32Array(4);function ds(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=os[i];if(a===void 0&&(a=new Float32Array(i),os[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function fs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ps(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ms(e,t){let n=ss[t];n===void 0&&(n=new Int32Array(t),ss[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function hs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function gs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fs(n,t))return;e.uniform2fv(this.addr,t),ps(n,t)}}function _s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(fs(n,t))return;e.uniform3fv(this.addr,t),ps(n,t)}}function vs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fs(n,t))return;e.uniform4fv(this.addr,t),ps(n,t)}}function ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ps(n,t)}else{if(fs(n,r))return;us.set(r),e.uniformMatrix2fv(this.addr,!1,us),ps(n,r)}}function bs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ps(n,t)}else{if(fs(n,r))return;ls.set(r),e.uniformMatrix3fv(this.addr,!1,ls),ps(n,r)}}function xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(fs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ps(n,t)}else{if(fs(n,r))return;cs.set(r),e.uniformMatrix4fv(this.addr,!1,cs),ps(n,r)}}function Ss(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Cs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fs(n,t))return;e.uniform2iv(this.addr,t),ps(n,t)}}function ws(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fs(n,t))return;e.uniform3iv(this.addr,t),ps(n,t)}}function Ts(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fs(n,t))return;e.uniform4iv(this.addr,t),ps(n,t)}}function Es(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Ds(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(fs(n,t))return;e.uniform2uiv(this.addr,t),ps(n,t)}}function Os(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(fs(n,t))return;e.uniform3uiv(this.addr,t),ps(n,t)}}function ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(fs(n,t))return;e.uniform4uiv(this.addr,t),ps(n,t)}}function As(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function js(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?As(ts):es,n.setTexture2D(t||a,i)}function Ms(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||is,i)}function Ns(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?As(ns):as,n.setTextureCube(t||a,i)}function Ps(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||rs,i)}function Fs(e){switch(e){case 5126:return hs;case 35664:return gs;case 35665:return _s;case 35666:return vs;case 35674:return ys;case 35675:return bs;case 35676:return xs;case 5124:case 35670:return Ss;case 35667:case 35671:return Cs;case 35668:case 35672:return ws;case 35669:case 35673:return Ts;case 5125:return Es;case 36294:return Ds;case 36295:return Os;case 36296:return ks;case 35678:case 36198:case 36298:case 36306:case 35682:return js;case 35679:case 36299:case 36307:return Ms;case 35680:case 36300:case 36308:case 36293:return Ns;case 36289:case 36303:case 36311:case 36292:return Ps}}function Is(e,t){e.uniform1fv(this.addr,t)}function Ls(e,t){let n=ds(t,this.size,2);e.uniform2fv(this.addr,n)}function Rs(e,t){let n=ds(t,this.size,3);e.uniform3fv(this.addr,n)}function zs(e,t){let n=ds(t,this.size,4);e.uniform4fv(this.addr,n)}function Bs(e,t){let n=ds(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Vs(e,t){let n=ds(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Hs(e,t){let n=ds(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Us(e,t){e.uniform1iv(this.addr,t)}function Ws(e,t){e.uniform2iv(this.addr,t)}function Gs(e,t){e.uniform3iv(this.addr,t)}function Ks(e,t){e.uniform4iv(this.addr,t)}function qs(e,t){e.uniform1uiv(this.addr,t)}function Js(e,t){e.uniform2uiv(this.addr,t)}function Ys(e,t){e.uniform3uiv(this.addr,t)}function Xs(e,t){e.uniform4uiv(this.addr,t)}function Zs(e,t,n){let r=this.cache,i=t.length,a=ms(n,i);fs(r,a)||(e.uniform1iv(this.addr,a),ps(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?As(ts):es;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Qs(e,t,n){let r=this.cache,i=t.length,a=ms(n,i);fs(r,a)||(e.uniform1iv(this.addr,a),ps(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||is,a[e])}function $s(e,t,n){let r=this.cache,i=t.length,a=ms(n,i);fs(r,a)||(e.uniform1iv(this.addr,a),ps(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?As(ns):as;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function ec(e,t,n){let r=this.cache,i=t.length,a=ms(n,i);fs(r,a)||(e.uniform1iv(this.addr,a),ps(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||rs,a[e])}function tc(e){switch(e){case 5126:return Is;case 35664:return Ls;case 35665:return Rs;case 35666:return zs;case 35674:return Bs;case 35675:return Vs;case 35676:return Hs;case 5124:case 35670:return Us;case 35667:case 35671:return Ws;case 35668:case 35672:return Gs;case 35669:case 35673:return Ks;case 5125:return qs;case 36294:return Js;case 36295:return Ys;case 36296:return Xs;case 35678:case 36198:case 36298:case 36306:case 35682:return Zs;case 35679:case 36299:case 36307:return Qs;case 35680:case 36300:case 36308:case 36293:return $s;case 36289:case 36303:case 36311:case 36292:return ec}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Fs(t.type)}},rc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tc(t.type)}},ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},ac=/(\w+)(\])?(\[|\.)?/g;function oc(e,t){e.seq.push(t),e.map[t.id]=t}function sc(e,t,n){let r=e.name,i=r.length;for(ac.lastIndex=0;;){let a=ac.exec(r),o=ac.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){oc(n,l===void 0?new nc(s,e,t):new rc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new ic(s),oc(n,e)),n=e}}}var cc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);sc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function lc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var uc=37297,dc=0;function fc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var pc=new I;function mc(e){Ie._getMatrix(pc,Ie.workingColorSpace,e);let t=`mat3( ${pc.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(e)){case _e:return[t,`LinearTransferOETF`];case be:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function hc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+fc(e.getShaderSource(t),r)}return i}function gc(e,t){let n=mc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var _c={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function vc(e,t){let n=_c[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var yc=new S;function bc(){return Ie.getLuminanceCoefficients(yc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${yc.x.toFixed(4)}, ${yc.y.toFixed(4)}, ${yc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function xc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(wc).join(`
`)}function Sc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Cc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function wc(e){return e!==``}function Tc(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ec(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dc=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(e){return e.replace(Dc,kc)}function kc(e,t){let n=vo[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Oc(n)}var Ac=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(e){return e.replace(Ac,Mc)}function Mc(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Nc(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Pc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Fc(e){return Pc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Ic={302:`ENVMAP_MODE_REFRACTION`};function Lc(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Ic[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Rc={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function zc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Rc[e.combine]||`ENVMAP_BLENDING_NONE`}function Bc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Fc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Lc(n),d=zc(n),f=xc(n),p=Sc(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wc).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(wc).join(`
`),g.length>0&&(g+=`
`)):(h=[Nc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(wc).join(`
`),g=[Nc(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:vo.tonemapping_pars_fragment,n.toneMapping===0?``:vc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,vo.colorspace_pars_fragment,gc(`linearToOutputTexel`,n.outputColorSpace),bc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(wc).join(`
`)),o=Oc(o),o=Tc(o,n),o=Ec(o,n),s=Oc(s),s=Tc(s,n),s=Ec(s,n),o=jc(o),s=jc(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=lc(i,i.VERTEX_SHADER,v),x=lc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=hc(i,b,`vertex`),n=hc(i,x,`fragment`);me(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new cc(i,m),w=Cc(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,uc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Vc=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uc(e),t.set(e,n)),n}},Uc=class{constructor(e){this.id=Vc++,this.code=e,this.usedTimes=0}};function Wc(e){return e===1030||e===37490||e===36285}function Gc(e,t,n,r,i,a){let o=new y,s=new Hc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,ee,D,O;if(x){let e=yo[x];E=e.vertexShader,ee=e.fragmentShader}else{E=i.vertexShader,ee=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,O=t.id}let te=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),ne=m.isInstancedMesh===!0,re=m.isBatchedMesh===!0,A=!!i.map,j=!!i.matcap,ie=!!b,M=ie&&b.isPMREMTexture===!0,ae=!!i.aoMap,N=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,F=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=F&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,Pe=i.alphaTest>0,I=!!i.alphaHash,Fe=!!i.extensions,Le=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(Le=e.toneMapping);let Re=M?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:ee,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:O,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:re,batchingColor:re&&m._colorsTexture!==null,instancing:ne,instancingColor:ne&&m.instanceColor!==null,instancingMorph:ne&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:A,matcap:j,envMap:ie,envMapMode:ie&&b.mapping,envMapPMREM:M,envMapMaxLod:M?Re.length-1:null,envMapSize:M?Re[0].width:null,aoMap:ae,lightMap:N,bumpMap:P,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Wc(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:F,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Pe,alphaHash:I,combine:i.combine,mapUv:A&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||F),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(A||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:A&&i.map.isVideoTexture===!0&&Ie.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=yo[t];n=k.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new Bc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Kc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function qc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Jc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Yc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||qc),r.length>1&&r.sort(t||Jc),i.length>1&&i.sort(t||Jc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Xc(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Yc,e.set(t,[i])):n>=r.length?(i=new Yc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Zc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new S,color:new ze};break;case`SpotLight`:n={position:new S,direction:new S,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new S,color:new ze,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new S,skyColor:new ze,groundColor:new ze};break;case`RectAreaLight`:n={color:new ze,position:new S,halfWidth:new S,halfHeight:new S}}return e[t.id]=n,n}}}function Qc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var $c=0;function el(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function tl(e){let t=new Zc,n=Qc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new S);let i=new S,a=new ct,o=new ct;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(el);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=$c++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function nl(e){let t=new tl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function rl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new nl(e),t.set(n,[a])):r>=i.length?(a=new nl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var il=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,al=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ol=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],sl=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],cl=new ct,ll=new S,ul=new S;function dl(e,t,n){let r=new C,i=new F,a=new F,o=new le,c=new L,l=new we,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:il,fragmentShader:al}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute(`position`,new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new B(g,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,c){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){U(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let g=f.getFrameExtents();i.multiply(g),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/g.x),i.x=a.x*g.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/g.y),i.y=a.y*g.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new b(i.x,i.y,{format:He,type:s,minFilter:rt,magFilter:rt,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new A(i.x,i.y,M),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=h,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=W,f.map.depthTexture.magFilter=W}else u.isPointLight?(f.map=new Oo(i.x),f.map.depthTexture=new _t(i.x,O)):(f.map=new b(i.x,i.y),f.map.depthTexture=new A(i.x,i.y,O)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=h,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=rt,f.map.depthTexture.magFilter=rt):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=W,f.map.depthTexture.magFilter=W);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let y=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),ll.setFromMatrixPosition(u.matrixWorld),e.position.copy(ll),ul.copy(e.position),ul.add(ol[t]),e.up.copy(sl[t]),e.lookAt(ul),e.updateMatrixWorld(),n.makeTranslation(-ll.x,-ll.y,-ll.z),cl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(cl,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),w(n,c,i,u,y,this.type)}f.isPointLightShadow!==!0&&this.type===3&&x(f,c),f.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(l,u,f)};function x(n,r){let a=t.update(_);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new b(i.x,i.y,{format:He,type:s}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function fl(e,t){function n(){let t=!1,n=new le,r=null,i=new le(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ze(0,0,0),T=0,E=!1,ee=null,D=null,O=null,te=null,k=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),re=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),re=A>=1);let ie=null,M={},ae=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),P=new le().fromArray(ae),oe=new le().fromArray(N);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function F(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(F(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:me(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:me(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:me(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:me(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?F(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function be(t){t===0?F(e.CULL_FACE):(ue(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function xe(t){t!==O&&(re&&e.lineWidth(t),O=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(te!==n||k!==r)&&(te=n,k=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):F(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ne-1),ie!==t&&(e.activeTexture(t),ie=t)}function Te(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+ne-1:ie);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ee(){let t=M[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function I(){try{e.texImage2D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){me(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))}function Be(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ve(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function He(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ue(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,M={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new ze(0,0,0),T=0,E=!1,ee=null,D=null,O=null,te=null,k=null,P.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:F,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:I,texImage3D:Fe,pixelStorei:Le,getParameter:Ie,updateUBOMapping:Ve,uniformBlockBinding:He,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:Be,reset:Ue}}function pl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new F,u=new WeakMap,d=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):ge(`canvas`)}function y(e,t,n){let r=1,i=Oe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_e:Ie.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function O(e){k(e.target)}function te(e){ne(e.target)}function k(e){e.removeEventListener(`dispose`,O),D(e),re(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ne(e){e.removeEventListener(`dispose`,te),D(e),j(e)}function re(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&A(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function A(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],o.memory.textures--}function j(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function M(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ae(t,i){let a=r.get(t);if(t.isVideoTexture&&Ee(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let oe={[qe]:e.REPEAT,[Ye]:e.CLAMP_TO_EDGE,[Je]:e.MIRRORED_REPEAT},se={[W]:e.NEAREST,[Fe]:e.NEAREST_MIPMAP_NEAREST,[Ne]:e.NEAREST_MIPMAP_LINEAR,[rt]:e.LINEAR,[he]:e.LINEAR_MIPMAP_NEAREST,[w]:e.LINEAR_MIPMAP_LINEAR},ce={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function le(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,oe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,oe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,oe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,se[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,se[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ce[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ue(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),ee(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let s=M(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&A(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function de(e,t,n){return Math.floor(Math.floor(e/n)/t)}function fe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=de(n.start,r.width,4),c=de(t.start,r.width,4);n.start<=i+1&&a===c&&de(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function pe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ue(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let p=r.get(u);if(u.version!==p.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Ie.getPrimaries(Ie.workingColorSpace),r=o.colorSpace===``?null:Ie.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=y(o.image,!1,i.maxTextureSize);t=De(o,t);let r=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=C(o.internalFormat,r,m,o.normalized,o.colorSpace,o.isVideoTexture);le(c,o);let g,_=o.mipmaps,v=o.isVideoTexture!==!0,S=p.__version===void 0||l===!0,w=u.dataReady,ee=E(o,t);if(o.isDepthTexture)h=T(o.format===f,o.type),S&&(v?n.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,null));else if(o.isDataTexture){if(_.length>0){v&&S&&n.texStorage2D(e.TEXTURE_2D,ee,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data);o.generateMipmaps=!1}else v?(S&&n.texStorage2D(e.TEXTURE_2D,ee,h,t.width,t.height),w&&fe(o,t,r,m)):n.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,r,m,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){v&&S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ee,h,_[0].width,_[0].height,t.depth);for(let i=0,a=_.length;i<a;i++)if(g=_[i],o.format!==1023){if(r!==null){if(v){if(w){if(o.layerUpdates.size>0){let t=N(g.width,g.height,o.format,o.type);for(let a of o.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,g.width,g.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,g.data,0,0)}else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,g.width,g.height,t.depth,r,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,h,g.width,g.height,t.depth,0,r,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{v&&S&&n.texStorage2D(e.TEXTURE_2D,ee,h,_[0].width,_[0].height);for(let t=0,i=_.length;t<i;t++)g=_[t],o.format===1023?v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,r,m,g.data):r===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,r,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(v){if(S&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ee,h,t.width,t.height,t.depth),w){if(o.layerUpdates.size>0){let i=N(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,m,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,r,m,t.data)}else if(o.isData3DTexture)v?(S&&n.texStorage3D(e.TEXTURE_3D,ee,h,t.width,t.height,t.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,m,t.data)):n.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,r,m,t.data);else if(o.isFramebufferTexture){if(S){if(v)n.texStorage2D(e.TEXTURE_2D,ee,h,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<ee;t++)n.texImage2D(e.TEXTURE_2D,t,h,i,a,0,r,m,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&S){let t=Oe(_[0]);n.texStorage2D(e.TEXTURE_2D,ee,h,t.width,t.height)}for(let t=0,i=_.length;t<i;t++)g=_[t],v?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,m,g):n.texImage2D(e.TEXTURE_2D,t,h,r,m,g);o.generateMipmaps=!1}else if(v){if(S){let r=Oe(t);n.texStorage2D(e.TEXTURE_2D,ee,h,r.width,r.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,m,t)}else n.texImage2D(e.TEXTURE_2D,0,h,r,m,t);b(o)&&o.mipmapsAutoUpdate===!0&&x(c),p.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=ue(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Ie.getPrimaries(Ie.workingColorSpace),r=o.colorSpace===``?null:Ie.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=y(o.image[e],!0,i.maxCubemapSize):h[e]=m?o.image[e].image:o.image[e],h[e]=De(o,h[e]);let g=h[0],_=a.convert(o.format,o.colorSpace),v=a.convert(o.type),S=C(o.internalFormat,_,v,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,ee=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,g);le(e.TEXTURE_CUBE_MAP,o);let te;if(o.isDepthTexture){if(S=T(o.format===f,o.type),ee){if(w)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,S,g.width,g.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g.width,g.height,0,_,v,null)}}else if(p){w&&ee&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,g.width,g.height);for(let t=0;t<6;t++){te=h[t].mipmaps;for(let r=0;r<te.length;r++){let i=te[r];o.format===1023?w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,_,v,i.data):_===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,S,i.width,i.height,0,i.data)}}}else{if(te=o.mipmaps,w&&ee){te.length>0&&O++;let t=Oe(h[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,S,t.width,t.height)}for(let t=0;t<6;t++)if(m){w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h[t].width,h[t].height,0,_,v,h[t].data);for(let r=0;r<te.length;r++){let i=te[r].image[t].image;w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,_,v,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,i.width,i.height,0,_,v,i.data)}}else{w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_,v,h[t]);for(let r=0;r<te.length;r++){let i=te[r];w?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,_,v,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,S,_,v,i.image[t])}}}b(o)&&o.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=C(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=C(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ae(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function De(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Ie.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):me(`WebGLTextures: Unsupported texture color space:`,n)),t}function Oe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ie;return e>=i.maxTextures&&U(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.getTextureUnits=function(){return ie},this.setTextureUnits=function(e){ie=e},this.setTexture2D=ae,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,te),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=C(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),le(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),le(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),b(a)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),le(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):k(t))}h.clear(),d.clear()}}function ml(e,t){function n(n,r=``){let i,a=Ie.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var hl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gl=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,_l=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new te(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:hl,fragmentShader:gl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new xe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vl=class extends We{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,p=null,g=null,_=null,y=typeof XRWebGLBinding<`u`,x=new _l,S={},C=t.getContextAttributes(),w=null,T=null,E=[],D=[],k=new F,ne=null,j=null,ie=new Be;ie.viewport=new le;let M=new Be;M.viewport=new le;let ae=[ie,M],N=new Ve,P=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=E[e];return t===void 0&&(t=new ee,E[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=E[e];return t===void 0&&(t=new ee,E[e]=t),t.getGripSpace()},this.getHand=function(e){let t=E[e];return t===void 0&&(t=new ee,E[e]=t),t.getHandSpace()};function se(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=E[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ce(){r.removeEventListener(`select`,se),r.removeEventListener(`selectstart`,se),r.removeEventListener(`selectend`,se),r.removeEventListener(`squeeze`,se),r.removeEventListener(`squeezestart`,se),r.removeEventListener(`squeezeend`,se),r.removeEventListener(`end`,ce),r.removeEventListener(`inputsourceschange`,ue);for(let e=0;e<E.length;e++){let t=D[e];t!==null&&(D[e]=null,E[e].disconnect(t))}P=null,oe=null,x.reset();for(let e in S)delete S[e];if(e.setRenderTarget(w),g=null,p=null,u=null,r=null,T=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(ne),e.setSize(k.width,k.height,!1),j!==null){let e=j.camera;e.fov=j.fov,e.zoom=j.zoom,e.updateProjectionMatrix(),j=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return p===null?g:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(w=e.getRenderTarget(),r.addEventListener(`select`,se),r.addEventListener(`selectstart`,se),r.addEventListener(`selectend`,se),r.addEventListener(`squeeze`,se),r.addEventListener(`squeezestart`,se),r.addEventListener(`squeezeend`,se),r.addEventListener(`end`,ce),r.addEventListener(`inputsourceschange`,ue),C.xrCompatible!==!0&&await t.makeXRCompatible(),ne=e.getPixelRatio(),e.getSize(k),y&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;C.depth&&(o=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=C.stencil?f:h,a=C.stencil?v:O);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),p=u.createProjectionLayer(s),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new b(p.textureWidth,p.textureHeight,{format:m,type:re,depthTexture:new A(p.textureWidth,p.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let n={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:i};g=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new b(g.framebufferWidth,g.framebufferHeight,{format:m,type:re,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ue(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,E[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<E.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=E[r];i&&i.connect(n)}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;x.texture!==null&&(x.depthNear>0&&(t=x.depthNear),x.depthFar>0&&(n=x.depthFar)),N.near=M.near=ie.near=t,N.far=M.far=ie.far=n,(P!==N.near||oe!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,oe=N.far),N.layers.mask=e.layers.mask|6,ie.layers.mask=N.layers.mask&-5,M.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;de(N,i);for(let e=0;e<a.length;e++)de(a[e],i);N.projectionMatrix.copy(ie.projectionMatrix),N.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j===null&&e.isPerspectiveCamera&&(j={camera:e,fov:e.fov,zoom:e.zoom}),fe(e,N,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=d*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(p!==null||g!==null)return s},this.setFoveation=function(e){s=e,p!==null&&(p.fixedFoveation=e),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=e)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(e){return S[e]};let pe=null;function me(t,i){if(l=i.getViewerPose(c||a),_=i,l!==null){let t=l.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(g!==null)a=g.getViewport(r);else{let t=u.getViewSubImage(p,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(T,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(T))}let o=ae[n];o===void 0&&(o=new Be,o.layers.enable(n),o.viewport=new le,ae[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&y){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&x.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&y){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=S[n];e||(e=new te,S[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<E.length;e++){let t=D[e],n=E[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),_=null}let he=new go;he.setAnimationLoop(me),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},yl=new ct,bl=new I;bl.set(-1,0,0,0,1,0,0,0,1);function xl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,i(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function a(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?o(e,t):t.isMeshLambertMaterial?(o(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(o(e,t),f(e,t)):t.isMeshPhongMaterial?(o(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(o(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(o(e,t),h(e,t)):t.isMeshDepthMaterial?o(e,t):t.isMeshDistanceMaterial?(o(e,t),g(e,t)):t.isMeshNormalMaterial?o(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function o(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(yl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(bl),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Sl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Cl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wl=null;function Tl(){return wl===null&&(wl=new se(Cl,16,16,He,s),wl.name=`DFG_LUT`,wl.minFilter=rt,wl.magFilter=rt,wl.wrapS=Ye,wl.wrapT=Ye,wl.generateMipmaps=!1,wl.needsUpdate=!0),wl}var El=class{constructor(e={}){let{canvas:t=T(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=re}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=a;let g=m,_=new Set([ie,Ce,ke]),y=new Set([re,O,c,v,P,xt]),x=new Uint32Array(4),E=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[]},te=null,k=null,ne=[],A=[],j=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ae=!1,N=null,oe=null,se=null,ce=null;this._outputColorSpace=Le;let ue=0,F=0,de=null,pe=-1,he=null,ge=new le,_e=new le,ve=null,ye=new ze(0),be=0,xe=t.width,Se=t.height,we=1,Te=null,Ee=null,De=new le(0,0,xe,Se),Oe=new le(0,0,xe,Se),Ae=!1,je=new C,Me=new D,Ne=!1,I=!1,Fe=new ct,Re=new S,Be=new le,Ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ue(){return de===null?we:1}let L=n;function We(e,n){return t.getContext(e,n)}let R,Ge,z,Ke,qe,Je,Ye,Xe,Ze,B,V,$e,et,tt,nt,rt,H,it,at,ot,st,lt,W;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),L===null){let t=`webgl2`;if(L=We(t,e),L===null)throw We(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ut()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),me(`WebGLRenderer: `+e.message),e}function ut(){R=new Ko(L),R.init(),st=new ml(L,R),Ge=new Eo(L,R,e,st),z=new fl(L,R),Ge.reversedDepthBuffer&&p&&z.buffers.depth.setReversed(!0),oe=L.createFramebuffer(),se=L.createFramebuffer(),ce=L.createFramebuffer(),Ke=new Yo(L),qe=new Kc,Je=new pl(L,R,z,qe,Ge,st,Ke),Ye=new Go(M),Xe=new _o(L),lt=new wo(L,Xe),Ze=new qo(L,Xe,Ke,lt),B=new Zo(L,Ze,Xe,lt,Ke),it=new Xo(L,Ge,Je),nt=new Do(qe),V=new Gc(M,Ye,R,Ge,lt,nt),$e=new xl(M,qe),et=new Xc,tt=new rl(R),H=new Co(M,Ye,z,B,h,l),rt=new dl(M,B,Ge),W=new Sl(L,Ke,Ge,z),at=new To(L,R,Ke),ot=new Jo(L,R,Ke),Ke.programs=V.programs,M.capabilities=Ge,M.extensions=R,M.properties=qe,M.renderLists=et,M.shadowMap=rt,M.state=z,M.info=Ke}g!==1009&&(j=new $o(g,t.width,t.height,o,r,i));let dt=new vl(M,L);this.xr=dt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=R.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=R.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){dt.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),j!==null&&j.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*we,Se*we).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)me(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}j.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(De)},this.setViewport=function(e,t,n,r){e.isVector4?De.set(e.x,e.y,e.z,e.w):De.set(e,t,n,r),z.viewport(ge.copy(De).multiplyScalar(Ue()).round())},this.getScissor=function(e){return e.copy(Oe)},this.setScissor=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),z.scissor(_e.copy(Oe).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(e){z.setScissorTest(Ae=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(de!==null){let t=de.texture.format;e=_.has(t)}if(e){let e=de.texture.type,t=y.has(e),n=H.getClearColor(),r=H.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,L.clearBufferuiv(L.COLOR,0,x)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,L.clearBufferiv(L.COLOR,0,E))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),H.dispose(),et.dispose(),tt.dispose(),Je.dispose(),qe.dispose(),Ye.dispose(),B.dispose(),Ze.dispose(),lt.dispose(),W.dispose(),V.dispose(),dt.dispose(),dt.removeEventListener(`sessionstart`,St),dt.removeEventListener(`sessionend`,Ct),G.stop()};function ft(e){e.preventDefault(),Pe(`WebGLRenderer: Context Lost.`),ae=!0}function pt(){Pe(`WebGLRenderer: Context Restored.`),ae=!1;let e=Ke.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;ut(),Ke.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function mt(e){me(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),gt(t)}function gt(e){_t(e),qe.remove(e)}function _t(e){let t=qe.get(e).programs;t!==void 0&&(t.forEach(function(e){V.releaseProgram(e)}),e.isShaderMaterial&&V.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=at;if(c!==null&&(h=Xe.get(c),g=ot,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Ue()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Ue()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(R.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Xe.get(c).bytesPerElement:1,o=qe.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ne===!0&&nt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=tt.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),I=this.localClippingEnabled,Ne=nt.init(this.clippingPlanes,I),Ne===!0&&nt.setGlobalState(this.clippingPlanes,t),N!==null&&rt.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),k=A.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=qe.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}R.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function St(){G.stop()}function Ct(){G.start()}let G=new go;G.setAnimationLoop(bt),typeof self<`u`&&G.setContext(self),this.setAnimationLoop=function(e){yt=e,dt.setAnimationLoop(e),e===null?G.stop():G.start()},dt.addEventListener(`sessionstart`,St),dt.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){me(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;N!==null&&N.renderStart(e,t);let n=dt.enabled===!0&&dt.isPresenting===!0,r=j!==null&&(de===null||n)&&j.begin(M,de);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(j===null||j.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(t),t=dt.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,de),k=tt.get(e,A.length),k.init(t),k.state.textureUnits=Je.getTextureUnits(),A.push(k),Fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Me.setFromArrayCamera(t):je.setFromProjectionMatrix(Fe,fe,t.reversedDepth),I=this.localClippingEnabled,Ne=nt.init(this.clippingPlanes,I),te=et.get(e,ne.length),te.init(),ne.push(te),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,M.sortObjects)}wt(e,t,0,M.sortObjects),te.finish(),N!==null&&N.updateLights(k.state.lightsArray),M.sortObjects===!0&&te.sort(Te,Ee),He=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,He&&H.addToRenderList(te,e),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&nt.beginShadows();let i=k.state.shadowsArray;if(rt.render(i,e,t),Ne===!0&&nt.endShadows(),(r&&j.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);He&&H.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(te,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),He&&H.render(e),Tt(te,e,t)}de!==null&&F===0&&(Je.updateMultisampleRenderTarget(de),Je.updateRenderTargetMipmap(de)),r&&j.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),lt.resetDefaultState(),pe=-1,he=null,A.pop(),A.length>0?(k=A[A.length-1],Je.setTextureUnits(k.state.textureUnits),Ne===!0&&nt.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,ne.pop(),te=ne.length>0?ne[ne.length-1]:null,N!==null&&N.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Fe);let i=B.update(e),a=e.material;a.visible&&te.push(e,i,a,n,Be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Me:je;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=B.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Be.copy(e.boundingSphere.center)),Be.applyMatrix4(e.matrixWorld).applyMatrix4(Fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&te.push(e,i,c,n,Be.z,s,t)}}else a.visible&&te.push(e,i,a,n,Be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ne===!0&&nt.setGlobalState(M.clippingPlanes,n),r&&z.viewport(ge.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=R.has(`EXT_color_buffer_half_float`)||R.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new b(1,1,{generateMipmaps:!0,type:e?s:re,minFilter:w,samples:Math.max(4,Ge.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let c=M.getRenderTarget(),l=M.getActiveCubeFace(),u=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),be=M.getClearAlpha(),be<1&&M.setClearColor(0xffffff,.5),M.clear(),He&&H.render(n);let d=M.toneMapping;M.toneMapping=0;let f=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Ne===!0&&nt.setGlobalState(M.clippingPlanes,r),Dt(e,n,r),Je.updateMultisampleRenderTarget(a),Je.updateRenderTargetMipmap(a),R.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Je.updateMultisampleRenderTarget(a),Je.updateRenderTargetMipmap(a))}M.setRenderTarget(c,l,u),M.setClearColor(ye,be),f!==void 0&&(r.viewport=f),M.toneMapping=d}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function K(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function kt(e,t,n){t.isScene!==!0&&(t=Ve);let r=qe.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=V.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=V.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ye.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Mt(e,s),d}else s.uniforms=V.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=V.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nt.uniform),Mt(e,s),r.needsLights=q(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=K(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function At(e,t,n,r,i){let a=qe.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=kt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function jt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=cc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Mt(e,t){let n=qe.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Ve),Je.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=de===null?M.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ie.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ye.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=qe.get(r),y=k.state.lights;if(Ne===!0&&(I===!0||e!==he)){let t=e===he&&r.id===pe;nt.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==nt.numPlanes||v.numIntersection!==nt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===K(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?At(r,t,i,s,h):kt(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),D=v.uniforms;if(z.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==pe&&(pe=r.id,w=!0),C||he!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(L,`projectionMatrix`,e.projectionMatrix),E.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(L,Re.setFromMatrixPosition(e.matrixWorld)),Ge.logarithmicDepthBuffer&&E.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(L,`sunShadowMap`,y.state.sunShadowMap,Je),y.state.directionalShadowMap.length>0&&E.setValue(L,`directionalShadowMap`,y.state.directionalShadowMap,Je),y.state.spotShadowMap.length>0&&E.setValue(L,`spotShadowMap`,y.state.spotShadowMap,Je),y.state.pointShadowMap.length>0&&E.setValue(L,`pointShadowMap`,y.state.pointShadowMap,Je)),i.isSkinnedMesh){E.setOptional(L,i,`bindMatrix`),E.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(L,`boneTexture`,e.boneTexture,Je))}i.isBatchedMesh&&(E.setOptional(L,i,`batchingTexture`),E.setValue(L,`batchingTexture`,i._matricesTexture,Je),E.setOptional(L,i,`batchingIdTexture`),E.setValue(L,`batchingIdTexture`,i._indirectTexture,Je),E.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(L,`batchingColorTexture`,i._colorsTexture,Je));let O=n.morphAttributes;if((O.position!==void 0||O.normal!==void 0||O.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(D.envMapIntensity.value=t.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=Tl()),w){if(E.setValue(L,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Pt(D,T),a&&r.fog===!0&&$e.refreshFogUniforms(D,a),$e.refreshMaterialUniforms(D,r,we,Se,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=ee,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;D.probesSH.value=e.textures,D.probesMin.value=e.min,D.probesMax.value=e.max,D.probesResolution.value=e.resolution}cc.upload(L,jt(v),D,Je)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(cc.upload(L,jt(v),D,Je),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(L,`center`,i.center),E.setValue(L,`modelViewMatrix`,i.modelViewMatrix),E.setValue(L,`normalMatrix`,i.normalMatrix),E.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];W.update(n,S),W.bind(n,S)}}return S}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function q(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(e,t,n){let r=qe.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),qe.get(e.texture).__webglTexture=t,qe.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=qe.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){de=e,ue=t,F=n;let r=null,i=!1,a=!1;if(e){let o=qe.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,z.viewport(ge),z.scissor(_e),z.setScissorTest(ve),pe=-1;return}if(o.__webglFramebuffer===void 0)Je.setupRenderTarget(e);else if(o.__hasExternalTextures)Je.rebindTextures(e,qe.get(e.texture).__webglTexture,qe.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&qe.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Je.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=qe.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Je.useMultisampledRTT(e)===!1?qe.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(De).multiplyScalar(we).floor(),_e.copy(Oe).multiplyScalar(we).floor(),ve=Ae;if(n!==0&&(r=oe),z.bindFramebuffer(L.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(ge),z.scissor(_e),z.setScissorTest(ve),i){let r=qe.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=qe.get(e.textures[t]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=qe.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}pe=-1};function Ft(e){let t=qe.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ge.textureFormatReadable(e.format),t.__typeReadable=Ge.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=qe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(L.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=Ft(o);if(u.__formatReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){me(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,st.convert(c),st.convert(l),a)}finally{let e=de===null?null:qe.get(de).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=qe.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(L.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let d=Ft(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,st.convert(l),st.convert(u),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let p=de===null?null:qe.get(de).__webglFramebuffer;z.bindFramebuffer(L.FRAMEBUFFER,p);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Qe(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,f),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(f),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Je.setTexture2D(e,0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=st.convert(t.format),_=st.convert(t.type),v;t.isData3DTexture?(Je.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Je.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(Je.setTexture2D(t,0),v=L.TEXTURE_2D),z.activeTexture(L.TEXTURE0),z.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(L.UNPACK_ROW_LENGTH),b=z.getParameter(L.UNPACK_IMAGE_HEIGHT),x=z.getParameter(L.UNPACK_SKIP_PIXELS),S=z.getParameter(L.UNPACK_SKIP_ROWS),C=z.getParameter(L.UNPACK_SKIP_IMAGES);z.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(L.UNPACK_SKIP_PIXELS,l),z.pixelStorei(L.UNPACK_SKIP_ROWS,u),z.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=qe.get(e),r=qe.get(t),h=qe.get(n.__renderTarget),g=qe.get(r.__renderTarget);z.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,qe.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||qe.has(e)){let n=qe.get(e),r=qe.get(t);z.bindFramebuffer(L.READ_FRAMEBUFFER,se),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);z.bindFramebuffer(L.READ_FRAMEBUFFER,null),z.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(L.UNPACK_ROW_LENGTH,y),z.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(L.UNPACK_SKIP_PIXELS,x),z.pixelStorei(L.UNPACK_SKIP_ROWS,S),z.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){qe.get(e).__webglFramebuffer===void 0&&Je.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Je.setTextureCube(e,0):e.isData3DTexture?Je.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Je.setTexture2DArray(e,0):Je.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){ue=0,F=0,de=null,z.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fe}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ie._getUnpackColorSpace()}},Dl=class extends dt{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new at;e.deleteAttribute(`uv`);let t=new Ae({side:1}),n=new Ae,r=new ft(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new B(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new x(e,n,6),o=new nt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new B(e,Ol(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new B(e,Ol(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new B(e,Ol(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new B(e,Ol(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new B(e,Ol(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new B(e,Ol(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ol(e){return new et({color:0,emissive:0xffffff,emissiveIntensity:e})}var kl={color:`#10285A`,alpha:.6},Al=null,jl=null;function Ml(){if(Al)return Al;let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#000`,t.fillRect(0,0,128,128);let n=t.createRadialGradient(64,64,0,64,64,63);return n.addColorStop(0,`rgb(255,255,255)`),n.addColorStop(.55,`rgb(191,191,191)`),n.addColorStop(1,`rgb(0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),Al=new je(e),Al}function Nl(){return jl??=new it({color:kl.color,alphaMap:Ml(),transparent:!0,opacity:kl.alpha,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),jl}function Pl(){return new xe(1,1).rotateX(-Math.PI/2)}function Fl(e,t=e,n=!1){let r=new B(Pl(),n?Nl().clone():Nl());return r.scale.set(e,1,t),r.renderOrder=-1,r}function Il(e,t,n){let r=Math.max(.35,1-n/5);e.scale.set(t*r,1,t*r),e.material.opacity=kl.alpha*Math.max(.25,1-n/6)}var Ll=.92,Rl=.9,zl=1.16,Bl=.22,Vl=.27,Hl=.03,Ul=.075,Wl=.015,Gl=.93,Kl=`#0A3FA8`,ql=`#BFE4FF`,Jl=e=>zl*((1+Math.sqrt(5))/2)**(-e/2),Yl=.15,Xl=.163,Zl=zl/2-Vl-Wl,Ql=Math.min(zl/2-Ul-Jl(4),Zl-Jl(12)-Xl),$l={base:{hip:.44,armX:.47000000000000003,armY:.1,legX:.22,limb:1,faceDrop:0,eyeIn:0,roll:[1.24,1.4,.24],kick:.11,rollArm:-.5,label:[-.05,-.38,.14+.042]},neat:{hip:Jl(4),armX:Ll/2+Jl(7)/2-Ul,armY:Jl(2)-zl/2,legX:Jl(7),limb:Jl(8)/2/.06,faceDrop:Yl-Ql,eyeIn:0,roll:[1.24,1.4,Jl(6)],kick:.2,rollArm:.1,label:[-.05,-.38,.14+.042]},pal:{hip:.5862,armX:.42,armY:.052,legX:.2068,limb:.8,faceDrop:.16599999999999998,eyeIn:0,roll:[1.24,1.4,Jl(6)],kick:.2,rollArm:.1,label:[-.0075,-.3017,.144]},codex:{hip:.581,armX:.44,armY:.065,legX:.163,limb:.8,faceDrop:.1656,eyeIn:-.01,faceZ:.0395,roll:[1.24,1.4,Jl(6)],kick:.2,rollArm:.1,label:[.0015,-.302,.1135]}}[Pt],eu=`faceZ`in $l?$l.faceZ:0,tu=$l.hip,nu=tu-.04+zl/2,ru=.95,iu=.22,au={reach:.62,back:.58,stance:.4,lift:.13,hoseMin:.45,level:.85,toeOff:.45,heel:.2,kick:.5,kickToe:-.7,kickAt:.35,kickOut:.25,bounce:.08,squash:.04,arm:.75,armOut:.3,armLag:.06,wrist:.3,twist:.07,roll:.045},ou={on:.12,rise:-.32,split:.07,out:.07,toe:-.45};function su(e){let t=au.stance,n,r=0,i;if(e<t){let r=e/t;n=au.reach+(-au.back-au.reach)*r,i=au.heel*(1-cu(r/.3))-au.toeOff*cu((r-.55)/.45)}else{let a=(e-t)/(1-t),o=a<2*au.kickAt?Math.sin(Math.PI*a/(2*au.kickAt)):0;n=-au.back+(au.reach+au.back)*cu((a-.15)/.85)-au.kick*o,r=au.lift*Math.sin(Math.PI*a),i=-au.toeOff+(au.heel+au.toeOff)*cu(a);let s=-n*au.level+i;return{angle:n,lift:r,foot:s+(au.kickToe-s)*o,kick:o}}return{angle:n,lift:r,foot:-n*au.level+i,kick:0}}function cu(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}function lu(e,t,n,r,i){let a=1/0;for(let o of[e.heel,e.toe]){let s=t.y+e.bottom*Math.cos(i)-o*Math.sin(i),c=t.z+e.bottom*Math.sin(i)+o*Math.cos(i);a=Math.min(a,n+s*Math.cos(r)-c*Math.sin(r))}return a}function uu(e,t){let n=document.createElement(`canvas`);n.width=256,n.height=112;let r=n.getContext(`2d`);r.font=`bold 76px "DejaVu Sans", Verdana, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=t,r.fillText(e,128,60);let i=new je(n);return i.colorSpace=Le,i.anisotropy=4,i}function du(e){let t=new ze(e);return .299*t.r+.587*t.g+.114*t.b>.55}var fu=.14-$l.faceDrop,pu=-.1-$l.faceDrop,mu=.16,hu=1.2,gu=(e,t,n=Math.PI)=>new p(e,t,6,14,n);function _u(e,t,n,r){let i=[[K(1),Z.ink,{at:[e,0,0],scale:[t,n,.04]}]];return r>0&&i.push([K(r,10,8),Z.white,{at:[e+t*.35,n*.48,-.033]}]),i}function vu(e){let t=e=>[...e(-1),...e(1)];switch(e){case`round`:return t(e=>[..._u(e*mu,.112,.118,.036),[K(.017,8,6),Z.white,{at:[e*mu-.035,-.045,-.034]}]]);case`happy`:return t(e=>[[gu(.075,.023),Z.ink,{at:[e*mu,-.03,0]}]]);case`sleepy`:return t(e=>[..._u(e*mu,.1,.066,.022),[q(.23,.034,.05,.015,1),Z.ink,{at:[e*mu,.06,-.005]}]]);case`shiny`:return t(e=>[..._u(e*mu,.095,.125,.034),[K(.016,8,6),Z.white,{at:[e*mu-.03,-.05,-.034]}]]);case`sharp`:return t(e=>[..._u(e*mu,.08,.11,.028),[q(.2,.04,.05,.018,1),Z.ink,{at:[e*mu,.165,-.005],rot:[0,0,e*.36]}]]);case`dot`:return t(e=>_u(e*mu,.055,.055,.016));case`uneven`:return[..._u(mu,.12,.128,.038),..._u(-.16,.07,.078,.022)];default:return t(e=>_u(e*mu,.0875,.13,.03))}}function yu(e){let t=(e,t)=>[new u(1,16,8,0,Math.PI*2,Math.PI/2,Math.PI/2),Z.ink,{at:[0,.035,0],scale:[e,t,.035]}];switch(e){case`open`:return[t(.115,.12)];case`teeth`:return[t(.13,.115),[q(.17,.04,.05,.015,1),Z.white,{at:[0,.012,-.012]}]];case`flat`:return[[q(.17,.036,.05,.016,1),Z.ink,{}]];case`smirk`:return[[gu(.085,.021,Math.PI*.62),Z.ink,{at:[.03,.02,0],rot:[0,0,Math.PI*1.02]}]];case`tiny`:return[[K(1,12,8),Z.ink,{at:[0,-.005,0],scale:[.04,.05,.035]}]];case`grin`:return[[gu(.125,.02,Math.PI*.72),Z.ink,{at:[0,.05,0],rot:[0,0,Math.PI*1.14]}]];case`wave`:return[[gu(.045,.019),Z.ink,{at:[.045,-.01,0]}],[gu(.045,.019),Z.ink,{at:[-.045,-.01,0],rot:[0,0,Math.PI]}]];default:return[[gu(.085,.02),Z.ink,{rot:[0,0,Math.PI]}]]}}function bu(e,t,n){return e.map(([e,r,i])=>{let a=i.at??[0,0,0];return[e,r,{...i,at:[a[0],a[1]+t,a[2]+n]}]})}function xu(e){return e.map(([e,t,n])=>{let r=n.at??[0,0,0];return[e.scale(hu,hu,1),t,{...n,at:[r[0]*hu,r[1]*hu,r[2]]}]})}var Su=new Map;function Cu(e){let t=At(e);if(!t||!$l.faceDrop&&!$l.eyeIn&&!eu)return t;let n=Su.get(e);if(n===void 0){let r=t.geometry.clone();if(e.startsWith(`eyes_`)){let e=r.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getX(t);e.setX(t,n-Math.sign(n)*$l.eyeIn)}e.needsUpdate=!0,r.computeBoundingSphere()}n={geometry:r,at:t.at.clone().setY(t.at.y-$l.faceDrop).setZ(t.at.z+eu)},Su.set(e,n)}return n}function wu(e,t=!1){let n=new bt,r=new bt;r.position.y=nu,n.add(r);let i=St(Ft(Ll-2*Ul,zl-2*Ul,.03,Vl-(2-Math.SQRT2)*Ul),Hl,.012,1),a=e=>St(kt([{x:Ll/2-Vl-Wl,y:zl/2-Vl-Wl,r:.02},{x:Ll/2-Ul,y:zl/2-Vl-Wl,r:.01},{x:Ll/2-Vl-Wl,y:zl/2-Ul,r:.01}]),.04,.012,1).translate(0,0,e),o=.06,s=St(Ft(Ll-2*o,zl-2*o,.045,Vl-(2-Math.SQRT2)*o),Hl,.012,1),c=new G().add(St(Ft(Ll,zl,.06,Vl),Bl,.06,1),e.accent).add(s,Kl,{at:[0,0,-.119]}).add(s,Kl,{at:[0,0,.119]}).add(i,Z.white,{at:[0,0,-.121]}).add(i,Z.white,{at:[0,0,.121]}).add(a(-.15600000000000003),ql).add(a(.15600000000000003),ql),l=[.48,.4,.56,.32],u=new ze(e.accent).multiplyScalar(.8).getStyle();l.forEach((e,t)=>{c.add(q(e,.075,.04,.02,1),u,{at:[-.30000000000000004+e/2,.22-t*.13,.14600000000000002]})}),c.add(q(.5,.22,.06,.05,1),e.accent,{at:[-.050000000000000044,-.38,.15000000000000002]});let d=xu(vu(e.face?.eyes??`oval`)),f=xu(yu(e.face?.mouth??`smile`)),p=Cu(`eyes_${e.face?.eyes??`oval`}`),m=Cu(`mouth_${e.face?.mouth??`smile`}`),h=p&&m?[p,m]:null,g,_;if(h){if(t)[g,_]=h.map(({geometry:e,at:t})=>{let n=new B(e,jt());return n.position.copy(t),n.receiveShadow=!0,r.add(n),n});else{let e=new B(Ze(h.map(({geometry:e,at:t})=>e.clone().translate(t.x,t.y,t.z))),jt());e.castShadow=e.receiveShadow=!0,r.add(e)}}else if(t){let e=(e,t)=>{let n=new G;for(let t of e)n.add(...t);let i=n.build(jt(),1);return i.castShadow=!1,i.position.set(0,t,-.15200000000000002),r.add(i),i};g=e(d,fu),_=e(f,pu)}else{for(let e of bu(d,fu,-.15200000000000002))c.add(...e);for(let e of bu(f,pu,-.15200000000000002))c.add(...e)}let v=Ot(`torso`,e.accent);if(v){if(r.add(...v),!t&&!h){let e=new G;for(let t of bu(d,fu,-.15200000000000002))e.add(...t);for(let t of bu(f,pu,-.15200000000000002))e.add(...t);r.add(e.build(jt(),1))}}else r.add(c.build(jt(),Gl));let y=new B(new xe(.44,.19),new it({map:uu(e.ext,du(e.accent)?`#0B1E5B`:`#ffffff`),transparent:!0}));y.position.set(...$l.label),r.add(y);let b=t=>{let r=new bt;r.position.set(t*$l.legX,tu,0);let i=Ot(t<0?`legL`:`legR`,e.accent);return i?r.add(...i):r.add(new G().add(wt(.075,.2,8),Kl,{at:[0,-.15,0]}).add(K(.18,9,6),e.accent,{at:[0,-.32,-.09],scale:[.92,.66,1.3]}).add(q(.32,.09,.52,.03,1),Z.white,{at:[0,-.395,-.09]}).build(jt(),Gl)),n.add(r),r},x=(t,n)=>{let r=new bt,i=Mt(n);i&&r.position.copy(i);let a=Ot(n,e.accent);return a?.length&&r.add(...a),t.add(r),r},C=t=>{let n=new bt;n.position.set(t*$l.armX,$l.armY,0);let i=Ot(t<0?`armL`:`armR`,e.accent);return i?n.add(...i):n.add(new G().add(wt(.06,.22,8),Kl,{at:[t*.05,-.15,0],rot:[0,0,t*.25]}).add(It(.09,.1,.07,8),Z.white,{at:[t*.095,-.3,0],rot:[0,0,t*.25]}).add(K(.13,8,6),Z.white,{at:[t*.125,-.42,0],scale:[1,1.08,.82]}).add(K(.055,6,4),Z.white,{at:[t*.065,-.39,-.1]}).build(jt(),Gl)),r.add(n),n},w=Fl(Rl,Rl,!0);w.position.y=.015,n.add(w);let T=b(-1),E=b(1),ee=C(-1),D=C(1),O=x(T,`footL`),te=x(E,`footR`),k=null;if(O.children.length){n.updateMatrixWorld(!0);let e=new V().setFromObject(O),t=O.getWorldPosition(new S);k={bottom:e.min.y-t.y,heel:e.max.z-t.z,toe:e.min.z-t.z,ankle:O.position.y}}let ne=(e,t)=>{let n=new bt;if(k)for(let r of[...e.children])r!==t&&!r.name.startsWith(`Hip`)&&n.add(r);return e.add(n),n};return{root:n,torso:r,legL:T,legR:E,armL:ee,armR:D,footL:O,footR:te,sole:k,hoseL:ne(T,O),hoseR:ne(E,te),handL:x(ee,`handL`),handR:x(D,`handR`),eyes:g,mouth:_,shadow:w}}function Tu(e,t=0,n=0){e.eyes?.scale.set(1+n*.06,Math.max(.1,(1-t)*(1-n*.35)),1),e.mouth?.scale.set(1+n*.18,1+n*.5,1)}function Eu(e,t){let n=Math.sin(t*1.7);Nu(e,.5+.5*n),e.root.rotation.y=0,e.armL.rotation.x=.1+n*.05,e.armR.rotation.x=.1-n*.05,e.armL.rotation.z=-.12-n*.03,e.armR.rotation.z=.12+n*.03;let r=t%3.8;Tu(e,r<.16?1-Math.abs(r/.08-1):0)}function Du(e,t,n=0){let r=e.sole;if(!r){Mu(e,t,n);return}let i=(t/(Math.PI*2)%1+1)%1,a=(i+.5)%1,o=(1-Math.cos(4*Math.PI*(i-au.stance/2)))/2,s=o*au.bounce,c=(1-o)*au.squash;e.torso.scale.set(1+c*.6,1-c,1),e.torso.position.set(0,nu+s-zl/2*c,0),e.torso.rotation.x=-.22,e.torso.rotation.y=au.twist*Math.cos(2*Math.PI*i),e.torso.rotation.z=au.roll*Math.cos(2*Math.PI*(i-au.stance/2)),e.root.rotation.z=-n*.22,ju(e);let l=-r.ankle,u=[[e.legL,e.hoseL,e.footL,i,-1],[e.legR,e.hoseR,e.footR,a,1]];for(let[e,t,n,i,a]of u){let o=su(i),s=Math.max(au.hoseMin,1-o.lift/l),c=lu(r,ku.set(0,r.ankle*s,0),e.position.y,o.angle,o.foot);c<0&&(s=Math.max(au.hoseMin,s+c/(l*Math.max(.3,Math.cos(o.angle))))),e.rotation.x=o.angle,e.rotation.z=a*au.kickOut*o.kick,t.scale.y=s,n.position.y=r.ankle*s,n.rotation.x=o.foot}let d=[[e.armL,e.handL,i,-1],[e.armR,e.handR,a,1]];for(let[e,t,n,r]of d){let i=2*Math.PI*(n-au.armLag);e.rotation.x=-au.arm*Math.cos(i),e.rotation.z=r*(au.armOut+o*.05),t.rotation.x=-au.wrist*Math.sin(i),t.rotation.z=0}}var Ou=new S,ku=new S;function Au(e){let{torso:t,legL:n,legR:r}=e;t.updateMatrix(),Ou.set(0,tu-nu,0).applyMatrix4(t.matrix),t.position.x+=(n.position.x+r.position.x)/2-Ou.x,t.position.y+=(n.position.y+r.position.y)/2-Ou.y,t.position.z+=(n.position.z+r.position.z)/2-Ou.z}function ju(e){e.torso.updateMatrix();for(let[t,n]of[[e.legL,-1],[e.legR,1]])t.position.copy(Ou.set(n*$l.legX,tu-nu,0).applyMatrix4(e.torso.matrix))}function Mu(e,t,n){let r=Math.sin(t),i=Math.abs(Math.cos(t));e.legL.rotation.x=r*.95,e.legR.rotation.x=-r*.95,e.legL.position.y=tu+Math.max(0,-r)*$l.kick,e.legR.position.y=tu+Math.max(0,r)*$l.kick,e.legL.position.z=e.legR.position.z=(nu-tu)*Math.sin(iu),e.armL.rotation.x=-r*.9,e.armR.rotation.x=r*.9,e.armL.rotation.z=-(.15+i*.1),e.armR.rotation.z=.15+i*.1,e.torso.position.set(0,nu+i*.08,0),e.torso.scale.set(1,.97+i*.05,1),e.torso.rotation.x=-.22,e.torso.rotation.y=r*.07,e.torso.rotation.z=r*.06,e.root.rotation.z=-n*.22}function Nu(e,t=0,n=0,r=0){let{root:i,torso:a,legL:o,legR:s,armL:c,armR:l}=e;o.rotation.x=s.rotation.x=0,o.rotation.z=s.rotation.z=0,o.position.set(-$l.legX,tu,0),s.position.set($l.legX,tu,0),c.rotation.x=l.rotation.x=n*2.5,a.position.set(0,nu+t*.02-r*.1,0),a.scale.x=1+r*.12,a.scale.y=1+t*.025-r*.2,a.rotation.set(0,0,0),c.rotation.z=l.rotation.z=0,i.rotation.z=0;for(let t of[e.footL,e.footR,e.handL,e.handR])t.rotation.set(0,0,0);e.hoseL.scale.y=e.hoseR.scale.y=1,e.sole&&(e.footL.position.y=e.footR.position.y=e.sole.ankle)}var Pu=(e,t,n)=>e+(t-e)*n;function Fu(e,t){Du(e,t.phase,t.lean);let{root:n,torso:r,legL:i,legR:a,armL:o,armR:s}=e;n.position.y=t.y,e.shadow.position.y=.015-t.y,Il(e.shadow,Rl,t.y);let c=t.air,l=ou.on+ou.rise*t.rise;i.rotation.x=Pu(i.rotation.x,l+ou.split,c),a.rotation.x=Pu(a.rotation.x,l-ou.split,c),i.rotation.z=Pu(i.rotation.z,-ou.out,c),a.rotation.z=Pu(a.rotation.z,ou.out,c),o.rotation.x=Pu(o.rotation.x,2.1+t.rise*.4,c),s.rotation.x=Pu(s.rotation.x,2.1+t.rise*.4,c),r.position.y=Pu(r.position.y,nu+.04,c),r.scale.y=Pu(r.scale.y,1+t.rise*.1,c),r.rotation.x=Pu(r.rotation.x,-.22-t.rise*.14,c),r.rotation.y=Pu(r.rotation.y,0,c),i.position.z=a.position.z=(nu-tu)*Math.sin(-r.rotation.x);let u=t.roll;r.rotation.x=Pu(r.rotation.x,1.12,u),r.rotation.y=Pu(r.rotation.y,0,u),r.position.y=Pu(r.position.y,.37,u),r.position.z=.12*u,r.scale.y=Pu(r.scale.y,1,u);let d=Math.min(1,4*u);i.rotation.x=Pu(i.rotation.x,$l.roll[0],d),a.rotation.x=Pu(a.rotation.x,$l.roll[1],d),i.rotation.z=Pu(i.rotation.z,0,d),a.rotation.z=Pu(a.rotation.z,0,d),i.position.y=Pu(i.position.y,$l.roll[2],d),a.position.y=Pu(a.position.y,$l.roll[2],d),i.position.z=a.position.z=Pu(i.position.z,-.5,u),o.rotation.x=Pu(o.rotation.x,$l.rollArm,u),s.rotation.x=Pu(s.rotation.x,$l.rollArm,u);let f=t.stagger;r.rotation.z+=Math.sin(t.time*26)*.3*f,r.rotation.x-=.42*f*(1-u),o.rotation.x=Pu(o.rotation.x,1.2+Math.sin(t.time*31)*1.5,f),s.rotation.x=Pu(s.rotation.x,1.2+Math.cos(t.time*29)*1.5,f);let{footL:p,footR:m,handL:h,handR:g}=e,_=ou.toe*Math.max(0,t.rise);p.rotation.x=Pu(p.rotation.x,-i.rotation.x*au.level+_,c*(1-u)),m.rotation.x=Pu(m.rotation.x,-a.rotation.x*au.level+_,c*(1-u)),p.rotation.x=Pu(p.rotation.x,0,u),m.rotation.x=Pu(m.rotation.x,0,u),h.rotation.x=Pu(h.rotation.x,0,Math.max(c,u,f)),g.rotation.x=Pu(g.rotation.x,0,Math.max(c,u,f)),r.scale.y*=1-.2*t.squash,r.scale.x*=1+.12*t.squash,r.position.y-=.09*t.squash;let v=e.sole;if(!v)return;ju(e);let{hoseL:y,hoseR:b}=e;y.scale.y=Pu(y.scale.y,1,Math.max(c,u)),b.scale.y=Pu(b.scale.y,1,Math.max(c,u)),p.position.y=v.ankle*y.scale.y,m.position.y=v.ankle*b.scale.y}function Iu(e){return e.shots.reduce((e,t)=>e+t.len,0)}function Lu(e,t){let n=0;for(let r=0;r<e.shots.length;r++){let{len:i}=e.shots[r];if(t<n+i)return{index:r,k:Math.max(0,(t-n)/i)};n+=i}return{index:e.shots.length-1,k:1}}function Ru(e,t){return e.lines.find(e=>t>=e.at&&t<e.at+e.len)??null}function zu(e){let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)}var Bu=(e,t,n)=>e+(t-e)*n;function Vu(e,t,n){let{index:r,k:i}=Lu(e,t),a=e.shots[r],o=zu(i),{from:s,to:c}=a;if(n.lookX=Bu(s.look[0],c.look[0],o),n.lookY=Bu(s.look[1],c.look[1],o),n.lookZ=Bu(s.look[2],c.look[2],o),n.fov=Bu(s.fov,c.fov,o),n.y=Bu(s.pos[1],c.pos[1],o),a.orbit){let e=Math.atan2(s.pos[0]-s.look[0],s.pos[2]-s.look[2]),t=Math.atan2(c.pos[0]-c.look[0],c.pos[2]-c.look[2]);t-e>Math.PI&&(t-=Math.PI*2),t-e<-Math.PI&&(t+=Math.PI*2);let r=Math.hypot(s.pos[0]-s.look[0],s.pos[2]-s.look[2]),i=Math.hypot(c.pos[0]-c.look[0],c.pos[2]-c.look[2]),a=Bu(e,t,o),l=Bu(r,i,o);n.x=n.lookX+Math.sin(a)*l,n.z=n.lookZ+Math.cos(a)*l}else n.x=Bu(s.pos[0],c.pos[0],o),n.z=Bu(s.pos[2],c.pos[2],o);return n}var Hu={first:[3,5],pause:[6,11],blend:.3,gestures:{waveBoth:2,hop:1.6,jump:1.6,spin:1.9,stretch:2.4,look:2.6,dance:3.2,laugh:2.2,bow:2}},Uu=Object.keys(Hu.gestures),Wu=Math.PI*2,Gu=e=>Math.min(1,Math.max(0,e)),Ku=(e,t,n)=>e<t||e>n?0:Math.sin(Math.PI*(e-t)/(n-t)),qu=([e,t])=>e+Math.random()*(t-e),Ju={waveBoth(e,t){let n=Math.sin(t*9);e.armL=e.armR=2.6,e.outL=.35+n*.3,e.outR=.35-n*.3,e.lift=Math.abs(n)*.03,e.laugh=.7},hop(e,t){let n=Math.max(0,Math.sin(Math.PI*(t-.3)/.5))*+(t>.3&&t<1.3);e.lift=n*.22,e.squash=(1-n)*.15*(t>.25&&t<1.4),e.legL=e.legR=n*.25,e.outL=e.outR=.5+n*.4,e.laugh=.5},jump(e,t){let n=Ku(t,.1,.5),r=Ku(t,.45,1.05),i=Ku(t,1,1.35);e.squash=n*.35+i*.25,e.lift=r*.55,e.armL=e.armR=r*2.6,e.outL=e.outR=r*.3,e.legL=r*.5,e.legR=-r*.3,e.laugh=r},spin(e,t,n){e.turn=Wu*zu(Gu((t-.3)/(n-.7))),e.outL=e.outR=1.3,e.lift=Ku(t,.3,n-.4)*.06,e.laugh=.6},stretch(e,t,n){let r=Ku(t,0,n);e.armL=e.armR=2.9,e.outL=e.outR=.15,e.stretch=r,e.lean=.12*r,e.blink=zu(Gu((t-.4)/.3))*(1-zu(Gu((t-n+.6)/.3)))},look(e,t){let n=zu(Gu((t-.2)/.4))-zu(Gu((t-1.1)/.5)),r=zu(Gu((t-1.2)/.5))-zu(Gu((t-2)/.4));e.yaw=(r-n)*.55,e.tilt=(n-r)*.04},dance(e,t){let n=Math.sin(Math.PI*t/.4);e.dx=n*.12,e.tilt=-n*.1,e.lift=Math.abs(n)*.08,e.legL=Math.max(0,n)*.6,e.legR=Math.max(0,-n)*.6,e.armL=1.3+n*1.2,e.armR=1.3-n*1.2,e.laugh=.5},laugh(e,t){e.lean=.24+Math.sin(t*17)*.06,e.armL=e.armR=.9,e.outL=e.outR=-.35,e.squash=.08,e.tilt=Math.sin(t*3.1)*.1,e.laugh=1},bow(e,t,n){let r=Ku(t,.2,n-.2);e.lean=-.5*r,e.armL=e.armR=-.25*r,e.laugh=.4*(1-r)}},Yu=(e,t,n)=>e+(t-e)*n,Xu={};function Zu(e,t,n,r=1){let i=Hu.gestures[t],a=zu(Gu(Math.min(n,i-n)/Hu.blend)),o=Xu,{root:s,torso:c,armL:l,armR:u,legL:d,legR:f}=e;Object.assign(o,{lift:0,dx:0,yaw:0,turn:0,tilt:0,lean:0,squash:0,stretch:0,blink:0,laugh:0,armL:l.rotation.x,armR:u.rotation.x,outL:-l.rotation.z,outR:u.rotation.z,legL:d.rotation.x,legR:f.rotation.x}),Ju[t](o,n,i),s.position.y+=o.lift*r*a,s.position.x+=o.dx*a,s.rotation.y+=o.yaw*a+o.turn,s.rotation.z+=o.tilt*a,c.rotation.x+=o.lean*a,c.position.y-=o.squash*.1*a,c.scale.x+=o.squash*.12*a,c.scale.y+=(o.stretch*.06-o.squash*.2)*a,l.rotation.x=Yu(l.rotation.x,o.armL,a),u.rotation.x=Yu(u.rotation.x,o.armR,a),l.rotation.z=Yu(l.rotation.z,-o.outL,a),u.rotation.z=Yu(u.rotation.z,o.outR,a),d.rotation.x=Yu(d.rotation.x,o.legL,a),f.rotation.x=Yu(f.rotation.x,o.legR,a),Au(e),Tu(e,o.blink*a,o.laugh*a)}function Qu(e=1){let t=null,n=null,r=0,i=-1;return{pose(a,o){if(Eu(a,o),(i<0||o<r||i-o>Hu.pause[1]+Hu.first[1])&&(t=null,r=o,i=o+qu(Hu.first)),!t&&o>=i){let e=Uu.filter(e=>e!==n);t=e[Math.floor(Math.random()*e.length)],r=o}if(!t)return;let s=Hu.gestures[t],c=o-r;c>=s?(n=t,t=null,i=o+qu(Hu.pause)):Zu(a,t,c,e)}}}var $u=new WeakMap;function ed(e){e.traverse(e=>{if(!(e instanceof B))return;let t=e=>{if(!(e instanceof Ae))return e;let t=$u.get(e);return t||(t=new ot({vertexColors:e.vertexColors,color:e.color,map:e.map,emissive:e.emissive,emissiveIntensity:e.emissiveIntensity,emissiveMap:e.emissiveMap,transparent:e.transparent,opacity:e.opacity,side:e.side,flatShading:!0,shininess:40,specular:5921370}),$u.set(e,t)),t};e.material=Array.isArray(e.material)?e.material.map(t):t(e.material)})}var td=new S(0,0,1),nd=e=>e*Math.PI/180;function rd(e,t){let r=document.createElement(`canvas`);r.style.cssText=`position:absolute;inset:0;width:100%;height:100%;filter:${t.filter}`,e.append(r);let i=new El({canvas:r,alpha:!0,antialias:!0});i.setClearColor(0,0),i.toneMapping=7,i.toneMappingExposure=t.exposure,i.shadowMap.enabled=!0,i.shadowMap.type=2;let a=new dt,o=new Lo(i);a.environment=o.fromScene(new Dl,.04).texture,a.environmentIntensity=t.env,o.dispose();let s=new Ge(`#fff6e6`,t.sunPower);s.position.set(...t.sun).normalize().multiplyScalar(20).add(td),s.target.position.copy(td),s.castShadow=!0,s.shadow.mapSize.set(2048,2048);let c=s.shadow.camera;c.left=c.bottom=-6,c.right=c.top=6,c.near=1,c.far=50,s.shadow.bias=-5e-4,a.add(s,s.target,new ue(`#cfe8ff`,`#9fdc6a`,t.fill));let l=new B(new xe(16,16),new Ee({opacity:t.shadow,color:t.shadowColor}));l.rotation.x=-Math.PI/2,l.receiveShadow=!0,a.add(l);let u=new bt;a.add(u);let d=e=>{let n=wu(e,!0);return n.root.traverse(e=>e.castShadow=!0),t.facets&&ed(n.root),u.add(n.root),n},f=new Be(t.fov,16/9,.5,200),p=Math.tan(nd(t.fov)/2),m=new S(0,-Math.sin(nd(t.pitch)),Math.cos(nd(t.pitch))),h=new S().crossVectors(m,f.up).normalize(),g=new S().crossVectors(h,m),_=new S;function v(e,t){let n=1/(2*t*p);_.copy(m).addScaledVector(h,(2*e[0]-1)*p*f.aspect).addScaledVector(g,-(2*e[1]-1)*p),f.position.copy(td).addScaledVector(_,-n),f.lookAt(_.copy(f.position).add(m))}v(t.at,t.scale);function y(e,t){return new S().copy(m).addScaledVector(h,(2*e[0]-1)*p*f.aspect).addScaledVector(g,-(2*e[1]-1)*p).multiplyScalar(t).add(f.position)}let b=()=>{i.setPixelRatio(t.pixels*n()),i.setSize(e.clientWidth,e.clientHeight,!1)},x=new ResizeObserver(b);x.observe(e),addEventListener(`resize`,b),b();let C=0;return{canvas:r,scene:a,camera:f,half:p,group:u,make:d,aim:v,toward:y,loop(t){let n=performance.now(),o=()=>{C=requestAnimationFrame(o),r.isConnected&&!e.closest(`[hidden]`)&&(t((performance.now()-n)/1e3),i.render(a,f))};o()},stop(){cancelAnimationFrame(C),x.disconnect(),removeEventListener(`resize`,b),i.dispose(),r.remove()}}}function id(e,t,n){let r=rd(e,n),i=r.make(t),a=Qu(n.rise);return r.loop(e=>{i.root.position.set(td.x,0,td.z),a.pose(i,e)}),{setHero(e){r.group.remove(i.root),i=r.make(e)},stop:r.stop}}function ad(e,t,n=!1){let r=document.createElement(`div`);r.style.cssText=`position:fixed;inset:0;z-index:6;pointer-events:none;overflow:hidden`,r.hidden=!0,document.body.append(r),la(e,r);let i=null,a=null,o,s=null,c=!1,l=null;function u(){!s&&i&&o&&l&&(s=id(i,l,o))}return n||fo(t).then(e=>{i=e.frame,a=e.layers,o=a.heroes,r.append(i),u()}),{covers:()=>c,layers:()=>c?a:null,show(t,r){n||(c=t,r&&this.hero(r),ua(e,t))},hero(e){e!==l&&(l=e,s?s.setHero(e):u())}}}var od=ad(`settings`,`p1/`,!0),sd=.1,cd=(e,t)=>Math.round(Math.min(1,Math.max(0,e+t*sd))*10)/10;function ld(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}var ud=[[[`←`,`→`],`сменить полосу (или A, D)`],[[`↑`],`прыжок (или W, Пробел)`],[[`↓`],`подкат; в воздухе — быстрый спуск (или S)`],[[`E`],`в начале забега — автозагрузка, разгон вперёд; в комнате — бонус из запаса`],[[`Q`],`в комнате: кинуть пакость сопернику`],[[`M`],`магазин — на старте и после забега`],[[`F`],`на весь экран и обратно`],[[`Esc`],`пауза`]];function dd(e){return()=>{let t=ld(`div`,`menu-keys`);for(let[e,n]of ud){let r=ld(`span`);for(let t of e)r.append(ld(`span`,`keycap${t.length>1?` wide`:``}`,t));t.append(r,ld(`span`,``,n))}return{title:`Управление`,body:t,rows:[{text:`Назад`,act:()=>e.pop()}]}}}function fd(){return document.fullscreenElement!==null}function pd(e,n,r,i){document.addEventListener(`fullscreenchange`,()=>e.refresh());let a=()=>({title:`Стереть прогресс`,head:`Стереть всё?`,sub:`Кошелёк, купленные файлы, обновления и рекорд пропадут. Игра начнётся с заставки.`,rows:[{text:`Нет, оставить`,act:()=>e.pop()},{text:`Да, стереть`,act:()=>n?.()}]});return()=>{let o=[{text:`Музыка`,level:Dr.music,adjust:e=>Ar({music:cd(Dr.music,e)})},{text:`Звуки`,level:Dr.sfx,adjust:e=>Ar({sfx:cd(Dr.sfx,e)})},{text:`Тряска камеры`,value:Dr.shake?`вкл`:`выкл`,adjust:()=>Ar({shake:!Dr.shake})},{text:`Полный экран`,value:fd()?`вкл`:`выкл`,adjust:t},{text:`Управление`,act:()=>e.push(dd(e))}];return i&&o.push(...i()),r&&o.push({text:`Титры`,act:()=>e.push(r)}),n&&o.push({text:`Стереть прогресс`,act:()=>e.push(a)}),o.push({text:`Назад`,act:()=>e.pop()}),{title:`Настройки`,rows:o}}}function md(){let e=xr();return[[`Игра`,[`«Файлы в бегах» · версия 1.20.0`,`Студия studioigor`]],[`Музыка`,e.length?[...e.map(e=>`«${e.title}» — ${e.author} (${e.license})`),gr]:[`в этой сборке музыки нет`]],[`Звуки`,[`синтезатор ZzFX — Frank Force (MIT)`]],[`Шрифт`,[`DejaVu Sans — Bitstream Vera Fonts License; изменения DejaVu — общественное достояние`]],[`Движок`,[`three.js — авторы three.js (MIT)`,`postprocessing — Raoul van Rüschen (Zlib)`,`Тексты лицензий — в файле licenses.txt рядом с игрой`]]]}function hd(e){return()=>{let t=ld(`div`,`menu-credits`);for(let[e,n]of md()){t.append(ld(`b`,``,e));for(let e of n)t.append(ld(`div`,``,e))}return{title:`Титры`,body:t,rows:[{text:`Назад`,act:()=>e.pop()}]}}}var gd=new Intl.NumberFormat(`ru-RU`),_d=new Intl.NumberFormat(`ru-RU`,{maximumFractionDigits:1}),vd=1e4,yd=1e3;function bd(e,t){if(e<vd)return[gd.format(e),t[0]];let n=e,r=0,i=e=>e<10?Math.round(e*10)/10:Math.round(e);do n/=yd,r++;while(r<t.length-1&&i(n)>=yd);return[_d.format(i(n)),t[r]]}var xd=([e,t])=>t?`${e} ${t}`:e,Sd=e=>xd(bd(e,[`Б`,`КБ`,`МБ`,`ГБ`])),Cd=e=>xd(bd(e,[``,`КБ`,`МБ`,`ГБ`])),wd=e=>xd(bd(e,[`м`,`км`])),Td=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor"><path d="M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z"/></svg>`,Ed=`fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"`,Dd={magnet:`<g transform="rotate(-40 12 12)"><path d="M7.5 4.5v7.5a4.5 4.5 0 0 0 9 0V4.5" fill="none" stroke="#fff" stroke-width="4"/></g>`,shield:`<path d="M12 4.5c2.4 1.2 4.6 1.4 6.5 1.2 0 6.3-2.3 10.6-6.5 13-4.2-2.4-6.5-6.7-6.5-13 1.9.2 4.1 0 6.5-1.2z" fill="#fff"/><path d="M9 11.8l2.2 2.2 4-4.2" fill="none" stroke="#0E8F9C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`,dash:`<path d="M6 7l5 5-5 5M12.5 7l5 5-5 5" ${Ed} stroke-width="3"/>`,double:`<path d="M4.5 10l4 4M8.5 10l-4 4" ${Ed} stroke-width="2.2"/><path d="M12.5 9.2a3.1 3.1 0 1 1 5.2 2.3L12.5 17h6" ${Ed} stroke-width="2.6"/>`,jump:`<path d="M12 4.5l6.5 7h-4v7.5h-5V11.5h-4z" fill="#fff" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>`};function Od(e){let t=document.createElement(`span`);t.className=`bonus-orb`;let n=Dd[e];return n&&(t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${n}</svg>`),e===`startup`&&(t.innerHTML=Td,t.classList.add(`startup`)),t}var kd=new Intl.NumberFormat(`ru-RU`);function Ad(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}var jd=250;function Md(e,t){let n=Ad(`span`,`wallet`);e.cheer&&n.append(Ad(`span`,`wallet-cheer`,e.cheer));for(let[t,r]of e.rows){let e=Ad(`span`,`wallet-row`);e.append(Ad(`span`,``,t),Ad(`strong`,``,r)),n.append(e)}if(e.bare)return n;let r=Ad(`span`,`wallet-total`),i=Ad(`strong`,`wallet-count`,kd.format(e.from)),a=e.bytes-e.from;r.append(Wa(),i,Ad(`span`,``,`в кошельке`)),a>0&&r.append(Ad(`em`,``,`+${kd.format(a)}`)),n.append(r);let o=null,s=null,c=e.goal,l=e=>c?Math.min(1,e/Math.max(1,c.price)):1,u=e=>c?`${kd.format(Math.min(e,c.price))} / ${kd.format(c.price)}`:``;if(c&&e.aim!==!1){let t=Ad(`span`,`wallet-goal`),r=Ad(`span`,`wallet-goal-head`);s=Ad(`span`,``,u(e.from)),r.append(Ad(`span`,``,`Цель: ${c.name}`),s);let i=Ad(`span`,`goal-bar`);o=Ad(`i`),o.style.width=`${l(e.from)*100}%`,i.append(o),t.append(r,i),n.append(t)}if(e.hot&&n.append(Ad(`span`,`wallet-hot`,e.hot)),e.warning&&n.append(Ad(`span`,`wallet-warning`,e.warning)),a>0){let r=Math.min(900,300+a*4),c=0,d=e.from,f=0,p=m=>{if(!n.isConnected||n.offsetParent===null)return;c||=m+jd;let h=Math.min(1,Math.max(0,(m-c)/r)),g=Math.round(e.from+a*h);g!==d&&(d=g,i.textContent=kd.format(g),o&&(o.style.width=`${l(g)*100}%`),s&&(s.textContent=u(g)),m-f>70&&(f=m,t())),h<1&&requestAnimationFrame(p)};requestAnimationFrame(p)}return n}var Nd=[[`heroes`,`Файлы`],[`upgrades`,`Обновления`]];function Pd(e,t,n=`M — закрыть и бежать`){let r=Ad(`div`,`shop-layer`),i=Ad(`div`,`win gym-dialog shop`),a=Ad(`div`,`win-title`,`Магазин`),o=Ad(`span`,`win-dots`);o.append(Ad(`i`),Ad(`i`),Ad(`i`)),a.append(o);let s=Ad(`div`,`win-body`),c=Ad(`div`,`shop-top`),l=Ad(`strong`,`shop-wallet`),u=Ad(`div`,`shop-list`),d=Ad(`div`,`wallet-warning`),f=Ad(`div`,`menu-row shop-back`,`Назад`);f.addEventListener(`pointerenter`,()=>{m.cursor[m.tab]!==_().length&&(m.cursor[m.tab]=_().length,m.fx.id=``,t.move(),v())}),f.addEventListener(`click`,()=>t.close());let p=Ad(`div`,`shop-keys`,`↑ ↓ выбор · ← → вкладка · Enter — взять · ${n}`);s.append(c,u,d,f,p),i.append(a,s),r.append(i),r.hidden=!0,e.append(r);let m={tab:`heroes`,cursor:{heroes:0,upgrades:0},view:null,drawn:``,fx:{id:``,result:`none`}},h=Nd.map(([e,t])=>{let n=Ad(`button`,`shop-tab`,t);return n.addEventListener(`click`,()=>y(e)),c.append(n),n}),g=Ad(`span`,`shop-wallet-box`);g.append(Wa(),l),c.append(g);let _=()=>m.view?m.view[m.tab]:[];function v(e=!1){let n=m.view;if(!n)return;let r=JSON.stringify([n,m.tab,m.cursor,m.fx]);if(!e&&r===m.drawn)return;m.drawn=r,h.forEach((e,t)=>e.classList.toggle(`on`,Nd[t][0]===m.tab)),l.textContent=Cd(n.bytes);let i=m.cursor[m.tab];u.replaceChildren(..._().map((e,n)=>{let r=Ad(`div`,`shop-row${n===i?` on`:``}`),a=m.tab===`heroes`?Ad(`span`,`shop-file`):Od(e.id);a.style.setProperty(`--chip`,e.color);let o=Ad(`span`,`shop-name`),s=Ad(`strong`,``,e.name);if(e.max){let t=Ad(`span`,`shop-pips`);for(let n=0;n<e.max;n++)t.append(Ad(`i`,n<(e.level??0)?`on`:``));s.append(t)}o.append(s,Ad(`span`,``,e.text.replaceAll(` · `,`\xA0· `)));let c=Ad(`button`,e.price===null?`shop-state${e.chosen?` chosen`:``}`:`shop-buy${e.enough?``:` poor`}`);return e.price===null?c.textContent=e.state:c.append(Wa(),document.createTextNode(kd.format(e.price))),c.addEventListener(`click`,e=>{e.stopPropagation(),m.cursor[m.tab]=n,S()}),r.addEventListener(`click`,()=>{m.cursor[m.tab]!==n&&(m.cursor[m.tab]=n,m.fx.id=``,t.move(),v())}),m.fx.id===e.id&&(m.fx.result===`poor`?r.classList.add(`shake`):m.fx.result!==`none`&&r.classList.add(`pop`)),r.append(a,o,c),r})),f.classList.toggle(`on`,i===_().length),d.textContent=n.warning,d.hidden=n.warning===``}function y(e){m.tab!==e&&(m.tab=e,m.fx.id=``,t.move(),v())}function b(e){y(Nd[(Nd.findIndex(([e])=>e===m.tab)+e+Nd.length)%Nd.length][0])}function x(e){let n=_().length+1;m.cursor[m.tab]=(m.cursor[m.tab]+e+n)%n,m.fx.id=``,t.move(),v()}function S(){if(m.cursor[m.tab]===_().length){t.close();return}let e=_()[m.cursor[m.tab]];e&&m.view&&(m.fx={id:e.id,result:t.act(m.tab,e.id)},v(!0))}return window.addEventListener(`keydown`,e=>{if(!(r.hidden||e.repeat)){switch(e.code){case`ArrowUp`:case`KeyW`:x(-1);break;case`ArrowDown`:case`KeyS`:x(1);break;case`ArrowLeft`:case`KeyA`:b(-1);break;case`ArrowRight`:case`KeyD`:b(1);break;case`Enter`:case`NumpadEnter`:case`Space`:case`KeyE`:S();break;case`Escape`:e.stopImmediatePropagation(),t.close();break;default:return}e.stopImmediatePropagation(),e.preventDefault()}}),{get open(){return!r.hidden},get tab(){return m.tab},show(e){r.hidden=!1,m.fx.id=``;let t=e.heroes.findIndex(e=>e.chosen);t>=0&&(m.cursor.heroes=t),m.view=e,v(!0)},hide(){r.hidden=!0},render(e){m.view=e,r.hidden||v()}}}var Fd=`"Nunito", "DejaVu Sans", sans-serif`,Id={w:512,h:256,maxWidth:468,solo:[136,128],title:[108,94],text:[60,200]},Ld={w:1024,h:160,maxWidth:980,solo:[104,80],title:[84,56],text:[46,126]};function Rd(e,t,n,r){let i=e.getContext(`2d`);i.clearRect(0,0,e.width,e.height),i.textAlign=`center`,i.textBaseline=`middle`;let a=(e,n,[r,a],o)=>{i.font=`${n} ${r}px ${Fd}`;let s=i.measureText(e).width;s>t.maxWidth&&(i.font=`${n} ${Math.floor(r*t.maxWidth/s)}px ${Fd}`),i.fillStyle=o,i.fillText(e,t.w/2,a)};a(n,900,r?t.title:t.solo,Z.ink),r&&a(r,800,t.text,Z.deepBlue)}var zd=new Set,Bd=!1;Promise.all([900,800].map(e=>document.fonts.load(`${e} 64px Nunito`,`Модем финиш 0123 м`))).catch(()=>void 0).then(()=>{Bd=!0,zd.forEach(e=>e()),zd.clear()});function Vd(e,t,n){let r=document.createElement(`canvas`);r.width=e.w,r.height=e.h;let i=new je(r);i.colorSpace=Le,i.anisotropy=8;let a=[t,n],o=()=>{Rd(r,e,a[0],a[1]),i.needsUpdate=!0};return o(),Bd||zd.add(o),{texture:i,write(e,t){a=[e,t],o()}}}var Hd={W:3,H:1.5,y:2.5},Ud,Wd;function Gd(e,t=``){let{W:n,H:r,y:i}=Hd;Ud??=Lt(`marker`,new G().add(St(Ft(n,r,.22),.2,.06),Z.trackA,{at:[0,i,0]}).add(q(n-.14,.2,.26,.08),Z.blue,{at:[0,i+r/2-.16,0]}).add(wt(.09,1.7),Z.deepBlue,{at:[0,.9,0]}).add(q(.5,.14,.5,.06),Z.deepBlue,{at:[0,.07,0]}).build()),Wd??=new xe(n-.3,(n-.3)/2);let a=new bt;a.add(Ud.clone());let o=Vd(Id,e,t),s=new B(Wd,new it({map:o.texture,transparent:!0}));return s.position.set(0,i-.1,.115),a.add(s),{group:a,write(e,t=``){o.write(e,t)}}}function Kd(e,t=``){let n=9.6,r=n/2-.3,i=new bt;i.add(Lt(`arch`,new G().add(St(Ft(n,1.9,.3),.26,.08),Z.trackA,{at:[0,4.5,0]}).add(q(9.4,.24,.32,.1),Z.blue,{at:[0,5.25,0]}).add(q(9.4,.14,.32,.06),Z.byte,{at:[0,3.69,0]}).add(wt(.16,3.4),Z.deepBlue,{at:[-4.5,1.86,0]}).add(wt(.16,3.4),Z.deepBlue,{at:[r,1.86,0]}).add(q(.8,.18,.8,.08),Z.deepBlue,{at:[-4.5,.09,0]}).add(q(.8,.18,.8,.08),Z.deepBlue,{at:[r,.09,0]}).build()));let a=8.6,o=new B(new xe(a,a*Ld.h/Ld.w),new it({map:Vd(Ld,e,t).texture,transparent:!0}));return o.position.set(0,4.595,.15),i.add(o),i}var qd=300,Jd=150,Yd=.3,Xd={outer:[`#2C6FE0`,`#3477E4`],middle:[`#5B9BF0`,`#66A2F2`],seam:`#1C4FB0`,divider:`#FFFFFF`,body:`#1F4FA8`,rail:[`#FFFFFF`,`#19C6D1`],railSize:[.45,.3],stripe:2};function Zd(e){let t=document.createElement(`canvas`);t.width=192,t.height=128;let n=t.getContext(`2d`),r=Xd;for(let e=0;e<2;e++)for(let t=0;t<3;t++){let i=t===1?r.middle:r.outer;n.fillStyle=r.seam,n.fillRect(t*64,e*64,64,64),n.fillStyle=i[e],n.fillRect(t*64+1,e*64+1,62,62)}n.fillStyle=r.divider;for(let e of[1,2])n.fillRect(e*64-1.5,0,3,128);let i=new je(t);return i.colorSpace=Le,i.wrapS=Ye,i.wrapT=qe,i.anisotropy=Math.min(4,e),i}function Qd(){let[e,t]=Xd.railSize,n=Xd.stripe,r=new at(e,t,qd,1,1,qd/n).toNonIndexed(),i=r.attributes.position,a=i.count/3,o=new Float32Array(a),s=new Uint8Array(a);for(let e=0;e<a;e++){let t=e*3;o[e]=(i.getZ(t)+i.getZ(t+1)+i.getZ(t+2))/3,s[e]=Math.floor((o[e]+qd/2)/n)%2}return r.setAttribute(`color`,new Oe(new Float32Array(i.count*3),3)),{geometry:r,mids:o,odd:s}}function $d(e,t,n){let r=[],i=Math.ceil(qd/t)+1;for(let a of n)for(let n=0;n<i;n++)r.push(e.clone().translate(a,0,qd/2-t/2-n*t+t));return Ze(r,!1)}function ef(e){let{count:t,width:n}=J.lanes,i=t*n,a=new bt,o=2*n,s=Zd(e.capabilities.getMaxAnisotropy());s.repeat.set(1,qd/o);let c=Rt(`road_segment`),l=Rt(`curb_segment`),u=new ot({vertexColors:!0,specular:`#5A5A5A`,shininess:60}),d=new bt;if(a.add(d),c){let e=new B($d(c,o,[0]),u);e.position.z=-90,d.add(e)}else{let e=new B(new xe(i,qd,1,Jd),new ot({map:s,specular:`#5A5A5A`,shininess:60}));e.rotation.x=-Math.PI/2,e.position.z=-90,a.add(e);let t=new G().add(new at(i+.5,Yd,qd,1,1,Jd),Xd.body,{at:[0,-.16,-90]}).build(void 0,1);a.add(t)}let f=Qd(),p=new ot({vertexColors:!0,specular:`#5A5A5A`,shininess:60}),[m,h]=Xd.railSize,g=new bt,_=i/2+m/2;if(l){let e=new B($d(l,2*Xd.stripe,[-_,_]),u);e.position.z=-90,g.add(e)}else for(let e of[-1,1]){let t=new B(f.geometry,p);t.position.set(e*_,h/2-.05,-90),g.add(t)}a.add(g);let[v,y]=Xd.rail.map(e=>new ze(e)),b=null,x=-1;function S(e){if(e===x)return;x=e;let t=f.geometry.attributes.color,n=-150+e*Xd.stripe;for(let e=0;e<f.mids.length;e++){let r=f.odd[e]?b&&f.mids[e]<n?b.color:y:v;for(let n=0;n<3;n++)t.setXYZ(e*3+n,r.r,r.g,r.b)}t.needsUpdate=!0}return S(0),{group:a,scroll(e){if(s.offset.y=e/o%1,d.position.z=e%o,g.position.z=e%(2*Xd.stripe),!b||l)return;let t=e-b.from- -90-g.position.z,n=Math.floor((t+qd/2)/Xd.stripe);S(r.clamp(n,0,qd/Xd.stripe))},accent(e,t){b={from:e,color:new ze(t)},x=-1}}}var tf=[``,`одиночные препятствия`,`пары и выбор полосы`,`связки прыжок + подкат`,`серии`,`предел`],nf=[{id:`окно`,tier:1,rows:[`-W-`]},{id:`окно сбоку`,tier:1,rows:[`W--`]},{id:`полоса`,tier:1,rows:[`-B-`]},{id:`ворота`,tier:1,rows:[`-G-`]},{id:`полоса во всю ширину`,tier:1,rows:[`BBB`]},{id:`ворота во всю ширину`,tier:1,rows:[`GGG`]},{id:`два окна`,tier:2,rows:[`WW-`]},{id:`коридор`,tier:2,rows:[`W-W`]},{id:`окно и полоса`,tier:2,rows:[`WB-`]},{id:`окно и ворота`,tier:2,rows:[`WG-`]},{id:`прыжок в коридоре`,tier:2,rows:[`WBW`]},{id:`подкат в коридоре`,tier:2,rows:[`WGW`]},{id:`змейка`,tier:2,rows:[`WW-`,`-WW`]},{id:`объезд и назад`,tier:2,rows:[`-W-`,`W-W`]},{id:`два прыжка`,tier:2,rows:[`BBB`,`BBB`]},{id:`прыжок-подкат`,tier:3,rows:[`BBB`,`GGG`]},{id:`подкат-прыжок`,tier:3,rows:[`GGG`,`BBB`]},{id:`связка в коридоре`,tier:3,rows:[`WBW`,`WGW`]},{id:`выбор`,tier:3,rows:[`BGW`,`WGB`],gap:1.15},{id:`зигзаг`,tier:3,rows:[`-W-`,`W-W`,`-W-`]},{id:`тройная змейка`,tier:3,rows:[`WW-`,`-WW`,`WW-`]},{id:`с края в центр`,tier:3,rows:[`BWB`,`WGW`]},{id:`окна и прыжок`,tier:3,rows:[`WW-`,`BBB`]},{id:`три в ритм`,tier:4,rows:[`BBB`,`GGG`,`BBB`],gap:.9},{id:`подкат-прыжок-подкат`,tier:4,rows:[`GGG`,`BBB`,`GGG`],gap:.9},{id:`змейка с прыжком`,tier:4,rows:[`WW-`,`-WW`,`BBB`],gap:.9},{id:`через всю трассу`,tier:4,rows:[`WWB`,`GWW`],gap:.9},{id:`длинный коридор`,tier:4,rows:[`W-W`,`WBW`,`WGW`],gap:.85},{id:`лесенка`,tier:4,rows:[`WW-`,`W-W`,`-WW`,`W-W`],gap:.8},{id:`четыре в ритм`,tier:5,rows:[`BBB`,`GGG`,`BBB`,`GGG`],gap:.8},{id:`быстрая змейка`,tier:5,rows:[`WW-`,`-WW`,`WW-`,`-WW`],gap:.8},{id:`всё сразу`,tier:5,rows:[`WBW`,`GWW`,`WWB`,`WGW`],gap:.8},{id:`выбор на бегу`,tier:5,rows:[`GWB`,`BWG`,`WBW`],gap:.75},{id:`горка`,tier:5,rows:[`BBB`,`BBB`,`GGG`,`BBB`],gap:.75},{id:`ярлык уходит`,tier:3,zone:2,rows:[`->-`]},{id:`ярлык навстречу`,tier:3,zone:2,rows:[`>--`]},{id:`папка-трамплин`,tier:3,zone:2,rows:[`-R-`]},{id:`трамплин сбоку`,tier:3,zone:2,rows:[`R--`]},{id:`картотека`,tier:3,zone:2,rows:[`C--`]},{id:`полка`,tier:3,zone:2,rows:[`TTT`]},{id:`коридор картотек`,tier:3,zone:2,rows:[`C-C`]},{id:`только поверху`,tier:3,zone:2,rows:[`WRW`]},{id:`туда, где он стоял`,tier:3,zone:2,rows:[`>-W`]},{id:`полка или объезд`,tier:3,zone:2,rows:[`TT-`]},{id:`два яруса`,tier:4,zone:2,rows:[`RC-`,`--W`]},{id:`верхом или подкатом`,tier:4,zone:2,rows:[`R--`,`-GG`],gap:1.6},{id:`верхом или прыжком`,tier:4,zone:2,rows:[`-R-`,`B-B`],gap:1.25},{id:`ярлыки навстречу`,tier:4,zone:2,rows:[`>-<`]},{id:`картотеки лесенкой`,tier:4,zone:2,rows:[`C--`,`--C`]},{id:`полка и прыжок`,tier:4,zone:2,rows:[`TTT`,`BBB`],gap:1.3},{id:`змейка с ярлыком`,tier:4,zone:2,rows:[`WW-`,`-<-`]},{id:`ярлык и картотека`,tier:4,zone:2,rows:[`C-<`]},{id:`документы вперемешку`,tier:5,zone:2,rows:[`R-C`,`-W-`,`>-W`],gap:.9},{id:`полка за полкой`,tier:5,zone:2,rows:[`TTT`,`WRW`],gap:1.2},{id:`пакет сбоку`,tier:4,zone:3,rows:[`P--`]},{id:`пакет`,tier:4,zone:3,rows:[`-P-`]},{id:`мостик`,tier:4,zone:3,rows:[`O-O`]},{id:`разрыв`,tier:4,zone:3,rows:[`OOO`]},{id:`стрелка`,tier:4,zone:3,rows:[`-}-`]},{id:`стрелка в окно`,tier:4,zone:3,rows:[`-}-`,`--W`]},{id:`два пакета`,tier:4,zone:3,rows:[`P-P`]},{id:`пакеты и разрыв`,tier:4,zone:3,rows:[`P-P`,`OOO`]},{id:`стрелки в окно`,tier:4,zone:3,rows:[`}-{`,`-W-`]},{id:`мостик и пакет`,tier:4,zone:3,rows:[`O-O`,`-P-`]},{id:`разрыв и ворота`,tier:4,zone:3,rows:[`OOO`,`GGG`],gap:1.2},{id:`сеть рвётся`,tier:5,zone:3,rows:[`OOO`,`P-P`,`OOO`],gap:.9},{id:`пакеты змейкой`,tier:5,zone:3,rows:[`PP-`,`-PP`]},{id:`всё из сети`,tier:5,zone:3,rows:[`-}-`,`P-W`,`OOO`]}],rf={W:`wall`,B:`bar`,G:`gate`,C:`cabinet`,R:`ramp`,T:`shelf`,">":`hop`,"<":`hop`,P:`packet`,O:`gap`,"}":`shift`,"{":`shift`},af=`WPC`;function of(e,t,n,r){let i=0;for(let a of e){let e=1/0;for(let r=0;r<t.length;r++)af.includes(t[r])||n[r]&&r!==a.lane||(e=Math.min(e,Math.abs(r-a.lane)));if(e===0)continue;if(e===1/0)return 1/0;let o=e>=2?r.crash.twoLanes:0;i=Math.max(i,o,a.busy?r.crash.afterJump:0)}return i}var sf=.85,cf=.42,lf=.95,uf=1.5,df=.3,ff=2,pf=3,mf=.6,hf=1.2,gf=1.6,_f=1,vf=2,yf=.9,bf=2.5,xf=3.4;function Sf(e,t){let n=t.track;return e>=n.tier5?5:e>=n.tier4?4:e>=n.tier3?3:e>=n.tier2?2:1}function Cf(e,t){let n=t.track;return[0,0,n.tier2,n.tier3,n.tier4,n.tier5][Math.min(5,Math.max(1,e))]}function wf(e,t){if(t.track.gapMeters>0)return Math.max(t.track.gapMin,t.track.gapMeters/En(e,t));let{startSpeed:n,maxSpeed:r}=t.run,i=r>n?(En(e,t)-n)/(r-n):1;return t.track.gapStart+(t.track.gapEnd-t.track.gapStart)*Math.min(1,Math.max(0,i))}function Tf(e,t,n=0,r=1/0){return{rng:pr(e),obstacles:[],bytes:[],pending:[],byteRng:pr(e+45438),laneEnd:Array(t.lanes.count).fill(-1/0),phrases:[],end:t.track.lead,clear:n,stop:r,last:-1,zone:1,intro:0,busy:0,byteClock:0,bonuses:[],bonusRng:pr(e+45237),bonusClock:t.bonus.every-t.bonus.first,lastBonus:-1,starts:Array.from({length:t.lanes.count},(e,t)=>({lane:t,busy:!1}))}}function Ef(e,t,n){for(;e.end<t;)Of(e,n)}function Df(e,t,n,r){let i=nf[e],a=i.zone??1;return e===n.last||a>n.zone||i.tier>t||i.tier<t-r.track.keep?0:(i.tier===t?r.track.fresh:1)*(a===n.zone&&a>1?bf:1)}function Of(e,t){let n=Sf(e.end,t),r=on(e.end+wf(e.end,t)*t.track.rest*En(e.end,t)),i=0;if(r!==e.zone){e.zone=r,e.intro=0;let n=an[r-1].from;i=n+xf*En(n,t)}let a=r<an.length?an[r].from:1/0,o=an[r-1].intro,s=0;if(e.intro<o.length){let t=o[e.intro++];s=Math.max(0,nf.findIndex(e=>e.id===t))}else{let r=0;for(let i=0;i<nf.length;i++)r+=Df(i,n,e,t);let i=e.rng()*r;for(let r=0;r<nf.length;r++){let a=Df(r,n,e,t);if(a!==0&&(s=r,i-=a,i<0))break}}let c=e.rng()<.5,l=nf[s];e.last=s;let u=t.lanes.count,d=e.end;for(let n=0;n<l.rows.length;n++){let r=l.rows[n],o=e=>r[c?u-1-e:e],s=[];for(let e=0;e<u;e++)s[e]=o(e);for(let e=0;e<u;e++)rf[o(e)]===`hop`&&(s[e]=`-`,s[e+(o(e)===`>`?1:-1)*(c?-1:1)]=`W`);let f=t.crash.on>0,p=Array(u).fill(!1),m=t.track.gapMeters>0?t.track.gapMin:0,h=f?of(e.starts,s,p,t):0,g=Math.max(m,h,wf(d,t)*(n===0?t.track.rest:l.gap??1)),_=d;d+=g*En(m>0?d+g*t.run.maxSpeed:d,t);let v=0;if(f){let n=e.laneEnd.map(e=>e>d);if(of(e.starts,s,n,t)===1/0){for(let t=0;t<u;t++){if(!n[t]||af.includes(s[t]))continue;let r=e.laneEnd[t];v=v>0?Math.min(v,r):r}v>0&&(v+=t.crash.afterLong*En(v,t))}}let y=Math.max(e.busy>0?e.busy+yf*En(e.busy,t):0,i);if(n===0&&d<y||d<v){let r=n===0?Math.max(y,v):v,i=(r-d)/En(d,t);d=r,e.byteClock+=i,e.bonusClock+=i}e.byteClock+=g,e.bonusClock+=g;let b=n===0?(Math.max(_,e.busy)+d)/2:NaN;if(n===0&&e.bonusClock>=t.bonus.every){e.bonusClock=0;let t=Math.floor(e.bonusRng()*u),n=Ut.length,r=Math.floor(e.bonusRng()*(e.lastBonus<0?n:n-1));e.lastBonus>=0&&r>=e.lastBonus&&r++,e.lastBonus=r,b>=e.clear&&b<e.stop&&e.bonuses.push({d:b,lane:t,kind:Ut[r]})}let x=d>=a;n===0&&!x&&e.phrases.push({d,id:l.id,tier:l.tier});let S=!x&&d>=e.clear&&d<e.stop,C=-1;for(let n=0;n<u;n++){let r=o(n),i=rf[r];if(!i)continue;if(i===`hop`){let t=n+(r===`>`?1:-1)*(c?-1:1);S&&e.obstacles.push({d,lane:n,kind:i,to:t});continue}if(i===`shift`){let t=n+(r===`}`?1:-1)*(c?-1:1);S&&e.obstacles.push({d,lane:n,kind:i,to:t});continue}i===`ramp`&&C<0&&(C=n),S&&e.obstacles.push({d,lane:n,kind:i});let a=t.obstacles[i].length;a>0&&!x&&(e.busy=Math.max(e.busy,d+a))}if(e.byteClock>=t.track.byteEvery){e.byteClock=Math.min(e.byteClock-t.track.byteEvery,t.track.byteEvery);let r=e.byteRng(),i=n===0?t.track.byteFan:0,a=kf(e,s,r<i?u:r<i+t.track.byteTwin?2:1);if(S){let r=n+1<l.rows.length?l.gap??1:t.track.rest,i=d+wf(d,t)*r*En(d,t);for(let n of a){let r=Math.max(_,e.laneEnd[n],e.clear)+ff,a=o(n)===`-`&&s[n]===`-`;Pf(e,d,n,a?`-`:s[n],r,i-pf,b,t)}}}if(C>=0&&S&&Nf(e,d,C,t),!x)for(let n=0;n<u;n++){let r=rf[o(n)],i=r?t.obstacles[r].length:0;i>0&&(e.laneEnd[n]=Math.max(e.laneEnd[n],d+i))}e.starts=[];let w=e=>e>=0&&e<u&&rf[o(e)]===`gap`;for(let t=0;t<u;t++){let n=rf[o(t)];if(n===`shift`){let n=t+(o(t)===`}`?1:-1)*(c?-1:1);e.starts.push({lane:n,busy:!0})}else if(s[t]===`W`||s[t]===`P`)continue;else{let r=n===`bar`||w(t)||w(t-1)||w(t+1);e.starts.push({lane:t,busy:r})}}Mf(e,d)}e.end=d}function kf(e,t,n){let r=t.map(Af),i=[];for(let t=0;t<n;t++){let t=0;for(let e of r)t+=e;if(t<=0)break;let n=e.byteRng()*t,a=-1;for(let e=0;e<r.length&&!(r[e]!==0&&(a=e,n-=r[e],n<0));e++);i.push(a),r[a]=0}return i}function Af(e){return e===`W`||e===`C`||e===`R`||e===`P`?0:e===`-`?1:1.5}function jf(e,t,n,r,i){if(!(Math.abs(i-t)<hf)){for(let r of e.pending)if(r.lane===n&&Math.abs(r.d-t)<mf)return;for(let r=e.bytes.length-1;r>=0;r--){let i=e.bytes[r];if(i.d<=t-mf)break;if(i.lane===n)return}e.pending.push({d:t,lane:n,y:r})}}function Mf(e,t){if(e.pending.length===0)return;e.pending.sort((e,t)=>e.d-t.d||e.lane-t.lane);let n=0;for(;n<e.pending.length&&e.pending[n].d<=t;)n++;for(let t=0;t<n;t++)e.bytes.push(e.pending[t]);e.pending.splice(0,n)}function Nf(e,t,n,r){let i=r.obstacles.ramp;for(let r=t+i.ramp+_f;r<=t+i.length-vf;r+=gf)jf(e,r,n,i.yMax+sf,NaN)}function Pf(e,t,n,r,i,a,o,s){let c=En(t,s),l=s.track.byteCount,u=Math.max(mf,s.track.byteStep*c),d=(t,r,s=a)=>{t>=i&&t<=s&&jf(e,t,n,r,o)};if(r===`B`||r===`O`){let e=Math.min(l,s.track.byteArc),n=c*An(s)*.7;for(let r=0;r<l-e;r++)d(t-n-(l-e-r)*u,sf);for(let r=0;r<e;r++){let i=e>1?r/(e-1)*2-1:0;d(t+i*n,lf+(1-i*i)*s.jump.height*.8,1/0)}}else if(r===`G`)for(let e=0;e<l;e++)d(t+(e-(l-3))*u,cf,1/0);else if(r===`T`){let e=s.obstacles.shelf.length;for(let n=0;n<l;n++)d(t+(l>1?n/(l-1):0)*e,cf,1/0)}else if(r===`-`){let e=Math.round((l-1)*df);for(let n=0;n<l;n++)d(t+(n-(l-1)+e)*u,sf)}else for(let e=0;e<l;e++)d(t-uf-(l-1-e)*u,sf)}var Ff=.2,If=.22,Lf=.3,Rf=1.2,zf=1.5,Bf=.6;function Vf(){return{handled:-1,wish:-1,wishD:-1}}var Hf=[],Uf=[],Wf=[],Gf=[];function Kf(e,t){return e===null?0:e===`ramp`?-.5:e===`wall`||e===`hop`||e===`cabinet`||e===`packet`?t:1}function qf(e){return e.kind===`hop`?e.to??e.lane:e.lane}function Jf(e,t,n,r,i){if(i.length=0,!e.dead&&(Yf(e,t,n,r,i),e.hex.flip>0&&mn(`flip`,n)-e.hex.flip>Bf))for(let e=0;e<i.length;e++)i[e]=hn(i[e],n)}function Yf(e,t,n,r,i){let a=n.lanes.count,o=e.distance+n.hit.halfDepth,s=Math.max(1,Dn(e,n)),c=cn(e.hero,n),l=n.lanes.switchTime*c.switchTime,u=e.cursor;for(;u<t.length&&t[u].d+n.obstacles[t[u].kind].depth/2<e.distance-n.hit.halfDepth;)u++;if(u>=t.length)return;let d=t[u].d;for(let e=0;e<a;e++)Hf[e]=Uf[e]=null,Wf[e]=!1,Gf[e]=-1;for(let r=e.cursor;r<u;r++){let i=n.obstacles[t[r].kind];i.length>0&&t[r].d+i.length>e.distance-n.hit.halfDepth&&(Wf[t[r].lane]=!0)}let f=0;for(;u<t.length&&t[u].d-d<.5;u++)Hf[qf(t[u])]=t[u].kind,t[u].kind===`shift`&&(Gf[t[u].lane]=t[u].to??-1),f=Math.max(f,n.obstacles[t[u].kind].depth);if(u<t.length&&(t[u].d-d)/s<Rf){let e=t[u].d;for(;u<t.length&&t[u].d-e<.5;u++)Uf[qf(t[u])]=t[u].kind}let p=(d-f/2-o)/s,m=e.lane,h=1/0;for(let t=0;t<a;t++){let n=Math.abs(t-e.lane),i=n>0&&n*l+.03>p?50:0,a=0;for(let n=Math.min(t,e.lane);n<=Math.max(t,e.lane);n++)Wf[n]&&n!==e.lane&&(a=1e3);let o=Gf[t],s=o>=0&&Kf(Hf[o],100)<100&&Kf(Uf[o],3)<3;o>=0&&!s&&(Gf[t]=-1);let c=(s?-.3:Kf(Hf[t],100))+Kf(Uf[s?o:t],3)*.6+n*.2+i+a-(t===r.wish?zf:0);c<h&&(h=c,m=t)}let g=Wf[r.wish]&&r.wish!==e.lane;if(r.wishD>=0&&r.wish>=0&&r.wish!==m&&!g){let t=(r.wishD-e.distance)/s,i=Math.abs(r.wish-e.lane)*l,a=(d-f/2-n.hit.halfDepth-r.wishD)/s,o=Math.abs(m-r.wish)*l+.05;i<=t&&o<=a&&(m=r.wish)}if(m!==e.lane&&i.push(m<e.lane?`left`:`right`),r.handled===d)return;let _=Hf[m];(_===`bar`||_===`gap`||_===`shift`&&Gf[m]<0)&&p<=Ff?(!e.airborne||e.vy<0&&e.y<.5)&&(i.push(`jump`),r.handled=d):(_===`gate`||_===`shelf`)&&p<=(e.airborne?Lf:If)&&(i.push(`roll`),r.handled=d)}function Xf(){return{cursor:0,taken:[]}}function Zf(e,t,n,r,i,a){a.length=0;let o=e.boost.magnet>0,s=o?i.bonus.magnetReach:.9,c=e.y+jn(e,i)+.35;for(let i=r.cursor;i<n.length;i++){let l=n[i],u=l.d-e.distance;if(u>1.5)break;u<-3.7?i===r.cursor&&r.cursor++:!r.taken[i]&&l.d>=t-.7&&l.d<=e.distance+.7&&Math.abs(l.x-e.x)<s&&(o||l.y>e.y-.3&&l.y<c)&&(r.taken[i]=1,a.push(i))}}function Qf(e){return e.boost.double>0?2:1}function $f(e,t,n,r){let i=-1;for(let a=n.cursor;a<t.length;a++){let n=t[a];if(n.d<e.distance+1)continue;if(n.d>=e.distance+30)break;let o=Math.round(n.x/r.lanes.width+(r.lanes.count-1)/2);if(o===e.lane)return o;i<0&&(i=o)}return i}function ep(e,t){let n=t.story;return e===`none`?0:e===`show`?n.barkShow:e===`idle`?n.barkIdle:n.barkGap}function tp(e,t){let n=-1/0,r={},i=t=>t[Math.floor(e()*t.length)];return{say(e,a,o){let s=Mi[e];if(a-n<ep(s.wait,t))return null;let{run:c}=o,l=o.tags??[],u=s.lines.filter(e=>(e.on===void 0||e.on===c)&&(e.from??0)<=c&&(e.tag===void 0||l.includes(e.tag))),d=r[e]??=[],f=u.filter(e=>!d.includes(e.text));if(f.length===0){let e=d[d.length-1];d.length=0,f=u.length>1?u.filter(t=>t.text!==e):u}let p=f.find(e=>e.on===c)??i(f.filter(e=>e.tag!==void 0))??i(f);if(!p)return null;d.push(p.text),n=a;let m={run:String(c),...o.facts};return p.text.replace(/\{(\w+)\}/g,(e,t)=>m[t]??e)}}}var np={ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`,ArrowUp:`jump`,KeyW:`jump`,Space:`jump`,ArrowDown:`roll`,KeyS:`roll`,KeyE:`use`},rp=class{constructor(e){this.queue=[],this.lastPressAt=0,e.addEventListener(`keydown`,e=>{if(e.repeat)return;let t=np[e.code];t&&(this.queue.push(t),this.lastPressAt=performance.now(),e.preventDefault())})}take(){return this.queue.shift()}},ip={popup:{name:`Всплывающее окно`,hint:`окно закрыло обзор`,tag:`окно`},slow:{name:`Песочные часы`,hint:`вы бежите медленнее`,tag:`часы`},freeze:{name:`Зависание`,hint:`клавиши не отвечают`,tag:`завис`},flip:{name:`Переворот стрелок`,hint:`влево и вправо поменялись местами`,tag:`стрелки`}},ap=[{title:`Поздравляем!`,text:`Вы — 1 000 000-й файл на этом диске. Никуда не уходите!`,button:`Забрать приз`},{title:`Напоминание`,text:`Пробная версия этого забега закончится через 30 дней.`,button:`Напомнить позже`},{title:`Мастер уборки`,text:`На рабочем столе найдены неиспользуемые значки. Убрать их?`,button:`Не сейчас`},{title:`Совет дня`,text:`Хотите бежать быстрее? Закройте это окно. Шутка: оно закроется само.`,button:`Понятно`}];function op(e,t){let n=document.createElement(`pre`);n.className=`gym-overlay`,n.hidden=!t,e.append(n);let r=0,i=0,a=performance.now(),o=a,s=0,c=0;return{toggle(){n.hidden=!n.hidden},frame(e){let t=performance.now();i=Math.max(i,t-o),o=t,r++,t-a<500||(s=r*1e3/(t-a),c=i,r=0,i=0,a=t,n.hidden||(n.textContent=[`${s.toFixed(0)} к/с · худший кадр ${c.toFixed(1)} мс`,...e()].join(`
`)))},get fps(){return s},get worstMs(){return c}}}function sp(e,t=``,n=``){let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r}var cp=new Intl.NumberFormat(`ru-RU`),lp=`← → полоса · ↑ прыжок · ↓ подкат`,up=`→ ← стрелки наоборот!`;function dp(e,t=``){let n=sp(`div`,`hud`),r=sp(`div`,`hud-run`),i=sp(`div`,`hud-distance`),a=sp(`div`,`hud-zone`);r.append(i,a);let o=sp(`div`,`hud-bytes`),s=sp(`span`);o.append(Wa(),s);let c=sp(`div`,`hud-cleaner`),l=sp(`div`,`meter-head`),u=sp(`span`,``,`Отрыв`),d=sp(`span`);l.append(u,d);let f=sp(`div`,`meter`),p=sp(`i`);f.append(p);let m=sp(`div`,`cleaner-face`);m.append(sp(`i`),sp(`i`),sp(`b`),sp(`b`));let h=sp(`div`,`cleaner-gauge`);h.append(l,f);let g=sp(`div`,`cleaner-row`);g.append(m,h);let _=sp(`div`,`cleaner-says`);c.append(_,g);let v=sp(`div`,`hud-slots`),y=sp(`div`,`pill`),b=sp(`span`),x=sp(`i`,`pill-timer`);y.append(sp(`span`,`keycap`,`E`),b,x);let S=sp(`div`,`hud-effects`);v.append(S,y);let C=sp(`div`,`hud-keys`,lp+t);return n.append(r,o,c,v,C),e.append(n),{setVisible(e){n.hidden=!e},update(e){i.replaceChildren(document.createTextNode(cp.format(Math.floor(e.distance))),sp(`small`,``,`м`)),s.textContent=`× ${e.bytes}`;let n=`Зона: ${e.zone}`;if(a.dataset.text!==n){a.dataset.text=n;let e=n.split(` · `);a.replaceChildren(...e.flatMap((t,n)=>{let r=sp(`span`,``,n<e.length-1?`${t} ·`:t);return n?[document.createTextNode(` `),r]:[r]}))}d.textContent=`${Math.round(e.cleanerGap)} м`;let r=1-Math.min(1,e.cleanerGap/e.cleanerGapMax);p.style.width=`${Math.round(r*100)}%`,m.style.setProperty(`--mood`,r.toFixed(2)),e.cleanerSays&&(_.textContent=e.cleanerSays),_.classList.toggle(`on`,e.cleanerSays!==``),y.hidden=!e.bonus,b.textContent=e.bonus??``;let o=e.offer??0;y.classList.toggle(`offer`,o>0),x.style.width=`${Math.round(o*100)}%`;let c=e.flipped===!0;C.classList.contains(`bad`)!==c&&(C.classList.toggle(`bad`,c),C.textContent=c?up:lp+t),S.replaceChildren(...(e.effects??[]).map(e=>{let t=sp(`div`,`effect${e.ending?` ending`:``}${e.bad?` bad`:``}`);if(e.icon){let n=Od(e.icon);e.color&&n.style.setProperty(`--chip`,e.color),t.append(n)}t.append(sp(`span`,``,e.name));let n=sp(`i`);return n.style.width=`${Math.round(e.left*100)}%`,t.append(n),t}))}}}var fp=.5;function pp(e){return new G().add(K(fp,32,20),Ni[e].color).build()}function mp(e){return Lt(`bonus_${e}`,pp(e))}var hp=2,gp=1.5,_p={size:1.12,tint:.4,rim:.9,edge:.12,moon:{outer:.9,cut:-.5,cutR:.95,alpha:.9}};function vp(e){let t=new ze(e).lerp(new ze(Z.white),_p.tint),n=new ot({color:`#FFFFFF`,transparent:!0,specular:`#FFFFFF`,shininess:90,depthWrite:!1}),r=e=>e.toFixed(3),{moon:i}=_p;return n.onBeforeCompile=e=>{e.uniforms.rimColor={value:t},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 rimColor;
void main() {`).replace(`#include <opaque_fragment>`,`{
          vec3 n = normalize(normal);
          vec3 v = normalize(vViewPosition);
          vec3 up = normalize(vec3(0.0, 1.0, 0.0) - v * v.y);
          vec2 q = vec2(dot(n, normalize(cross(up, v))), dot(n, up));
          float r = length(q);
          float ring = smoothstep(0.85, 0.99, r) * mix(${r(_p.rim*.8)}, ${r(_p.rim)}, 1.0 - smoothstep(-0.8, 0.2, q.y));
          float edge = smoothstep(0.55, 0.88, r) * ${r(_p.edge)};
          float crescent = (1.0 - smoothstep(${r(i.outer-.03)}, ${r(i.outer+.02)}, r))
            * smoothstep(${r(i.cutR-.03)}, ${r(i.cutR+.04)}, length(q - vec2(0.0, ${r(i.cut)})))
            * smoothstep(0.1, 0.5, q.y);
          // Блик гуще у макушки и тает книзу — символ под ним читается.
          float moonA = crescent * mix(0.5, 1.0, smoothstep(0.45, 0.85, q.y)) * ${r(i.alpha)};
          outgoingLight = mix(rimColor, vec3(1.0), crescent);
          diffuseColor.a = min(1.0, max(ring + edge, moonA));
        }
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>`bonus-shell`,n}function yp(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.45,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new je(e);return r.colorSpace=Le,r}function bp(e){let t={};for(let n of Ut){let r=mp(n),i=new B(new u(fp*_p.size,40,24),vp(Ni[n].color));i.castShadow=!1,r.add(i),t[n]=[];for(let i=0;i<hp;i++){let a=i===0?r:r.clone();a.visible=!1,e.add(a),t[n].push(a)}}let n=yp(),r=[];for(let t=0;t<hp;t++){let t=new B(new xe(2.1,2.1),new it({map:n,transparent:!0,opacity:.8,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.visible=!1,e.add(t),r.push(t)}let i=new B(new u(1,28,18),new ot({color:Ni.shield.color,transparent:!0,opacity:.3,shininess:80,specular:`#FFFFFF`,depthWrite:!1}));i.visible=!1,e.add(i);let a={};return{frame(e,n,i,o,s,c){for(let e of Ut)a[e]=0;let l=0;for(let u=n.cursor;u<e.length&&l<hp;u++){let d=e[u],f=d.d-i;if(f>o)break;if(n.taken[u]||f<-3)continue;let p=t[d.kind][a[d.kind]++];if(!p)continue;let m=c(d.lane);p.visible=!0,p.position.set(m,1.05+Math.sin(s*3+u)*.1,-f),p.rotation.set(-.12,Math.sin(s*2.2+u)*.45,0),p.scale.setScalar(1.1);let h=r[l++];h.visible=!0,h.position.set(m,.03,-f),h.scale.setScalar(1+Math.sin(s*5+u)*.08),h.material.color.set(Ni[d.kind].color)}for(let e of Ut)for(let n=a[e];n<hp;n++)t[e][n].visible=!1;for(let e=l;e<hp;e++)r[e].visible=!1},hero(e,t,n,r,a){if(i.visible=a&&n.shield>0,i.visible){let n=1+Math.sin(r*6)*.03;i.position.set(e,t+.85,0),i.scale.set(1.05*n,1.25*n,1.05*n)}}}}var xp=1.32,Sp=`#17BFD0`,Cp=`#0A7E92`,wp=new ze(Z.danger),Tp=.3,Ep=.8,Dp=.47,Op=.37,kp=e=>Op+.09999999999999998*(e-Tp)/Ep;function Ap(e,t,n,r,i){e.add(It(i,i,.05,24),Z.danger,{at:[t,n,r]});for(let a of[Math.PI/4,-Math.PI/4])e.add(q(i*1.3,.03,i*.32,i*.1,1),Z.white,{at:[t,n+.03,r],rot:[0,a,0]})}function jp(e){let t=new bt;return t.position.set(e*.2,.34,0),t.add(Lt(`cleaner_leg${e<0?`L`:`R`}`,new G().add(wt(.085,.1,10),Cp,{at:[0,-.07,0]}).add(q(.26,.14,.36,.06),Z.white,{at:[0,-.27,-.05]}).add(q(.27,.04,.37,.02),Cp,{at:[0,-.32,-.05]}).build())),t}function Mp(e){let t=new bt;return t.position.set(e*.47,.86,.02),t.add(Lt(`cleaner_arm${e<0?`L`:`R`}`,new G().add(K(.085,12,10),Cp,{at:[0,0,0]}).add(wt(.06,.24,10),Cp,{at:[e*.03,-.14,0]}).add(K(1,14,10),Z.white,{at:[e*.05,-.33,0],scale:[.1,.11,.09]}).build())),t.rotation.z=e*.12,t}function Np(){let e=new bt,t=new bt,n=Bt(xp);if(n)return e.add(n.fit),n.fit.add(t,...n.legs),t.add(n.torso),{root:e,body:t,legs:n.legs,arms:n.arms,light:n.light};e.add(t);let r=.09999999999999998/Ep,i=new G().add(It(Dp,Op,Ep,40),Sp,{at:[0,.7,0]}).add(It(.39,.39,.06,40),Cp,{at:[0,.32999999999999996,0]}).add(It(.52,.53,.08,40),Z.white,{at:[0,1.1300000000000001,0]}).add(K(1,32,12),Z.white,{at:[0,1.1700000000000002,0],scale:[.49,.1,.49]}).add(q(.3,.05,.08,.025),Cp,{at:[0,1.1500000000000001,-.5]});Ap(i,0,1.26,.05,.13);for(let e=0;e<16;e++){let t=e/16*Math.PI*2;if(Math.cos(t)<-.55)continue;let n=.7,a=kp(n)+.005;i.add(q(.04,Ep*.78,.04,.018,1),Cp,{at:[Math.sin(t)*a,n,Math.cos(t)*a],rot:[r*Math.cos(t),0,-.12499999999999997*Math.sin(t)]})}let a=.86,o=-kp(a);for(let e of[-1,1]){let t=e*.17;i.add(K(1,20,14),Z.white,{at:[t,a,o+.02],scale:[.12,.13,.05]}).add(K(1,14,10),Z.ink,{at:[t-e*.02,.84,o-.02],scale:[.055,.065,.025]}).add(K(.017,8,6),Z.white,{at:[t-e*.02+.02,.865,o-.04]}).add(q(.3,.11,.07,.035),Sp,{at:[t+e*.01,.95,o+.005],rot:[0,0,e*.4]}).add(q(.27,.04,.05,.018),Z.ink,{at:[t+e*.005,.91,o-.025],rot:[0,0,e*.4]})}t.add(Lt(`cleaner_body`,i.build()));let s=Lt(`cleaner_light`,new B(q(.3,.05,.04,.02,1),new it({color:Z.danger})));return s.position.set(0,.98,kp(.98)+.01),t.add(s),{root:e,body:t,legs:[-1,1].map(t=>{let n=jp(t);return e.add(n),n}),arms:[-1,1].map(e=>{let n=Mp(e);return t.add(n),n}),light:s}}function Pp(e,t,n=0,r=1,i=0){let a=1-i,o=t*13,s=Math.sin(o)*.7*r*a,c=(1-r)*(.5+.08*Math.sin(t*4))*a;e.legs[0].rotation.x=s,e.legs[1].rotation.x=-s,e.arms[0].rotation.x=-s*1.1+c,e.arms[1].rotation.x=s*1.1+c,e.body.position.y=Math.abs(Math.cos(o))*.05*r*a+i*.012*(1+Math.sin(t*2.2)),e.body.rotation.z=Math.sin(o)*.035*r*a,e.body.rotation.x=(-.06-.08*(1-r))*a;let l=n>0?.5+.5*Math.sin(t*(9+n*12)):0;e.light.material.color.copy(wp).multiplyScalar(1+n*3*l)}var Fp=1.5,Ip=.35,Lp=.5,Rp=new S;function zp(e){let t=Np();t.root.visible=!1,e.add(t.root);let n={level:0,x:0,lunge:0,calm:0};return{reset(){n.lunge=0},hide(){n.level=0,n.lunge=0},update(e,t,r,i,a=!1){n.level+=(r-n.level)*Math.min(1,(r>n.level?12:5)*e),n.lunge=i?Math.min(1,n.lunge+e/Ip):0,n.x+=(t-n.x)*Math.min(1,9*e);let o=a||n.lunge>=1?1:0;n.calm+=(o-n.calm)*Math.min(1,8*e)},frame(e,r,i,a){let{root:o}=t;if(o.visible=n.level>.004||n.lunge>0,!o.visible)return 0;Pp(t,i,a,1,n.calm);let s=1-(1-n.lunge)**3,c=J.camera.distance+Fp,l=1-(1-n.level)**2,u=c+(J.cleaner.back-c)*l;if(o.position.set(n.x+(r-n.x)*s,0,u+(Lp-u)*s),o.updateMatrixWorld(!0),e.updateMatrixWorld(),o.position.z>=e.position.z)return 0;Rp.set(0,xp,0);let d=e.view?e.view.height/e.view.fullHeight:1;return Math.max(0,(o.localToWorld(Rp).project(e).y*d+1)/2)}}}var Bp=new nt,Vp=new ze;function Hp(e=128){let t=new it({fog:!1}),n=new x(q(1,1,1,.22,1),t,e);n.frustumCulled=!1,n.count=e;let r=new Float32Array(e*9),i=0,a=12345,o=()=>(a=a*1664525+0x3c6ef35f>>>0,a/4294967296);for(let t=0;t<e;t++)Bp.scale.setScalar(0),Bp.updateMatrix(),n.setMatrixAt(t,Bp.matrix),n.setColorAt(t,Vp.set(`#ffffff`));return{mesh:n,burst(t){Vp.set(t.color);for(let a=0;a<t.count;a++){let a=i;i=(i+1)%e;let s=a*9,c=o()*Math.PI*2,l=t.speed*(.45+o()*.55);r[s]=t.x+(o()-.5)*.3,r[s+1]=t.y+o()*.15,r[s+2]=t.z+(o()-.5)*.3,r[s+3]=Math.cos(c)*l,r[s+4]=l*t.up*(.5+o()),r[s+5]=Math.sin(c)*l*.6,r[s+6]=r[s+7]=t.life*(.6+o()*.4),r[s+8]=t.size*(.6+o()*.6),n.setColorAt(a,Vp)}n.instanceColor&&(n.instanceColor.needsUpdate=!0)},update(t,i){for(let a=0;a<e;a++){let e=a*9;if(r[e+6]<=0)continue;r[e+6]-=t;let o=Math.max(0,r[e+6]/r[e+7]);r[e+4]-=9*t,r[e]+=r[e+3]*t,r[e+1]=Math.max(.03,r[e+1]+r[e+4]*t),r[e+2]+=r[e+5]*t+i,Bp.position.set(r[e],r[e+1],r[e+2]),Bp.rotation.set(o*5,o*7,0),Bp.scale.setScalar(r[e+8]*Math.sqrt(o)),Bp.updateMatrix(),n.setMatrixAt(a,Bp.matrix)}n.instanceMatrix.needsUpdate=!0}}}var Up=new nt,Wp=.015,Gp=.5;function Kp(e,t=!0){let n=new ot({color:Z.byte,specular:`#5A5A5A`,shininess:40,emissive:Z.byte,emissiveIntensity:.12}),r=Rt(`byte`);r&&(n.vertexColors=!0,n.color.set(`#FFFFFF`));let i=new x(r??q(.44,.44,.44,.06),n,e);i.frustumCulled=!1;let a=new x(Pl(),Nl(),e);a.frustumCulled=!1,a.renderOrder=-1,a.visible=t;let o=new bt;return o.add(a,i),{group:o,set(e,t,n,r,o,s=e){let c=Math.sin(o*2.4+s*.9)*.05;Up.position.set(t,n+c,r),Up.rotation.set(.32,o*2.2+s*.6,.18),Up.scale.setScalar(1),Up.updateMatrix(),i.setMatrixAt(e,Up.matrix),Up.position.set(t,Wp,r),Up.rotation.set(0,0,0),Up.scale.set(Gp,1,Gp),Up.updateMatrix(),a.setMatrixAt(e,Up.matrix)},commit(e){i.count=e,a.count=e,i.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0}}}function qp(){let e=1.9,t=.3,n=t/2,r=new G().add(St(Ft(e,2.1,.16),t,.06),Z.trackA,{at:[0,1.1500000000000001,0]}).add(q(1.7599999999999998,.34,.35,.1),Z.blue,{at:[0,2.2-.25,0]}).add(It(.4,.4,.1,32),Z.danger,{at:[0,1.2200000000000002,n],rot:[Math.PI/2,0,0]}).add(q(.5,.11,.06,.03,1),Z.white,{at:[0,1.2200000000000002,.2],rot:[0,0,Math.PI/4]}).add(q(.5,.11,.06,.03,1),Z.white,{at:[0,1.2200000000000002,.2],rot:[0,0,-Math.PI/4]}).add(q(1.1,.08,.05,.03,1),Z.line,{at:[0,.6799999999999999,n]}).add(q(.62,.2,.1,.1),Z.blue,{at:[0,.4,n]});[Z.danger,Z.white,Z.white].forEach((t,n)=>{r.add(K(.075,12,8),t,{at:[e/2-.22-n*.21,2.2-.25,.19]})});for(let e of[-1,1])r.add(q(.3,.14,.56,.06),Z.deepBlue,{at:[e*.62,.07,0]});return r.build()}function Jp(){let e=new G().add(q(1.9,.5,.42,.21,3),Z.trackA,{at:[0,.39,0]});for(let t=0;t<5;t++)e.add(q(.24,.3,.5,.07),Z.danger,{at:[-.62+t*.31,.39,0]});for(let t of[-1,1])e.add(q(.24,.16,.5,.06),Z.deepBlue,{at:[t*.7,.08,0]});return e.build()}function Yp(){let e=new G().add(q(2.3,.32,.34,.12),Z.deepBlue,{at:[0,2.66,0]}).add(St(Ft(1.84,1.46,.12),.16,.05),Z.trackA,{at:[0,1.79,0]}).add(q(1.7,.22,.24,.09),Z.danger,{at:[0,1.2,0]});[.5,.25,0].forEach((t,n)=>{let r=[1.3,.9,1.1][n];e.add(q(r,.09,.05,.03,1),Z.line,{at:[-.72+r/2,1.78+t,.08]})});for(let t of[-1,1])e.add(wt(.1,2.5),Z.blue,{at:[t*1.04,1.35,0]}),e.add(q(.34,.14,.34,.06),Z.deepBlue,{at:[t*1.04,.07,0]});return e.build()}function Xp(e,t,n,r,i){e.add(It(i,i,.1,32),Z.danger,{at:[t,n,r],rot:[Math.PI/2,0,0]}),e.add(q(i*.28,i*.85,.06,i*.12,1),Z.white,{at:[t,n+i*.18,r+.05]}),e.add(K(i*.16,12,8),Z.white,{at:[t,n-i*.55,r+.05]})}function Zp(e,t,n,r,i,a,o){let s=.22;e.add(St(Ft(i,a,.14),s,.06),Z.trackA,{at:[t,n,r]}),e.add(q(i-.12,.3,.27,.1),o,{at:[t,n+a/2-.22,r]});for(let o=0;o<3;o++)e.add(K(.06,10,8),Z.white,{at:[t+i/2-.2-o*.18,n+a/2-.22,r+s/2+.04]})}function Qp(){let e=1.55,t=1.7,n=new G;Zp(n,.18,1.25,-.3,e,t,Z.deepBlue),Zp(n,.09,.95+.15,-.15,e,t,Z.deepBlue),Zp(n,0,.95,0,e,t,Z.blue);let r=.12,i=.95-.05,a=-.38;n.add(It(.22,.04,.3,20),Z.white,{at:[a,1.0699999999999998,.24]}),n.add(It(.04,.22,.3,20),Z.white,{at:[a,.7299999999999999,.24]}),n.add(It(.03,.16,.16,20),Z.blue,{at:[a,.6599999999999999,.24]});for(let e of[.35,-.35])n.add(It(.25,.25,.07,24),Z.deepBlue,{at:[a,i+e,.24]});Xp(n,.32,i,r,.3),n.add(q(.5,.18,.08,.09),Z.blue,{at:[-.33,.4,r]}),n.add(q(.5,.18,.08,.09),Z.line,{at:[.33,.4,r]});for(let e of[-1,1])n.add(q(.3,.14,.56,.06),Z.deepBlue,{at:[e*.62,.07,0]});return n.build()}function $p(){let e=new G().add(q(1.2,.12,.7,.06),Z.deepBlue,{at:[0,.06,0]}).add(q(.34,.42,.24,.1),Z.steel,{at:[0,.33,0]}).add(q(1.9,1.5,.56,.2),Z.trackA,{at:[0,1.27,0]}).add(q(1.3,1.05,.5,.24),Z.trackB,{at:[0,1.32,-.42]}).add(St(Ft(1.56,1.08,.14),.06,.03),Z.sky,{at:[0,1.37,.28]}),t=(t,n,r)=>e.add(new oe(.36,.36,.06,40,1,!1,t,n),r,{at:[-.32,1.37,.33],rot:[Math.PI/2,0,0]});return t(0,Math.PI*1.75,Z.danger),t(Math.PI*1.75,Math.PI*.25,Z.white),e.add(q(.26,.82,.05,.08),Z.white,{at:[.42,1.37,.32]}),e.add(q(.18,.66,.06,.06),Z.danger,{at:[.42,1.31,.34]}),e.add(K(.06,10,8),Z.blue,{at:[.75,.65,.26]}),e.add(q(.5,.06,.05,.03,1),Z.line,{at:[-.45,.65,.26]}),e.build()}function em(){let e=-.14,t=new G().add(q(1.9,.26,.62,.12),Z.trackA,{at:[0,.32,0],rot:[e,0,0]});for(let n=0;n<3;n++){let r=-.17+n*.17,i=.47+r*Math.sin(e),a=n===2,o=a?5:8,s=a?1.3:1.56;for(let n=0;n<o;n++){let c=-.78+(n+.5)*(s/o);t.add(q(a?.24:.16,a?.14:.1,a?.16:.13,.05),a?Z.danger:Z.white,{at:[c,i,r],rot:[e,0,0]})}}t.add(q(.26,.14,.3,.06),Z.danger,{at:[.74,.49,.07],rot:[e,0,0]});for(let e of[-1,1])t.add(q(.24,.2,.5,.06),Z.deepBlue,{at:[e*.7,.1,0]});return t.build()}function tm(){let e=new G().add(q(1.9,.16,.52,.07),Z.deepBlue,{at:[0,.08,0]}),t=[Z.blue,Z.trackA,Z.blue,Z.trackA];for(let n=0;n<4;n++){let r=-.69+n*.46,i=[(n%2==0?1:-1)*.08,0,0],a=e=>[r,.38+e,0];e.add(q(.42,.44,.1,.05),t[n],{at:a(0),rot:i}),e.add(q(.2,.15,.12,.03),Z.steel,{at:[r+.02,.51,0],rot:i}),e.add(q(.32,.2,.12,.04),Z.white,{at:a(-.08),rot:i}),e.add(q(.34,.09,.13,.03,1),Z.danger,{at:a(-.02),rot:i})}return e.build()}function nm(){let e=.1,t=1.86,n=new G().add(q(2.3,.3,.34,.12),Z.deepBlue,{at:[0,2.66,0]}).add(St(Ft(1.86,.84,.32),.18,.06),Z.white,{at:[0,t,0]}).add(q(.3,.3,.16,.06),Z.white,{at:[-.5,1.4400000000000002,0],rot:[0,0,Math.PI/4]}).add(q(1.7,.22,.24,.09),Z.danger,{at:[0,1.2,0]});for(let e of[-.6,.6])n.add(wt(.04,.3),Z.steel,{at:[e,2.4,0]});n.add(It(.22,.22,.08,28),Z.blue,{at:[-.58,1.9000000000000001,e],rot:[Math.PI/2,0,0]}),n.add(q(.07,.18,.05,.03,1),Z.white,{at:[-.58,1.85,.15000000000000002]}),n.add(K(.045,10,8),Z.white,{at:[-.58,1.9900000000000002,.15000000000000002]}),[.18,0,-.18].forEach((r,i)=>{let a=[.95,.7,.85][i];n.add(q(a,.08,.05,.03,1),Z.line,{at:[-.25+a/2,t+r,e]})});for(let e of[-1,1])n.add(wt(.1,2.5),Z.blue,{at:[e*1.04,1.35,0]}),n.add(q(.34,.14,.34,.06),Z.deepBlue,{at:[e*1.04,.07,0]});return n.build()}function rm(){let e=1.5,t=.21,n=new G().add(q(2.4,.42,.4,.14),Z.blue,{at:[0,e,0]}).add(q(1.8,.2,.3,.08),Z.danger,{at:[0,1.19,0]}).add(q(.5,.26,.08,.12),Z.white,{at:[-.82,e,t]}).add(K(.07,10,8),Z.blue,{at:[-.97,e,.26]}).add(q(.5,.24,.08,.06),Z.deepBlue,{at:[.84,e,t]});for(let r=0;r<3;r++)n.add(q(.24,.24,.08,.06),Z.trackA,{at:[-.3+r*.3,e,t]});[-.68,0,.68].forEach((e,t)=>{let r=[.1,-.05,-.12][t],i=1.98+[0,.1,.02][t];n.add(St(Ft(.62,.56,.1),.14,.04),Z.trackA,{at:[e,i,0],rot:[0,0,r]}),n.add(q(.56,.14,.17,.05),t===1?Z.deepBlue:Z.blue,{at:[e-Math.sin(r)*.19,i+Math.cos(r)*.19,0],rot:[0,0,r]}),n.add(q(.2,.2,.06,.05),Z.blue,{at:[e+Math.sin(r)*.06,i-Math.cos(r)*.06,.08],rot:[0,0,r]})});for(let e of[-1,1])n.add(q(.26,1.72,.32,.1),Z.deepBlue,{at:[e*1.06,.86,0]});return n.build()}var im=1.9;function am(e,t,n,r,i){let a=t-n,o=(t+n)/2;if(e.add(q(1.7999999999999998,.12,a-.1,.05),Z.deepBlue,{at:[0,.06,o]}).add(q(1.5999999999999999,.08,a-.3,.04),Z.byte,{at:[0,r-.02,o]}),i===`binders`){let n=[Z.blue,Z.trackA,Z.line,Z.trackB],i=(r-.12)/5;for(let r=0;r<5;r++){let s=.12+i*(r+.5);e.add(q(im-r%2*.06,i-.02,a,.06),n[r%n.length],{at:[0,s,o]});let c=Math.max(1,Math.round(a/1.6));for(let n=0;n<c;n++){let o=t-a/c*(n+.5);for(let t of[-1,1])e.add(q(.06,i*.4,.42,.02,1),Z.white,{at:[t*(im/2-r%2*.03+.01),s,o+r*.37%.6-.3]})}}return}let s=i===`blue`?Z.blue:Z.steel,c=Z.trackA,l=i===`blue`?Z.deepBlue:Z.blue;e.add(q(im,r-.12,a,.12),s,{at:[0,.12+(r-.12)/2,o]});let u=Math.max(1,Math.round(a/2.2)),d=a/u;for(let n=0;n<u;n++){let i=t-d*(n+.5);for(let t of[-1,1])e.add(q(.06,r-.5,d-.3,.03),c,{at:[im/2*t,.12+(r-.12)/2,i]}).add(q(.08,.1,.5,.04),l,{at:[t*.98,r*.62,i]})}}function om(e,t,n,r){if(r===`binders`){for(let r=0;r<5;r++){let i=.12+(n-.12)/5*(r+.5);e.add(q(.5,.1,.06,.03,1),Z.white,{at:[r%2?.3:-.3,i,t]})}e.add(q(1.5999999999999999,.2,.14,.08),Z.danger,{at:[0,n-.3,t+.02]});return}let i=r===`blue`?Z.deepBlue:Z.blue;if(e.add(St(Ft(1.7,n-.3,.1),.1,.04),Z.trackA,{at:[0,.12+(n-.12)/2,t]}).add(q(1.5999999999999999,.2,.14,.08),Z.danger,{at:[0,n-.3,t+.04]}).add(q(.7,.12,.12,.05),i,{at:[0,n*.5,t+.08]}).add(q(.7,.12,.12,.05),i,{at:[0,n*.22,t+.08]}),r===`blue`)for(let r of[n*.5,n*.22])e.add(q(.36,.16,.08,.04),Z.white,{at:[.6,r,t+.06]})}function sm(e=`steel`){let{yMax:t,length:n,depth:r}=J.obstacles.cabinet,i=r/2,a=new G;return am(a,i,-n,t,e),om(a,i,t,e),a.build()}function cm(e=`steel`){let{yMax:t,length:n,ramp:r,depth:i}=J.obstacles.ramp,a=i/2,o=new G,s=kt([{x:0,y:0},{x:r,y:0},{x:r,y:t,r:.05}]);o.add(St(s,im,.05),Z.byte,{at:[0,0,a],rot:[0,Math.PI/2,0]});let c=Math.atan2(t,r);o.add(q(1.98,.1,.5,.05),Z.byteDeep,{at:[0,.05,a-.2]});let l={steel:Z.white,blue:Z.blue,binders:Z.deepBlue}[e];for(let e=0;e<3;e++){let n=r*(.28+e*.24),i=n/r*t+.04;for(let e of[-1,1])o.add(q(.62,.05,.16,.03),l,{at:[e*.2,i+.05,a-n],rot:[c,-e*.6,0]})}return am(o,a-r,-n,t,e),o.build()}function lm(e,t,n,r){let i=kt([{x:0,y:-.42,r:.04},{x:.6,y:0,r:.04},{x:0,y:.42,r:.04}]);for(let a of[-1,1]){let o=a*(n/2+.04);r&&e.add(St(Ft(1.5,1,.2),.06,.02),Z.white,{at:[0,t,a*(n/2+.01)]});let s=r?a*.03:0;e.add(q(.8,.26,.1,.05),Z.danger,{at:[-.22,t,o+s]}).add(St(i,.1,.03),Z.danger,{at:[.16,t,o+s]})}}function um(e){for(let t of[-1,1])e.add(K(.16,14,10),Z.deepBlue,{at:[t*.6,.16,0]})}function dm(){let e=.3,t=new G().add(St(Ft(1.8,1.9,.18),e,.06),Z.trackA,{at:[0,1.1099999999999999,0]}).add(q(1.5,.1,.33999999999999997,.04),Z.line,{at:[0,1.72,0]}).add(q(1.3,.1,.33999999999999997,.04),Z.line,{at:[-.1,1.48,0]});return lm(t,.88,e,!1),um(t),t.build()}function fm(){let e=.32,t=new G().add(St(Ft(1.84,1.6,.16),e,.06),Z.byte,{at:[0,.9600000000000001,0]}).add(St(Ft(.8,.4,.12),e,.05),Z.byteDeep,{at:[-.5,1.82,0]}).add(q(1.44,.3,.22,.06),Z.white,{at:[.1,1.74,0]});return lm(t,.88,e,!0),um(t),t.build()}function pm(){let e=.34,t=new G().add(St(Ft(1.8,1.86,.42),e,.08),Z.blue,{at:[0,1.09,0]}).add(q(.9,.16,.4,.06),Z.deepBlue,{at:[0,1.69,0]});for(let e=0;e<2;e++)t.add(K(.06,10,8),Z.white,{at:[.25+e*.16,1.69,.22000000000000003]}),t.add(K(.06,10,8),Z.white,{at:[-.25-e*.16,1.69,-.17-.05]});return lm(t,.88,e,!0),um(t),t.build()}function mm(e=`folders`){let{yMin:t,length:n,depth:r}=J.obstacles.shelf,i=r/2,a=(i-n)/2,o=i+n,s=e===`discs`?Z.deepBlue:Z.steel,c=new G().add(q(2.1,.22,o,.08),s,{at:[0,t+.13,a]}).add(q(2.14,.26,.3,.1),Z.danger,{at:[0,t+.13,i-.05]}),l=t+.24,u=Math.max(1,Math.round(n/1.5));for(let t=0;t<u;t++){let r=i-.4-t*(n-.8)/Math.max(1,u-1);if(e===`folders`){let e=[Z.byte,Z.byteDeep,Z.blue,Z.byte,Z.trackA];for(let n=0;n<5;n++){let i=.7+(n*7+t*3)%4*.12;c.add(q(.3,i,.7,.06),e[(n+t)%e.length],{at:[-.72+n*.36,l+i/2,r]})}}else if(e===`boxes`){let e=t%2+1;for(let t=0;t<3;t++){let n=t===e?2:1;for(let e=0;e<n;e++){let n=l+.2+e*.42;c.add(q(.56,.38,.7,.08),e===1?Z.blue:Z.trackA,{at:[-.62+t*.62,n,r]}),c.add(q(.26,.12,.04,.03,1),e===1?Z.white:Z.blue,{at:[-.62+t*.62,n+.04,r+.36]})}}}else{for(let e=0;e<6;e++){let n=((e+t)%3-1)*.08;c.add(q(.12,.62,.64,.03),e%2?Z.trackA:Z.blue,{at:[-.75+e*.3,l+.31,r],rot:[0,0,n]})}c.add(It(.3,.3,.04,28),Z.steel,{at:[.7,l+.68,r]}),c.add(It(.08,.08,.05,16),Z.blue,{at:[.7,l+.69,r]})}}let d=Math.max(2,Math.round(n/4.5)+1);for(let e=0;e<d;e++){let r=i-e*n/(d-1);for(let e of[-1,1])c.add(wt(.09,t),Z.blue,{at:[e*1.04,t/2+.05,r]})}return c.build()}var hm=1.74,gm=1.36,_m=.9,vm=1.1;function ym(e,t){let n=[[-.62,1.52,3.2,Z.white],[.6,1.4000000000000001,2.4,t],[-.3,.6400000000000001,2.8,t],[.5,.76,3.6,Z.white]];for(let[t,r,i,a]of n)e.add(q(.1,.1,i,.05,1),a,{at:[t,r,-.75-i/2]})}function bm(){let e=vm,t=kt([{x:-.8,y:.3,r:.04},{x:0,y:-.3,r:.1},{x:.8,y:.3,r:.04}]),n=new G().add(q(hm,gm,_m*.8,.3),Z.trackA,{at:[0,e,0]}).add(St(t,.06,.02),Z.blue,{at:[0,1.32,.37000000000000005]}).add(q(1.54,.2,.14,.07),Z.danger,{at:[0,1.5800000000000003,.38000000000000006]}).add(q(.36,.42,.06,.04),Z.cyan,{at:[.56,.8,.38000000000000006]}).add(q(.2,.24,.05,.03),Z.white,{at:[.56,.8,.41000000000000003]}).add(q(.5,.06,.04,.02,1),Z.ink,{at:[-.3,.8400000000000001,.38000000000000006]}).add(q(.36,.06,.04,.02,1),Z.ink,{at:[-.37,.7000000000000001,.38000000000000006]});return ym(n,Z.blue),n.build()}function xm(){let e=vm,t=new G().add(q(hm,gm,_m,.2),Z.blue,{at:[0,e,0]}).add(q(.22,1.4000000000000001,.9400000000000001,.05),Z.deepBlue,{at:[0,e,0]}).add(q(1.54,.2,.14,.07),Z.danger,{at:[0,1.5800000000000003,.47000000000000003]});for(let e=0;e<7;e++){let n=1.46-e*.14;t.add(q(.12,.06,.06,.02,1),Z.steel,{at:[e%2?.05:-.05,n,.49]})}return t.add(q(.2,.26,.1,.06),Z.cyan,{at:[0,.5000000000000001,.51]}).add(It(.07,.07,.06,16),Z.white,{at:[0,.5000000000000001,.5700000000000001],rot:[Math.PI/2,0,0]}).add(St(Ft(.5,.3,.06),.06,.02),Z.trackA,{at:[-.5,.8,.47000000000000003]}).add(q(.3,.06,.04,.02,1),Z.ink,{at:[-.5,.8,.51]}),ym(t,Z.cyan),t.build()}function Sm(){let e=hm,t=gm,n=_m,r=vm,i=new G().add(q(e,t,n,.2),Z.cyan,{at:[0,r,0]}).add(q(.34,1.4000000000000001,.9400000000000001,.05),Z.white,{at:[0,r,0]}).add(q(1.78,.3,.9400000000000001,.05),Z.white,{at:[0,1,0]}).add(q(1.54,.2,.14,.07),Z.danger,{at:[0,1.5800000000000003,.47000000000000003]}).add(St(Ft(.56,.4,.06),.06,.02),Z.trackA,{at:[-.5,.76,.47000000000000003]}).add(q(.38,.05,.04,.02,1),Z.ink,{at:[-.5,.8300000000000001,.51]}).add(q(.26,.05,.04,.02,1),Z.ink,{at:[-.56,.7100000000000001,.51]});return ym(i,Z.cyan),i.build()}function Cm(e,t){let n=e/2,r=[{x:-n,y:-.14},{x:n,y:-.14},{x:n,y:.1}];if(t===`pixels`){let t=[.5,.18,.4,.1,.48,.26,.36,.14],i=e/t.length;return t.forEach((e,a)=>{let o=n-i*a,s=o-i;r.push({x:o,y:e,r:.02},{x:s,y:e,r:.02}),a<t.length-1&&r.push({x:s,y:.1})}),r.push({x:-n,y:.1}),kt(r.filter((e,t,n)=>t===0||e.x!==n[t-1].x||e.y!==n[t-1].y))}let i=t===`cable`?7:4,a=t===`cable`?.3:.46,o=e/i;for(let e=0;e<i;e++)r.push({x:n-o*(e+.5),y:a,r:.03}),r.push({x:n-o*(e+1),y:.1});return kt(r)}function wm(e=`torn`){let{halfWidth:t,depth:n}=J.obstacles.gap,r=t*2,i=Cm(r,e),a=new G().add(q(r,.04,n,.015,1),Z.ink,{at:[0,.022,0]}).add(q(r-.5,.03,n-1.1,.01,1),Z.deepBlue,{at:[0,.04,0]}).add(St(i,.07,.02),Z.danger,{at:[0,.06,n/2],rot:[-Math.PI/2,0,0]}).add(St(i,.07,.02),Z.danger,{at:[0,.06,-n/2],rot:[Math.PI/2,0,0]});if(e===`cable`)for(let e of[1,-1]){let t=e*(n/2-.1),r=n*.22;a.add(It(.07,.07,r,14),Z.blue,{at:[.2,.08,t-e*r*.5],rot:[Math.PI/2,0,0]}).add(K(.1,12,8),Z.cyan,{at:[.2,.08,t-e*r]})}else if(e===`pixels`)for(let[e,t,n]of[[-.5,.1,.3],[.3,.08,-.4],[.6,.12,.6]])a.add(q(.26,.26,.26,.04),Z.trackA,{at:[e,t,n],rot:[.4,.6,0]});return a.build()}function Tm(e=`chevrons`){let{halfWidth:t,depth:n}=J.obstacles.shift,r=t*2,i=e=>kt([{x:-.26*e,y:-.46*e,r:.03},{x:.02*e,y:-.46*e,r:.03},{x:.34*e,y:0,r:.04},{x:.02*e,y:.46*e,r:.03},{x:-.26*e,y:.46*e,r:.03},{x:.06*e,y:0}]),a=[-Math.PI/2,0,0],o=new G().add(q(r+.1,.05,n+.1,.02,1),Z.deepBlue,{at:[0,.026,0]}).add(q(r-.06,.06,n-.06,.025,1),Z.cyan,{at:[0,.05,0]});if(e===`arrow`){let e=kt([{x:-.75,y:-.16,r:.05},{x:.2,y:-.16},{x:.2,y:-.48,r:.04},{x:.78,y:0,r:.05},{x:.2,y:.48,r:.04},{x:.2,y:.16},{x:-.75,y:.16,r:.05}]);o.add(St(e,.07,.02),Z.white,{at:[0,.085,0],rot:a})}else if(e===`belt`)for(let e of[-1,1]){o.add(q(r-.3,.02,n*.36,.01,1),Z.blue,{at:[0,.085,e*n*.22]});for(let t=0;t<4;t++)o.add(St(i(.55),.07,.02),t%2?Z.white:Z.trackB,{at:[-.6+t*.4+(e>0?.2:0),.1,e*n*.22],rot:a})}else for(let e=0;e<3;e++)o.add(St(i(1),.07,.02),Z.white,{at:[-.56+e*.56,.085,0],rot:a});return o.build()}function Em(){let e={wall:[qp(),Qp(),$p()],bar:[Jp(),em(),tm()],gate:[Yp(),nm(),rm()],hop:[dm(),fm(),pm()],cabinet:[sm(`steel`),sm(`blue`),sm(`binders`)],ramp:[cm(`steel`),cm(`blue`),cm(`binders`)],shelf:[mm(`folders`),mm(`boxes`),mm(`discs`)],packet:[Sm(),bm(),xm()],gap:[wm(`torn`),wm(`cable`),wm(`pixels`)],shift:[Tm(`chevrons`),Tm(`arrow`),Tm(`belt`)]};for(let[t,n]of Object.entries(e))n.forEach((e,n)=>Lt(`obstacle_${t}_${n}`,e));for(let[t,n]of Object.entries(e))if(t!==`gap`&&t!==`shift`)for(let e of n){e.geometry.computeBoundingBox();let{min:t,max:n}=e.geometry.boundingBox;if(t.y>.4)continue;let r=Fl((n.x-t.x)*1.15,(n.z-t.z)*1.15+.4);r.position.set((t.x+n.x)/2,t.y+.015,(t.z+n.z)/2),e.add(r)}return e}function Dm(e,t,n){return(Math.floor(e)*7+t)%n}function Om(){let e=kt([{x:-1.1,y:0,r:.12},{x:1.1,y:0,r:.12},{x:1.1,y:1.5,r:.12},{x:-.1,y:1.5},{x:-.3,y:1.76,r:.1},{x:-1.1,y:1.76,r:.12}]);return new G().add(St(e,.16,.05),Z.byteDeep,{at:[0,.04,-.12]}).add(q(1.9,1.36,.06,.03,1),Z.white,{at:[.02,.86,0],rot:[0,0,.04]}).add(St(Ft(2.2,1.36,.12),.14,.05),Z.byte,{at:[0,.72,.14],rot:[.1,0,0]}).build()}function km(){let e=.5,t=new G;for(let n of[-1,1]){let r=n*(Math.sin(e)*19*.5+2.4),i=Math.cos(e)*19*.5;t.add(q(.5,19,7,.22),n<0?Z.byte:Z.byteDeep,{at:[r,i,0],rot:[0,0,n*e]}).add(q(.2,19*.8,6.02,.08),Z.white,{at:[r-n*.42,i-.3,0],rot:[0,0,n*e]})}return t.build()}function Am(e=0,t=[Z.byte,Z.byteDeep,Z.trackA,Z.byte,Z.blue]){let n=6.4,r=new G;for(let e of[-1,1])r.add(q(.4,n,1.5,.12),Z.blue,{at:[e*5.5,n/2,0]});for(let n=0;n<3;n++){let i=.5+n*2.05;r.add(q(11,.26,1.6,.1),Z.steel,{at:[0,i,0]});for(let a=0;a<12;a++){let o=1.2+(a*5+n*3+e*2)%4*.14;(a+n*2+e*3)%5!=4&&r.add(q(.62,o,1.2,.1),t[(a+n+e)%t.length],{at:[-4.65+a*.84,i+.13+o/2,.05]})}}return r.build()}var jm=8.5,Mm=3.2;function Nm(e){return 8.9-Mm*4*e*(1-e)}function Pm(e){let t=jm,n=new G().add(wt(.28,t),Z.deepBlue,{at:[0,t/2,0]}).add(q(1.5,.5,.5,.16),Z.blue,{at:[0,t*.72,0]}).add(q(1.5,1.5,1.1,.26),Z.cyan,{at:[0,9.1,0]}).add(q(.24,.6,.3,.08),Z.white,{at:[-.34,10.1,0]}).add(q(.24,.6,.3,.08),Z.white,{at:[.34,10.1,0]}),r=t=>[Nm(t/10),-e*t/10];for(let e=0;e<10;e++){let[t,i]=r(e),[a,o]=r(e+1),s=Math.hypot(a-t,o-i);n.add(wt(.13,s,8),Z.blue,{at:[0,(t+a)/2,(i+o)/2],rot:[Math.atan2(o-i,a-t),0,0]})}return n.build()}function Fm(){let e=new G().add(St(Ft(1.6,1.6,.08,.2),.16,.04),Z.deepBlue,{at:[0,.86,0]}).add(q(.74,.5,.05,.03,1),Z.steel,{at:[-.06,1.38,.08]}).add(q(.17,.34,.06,.03,1),Z.ink,{at:[.1,1.38,.085]}).add(q(1.2,.76,.05,.04,1),Z.white,{at:[0,.5,.08]});for(let t=0;t<3;t++)e.add(q(.9,.05,.03,.02,1),Z.line,{at:[0,.68-t*.17,.1]});return e.build()}function Im(){let e=kt([{x:0,y:0,r:.04},{x:0,y:-1.6,r:.05},{x:.4,y:-1.25},{x:.65,y:-1.85,r:.05},{x:.9,y:-1.75,r:.05},{x:.66,y:-1.16},{x:1.15,y:-1.15,r:.05}]);return new G().add(St(e,.26,.07),Z.white,{at:[0,-.1,0],rot:[0,0,2.6]}).add(St(Tt(e,.08),.14,.05),Z.ink,{at:[0,-.1,0],rot:[0,0,2.6]}).build()}function Lm(){let e=.15,t=new G().add(St(Ft(5,3.2,.26),.3,.08),Z.trackA,{at:[0,3.5,0]}).add(q(4.76,.56,.36,.16),Z.blue,{at:[0,4.7,0]}).add(q(1.9,1.7,.08,.08),Z.trackB,{at:[-1.25,3.2,e]}).add(K(.28,16,12),Z.byte,{at:[-.75,3.7,.19],scale:[1,1,.3]}).add(new ye(.62,.9,4),Z.blue,{at:[-1.55,2.8,.18],rot:[0,Math.PI/4,0],scale:[1,1,.2]}).add(new ye(.45,.62,4),Z.deepBlue,{at:[-.85,2.66,.2],rot:[0,Math.PI/4,0],scale:[1,1,.2]});[1.9,1.4,1.7,1].forEach((n,r)=>{t.add(q(n,.14,.06,.05,1),Z.line,{at:[.1+n/2,3.86-r*.42,e]})});for(let e=0;e<3;e++)t.add(K(.12,12,8),Z.white,{at:[2.05-e*.34,4.7,.22999999999999998]});for(let e of[-1,1])t.add(wt(.14,2.1),Z.deepBlue,{at:[e*1.8,1,0]});return t.build()}var Rm={square:6,pair:[`#4FB82E`,`#74D64A`]};function zm(e){let t=document.createElement(`canvas`);t.width=256,t.height=256;let n=t.getContext(`2d`),[r,i]=Rm.pair;n.fillStyle=r,n.fillRect(0,0,256,256);let a=n.createLinearGradient(0,0,0,256);a.addColorStop(0,r),a.addColorStop(.2,i),a.addColorStop(.5,i),a.addColorStop(.7,r),a.addColorStop(1,r),n.fillStyle=a,n.fillRect(0,0,256,256);let o=9,s=()=>(o=o*16807%0x7fffffff,(o-1)/0x7ffffffe);for(let e=0;e<1400;e++)n.fillStyle=s()<.5?`rgba(30,110,20,0.18)`:`rgba(210,255,170,0.2)`,n.fillRect(s()*256,s()*256,2,2+s()*3);let c=new je(t);return c.colorSpace=Le,c.wrapS=qe,c.wrapT=qe,c.anisotropy=Math.min(8,e),c}function Bm(e,t){let n=1400,r=Rm.square*2,i=zm(e.capabilities.getMaxAnisotropy());i.repeat.set(n/r,n/r);let a=new B(new xe(n,n,1,n/5),new et({map:i}));return a.rotation.x=-Math.PI/2,a.position.y=t,{mesh:a,scroll(e){i.offset.y=e/r%1}}}var Vm={band:`#DCEBFF`,light:`#F4F9FF`,far:`#A6CCF5`,farFrom:25,farTo:170};function Hm(e,t,n){let r=1400,i=document.createElement(`canvas`);i.width=4,i.height=128;let a=i.getContext(`2d`),o=a.createLinearGradient(0,0,0,i.height);o.addColorStop(0,Vm.band),o.addColorStop(.4,Vm.band),o.addColorStop(.5,Vm.light),o.addColorStop(.9,Vm.light),o.addColorStop(1,Vm.band),a.fillStyle=o,a.fillRect(0,0,i.width,i.height);let s=new je(i);s.colorSpace=Le,s.wrapS=qe,s.wrapT=qe,s.anisotropy=Math.min(4,e.capabilities.getMaxAnisotropy()),s.repeat.set(1,r/14);let c=new it({map:s});c.onBeforeCompile=e=>{e.uniforms.floorFar={value:new ze(Vm.far)},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 floorFar;
void main() {`).replace(`#include <fog_fragment>`,`#ifdef USE_FOG
          gl_FragColor.rgb = mix(gl_FragColor.rgb, floorFar,
            smoothstep(${Vm.farFrom.toFixed(1)}, ${Vm.farTo.toFixed(1)}, vFogDepth));
        #endif`)},c.customProgramCacheKey=()=>`cloud-floor`;let l=new B(new xe(r,r,1,r/5),c);return l.rotation.x=-Math.PI/2,l.position.y=t,{mesh:l,scroll(e){let t=Math.max(n-e,-200);l.visible=t<320,l.position.z=-t-r/2,s.offset.y=(e-n+t)/14%1}}}var Um={top:`#FFFFFF`,bottom:`#B9D3F2`,variants:3},Wm=[];function Gm(e){let t=e%Um.variants;if(Wm[t])return Wm[t];let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`),i=[[[70,82,34],[118,62,46],[170,74,38],[205,90,24],[40,96,20]],[[64,86,30],[104,70,38],[150,58,44],[196,82,30]],[[56,92,24],[96,74,34],[138,66,40],[180,76,34],[214,94,20]]][t],a=r.createLinearGradient(0,20,0,110);a.addColorStop(0,Um.top),a.addColorStop(.42,Um.top),a.addColorStop(1,Um.bottom),r.fillStyle=a,r.beginPath();for(let[e,t,n]of i)r.moveTo(e+n,t),r.arc(e,t,n,0,Math.PI*2);r.fill(),r.clearRect(0,108,256,20);let o=new je(n);return o.colorSpace=Le,Wm[t]=new ce({map:o,fog:!1,depthWrite:!1}),Wm[t]}var Km=null,qm=null,Jm=5;function Ym(e,t=!1){let n=Rt(`cloud_${e%Jm}`);if(n){let e=t?Km??=new et({vertexColors:!0,emissive:`#C4DCFF`,emissiveIntensity:.45}):qm??=new et({vertexColors:!0,fog:!1,emissive:`#DCEBFF`,emissiveIntensity:.4}),r=new B(n,e);if(t)return r;let i=new bt;return r.position.y=-1.2,i.add(r),i}if(!t){let t=new bt,n=new mt(Gm(e));return n.scale.set(5,2.5,1),t.add(n),t}Km??=new et({vertexColors:!0,emissive:`#C4DCFF`,emissiveIntensity:.45});let r=new G,i=4+e%3;for(let t=0;t<i;t++){let n=t/(i-1)-.5,a=1.5-Math.abs(n)*1.3+e*(t+3)%5*.08;r.add(K(a),Z.white,{at:[n*5,a*.45+t*e%2*.2,(t*7+e)%3*.3],scale:[1.15,.8,1]})}return r.build(Km,.85)}var Xm=new Map;function Zm(e,t,n,r=!0,i=-1){let a=Xm.get(r);a||(a=new et({vertexColors:!0,fog:r}),Xm.set(r,a));let o=i>=0?Rt(`hill_${i%4}`):null;if(o){let n=o.clone().applyMatrix4(new ct().makeScale(e,t*.7,e));return new B(n,a)}return new G().add(K(1,16,8),n,{at:[0,-t*.3,0],scale:[e,t,e]}).build(a,.45)}var Qm=20,$m=new Map;function eh(e){let t=$m.get(e);if(t)return t;let n=Rt(`hill_${e%4}`);if(!n)return null;let r=n.getAttribute(`position`),i=Array(21).fill(-1/0);for(let e=0;e<r.count;e++){let t=Math.min(Qm,Math.round(Math.hypot(r.getX(e),r.getZ(e))*Qm));i[t]=Math.max(i[t],r.getY(e))}for(let e=1;e<=Qm;e++)i[e]===-1/0&&(i[e]=i[e-1]);return $m.set(e,i),i}function th(e,t,n,r=-1){let i=Math.min(1,Math.abs(n)/e),a=r>=0?eh(r):null;if(!a)return-t*.3+t*Math.sqrt(Math.max(0,1-i*i));let o=i*Qm,s=Math.min(19,Math.floor(o)),c=o-s;return t*.7*(a[s]*(1-c)+a[s+1]*c)}var nh={taskbar:{d:150,length:34,clear:8.5,halfWidth:8},trail:{d:390,frames:6,spacing:4.5,width:14,height:9.5,drift:[.35,.22]},folderTunnel:{d:230,length:40,clear:9,halfWidth:7.9},signal:{d:110,radii:[9.5,11.5,13.5],spacing:2.5},packets:{per:2,speed:.45,size:.32}},rh={near:{strip:48,dashX:5.6,dash:1.3,gap:.9,columns:[11,15],step:16,iconScale:1.5},mid:{step:40,x:21,xSpread:12,scale:1},landmark:{x:120,zStart:420,zEnd:260,scale:26,sink:9}},ih={landmark:{x:60,zStart:330,zEnd:200,scale:6,sink:-24,set:[60,260]},island:1,modem:3.5,top:1.5,fog:`#A6D3FF`,fogBlend:200},ah={strip:48,tree:{x:5.6,dot:.85,branch:12,branchLength:2.2},wall:{x:12.5,step:12,gapEvery:5},binders:{x:19,xSpread:5,per:3,height:[11,17]},landmark:{x:-70,zStart:430,zEnd:280,scale:34,sink:4}},oh={shrubs:{step:13,x:[7.5,13],scale:[.7,1.15]},sculptures:{step:80,from:50,x:[24,34],hill:{radius:12,height:3.5,edge:.04,sink:.15},models:[{name:`cursor`,scale:5.5},{name:`bin`,scale:1.2},{name:`floppy`,scale:6},{name:`clock`,scale:1.15},{name:`gadgetWeather`,scale:1.1},{name:`gadgetMeter`,scale:1.1}]},selection:{step:160,from:90,x:[12,20],scale:1.2},skyWindows:{spots:[{d:300,x:-48,y:14}],scale:2.6,turn:.4},binderTowers:{step:80,from:20,x:[40,62],per:[2,4],gap:2.9},docsProps:{x:[30,42],models:[{name:`paperclip`,scale:5.5,tilt:0,lift:0},{name:`magnifier`,scale:5.5,tilt:0,lift:0},{name:`discStack`,scale:5.5,tilt:.6,lift:0}]},planes:{count:5,loop:110,height:[3.5,8],x:[-16,16],speed:7,scale:2.6},sheets:{count:4,loop:96,height:[2.5,7.5],x:[5,15],speed:3,scale:1.5,spin:.35},envelopes:{count:6,loop:120,height:[4,9],x:[-15,15],speed:9,scale:2},cloudIslands:{step:80,from:40,x:[40,70],y:[-1.5,2],scale:[1,1.5]},dishes:{ahead:5,x:18.5,scale:1.5,everyLap:2},bubbles:{count:22,loop:80,x:[3.6,15],y:[.6,9],size:[.35,1.2],rise:[.25,.6]}};function sh(e){let t=new ct,n=e.map(({mesh:e,at:n,rot:r=[0,0,0],scale:i=1})=>(t.compose(new S(...n),new gt().setFromEuler(new a(...r,`YXZ`)),new S(i,i,i)),e.geometry.clone().applyMatrix4(t))),r=new B(Ze(n,!1),Dt());return r.castShadow=!0,r.receiveShadow=!0,r}var ch=[`computer`,`notepad`,`globe`,`paint`,`music`];function lh(e,t){let n=1.7,r=1.45,i=e===`notepad`?Z.blue:e===`globe`?Z.trackB:Z.white,a=new G().add(St(Ft(n,n,.34),.24,.07),i,{at:[0,r,0]}),o=(e=0)=>.13+e;switch(e){case`computer`:a.add(q(1.12,.82,.12,.08),Z.deepBlue,{at:[0,1.5699999999999998,o()]}).add(q(.92,.62,.06,.04,1),Z.sky,{at:[0,1.5699999999999998,o(.06)]}).add(K(.5,16,8),Z.grass,{at:[.05,1.29,o(.07)],scale:[.85,.32,.06]}).add(q(.5,.14,.1,.05),Z.steel,{at:[0,1.01,o()]});break;case`notepad`:a.add(q(.96,1.18,.08,.06,1),Z.white,{at:[0,r,o()]}),[.72,.56,.68,.44].forEach((e,t)=>{a.add(q(e,.09,.04,.03,1),Z.line,{at:[-.34+e/2,1.78-t*.22,o(.05)]})});break;case`globe`:a.add(K(.58,20,14),Z.blue,{at:[0,r,o(.02)],scale:[1,1,.4]}).add(K(.24,12,8),Z.grass,{at:[-.18,1.65,o(.2)],scale:[1.1,.8,.3]}).add(K(.2,12,8),Z.grass,{at:[.22,1.25,o(.2)],scale:[.9,1.2,.3]});break;case`paint`:a.add(K(.6,20,12),Z.byte,{at:[0,r,o()],scale:[1,.8,.14]}),[Z.blue,Z.grass,Z.cyan].forEach((e,t)=>{a.add(K(.13,10,8),e,{at:[-.28+t*.26,1.63-t%2*.12,o(.08)]})});break;case`music`:a.add(wt(.06,.8,8),Z.deepBlue,{at:[.16,1.55,o(.03)]}).add(K(.22,14,10),Z.deepBlue,{at:[-.02,1.1099999999999999,o(.04)],scale:[1.2,.9,.5]}).add(q(.42,.16,.08,.05),Z.deepBlue,{at:[.32,1.93,o(.03)],rot:[0,0,-.45]})}return a.add(q(2.1,.42,.14,.12),t?Z.blue:Z.white,{at:[0,.26,.02]}).add(q(1.3,.1,.04,.03,1),t?Z.white:Z.line,{at:[0,.26,.1]}),a.build()}var uh=null;function dh(){return uh??=ch.flatMap(e=>[Lt(`piece_shortcut_${e}_0`,lh(e,!1)),Lt(`piece_shortcut_${e}_1`,lh(e,!0))]),uh}function fh(e,t){let n=rh.near,r=[],i=new G().add(q(.22,.12,n.dash,.05),Z.line,{at:[0,.06,0]}).build();n.dash===1.3&&Lt(`piece_dash`,i);for(let t=0;t<n.strip-.01;t+=n.dash+n.gap)r.push({mesh:i,at:[e*n.dashX,0,-t-n.dash/2]});let a=dh();return n.columns.forEach((i,o)=>{for(let s=0;s*n.step<n.strip;s++){let c=t*7+o*3+s*5,l=c%ch.length,u=(c*11+t)%7==0;r.push({mesh:a[l*2+ +!!u],at:[e*i,0,-(s*n.step+o*n.step/2+2)],rot:[-1.05,-e*.3,0],scale:n.iconScale})}}),sh(r)}var ph=[`notepad`,`bin`,`paint`,`clock`,`calc`,`explorer`];function mh(e){let t=new G;for(let e of[-1,1])t.add(wt(.32,2.2),Z.deepBlue,{at:[e*10*.3,1.1,-.1]});t.add(q(10,7,.6,.34),Z.trackA,{at:[0,5.3,0]}).add(q(9.76,1,.72,.32),Z.blue,{at:[0,8.25,0]}).add(q(2.2,.16,.06,.05,1),Z.white,{at:[-3.3,8.25,.38]});for(let e=0;e<3;e++)t.add(K(.22,12,8),Z.white,{at:[4.4-e*.62,8.25,.38]});let n=e===`paint`?Z.trackB:Z.white;t.add(q(9.1,5.3,.08,.06,1),n,{at:[0,4.8,.3]});let r=.36;switch(e){case`notepad`:[6.4,5.1,7.2,3.8,5.8].forEach((e,n)=>{t.add(q(e,.32,.06,.1,1),Z.line,{at:[-4.55+.6+e/2,6.749999999999999-n*.85,r]})});break;case`paint`:t.add(K(1,24,12),Z.grass,{at:[.8,2.25,r],scale:[4.2,2.2,.08]}).add(K(.75,16,12),Z.byte,{at:[-2.6,5.8,.38],scale:[1,1,.1]}).add(K(.6,14,10),Z.white,{at:[1.6,6.1,.38],scale:[1.6,.8,.1]}),[Z.blue,Z.byte,Z.grass,Z.cyan,Z.deepBlue].forEach((e,n)=>{t.add(q(.5,.5,.12,.08),e,{at:[-4.05,6.949999999999999-n*.62,.39999999999999997]})});break;case`calc`:t.add(q(8.1,.9,.12,.12),Z.steel,{at:[0,6.699999999999999,r]});for(let e=0;e<3;e++)for(let n=0;n<5;n++){let r=e===2&&n===4;t.add(q(1.25,.8,.22,.2),r?Z.byte:e===0?Z.trackB:Z.steel,{at:[-3.5+n*1.65,5.3-e*1.05,.42]})}break;case`explorer`:for(let e=0;e<2;e++)for(let n=0;n<4;n++){let i=-3.25+n*2.15,a=5.75-e*2.05;t.add(q(1.4,1,.14,.12),Z.byteDeep,{at:[i,a,r]}).add(q(.6,.24,.1,.08),Z.byteDeep,{at:[i-.36,a+.56,r]}).add(q(.9,.12,.04,.04,1),Z.line,{at:[i,a-.75,r]})}}return t.build()}function hh(){let e=5.6,t=new G().add(It(2.5,1.9,e,28),Z.steel,{at:[0,e/2,0]}).add(It(2.7,2.7,.4,28),Z.blue,{at:[0,e,0]}).add(It(2,2,.3,28),Z.blue,{at:[0,.15,0]});for(let n=0;n<9;n++){let r=n/9*Math.PI*2;t.add(q(.22,5,.12,.08),Z.line,{at:[Math.sin(r)*2.23,e/2,Math.cos(r)*2.23],rot:[Math.cos(r)*.1,r,-Math.sin(r)*.1]})}return[[0,.9,.2,1.1],[-1.1,.6,-.4,.85],[1,.55,.6,.9],[.3,.7,-1.1,.8]].forEach(([n,r,i,a])=>{t.add(K(a,12,8),Z.white,{at:[n,e+r-.2,i],scale:[1,.85,1]})}),t.build()}function gh(){let e=6.2,t=new G().add(wt(.34,5.2),Z.deepBlue,{at:[0,2.6,-.3]}).add(q(2.4,.4,1.6,.18),Z.blue,{at:[0,.2,-.3]}).add(It(3.35,3.35,.6,40),Z.blue,{at:[0,e,-.1],rot:[Math.PI/2,0,0]}).add(It(3,3,.5,40),Z.white,{at:[0,e,.1],rot:[Math.PI/2,0,0]});for(let n=0;n<12;n++){let r=n/12*Math.PI*2,i=n%3==0;t.add(q(.2,i?.6:.32,.08,.06,1),i?Z.ink:Z.line,{at:[Math.sin(r)*2.5,e+Math.cos(r)*2.5,.38],rot:[0,0,-r]})}return t.add(q(.34,1.7,.1,.1),Z.ink,{at:[0,7.05,.42]}).add(q(.22,2.4,.1,.08),Z.ink,{at:[0,7.4,.48]}).add(K(.32,14,10),Z.byte,{at:[0,e,.52],scale:[1,1,.5]}),t.build()}function _h(e){return e===`bin`?hh():e===`clock`?gh():mh(e)}Z.trackB,Z.blue,Z.white,Z.deepBlue,Z.skyDeep;var vh=[Z.blue,Z.deepBlue,Z.byte,Z.grass,Z.cyan];function yh(e,t){let n=2.6,r=e,i=t===Z.deepBlue?Z.steel:Z.line;return new G().add(q(n,r,7,.3),t,{at:[0,r/2,-3.5]}).add(q(n*.72,r*.3,.12,.1),Z.white,{at:[0,r*.7,.02]}).add(q(n*.46,.22,.06,.05,1),i,{at:[0,r*.74,.1]}).add(q(n*.34,.22,.06,.05,1),i,{at:[0,r*.66,.1]}).add(It(.62,.62,.14,24),Z.white,{at:[0,r*.3,.03],rot:[Math.PI/2,0,0]}).add(It(.4,.4,.14,24),Z.ink,{at:[0,r*.3,.07],rot:[Math.PI/2,0,0]}).add(q(n,.32,.16,.08),Z.steel,{at:[0,.36,.02]}).build()}function bh(){let e=new G().add(K(1,40,28),Z.blue,{at:[0,1,0]});for(let[t,n,r]of[[.5,-.4,.42],[.1,.35,.36],[-.45,-.1,.3],[.75,.6,.24],[-.2,-.75,.28],[.3,.05,.22]]){let i=[Math.cos(t)*Math.sin(n),1+Math.sin(t),Math.cos(t)*Math.cos(n)];e.add(K(r,16,10),Z.grass,{at:[i[0]*.86,1+(i[1]-1)*.86,i[2]*.86],scale:[1.3,.9,1.3]})}return e.add(new p(1.4,.045,8,72),Z.cyan,{at:[0,1,0],rot:[1.2,.3,.25]}),e.build()}var xh=`#2F9A2A`,Sh=`#7BD84A`;function Ch(e){let t=[[[-.45,.35,0,.6],[.4,.3,.1,.55],[0,.55,-.1,.62]],[[0,.55,0,.7],[-.35,.3,.2,.45],[.35,.32,-.15,.48]],[[0,.35,-.6,.5],[0,.45,0,.6],[0,.35,.6,.5]]],n=new G;for(let[r,[i,a,o,s]]of t[e%t.length].entries())n.add(K(s,16,10),r===2?Sh:Z.grass,{at:[i,a,o],scale:[1,.8,1]});return n.add(K(.9,12,6),xh,{at:[0,0,0],scale:[1.1,.25,1.1]}),Lt(`shrub_${e%t.length}`,n.build())}function wh(){let e=new G;for(let t of[-1,1])e.add(q(.38,.015,1.1,.005,1),Z.white,{at:[t*.19,0,0],rot:[0,t*.18,t*.12]});return e.add(q(.015,.14,1,.005,1),Z.blue,{at:[0,-.07,.05]}),Lt(`paperPlane`,e.build())}var Th=null;function Eh(){return Th??=new ot({vertexColors:!0,specular:`#5A5A5A`,shininess:50,emissive:`#CFE8FF`,emissiveIntensity:.22}),Th}var Dh=null;function Oh(){if(Dh)return Dh;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),[n,r,i]=[64,64,58],a=t.createRadialGradient(n,r,i*.55,n,r,i);return a.addColorStop(0,`rgba(255,255,255,0.04)`),a.addColorStop(.8,`rgba(200,240,245,0.3)`),a.addColorStop(1,`rgba(25,198,209,0.75)`),t.fillStyle=a,t.beginPath(),t.arc(n,r,i,0,Math.PI*2),t.fill(),t.strokeStyle=`rgba(25,198,209,0.9)`,t.lineWidth=3,t.stroke(),t.fillStyle=`rgba(255,255,255,0.85)`,t.beginPath(),t.ellipse(n-i*.38,r-i*.42,i*.26,i*.14,-.7,0,Math.PI*2),t.fill(),Dh=new je(e),Dh.colorSpace=Le,Dh}function kh(){let e=nh.taskbar,t=e.halfWidth*2,n=1.8,r=e.clear+n/2,i=new G().add(q(t,n,e.length,.4),Z.blue,{at:[0,r,-e.length/2]}).add(q(t-.4,.22,e.length-.4,.1),Z.trackB,{at:[0,e.clear+n-.05,-e.length/2]});for(let t of[-4.4,0,4.4])i.add(q(.5,.12,e.length-2,.05,1),Z.trackA,{at:[t,e.clear-.04,-e.length/2]});for(let t=.6;t<e.length;t+=11)for(let n of[-1,1])i.add(wt(.5,e.clear-.6),Z.deepBlue,{at:[n*(e.halfWidth-.6),e.clear/2,-t]});let a=.08;return i.add(q(3.6,1.3,.4,.6),Z.grass,{at:[-e.halfWidth+2.3,r,a]}).add(K(.36,14,10),Z.white,{at:[-e.halfWidth+1.3,r,.3],scale:[1,1,.4]}).add(q(1.6,.18,.08,.06,1),Z.white,{at:[-e.halfWidth+2.7,r,.3]}),[-2.2,.7,3.6].forEach((e,t)=>{i.add(q(2.6,1.1,.3,.25),t===0?Z.deepBlue:Z.line,{at:[e,r,a]}).add(q(.5,.5,.1,.1),Z.white,{at:[e-.8,r,.26]}).add(q(1.1,.14,.06,.05,1),Z.white,{at:[e+.3,r,.26]})}),i.add(q(2.4,1.3,.34,.25),Z.deepBlue,{at:[e.halfWidth-1.5,r,a]}).add(q(1.1,.24,.08,.06,1),Z.white,{at:[e.halfWidth-1.3,r,.28]}).add(K(.2,10,8),Z.byte,{at:[e.halfWidth-2.3,r,.28]}),i.build()}function Ah(){let e=nh.trail,t=.7,n=1.4,r=new G;for(let i=0;i<e.frames;i++){let a=i*e.drift[0]-(e.frames-1)*e.drift[0]/2,o=i*e.drift[1],s=e.height+o,c=-i*e.spacing;for(let n of[-1,1])r.add(q(t,s,.5,.2),Z.trackA,{at:[a+n*(e.width/2+t/2),s/2,c]});r.add(q(e.width+t*2,n,.6,.3),Z.blue,{at:[a,s+n/2,c]}).add(q(3.2,.24,.06,.06,1),Z.white,{at:[a-e.width/2+2,s+n/2,c+.32]});for(let t=0;t<3;t++)r.add(q(.8,.8,.2,.18),Z.white,{at:[a+e.width/2-.4-t,s+n/2,c+.3]})}return r.build()}function jh(){let e=nh.folderTunnel,t=.8,n=new G;for(let r of[-1,1]){n.add(q(t,e.clear+t,e.length,.3),Z.byteDeep,{at:[r*e.halfWidth,(e.clear+t)/2,-e.length/2]});for(let i=3;i<e.length-2;i+=6.5)n.add(q(.14,e.clear-1.2+i*7%3*.4,5.2,.06,1),Z.white,{at:[r*(e.halfWidth-t/2-.1),(e.clear-1.2)/2+.5,-i-2.6]})}return n.add(q(e.halfWidth*2+t,t,e.length,.3),Z.byte,{at:[0,e.clear+t/2,-e.length/2]}).add(q(6,1.6,1.2,.4),Z.byteDeep,{at:[-e.halfWidth+3.4,e.clear+t+.6,-.6]}).add(q(e.halfWidth*2-.6,.35,.3,.12),Z.white,{at:[0,e.clear-.2,.05]}),n.build()}function Mh(){let e=nh.signal,t=[Z.cyan,Z.blue,Z.deepBlue],n=new G;return e.radii.forEach((r,i)=>{n.add(new p(r,.45,12,72,Math.PI),t[i%t.length],{at:[0,-.2,-i*e.spacing]});for(let t of[-1,1])n.add(q(1.4,.4,1.4,.15),Z.deepBlue,{at:[t*r,.2,-i*e.spacing]})}),n.build()}function Nh(){return new et({color:Z.white,emissive:Z.cyan,emissiveIntensity:.9})}var Ph=1.34;function Fh(){return Lt(`pedestal`,new G().add(q(3,1.2,1.3,.14),Z.byteDeep,{at:[0,.6,0]}).add(q(3.2,.14,1.5,.06),Z.byte,{at:[0,1.27,0]}).add(q(1.1,.42,.06,.04,1),Z.white,{at:[0,.8,.66]}).add(q(.7,.05,.03,.02,1),Z.line,{at:[0,.86,.7]}).add(q(.5,.05,.03,.02,1),Z.line,{at:[-.1,.74,.7]}).add(q(.7,.12,.12,.05),Z.ink,{at:[0,.36,.68]}).build())}var Ih={width:3.4,height:1.24,depth:2.2},Lh=5;function Rh(){let{width:e,depth:t}=Ih,n=new G().add(q(e,1,t,.24,4),Z.white,{at:[0,.64,0]}).add(q(e-.5,.1,t-.5,.04),Z.blue,{at:[0,1.1400000000000001,0]}).add(q(e-.5,.46,.1,.05),Z.ink,{at:[0,.6,t/2+.01]}).add(q(.7,.3,.7,.1),Z.deepBlue,{at:[e/2-.75,1.2400000000000002,-.4]}).add(q(.46,.5,.46,.12),Z.cyan,{at:[e/2-.75,1.54,-.4]});for(let r of[-1,1])for(let i of[-1,1])n.add(q(.4,.16,.4,.06),Z.ink,{at:[r*(e/2-.5),.08,i*(t/2-.4)]});let r=new bt;r.add(Lt(`modem_body`,n.build()));let i=[];for(let e=0;e<Lh;e++){let n=new B(q(.3,.18,.06,.03,1),new it({color:Z.deepBlue}));n.position.set(-1+e*.5,.6,t/2+.07),r.add(n),i.push(n)}return{root:r,leds:i}}var zh=new ze(Z.deepBlue),Bh=new ze(Z.byte),Vh=new ze(Z.cyan),Hh=2.4;function Uh(e,t,n){e.leds.forEach((e,r)=>{let i;i=n===`dial`?Math.floor(t*9)%Lh===r:n===`check`?(Math.floor(t*7)+r)%2==0:r!==3||Math.floor(t*13)%3!=0;let a=e.material.color;i?a.copy(n===`online`?Vh:Bh).multiplyScalar(Hh):a.copy(zh)})}var Wh={curveBend:{value:0},curveSide:{value:0},curveReach:{value:180}},Gh=new WeakSet,Kh=`#include <project_vertex>
  {
    float cz = max(mvPosition.z, -curveReach);
    cz = min(cz, 0.0);
    mvPosition.y -= curveBend * cz * cz;
    mvPosition.x += curveSide * cz * cz;
    gl_Position = projectionMatrix * mvPosition;
  }`;function qh(e){if(Gh.has(e)||(Gh.add(e),e instanceof vt))return;let t=e.onBeforeCompile.bind(e),n=e.customProgramCacheKey.bind(e);e.onBeforeCompile=(e,n)=>{t(e,n),e.vertexShader.includes(`#include <project_vertex>`)&&(Object.assign(e.uniforms,Wh),e.vertexShader=e.vertexShader.replace(`void main() {`,`uniform float curveBend;
uniform float curveSide;
uniform float curveReach;
void main() {`).replace(`#include <project_vertex>`,Kh))},e.customProgramCacheKey=()=>`${n()}|curve`,e.needsUpdate=!0}function Jh(e){e.traverse(e=>{let t=e.material;t&&(Array.isArray(t)?t.forEach(qh):qh(t))})}function Yh(){return new G().add(q(1.04,.84,.16,.09),Z.prank).add(q(.86,.48,.1,.05),Z.white,{at:[0,-.1,.06]}).add(q(.13,.22,.08,.04,1),Z.prank,{at:[0,-.03,.11]}).add(K(.075),Z.prank,{at:[0,-.23,.11]}).add(K(.06),Z.white,{at:[.38,.29,.07]}).add(K(.06),Z.white,{at:[.22,.29,.07]}).build()}function Xh(){let e=new G().add(It(.36,.06,.42,20),Z.white,{at:[0,.22,0]}).add(It(.06,.36,.42,20),Z.white,{at:[0,-.22,0]}).add(It(.44,.44,.11,20),Z.prank,{at:[0,.49,0]}).add(It(.44,.44,.11,20),Z.prank,{at:[0,-.49,0]}).add(It(.03,.3,.16,16),Z.prank,{at:[0,-.36,0]}).add(It(.2,.05,.12,16),Z.prank,{at:[0,.16,0]});for(let t of[-1,1])e.add(wt(.04,.86),Z.prank,{at:[t*.38,0,0]});return e.build()}function Zh(){return new G().add(q(.74,.56,.06,.05),Z.prank,{at:[-.2,.2,-.12]}).add(q(.74,.56,.06,.05),Z.prank,{at:[-.04,.04,-.04]}).add(q(.74,.56,.08,.05),Z.white,{at:[.12,-.12,.04]}).add(q(.74,.15,.1,.05),Z.prank,{at:[.12,.085,.05]}).build()}function Qh(){let e=kt([{x:-.12,y:-.3},{x:.12,y:-.3},{x:.12,y:0},{x:.32,y:0},{x:0,y:.36},{x:-.32,y:0},{x:-.12,y:0}]);return new G().add(St(e,.18,.04),Z.prank,{at:[.08,.27,0],rot:[0,0,-Math.PI/2],scale:1.15}).add(St(e,.18,.04),Z.ink,{at:[-.08,-.27,0],rot:[0,0,Math.PI/2],scale:1.15}).build()}function $h(e){return e===`popup`?Yh():e===`slow`?Xh():e===`freeze`?Zh():Qh()}var eg=2.8,tg=.62;function ng(e,t=``){let n=document.createElement(`div`);return n.className=e,n.textContent=t,n}function rg(e,t){let n={};for(let t of fn){let r=$h(t);r.castShadow=!1,r.visible=!1,e.add(r),n[t]=r}let i=ng(`prank-edge`),a=ng(`prank-freeze`,`Программа не отвечает`),o=ng(`win prank-popup`),s=ng(`win-title`),c=ng(`win-body`),l=ng(`prank-text`),u=ng(`prank-ok`),d=ng(`prank-left`);c.append(l,u),o.append(s,c,d),document.body.append(i,o,a);let f=!1,p=0,m=!1;return{hero(e,t,i,a,o,s){let c=0;for(let e of fn)i[e]>0&&c++;let l=0;for(let u of fn){let d=n[u],f=i[u];if(f>0){let n=f<1&&Math.floor(o*9)%2==0;d.visible=s&&!n,d.position.set(e+(l-(c-1)/2)*tg,t+eg+Math.sin(o*4+1)*.04,0),d.scale.setScalar(.5),d.rotation.set(0,Math.sin(o*3)*.3,0),l++;continue}let p=a.find(e=>e.kind===u);if(d.visible=s&&p!==void 0,!p)continue;let m=r.clamp(p.left/J.prank.warn,0,1);d.position.set(e,t+eg+m*3,-m*2.5),d.scale.setScalar(.5+m*.7),d.rotation.set(0,o*10,0)}},screen(e,n,r,c){let h=c&&fn.some(t=>e[t]>0),g=c&&n.length>0;i.style.opacity=h?String(.7+.3*Math.sin(r*7)):g?String(.5+.5*Math.sin(r*24)):`0`;let _=c&&e.popup>0;if(_!==f){if(f=_,_){let e=ap[p++%ap.length];s.textContent=e.title,l.textContent=e.text,u.textContent=e.button,o.style.minHeight=`${Math.round(J.prank.popupSize*100)}vh`}o.classList.toggle(`on`,_)}_&&(d.style.width=`${Math.round(e.popup/mn(`popup`,J)*100)}%`);let v=c&&e.freeze>0;v!==m&&(m=v,a.classList.toggle(`on`,v),t.style.filter=v?`grayscale(0.9) brightness(1.15)`:``)}}}var ig=46,ag=.5,og=.4,sg=.42,cg=Z.blue;function lg(t){let n=document.createElement(`canvas`);n.className=`gym-speedlines`;let r=document.getElementById(`game`);r?r.after(n):t.append(n);let i=n.getContext(`2d`),{w:a,h:o}=e();n.width=a,n.height=o;let s=[],c=(e,t)=>{e.angle=Math.random()*Math.PI*2,e.r=t?sg+Math.random()*.8300000000000001:sg+Math.random()*.12,e.len=.08+Math.random()*.14,e.pace=.9+Math.random()*.9,e.width=1+Math.random()*1.6};for(let e=0;e<ig;e++){let e={angle:0,r:0,len:0,pace:0,width:0};c(e,!0),s.push(e)}let l=!1,u=0;return{frame(e,t){if(u+=(e-u)*Math.min(1,t*6),u<.01){l&&i.clearRect(0,0,a,o),l=!1;return}l=!0,i.clearRect(0,0,a,o);let n=a*ag,r=o*og,d=Math.hypot(a,o)/2;i.lineCap=`round`;for(let e of s){e.r+=e.pace*t*(.6+u*1.6),e.r>1.3&&c(e,!1);let a=Math.min(1,(e.r-sg)/.15),o=Math.cos(e.angle),s=Math.sin(e.angle),l=e.r*d,f=(e.r+e.len*(.5+u))*d;i.beginPath(),i.moveTo(n+o*l,r+s*l),i.lineTo(n+o*f,r+s*f),i.globalAlpha=u*a*.35,i.strokeStyle=cg,i.lineWidth=e.width+2.5,i.stroke(),i.globalAlpha=u*a,i.strokeStyle=`#fff`,i.lineWidth=e.width,i.stroke()}i.globalAlpha=1}}}var ug=!1;function dg(){ug||(ug=!0,requestAnimationFrame(()=>requestAnimationFrame(()=>window.__loaderDone?.())))}var fg=(()=>{let e=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),t=new Float32Array([0,0,2,0,0,2]),n=new Ke;return n.setAttribute(`position`,new Oe(e,3)),n.setAttribute(`uv`,new Oe(t,2)),n})(),pg=class e{static get fullscreenGeometry(){return fg}constructor(e=`Pass`,t=new dt,n=new Xe){this.name=e,this.renderer=null,this.scene=t,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){let t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen===null?null:this.screen.material}set fullscreenMaterial(t){let n=this.screen;n===null?(n=new B(e.fullscreenGeometry,t),n.frustumCulled=!1,this.scene===null&&(this.scene=new dt),this.scene.add(n),this.screen=n):n.material=t}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=Se){}render(e,t,n,r,i){throw Error(`Render method not implemented!`)}setSize(e,t){}initialize(e,t,n){}dispose(){for(let t of Object.keys(this)){let n=this[t];(n instanceof b||n instanceof ae||n instanceof g||n instanceof e)&&this[t].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},mg=class extends pg{constructor(){super(`ClearMaskPass`,null,null),this.needsSwap=!1}render(e,t,n,r,i){let a=e.state.buffers.stencil;a.setLocked(!1),a.setTest(!1)}},hg=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,gg=`varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}`,_g=class extends vt{constructor(){super({name:`CopyMaterial`,defines:{COLOR_SPACE_CONVERSION:`1`,DEPTH_PACKING:`0`,COLOR_WRITE:`1`},uniforms:{inputBuffer:new R(null),depthBuffer:new R(null),channelWeights:new R(null),opacity:new R(1)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:hg,vertexShader:gg}),this.depthFunc=1}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(e){let t=e!==null;this.colorWrite!==t&&(t?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=t,this.needsUpdate=!0),this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){let t=e!==null;this.depthWrite!==t&&(t?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=t,this.depthWrite=t,this.needsUpdate=!0),this.uniforms.depthBuffer.value=e}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(e){this.colorSpaceConversion!==e&&(e?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(e){e===null?delete this.defines.USE_WEIGHTS:(this.defines.USE_WEIGHTS=`1`,this.uniforms.channelWeights.value=e),this.needsUpdate=!0}setInputBuffer(e){this.uniforms.inputBuffer.value=e}getOpacity(e){return this.uniforms.opacity.value}setOpacity(e){this.uniforms.opacity.value=e}},vg=class extends pg{constructor(e,t=!0){super(`CopyPass`),this.fullscreenMaterial=new _g,this.needsSwap=!1,this.renderTarget=e,e===void 0&&(this.renderTarget=new b(1,1,{minFilter:rt,magFilter:rt,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name=`CopyPass.Target`),this.autoResize=t}get resize(){return this.autoResize}set resize(e){this.autoResize=e}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(e){this.autoResize=e}render(e,t,n,r,i){this.fullscreenMaterial.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){this.autoResize&&this.renderTarget.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTarget.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=Le):this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},yg=new ze,bg=class extends pg{constructor(e=!0,t=!0,n=!1){super(`ClearPass`,null,null),this.needsSwap=!1,this.color=e,this.depth=t,this.stencil=n,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(e,t,n){this.color=e,this.depth=t,this.stencil=n}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(e){this.overrideClearColor=e}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(e){this.overrideClearAlpha=e}render(e,t,n,r,i){let a=this.overrideClearColor,o=this.overrideClearAlpha,s=e.getClearAlpha(),c=a!==null,l=o>=0;c?(e.getClearColor(yg),e.setClearColor(a,l?o:s)):l&&e.setClearAlpha(o),e.setRenderTarget(this.renderToScreen?null:t),e.clear(this.color,this.depth,this.stencil),c?e.setClearColor(yg,s):l&&e.setClearAlpha(s)}},xg=class extends pg{constructor(e,t){super(`MaskPass`,e,t),this.needsSwap=!1,this.clearPass=new bg(!1,!1,!0),this.inverse=!1}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get inverted(){return this.inverse}set inverted(e){this.inverse=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(e){this.inverted=e}render(e,t,n,r,i){let a=e.getContext(),o=e.state.buffers,s=this.scene,c=this.camera,l=this.clearPass,u=+!this.inverted,d=1-u;o.color.setMask(!1),o.depth.setMask(!1),o.color.setLocked(!0),o.depth.setLocked(!0),o.stencil.setTest(!0),o.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),o.stencil.setFunc(a.ALWAYS,u,0xffffffff),o.stencil.setClear(d),o.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?l.render(e,null):(l.render(e,t),l.render(e,n))),this.renderToScreen?(e.setRenderTarget(null),e.render(s,c)):(e.setRenderTarget(t),e.render(s,c),e.setRenderTarget(n),e.render(s,c)),o.color.setLocked(!1),o.depth.setLocked(!1),o.stencil.setLocked(!1),o.stencil.setFunc(a.EQUAL,1,0xffffffff),o.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),o.stencil.setLocked(!0)}};function Sg(e,t){let n=e.getContext();if(t<=0||typeof n.renderbufferStorageMultisample!=`function`)return 0;let r=n.getParameter(n.MAX_SAMPLES),i=Math.min(t,r);if(i<=0)return 0;let a=n.getParameter(n.RENDERBUFFER_BINDING),o=n.createRenderbuffer();try{return n.bindRenderbuffer(n.RENDERBUFFER,o),n.renderbufferStorageMultisample(n.RENDERBUFFER,i,n.RGBA8,1,1),i}catch{return 0}finally{n.bindRenderbuffer(n.RENDERBUFFER,a),n.deleteRenderbuffer(o)}}var Cg=.001,wg=1e3,Tg=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(e){typeof document<`u`&&document.hidden!==void 0&&(e?document.addEventListener(`visibilitychange`,this):document.removeEventListener(`visibilitychange`,this),this._autoReset=e)}get delta(){return this._delta*Cg}get fixedDelta(){return this._fixedDelta*Cg}set fixedDelta(e){this._fixedDelta=e*wg}get elapsed(){return this._elapsed*Cg}update(e){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(e===void 0?performance.now():e)-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(e){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},Eg=class{constructor(e=null,{depthBuffer:t=!0,stencilBuffer:n=!1,multisampling:r=0,frameBufferType:i=re}={}){this.renderer=null,this.inputBuffer=this.createBuffer(t,n,i,r),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new vg,this.depthRenderTarget=null,this.passes=[],this.timer=new Tg,this.autoRenderToScreen=!0,this.setRenderer(e)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(e){let t=this.renderer===null?e:Sg(this.renderer,e);this.multisampling!==t&&(this.inputBuffer.samples=t,this.outputBuffer.samples=t,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(e){if(this.renderer=e,e!==null){let t=e.getSize(new F),n=e.getContext().getContextAttributes().alpha,r=this.inputBuffer.texture.type;r===1009&&e.outputColorSpace===`srgb`&&(this.inputBuffer.texture.colorSpace=Le,this.outputBuffer.texture.colorSpace=Le,this.inputBuffer.dispose(),this.outputBuffer.dispose());let i=this.multisampling;this.multisampling=i,e.autoClear=!1,this.setSize(t.width,t.height);for(let t of this.passes)t.initialize(e,n,r)}}replaceRenderer(e,t=!0){let n=this.renderer,r=n.domElement.parentNode;return this.setRenderer(e),t&&r!==null&&(r.removeChild(n.domElement),r.appendChild(e.domElement)),n}createDepthTexture(){let e=new A;e.name=`EffectComposer.InputDepth`,this.inputBuffer.stencilBuffer?(e.format=f,e.type=v):e.type=M;let t=new A;t.format=e.format,t.type=e.type,t.name=`EffectComposer.OutputDepth`;let n=new A;n.format=e.format,n.type=e.type,n.name=`EffectComposer.StableDepth`,this.inputBuffer.depthTexture=e,this.outputBuffer.depthTexture=t,this.inputBuffer.dispose(),this.outputBuffer.dispose();let{width:r,height:i}=this.inputBuffer;this.depthRenderTarget=new b(r,i,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:n})}blitDepthBuffer(e){let t=this.renderer,n=this.depthRenderTarget,r=t.properties,i=t.getContext();t.setRenderTarget(n);let a=r.get(e).__webglFramebuffer,o=r.get(n).__webglFramebuffer,s=e.stencilBuffer?i.DEPTH_BUFFER_BIT|i.STENCIL_BUFFER_BIT:i.DEPTH_BUFFER_BIT;i.bindFramebuffer(i.READ_FRAMEBUFFER,a),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,o),i.blitFramebuffer(0,0,e.width,e.height,0,0,n.width,n.height,s,i.NEAREST),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),t.setRenderTarget(null)}deleteDepthTexture(){let e=this.stableDepthTexture;for(let t of this.passes)t.getDepthTexture()===e&&t.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(e,t,n,r){let i=this.renderer,a=i===null?new F:i.getDrawingBufferSize(new F),o=new b(a.width,a.height,{minFilter:rt,magFilter:rt,samples:r,stencilBuffer:t,depthBuffer:e,type:n});return n===1009&&i!==null&&i.outputColorSpace===`srgb`&&(o.texture.colorSpace=Le),o.texture.name=`EffectComposer.Buffer`,o.texture.generateMipmaps=!1,o}setMainScene(e){for(let t of this.passes)t.mainScene=e}setMainCamera(e){for(let t of this.passes)t.mainCamera=e}addPass(e,t){let n=this.passes,r=this.renderer,i=r.getDrawingBufferSize(new F),a=r.getContext().getContextAttributes().alpha,o=this.inputBuffer.texture.type;if(e.renderer=r,e.setSize(i.width,i.height),e.initialize(r,a,o),this.autoRenderToScreen&&(n.length>0&&(n[n.length-1].renderToScreen=!1),e.renderToScreen&&(this.autoRenderToScreen=!1)),t===void 0?n.push(e):n.splice(t,0,e),this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!0),e.needsDepthTexture||this.depthRenderTarget!==null){if(this.depthRenderTarget===null){this.createDepthTexture();for(let e of n)e.setDepthTexture(this.stableDepthTexture)}else e.setDepthTexture(this.stableDepthTexture)}}removePass(e){let t=this.passes,n=t.indexOf(e);if(n!==-1&&t.splice(n,1).length>0){let r=this.stableDepthTexture;r!==null&&(t.reduce((e,t)=>e||t.needsDepthTexture,!1)||(e.getDepthTexture()===r&&e.setDepthTexture(null),this.deleteDepthTexture())),this.autoRenderToScreen&&n===t.length&&(e.renderToScreen=!1,t.length>0&&(t[t.length-1].renderToScreen=!0))}}removeAllPasses(){let e=this.passes;this.deleteDepthTexture(),e.length>0&&(this.autoRenderToScreen&&(e[e.length-1].renderToScreen=!1),this.passes=[])}render(e){let t=this.renderer,n=this.copyPass,r=this.inputBuffer,i=this.outputBuffer,a,o=!1;e===void 0&&(this.timer.update(),e=this.timer.getDelta());for(let s of this.passes)if(s.enabled){if(s.render(t,r,i,e,o),s.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(r),s.needsSwap){if(o){n.renderToScreen=s.renderToScreen;let a=t.getContext(),c=t.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,0xffffffff),n.render(t,r,i,e,o),c.setFunc(a.EQUAL,1,0xffffffff)}a=r,r=i,i=a}s instanceof xg?o=!0:s instanceof mg&&(o=!1)}}setSize(e,t,n){let r=this.renderer,i=r.getSize(new F);(e===void 0||t===void 0)&&(e=i.width,t=i.height),(i.width!==e||i.height!==t)&&r.setSize(e,t,n);let a=r.getDrawingBufferSize(new F);this.inputBuffer.setSize(a.width,a.height),this.outputBuffer.setSize(a.width,a.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(a.width,a.height);for(let e of this.passes)e.setSize(a.width,a.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(let e of this.passes)e.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],pg.fullscreenGeometry.dispose()}},Dg={NONE:0,DEPTH:1,CONVOLUTION:2},Og={FRAGMENT_HEAD:`FRAGMENT_HEAD`,FRAGMENT_MAIN_UV:`FRAGMENT_MAIN_UV`,FRAGMENT_MAIN_IMAGE:`FRAGMENT_MAIN_IMAGE`,VERTEX_HEAD:`VERTEX_HEAD`,VERTEX_MAIN_SUPPORT:`VERTEX_MAIN_SUPPORT`},kg=class{constructor(){this.shaderParts=new Map([[Og.FRAGMENT_HEAD,null],[Og.FRAGMENT_MAIN_UV,null],[Og.FRAGMENT_MAIN_IMAGE,null],[Og.VERTEX_HEAD,null],[Og.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Dg.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=pe}},Ag=!1,jg=class{constructor(e=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(e),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case 2:t=this.materialsFlatShadedDoubleSide;break;case 1:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded}else switch(e.material.side){case 2:t=this.materialsDoubleSide;break;case 1:t=this.materialsBackSide;break;default:t=this.materials}this.originalMaterials.set(e,e.material),e.material=e.isSkinnedMesh?t[2]:e.isInstancedMesh?t[1]:t[0],++this.meshCount}}}cloneMaterial(e){if(!(e instanceof vt))return e.clone();let t=e.uniforms,n=new Map;for(let e in t){let r=t[e].value;r.isRenderTargetTexture&&(t[e].value=null,n.set(e,r))}let r=e.clone();for(let e of n)t[e[0]].value=e[1],r.uniforms[e[0]].value=e[1];return r}setMaterial(e){if(this.disposeMaterials(),this.material=e,e!==null){let t=this.materials=[this.cloneMaterial(e),this.cloneMaterial(e),this.cloneMaterial(e)];for(let n of t)n.uniforms=Object.assign({},e.uniforms),n.side=0;t[2].skinning=!0,this.materialsBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=1,n}),this.materialsDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.side=2,n}),this.materialsFlatShaded=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n}),this.materialsFlatShadedBackSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=1,n}),this.materialsFlatShadedDoubleSide=t.map(t=>{let n=this.cloneMaterial(t);return n.uniforms=Object.assign({},e.uniforms),n.flatShading=!0,n.side=2,n})}}render(e,t,n){let r=e.shadowMap.enabled;if(e.shadowMap.enabled=!1,Ag){let r=this.originalMaterials;this.meshCount=0,t.traverse(this.replaceMaterial),e.render(t,n);for(let e of r)e[0].material=e[1];this.meshCount!==r.size&&r.clear()}else{let r=t.overrideMaterial;t.overrideMaterial=this.material,e.render(t,n),t.overrideMaterial=r}e.shadowMap.enabled=r}disposeMaterials(){if(this.material!==null){let e=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(let t of e)t.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return Ag}static set workaroundEnabled(e){Ag=e}},Mg=-1,Ng=class extends We{constructor(e=null,t=Mg,n=Mg,r=1){super(),e!==null&&this.addEventListener(`change`,()=>e.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new F(1,1),this.preferredSize=new F(t,n),this.target=this.preferredSize,this.s=r,this.effectiveSize=new F,this.addEventListener(`change`,()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){let e=this.baseSize,t=this.preferredSize,n=this.effectiveSize,r=this.scale;n.width=t.width===Mg?t.height===Mg?Math.round(e.width*r):Math.round(t.height*(e.width/Math.max(e.height,1))):t.width,n.height=t.height===Mg?t.width===Mg?Math.round(e.height*r):Math.round(t.width/Math.max(e.width/Math.max(e.height,1),1)):t.height}get width(){return this.effectiveSize.width}set width(e){this.preferredWidth=e}get height(){return this.effectiveSize.height}set height(e){this.preferredHeight=e}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(e){this.s!==e&&(this.s=e,this.preferredSize.setScalar(Mg),this.dispatchEvent({type:`change`}))}getScale(){return this.scale}setScale(e){this.scale=e}get baseWidth(){return this.baseSize.width}set baseWidth(e){this.baseSize.width!==e&&(this.baseSize.width=e,this.dispatchEvent({type:`change`}))}getBaseWidth(){return this.baseWidth}setBaseWidth(e){this.baseWidth=e}get baseHeight(){return this.baseSize.height}set baseHeight(e){this.baseSize.height!==e&&(this.baseSize.height=e,this.dispatchEvent({type:`change`}))}getBaseHeight(){return this.baseHeight}setBaseHeight(e){this.baseHeight=e}setBaseSize(e,t){(this.baseSize.width!==e||this.baseSize.height!==t)&&(this.baseSize.set(e,t),this.dispatchEvent({type:`change`}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(e){this.preferredSize.width!==e&&(this.preferredSize.width=e,this.dispatchEvent({type:`change`}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(e){this.preferredWidth=e}get preferredHeight(){return this.preferredSize.height}set preferredHeight(e){this.preferredSize.height!==e&&(this.preferredSize.height=e,this.dispatchEvent({type:`change`}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(e){this.preferredHeight=e}setPreferredSize(e,t){(this.preferredSize.width!==e||this.preferredSize.height!==t)&&(this.preferredSize.set(e,t),this.dispatchEvent({type:`change`}))}copy(e){this.s=e.scale,this.baseSize.set(e.baseWidth,e.baseHeight),this.preferredSize.set(e.preferredWidth,e.preferredHeight),this.dispatchEvent({type:`change`})}static get AUTO_SIZE(){return Mg}},Pg={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Fg=new Map([[Pg.ADD,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.ALPHA,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}`],[Pg.AVERAGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.COLOR,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.COLOR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.COLOR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.DARKEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.DIFFERENCE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.DIVIDE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.DST,null],[Pg.EXCLUSION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.HARD_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.HARD_MIX,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.HUE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.INVERT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.INVERT_RGB,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.LIGHTEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.LINEAR_BURN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.LINEAR_DODGE,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.LINEAR_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.LUMINOSITY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.MULTIPLY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.NEGATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.NORMAL,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}`],[Pg.OVERLAY,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.PIN_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.REFLECT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.SATURATION,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.SCREEN,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.SOFT_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.SRC,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}`],[Pg.SUBTRACT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`],[Pg.VIVID_LIGHT,`vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}`]]),Ig=class extends We{constructor(e,t=1){super(),this._blendFunction=e,this.opacity=new R(t)}getOpacity(){return this.opacity.value}setOpacity(e){this.opacity.value=e}get blendFunction(){return this._blendFunction}set blendFunction(e){this._blendFunction=e,this.dispatchEvent({type:`change`})}getBlendFunction(){return this.blendFunction}setBlendFunction(e){this.blendFunction=e}getShaderCode(){return Fg.get(this.blendFunction)}},Lg=class extends We{constructor(e,t,{attributes:n=Dg.NONE,blendFunction:r=Pg.NORMAL,defines:i=new Map,uniforms:a=new Map,extensions:o=null,vertexShader:s=null}={}){super(),this.name=e,this.renderer=null,this.attributes=n,this.fragmentShader=t,this.vertexShader=s,this.defines=i,this.uniforms=a,this.extensions=o,this.blendMode=new Ig(r),this.blendMode.addEventListener(`change`,e=>this.setChanged()),this._inputColorSpace=pe,this._outputColorSpace=``}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(e){this._inputColorSpace=e,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e,this.setChanged()}set mainScene(e){}set mainCamera(e){}getName(){return this.name}setRenderer(e){this.renderer=e}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(e){this.attributes=e,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(e){this.fragmentShader=e,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(e){this.vertexShader=e,this.setChanged()}setChanged(){this.dispatchEvent({type:`change`})}setDepthTexture(e,t=Se){}update(e,t,n){}setSize(e,t){}initialize(e,t,n){}dispose(){for(let e of Object.keys(this)){let t=this[e];(t instanceof b||t instanceof ae||t instanceof g||t instanceof pg)&&this[e].dispose()}}},Rg={VERY_SMALL:0,SMALL:1,MEDIUM:2,LARGE:3,VERY_LARGE:4,HUGE:5},zg=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Bg=`uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}`,Vg=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],Hg=class extends vt{constructor(e=new le){super({name:`KawaseBlurMaterial`,uniforms:{inputBuffer:new R(null),texelSize:new R(new le),scale:new R(1),kernel:new R(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:zg,vertexShader:Bg}),this.setTexelSize(e.x,e.y),this.kernelSize=Rg.MEDIUM}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.inputBuffer=e}get kernelSequence(){return Vg[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(e){this.uniforms.scale.value=e}getScale(){return this.uniforms.scale.value}setScale(e){this.uniforms.scale.value=e}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(e){this.uniforms.kernel.value=e}setKernel(e){this.kernel=e}setTexelSize(e,t){this.uniforms.texelSize.value.set(e,t,e*.5,t*.5)}setSize(e,t){let n=1/e,r=1/t;this.uniforms.texelSize.value.set(n,r,n*.5,r*.5)}},Ug=class extends pg{constructor({kernelSize:e=Rg.MEDIUM,resolutionScale:t=.5,width:n=Ng.AUTO_SIZE,height:r=Ng.AUTO_SIZE,resolutionX:i=n,resolutionY:a=r}={}){super(`KawaseBlurPass`),this.renderTargetA=new b(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name=`Blur.Target.A`,this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name=`Blur.Target.B`;let o=this.resolution=new Ng(this,i,a,t);o.addEventListener(`change`,e=>this.setSize(o.baseWidth,o.baseHeight)),this._blurMaterial=new Hg,this._blurMaterial.kernelSize=e,this.copyMaterial=new _g}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(e){this._blurMaterial=e}get dithering(){return this.copyMaterial.dithering}set dithering(e){this.copyMaterial.dithering=e}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(e){this.blurMaterial.kernelSize=e}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get scale(){return this.blurMaterial.scale}set scale(e){this.blurMaterial.scale=e}getScale(){return this.blurMaterial.scale}setScale(e){this.blurMaterial.scale=e}getKernelSize(){return this.kernelSize}setKernelSize(e){this.kernelSize=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.renderTargetA,c=this.renderTargetB,l=this.blurMaterial,u=l.kernelSequence,d=t;this.fullscreenMaterial=l;for(let t=0,n=u.length;t<n;++t){let n=t&1?c:s;l.kernel=u[t],l.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=d.texture,e.setRenderTarget(this.renderToScreen?null:n),e.render(a,o)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t);let r=n.width,i=n.height;this.renderTargetA.setSize(r,i),this.renderTargetB.setSize(r,i),this.blurMaterial.setSize(e,t)}initialize(e,t,n){n!==void 0&&(this.renderTargetA.texture.type=n,this.renderTargetB.texture.type=n,n===1009?e!==null&&e.outputColorSpace===`srgb`&&(this.renderTargetA.texture.colorSpace=Le,this.renderTargetB.texture.colorSpace=Le):(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`))}static get AUTO_SIZE(){return Ng.AUTO_SIZE}},Wg=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,Gg=class extends vt{constructor(e=!1,t=null){super({name:`LuminanceMaterial`,defines:{THREE_REVISION:`187`.replace(/\D+/g,``)},uniforms:{inputBuffer:new R(null),threshold:new R(0),smoothing:new R(1),range:new R(null)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Wg,vertexShader:gg}),this.colorOutput=e,this.luminanceRange=t}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get threshold(){return this.uniforms.threshold.value}set threshold(e){this.smoothing>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.threshold.value=e}getThreshold(){return this.threshold}setThreshold(e){this.threshold=e}get smoothing(){return this.uniforms.smoothing.value}set smoothing(e){this.threshold>0||e>0?this.defines.THRESHOLD=`1`:delete this.defines.THRESHOLD,this.uniforms.smoothing.value=e}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(e){this.smoothing=e}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(e){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(e){e?this.defines.COLOR=`1`:delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(e){return this.colorOutput}setColorOutputEnabled(e){this.colorOutput=e}get useRange(){return this.luminanceRange!==null}set useRange(e){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(e){e===null?delete this.defines.RANGE:this.defines.RANGE=`1`,this.uniforms.range.value=e,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(e){this.luminanceRange=e}},Kg=class extends pg{constructor({renderTarget:e,luminanceRange:t,colorOutput:n,resolutionScale:r=1,width:i=Ng.AUTO_SIZE,height:a=Ng.AUTO_SIZE,resolutionX:o=i,resolutionY:s=a}={}){super(`LuminancePass`),this.fullscreenMaterial=new Gg(n,t),this.needsSwap=!1,this.renderTarget=e,this.renderTarget===void 0&&(this.renderTarget=new b(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`LuminancePass.Target`);let c=this.resolution=new Ng(this,o,s,r);c.addEventListener(`change`,e=>this.setSize(c.baseWidth,c.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(e,t,n,r,i){let a=this.fullscreenMaterial;a.inputBuffer=t.texture,e.setRenderTarget(this.renderToScreen?null:this.renderTarget),e.render(this.scene,this.camera)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height)}initialize(e,t,n){n!==void 0&&n!==1009&&(this.renderTarget.texture.type=n,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}},qg=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,Jg=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}`,Yg=class extends vt{constructor(){super({name:`DownsamplingMaterial`,uniforms:{inputBuffer:new R(null),texelSize:new R(new F)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:qg,vertexShader:Jg})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},Xg=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,Zg=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}`,Qg=class extends vt{constructor(){super({name:`UpsamplingMaterial`,uniforms:{inputBuffer:new R(null),supportBuffer:new R(null),texelSize:new R(new F),radius:new R(.85)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Xg,vertexShader:Zg})}set inputBuffer(e){this.uniforms.inputBuffer.value=e}set supportBuffer(e){this.uniforms.supportBuffer.value=e}get radius(){return this.uniforms.radius.value}set radius(e){this.uniforms.radius.value=e}setSize(e,t){this.uniforms.texelSize.value.set(1/e,1/t)}},$g=class extends pg{constructor(){super(`MipmapBlurPass`),this.needsSwap=!1,this.renderTarget=new b(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Upsampling.Mipmap0`,this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new Yg,this.upsamplingMaterial=new Qg,this.resolution=new F}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(e){if(this.levels!==e){let t=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let n=0;n<e;++n){let e=t.clone();e.texture.name=`Downsampling.Mipmap`+n,this.downsamplingMipmaps.push(e)}this.upsamplingMipmaps.push(t);for(let n=1,r=e-1;n<r;++n){let e=t.clone();e.texture.name=`Upsampling.Mipmap`+n,this.upsamplingMipmaps.push(e)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(e){this.upsamplingMaterial.radius=e}render(e,t,n,r,i){let{scene:a,camera:o}=this,{downsamplingMaterial:s,upsamplingMaterial:c}=this,{downsamplingMipmaps:l,upsamplingMipmaps:u}=this,d=t;this.fullscreenMaterial=s;for(let t=0,n=l.length;t<n;++t){let n=l[t];s.setSize(d.width,d.height),s.inputBuffer=d.texture,e.setRenderTarget(n),e.render(a,o),d=n}this.fullscreenMaterial=c;for(let t=u.length-1;t>=0;--t){let n=u[t];c.setSize(d.width,d.height),c.inputBuffer=d.texture,c.supportBuffer=l[t].texture,e.setRenderTarget(n),e.render(a,o),d=n}}setSize(e,t){let n=this.resolution;n.set(e,t);let r=n.width,i=n.height;for(let e=0,t=this.downsamplingMipmaps.length;e<t;++e)r=Math.round(r*.5),i=Math.round(i*.5),this.downsamplingMipmaps[e].setSize(r,i),e<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[e].setSize(r,i)}initialize(e,t,n){if(n!==void 0){let t=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(let e of t)e.texture.type=n;if(n!==1009)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`,this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`;else if(e!==null&&e.outputColorSpace===`srgb`)for(let e of t)e.texture.colorSpace=Le}}dispose(){super.dispose();for(let e of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))e.dispose()}},e_=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,t_=class extends Lg{constructor({blendFunction:e=Pg.SCREEN,luminanceThreshold:t=1,luminanceSmoothing:n=.03,mipmapBlur:r=!0,intensity:i=1,radius:a=.85,levels:o=8,kernelSize:s=Rg.LARGE,resolutionScale:c=.5,width:l=Ng.AUTO_SIZE,height:u=Ng.AUTO_SIZE,resolutionX:d=l,resolutionY:f=u}={}){super(`BloomEffect`,e_,{blendFunction:e,uniforms:new Map([[`map`,new R(null)],[`intensity`,new R(i)]])}),this.renderTarget=new b(1,1,{depthBuffer:!1}),this.renderTarget.texture.name=`Bloom.Target`,this.blurPass=new Ug({kernelSize:s}),this.luminancePass=new Kg({colorOutput:!0}),this.luminanceMaterial.threshold=t,this.luminanceMaterial.smoothing=n,this.mipmapBlurPass=new $g,this.mipmapBlurPass.enabled=r,this.mipmapBlurPass.radius=a,this.mipmapBlurPass.levels=o,this.uniforms.get(`map`).value=r?this.mipmapBlurPass.texture:this.renderTarget.texture;let p=this.resolution=new Ng(this,d,f,c);p.addEventListener(`change`,e=>this.setSize(p.baseWidth,p.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(e){this.resolution.preferredWidth=e}get height(){return this.resolution.height}set height(e){this.resolution.preferredHeight=e}get dithering(){return this.blurPass.dithering}set dithering(e){this.blurPass.dithering=e}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(e){this.blurPass.kernelSize=e}get distinction(){return console.warn(this.name,`distinction was removed`),1}set distinction(e){console.warn(this.name,`distinction was removed`)}get intensity(){return this.uniforms.get(`intensity`).value}set intensity(e){this.uniforms.get(`intensity`).value=e}getIntensity(){return this.intensity}setIntensity(e){this.intensity=e}getResolutionScale(){return this.resolution.scale}setResolutionScale(e){this.resolution.scale=e}update(e,t,n){let r=this.renderTarget,i=this.luminancePass;i.enabled?(i.render(e,t),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,i.renderTarget):this.blurPass.render(e,i.renderTarget,r)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(e,t):this.blurPass.render(e,t,r)}setSize(e,t){let n=this.resolution;n.setBaseSize(e,t),this.renderTarget.setSize(n.width,n.height),this.blurPass.resolution.copy(n),this.luminancePass.setSize(e,t),this.mipmapBlurPass.setSize(e,t)}initialize(e,t,n){this.blurPass.initialize(e,t,n),this.luminancePass.initialize(e,t,n),this.mipmapBlurPass.initialize(e,t,n),n!==void 0&&(this.renderTarget.texture.type=n,e!==null&&e.outputColorSpace===`srgb`&&(this.renderTarget.texture.colorSpace=Le))}},n_=class extends pg{constructor(e,t,n=null){super(`RenderPass`,e,t),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new bg,this.overrideMaterialManager=n===null?null:new jg(n),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(e){this.scene=e}set mainCamera(e){this.camera=e}get renderToScreen(){return super.renderToScreen}set renderToScreen(e){super.renderToScreen=e,this.clearPass.renderToScreen=e}get overrideMaterial(){let e=this.overrideMaterialManager;return e===null?null:e.material}set overrideMaterial(e){let t=this.overrideMaterialManager;e===null?t!==null&&(t.dispose(),this.overrideMaterialManager=null):t===null?this.overrideMaterialManager=new jg(e):t.setMaterial(e)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(e){this.overrideMaterial=e}get clear(){return this.clearPass.enabled}set clear(e){this.clearPass.enabled=e}getSelection(){return this.selection}setSelection(e){this.selection=e}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(e){this.ignoreBackground=e}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(e){this.skipShadowMapUpdate=e}getClearPass(){return this.clearPass}render(e,t,n,r,i){let a=this.scene,o=this.camera,s=this.selection,c=o.layers.mask,l=a.background,u=e.shadowMap.autoUpdate,d=this.renderToScreen?null:t;s!==null&&o.layers.set(s.getLayer()),this.skipShadowMapUpdate&&(e.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(a.background=null),this.clearPass.enabled&&this.clearPass.render(e,t),e.setRenderTarget(d),this.overrideMaterialManager===null?e.render(a,o):this.overrideMaterialManager.render(e,a,o),o.layers.mask=c,a.background=l,e.shadowMap.autoUpdate=u}},r_={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,UNCHARTED2:4,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},i_=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,a_=class extends vt{constructor(){super({name:`AdaptiveLuminanceMaterial`,defines:{MIP_LEVEL_1X1:`0.0`},uniforms:{luminanceBuffer0:new R(null),luminanceBuffer1:new R(null),minLuminance:new R(.01),deltaTime:new R(0),tau:new R(1)},extensions:{shaderTextureLOD:!0},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:i_,vertexShader:gg})}set luminanceBuffer0(e){this.uniforms.luminanceBuffer0.value=e}setLuminanceBuffer0(e){this.uniforms.luminanceBuffer0.value=e}set luminanceBuffer1(e){this.uniforms.luminanceBuffer1.value=e}setLuminanceBuffer1(e){this.uniforms.luminanceBuffer1.value=e}set mipLevel1x1(e){this.defines.MIP_LEVEL_1X1=e.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(e){this.mipLevel1x1=e}set deltaTime(e){this.uniforms.deltaTime.value=e}setDeltaTime(e){this.uniforms.deltaTime.value=e}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(e){this.uniforms.minLuminance.value=e}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(e){this.uniforms.minLuminance.value=e}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(e){this.uniforms.tau.value=e}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(e){this.uniforms.tau.value=e}},o_=class extends pg{constructor(e,{minLuminance:t=.01,adaptationRate:n=1}={}){super(`AdaptiveLuminancePass`),this.fullscreenMaterial=new a_,this.needsSwap=!1,this.renderTargetPrevious=new b(1,1,{minFilter:W,magFilter:W,depthBuffer:!1}),this.renderTargetPrevious.texture.name=`Luminance.Previous`;let r=this.fullscreenMaterial;r.luminanceBuffer0=this.renderTargetPrevious.texture,r.luminanceBuffer1=e,r.minLuminance=t,r.adaptationRate=n,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name=`Luminance.Adapted`,this.copyPass=new vg(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(e){this.fullscreenMaterial.mipLevel1x1=e}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(e){this.fullscreenMaterial.adaptationRate=e}render(e,t,n,r,i){this.fullscreenMaterial.deltaTime=r,e.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),e.render(this.scene,this.camera),this.copyPass.render(e,this.renderTargetAdapted)}},s_=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,c_=class extends Lg{constructor({blendFunction:e=Pg.SRC,adaptive:t=!1,mode:n=t?r_.REINHARD2_ADAPTIVE:r_.AGX,resolution:r=256,maxLuminance:i=4,whitePoint:a=i,middleGrey:o=.6,minLuminance:s=.01,averageLuminance:c=1,adaptationRate:l=1}={}){super(`ToneMappingEffect`,s_,{blendFunction:e,uniforms:new Map([[`luminanceBuffer`,new R(null)],[`maxLuminance`,new R(i)],[`whitePoint`,new R(a)],[`middleGrey`,new R(o)],[`averageLuminance`,new R(c)]])}),this.renderTargetLuminance=new b(1,1,{minFilter:w,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name=`Luminance`,this.luminancePass=new Kg({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new o_(this.luminancePass.texture,{minLuminance:s,adaptationRate:l}),this.uniforms.get(`luminanceBuffer`).value=this.adaptiveLuminancePass.texture,this.resolution=r,this.mode=n}get mode(){return Number(this.defines.get(`TONE_MAPPING_MODE`))}set mode(e){if(this.mode===e)return;let t=`187`.replace(/\D+/g,``)>=168?`CineonToneMapping(texel)`:`OptimizedCineonToneMapping(texel)`;switch(this.defines.clear(),this.defines.set(`TONE_MAPPING_MODE`,e.toFixed(0)),e){case r_.LINEAR:this.defines.set(`toneMapping(texel)`,`LinearToneMapping(texel)`);break;case r_.REINHARD:this.defines.set(`toneMapping(texel)`,`ReinhardToneMapping(texel)`);break;case r_.CINEON:case r_.OPTIMIZED_CINEON:this.defines.set(`toneMapping(texel)`,t);break;case r_.ACES_FILMIC:this.defines.set(`toneMapping(texel)`,`ACESFilmicToneMapping(texel)`);break;case r_.AGX:this.defines.set(`toneMapping(texel)`,`AgXToneMapping(texel)`);break;case r_.NEUTRAL:this.defines.set(`toneMapping(texel)`,`NeutralToneMapping(texel)`);break;default:this.defines.set(`toneMapping(texel)`,`texel`)}this.adaptiveLuminancePass.enabled=e===r_.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(e){this.mode=e}get whitePoint(){return this.uniforms.get(`whitePoint`).value}set whitePoint(e){this.uniforms.get(`whitePoint`).value=e}get middleGrey(){return this.uniforms.get(`middleGrey`).value}set middleGrey(e){this.uniforms.get(`middleGrey`).value=e}get averageLuminance(){return this.uniforms.get(`averageLuminance`).value}set averageLuminance(e){this.uniforms.get(`averageLuminance`).value=e}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(e){let t=Math.max(0,Math.ceil(Math.log2(e))),n=2**t;this.luminancePass.resolution.setPreferredSize(n,n),this.adaptiveLuminanceMaterial.mipLevel1x1=t}getResolution(){return this.resolution}setResolution(e){this.resolution=e}get adaptive(){return this.mode===r_.REINHARD2_ADAPTIVE}set adaptive(e){this.mode=e?r_.REINHARD2_ADAPTIVE:r_.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(e){this.adaptiveLuminanceMaterial.adaptationRate=e}get distinction(){return console.warn(this.name,`distinction was removed.`),1}set distinction(e){console.warn(this.name,`distinction was removed.`)}update(e,t,n){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(e,t),this.adaptiveLuminancePass.render(e,null,null,n))}initialize(e,t,n){this.adaptiveLuminancePass.initialize(e,t,n)}},l_=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,u_=`uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}`,d_=class extends vt{constructor(e,t,n,r,i=!1){super({name:`EffectMaterial`,defines:{THREE_REVISION:`187`.replace(/\D+/g,``),DEPTH_PACKING:`0`,ENCODE_OUTPUT:`1`},uniforms:{inputBuffer:new R(null),depthBuffer:new R(null),resolution:new R(new F),texelSize:new R(new F),cameraNear:new R(.3),cameraFar:new R(1e3),aspect:new R(1),time:new R(0)},blending:0,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:i}),e&&this.setShaderParts(e),t&&this.setDefines(t),n&&this.setUniforms(n),this.copyCameraSettings(r)}set inputBuffer(e){this.uniforms.inputBuffer.value=e}setInputBuffer(e){this.uniforms.inputBuffer.value=e}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(e){this.uniforms.depthBuffer.value=e}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(e){this.defines.DEPTH_PACKING=e.toFixed(0),this.needsUpdate=!0}setDepthBuffer(e,t=Se){this.depthBuffer=e,this.depthPacking=t}setShaderData(e){this.setShaderParts(e.shaderParts),this.setDefines(e.defines),this.setUniforms(e.uniforms),this.setExtensions(e.extensions)}setShaderParts(e){return this.fragmentShader=l_.replace(Og.FRAGMENT_HEAD,e.get(Og.FRAGMENT_HEAD)||``).replace(Og.FRAGMENT_MAIN_UV,e.get(Og.FRAGMENT_MAIN_UV)||``).replace(Og.FRAGMENT_MAIN_IMAGE,e.get(Og.FRAGMENT_MAIN_IMAGE)||``),this.vertexShader=u_.replace(Og.VERTEX_HEAD,e.get(Og.VERTEX_HEAD)||``).replace(Og.VERTEX_MAIN_SUPPORT,e.get(Og.VERTEX_MAIN_SUPPORT)||``),this.needsUpdate=!0,this}setDefines(e){for(let t of e.entries())this.defines[t[0]]=t[1];return this.needsUpdate=!0,this}setUniforms(e){for(let t of e.entries())this.uniforms[t[0]]=t[1];return this}setExtensions(e){this.extensions={};for(let t of e)this.extensions[t]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(e){this.encodeOutput!==e&&(e?this.defines.ENCODE_OUTPUT=`1`:delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(e){return this.encodeOutput}setOutputEncodingEnabled(e){this.encodeOutput=e}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}setDeltaTime(e){this.uniforms.time.value+=e}adoptCameraSettings(e){this.copyCameraSettings(e)}copyCameraSettings(e){e&&(this.uniforms.cameraNear.value=e.near,this.uniforms.cameraFar.value=e.far,e instanceof Be?this.defines.PERSPECTIVE_CAMERA=`1`:delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(e,t){let n=this.uniforms;n.resolution.value.set(e,t),n.texelSize.value.set(1/e,1/t),n.aspect.value=e/t}static get Section(){return Og}};Number(`187`.replace(/\D+/g,``));var f_=255/256;new Float32Array([f_/256**3,f_/256**2,f_/256,f_]),new Float32Array([f_,f_/256,f_/256**2,1/256**3]);function p_(e,t,n){for(let r of t){let t=`$1`+e+r.charAt(0).toUpperCase()+r.slice(1),i=RegExp(`([^\\.])(\\b`+r+`\\b)`,`g`);for(let e of n.entries())e[1]!==null&&n.set(e[0],e[1].replace(i,t))}}function m_(e,t,n){let r=t.getFragmentShader(),i=t.getVertexShader(),a=r!==void 0&&/mainImage/.test(r),o=r!==void 0&&/mainUv/.test(r);if(n.attributes|=t.getAttributes(),r===void 0)throw Error(`Missing fragment shader (${t.name})`);if(o&&(n.attributes&Dg.CONVOLUTION)!==0)throw Error(`Effects that transform UVs are incompatible with convolution effects (${t.name})`);if(!a&&!o)throw Error(`Could not find mainImage or mainUv function (${t.name})`);{let s=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,c=n.shaderParts,l=c.get(Og.FRAGMENT_HEAD)||``,u=c.get(Og.FRAGMENT_MAIN_UV)||``,d=c.get(Og.FRAGMENT_MAIN_IMAGE)||``,f=c.get(Og.VERTEX_HEAD)||``,p=c.get(Og.VERTEX_MAIN_SUPPORT)||``,m=new Set,h=new Set;if(o&&(u+=`	${e}MainUv(UV);
`,n.uvTransformation=!0),i!==null&&/mainSupport/.test(i)){let t=/mainSupport *\([\w\s]*?uv\s*?\)/.test(i);p+=`	${e}MainSupport(`,p+=t?`vUv);
`:`);
`;for(let e of i.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(let t of e[1].split(/\s*,\s*/))n.varyings.add(t),m.add(t),h.add(t);for(let e of i.matchAll(s))h.add(e[1])}for(let e of r.matchAll(s))h.add(e[1]);for(let e of t.defines.keys())h.add(e.replace(/\([\w\s,]*\)/g,``));for(let e of t.uniforms.keys())h.add(e);h.delete(`while`),h.delete(`for`),h.delete(`if`),t.uniforms.forEach((t,r)=>n.uniforms.set(e+r.charAt(0).toUpperCase()+r.slice(1),t)),t.defines.forEach((t,r)=>n.defines.set(e+r.charAt(0).toUpperCase()+r.slice(1),t));let g=new Map([[`fragment`,r],[`vertex`,i]]);p_(e,h,n.defines),p_(e,h,g),r=g.get(`fragment`),i=g.get(`vertex`);let _=t.blendMode;if(n.blendModes.set(_.blendFunction,_),a){t.inputColorSpace!==null&&t.inputColorSpace!==n.colorSpace&&(d+=t.inputColorSpace===`srgb`?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),t.outputColorSpace===``?t.inputColorSpace!==null&&(n.colorSpace=t.inputColorSpace):n.colorSpace=t.outputColorSpace,d+=`${e}MainImage(color0, UV, `,(n.attributes&Dg.DEPTH)!==0&&/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/.test(r)&&(d+=`depth, `,n.readDepth=!0),d+=`color1);
	`;let i=e+`BlendOpacity`;n.uniforms.set(i,_.opacity),d+=`color0 = blend${_.blendFunction}(color0, color1, ${i});

	`,l+=`uniform float ${i};

`}if(l+=r+`
`,i!==null&&(f+=i+`
`),c.set(Og.FRAGMENT_HEAD,l),c.set(Og.FRAGMENT_MAIN_UV,u),c.set(Og.FRAGMENT_MAIN_IMAGE,d),c.set(Og.VERTEX_HEAD,f),c.set(Og.VERTEX_MAIN_SUPPORT,p),t.extensions!==null)for(let e of t.extensions)n.extensions.add(e)}}var h_=class extends pg{constructor(e,...t){super(`EffectPass`),this.fullscreenMaterial=new d_(null,null,null,e),this.listener=e=>this.handleEvent(e),this.effects=[],this.setEffects(t),this.skipRendering=!1,this.minTime=1,this.maxTime=1/0,this.timeScale=1}set mainScene(e){for(let t of this.effects)t.mainScene=e}set mainCamera(e){this.fullscreenMaterial.copyCameraSettings(e);for(let t of this.effects)t.mainCamera=e}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(e){this.fullscreenMaterial.encodeOutput=e}get dithering(){return this.fullscreenMaterial.dithering}set dithering(e){let t=this.fullscreenMaterial;t.dithering=e,t.needsUpdate=!0}setEffects(e){for(let e of this.effects)e.removeEventListener(`change`,this.listener);this.effects=e.sort((e,t)=>t.attributes-e.attributes);for(let e of this.effects)e.addEventListener(`change`,this.listener)}updateMaterial(){let e=new kg,t=0;for(let n of this.effects)if(n.blendMode.blendFunction===Pg.DST)e.attributes|=n.getAttributes()&Dg.DEPTH;else if((e.attributes&n.getAttributes()&Dg.CONVOLUTION)!==0)throw Error(`Convolution effects cannot be merged (${n.name})`);else m_(`e`+t++,n,e);let n=e.shaderParts.get(Og.FRAGMENT_HEAD),r=e.shaderParts.get(Og.FRAGMENT_MAIN_IMAGE),i=e.shaderParts.get(Og.FRAGMENT_MAIN_UV),a=/\bblend\b/g;for(let t of e.blendModes.values())n+=t.getShaderCode().replace(a,`blend${t.blendFunction}`)+`
`;(e.attributes&Dg.DEPTH)===0?this.needsDepthTexture=!1:(e.readDepth&&(r=`float depth = readDepth(UV);

	`+r),this.needsDepthTexture=this.getDepthTexture()===null),e.colorSpace===`srgb`&&(r+=`color0 = sRGBToLinear(color0);
	`),e.uvTransformation?(i=`vec2 transformedUv = vUv;
`+i,e.defines.set(`UV`,`transformedUv`)):e.defines.set(`UV`,`vUv`),e.shaderParts.set(Og.FRAGMENT_HEAD,n),e.shaderParts.set(Og.FRAGMENT_MAIN_IMAGE,r),e.shaderParts.set(Og.FRAGMENT_MAIN_UV,i);for(let[t,n]of e.shaderParts)n!==null&&e.shaderParts.set(t,n.trim().replace(/^#/,`
#`));this.skipRendering=t===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(e)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(e,t=Se){this.fullscreenMaterial.depthBuffer=e,this.fullscreenMaterial.depthPacking=t;for(let n of this.effects)n.setDepthTexture(e,t)}render(e,t,n,r,i){for(let n of this.effects)n.update(e,t,r);if(!this.skipRendering||this.renderToScreen){let i=this.fullscreenMaterial;i.inputBuffer=t.texture,i.time+=r*this.timeScale,e.setRenderTarget(this.renderToScreen?null:n),e.render(this.scene,this.camera)}}setSize(e,t){this.fullscreenMaterial.setSize(e,t);for(let n of this.effects)n.setSize(e,t)}initialize(e,t,n){this.renderer=e;for(let r of this.effects)r.initialize(e,t,n);this.updateMaterial(),n!==void 0&&n!==1009&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH=`1`)}dispose(){super.dispose();for(let e of this.effects)e.removeEventListener(`change`,this.listener),e.dispose()}handleEvent(e){e.type===`change`&&this.recompile()}};new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([1,0,0]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([1,0,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([1,1,0]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,1,0]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,0,0]),new Float32Array([0,0,1]),new Float32Array([0,1,1]),new Float32Array([1,1,1]),new Float32Array([0,-.25,.25,-.125,.125,-.375,.375]),new Float32Array([0,0]),new Float32Array([.25,-.25]),new Float32Array([-.25,.25]),new Float32Array([.125,-.125]),new Float32Array([-.125,.125]),new Uint8Array([0,0]),new Uint8Array([3,0]),new Uint8Array([0,3]),new Uint8Array([3,3]),new Uint8Array([1,0]),new Uint8Array([4,0]),new Uint8Array([1,3]),new Uint8Array([4,3]),new Uint8Array([0,1]),new Uint8Array([3,1]),new Uint8Array([0,4]),new Uint8Array([3,4]),new Uint8Array([1,1]),new Uint8Array([4,1]),new Uint8Array([1,4]),new Uint8Array([4,4]),new Uint8Array([0,0]),new Uint8Array([1,0]),new Uint8Array([0,2]),new Uint8Array([1,2]),new Uint8Array([2,0]),new Uint8Array([3,0]),new Uint8Array([2,2]),new Uint8Array([3,2]),new Uint8Array([0,1]),new Uint8Array([1,1]),new Uint8Array([0,3]),new Uint8Array([1,3]),new Uint8Array([2,1]),new Uint8Array([3,1]),new Uint8Array([2,3]),new Uint8Array([3,3]),__(0,0,0,0),new Float32Array([0,0,0,0]),__(0,0,0,1),new Float32Array([0,0,0,1]),__(0,0,1,0),new Float32Array([0,0,1,0]),__(0,0,1,1),new Float32Array([0,0,1,1]),__(0,1,0,0),new Float32Array([0,1,0,0]),__(0,1,0,1),new Float32Array([0,1,0,1]),__(0,1,1,0),new Float32Array([0,1,1,0]),__(0,1,1,1),new Float32Array([0,1,1,1]),__(1,0,0,0),new Float32Array([1,0,0,0]),__(1,0,0,1),new Float32Array([1,0,0,1]),__(1,0,1,0),new Float32Array([1,0,1,0]),__(1,0,1,1),new Float32Array([1,0,1,1]),__(1,1,0,0),new Float32Array([1,1,0,0]),__(1,1,0,1),new Float32Array([1,1,0,1]),__(1,1,1,0),new Float32Array([1,1,1,0]),__(1,1,1,1),new Float32Array([1,1,1,1]);function g_(e,t,n){return e+(t-e)*n}function __(e,t,n,r){return g_(g_(e,t,.75),g_(n,r,.75),.875)}var v_={sunDir:[-.4,1,.9],sunColor:`#FFF6E0`,sunIntensity:2.6,skyLight:`#CFE3FF`,groundLight:`#D6E6F5`,hemiIntensity:1.8,fogColor:`#BFE4FF`,fogNear:50,fogFar:230,sky:[`#BFE4FF`,`#7FB6F5`,`#2E7BF0`,`#1646C8`],sunGlow:{elevation:9,radius:.12},ribbons:[4,7.5,11,14.5],bloom:{threshold:.8,intensity:.55,radius:.65},pixelRatioMax:2,pixelRatioStep:.25,slowFrameMs:19};function y_(){let e=document.createElement(`canvas`);e.width=2048,e.height=1024;let t=e.getContext(`2d`),[n,r,i,a]=v_.sky,o=t.createLinearGradient(0,0,0,e.height);o.addColorStop(0,a),o.addColorStop(.3,a),o.addColorStop(.42,i),o.addColorStop(.475,r),o.addColorStop(.497,n),o.addColorStop(1,n),t.fillStyle=o,t.fillRect(0,0,e.width,e.height);let s=e.width,c=e.height,l=s*.25,u=e=>c*(.5-e/180),{elevation:d,radius:f}=v_.sunGlow,p=t.createRadialGradient(l,u(d),0,l,u(d),s*f);p.addColorStop(0,`rgba(255,255,255,0.95)`),p.addColorStop(.3,`rgba(255,255,255,0.4)`),p.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=p,t.fillRect(0,0,s,c),t.globalCompositeOperation=`screen`,v_.ribbons.forEach((e,n)=>{let r=u(e),i=e=>r+Math.sin(e/s*Math.PI*4+n*1.7)*c*.012;t.beginPath();for(let e=0;e<=s;e+=16)t.lineTo(e,i(e));t.filter=`blur(10px)`,t.lineWidth=26-n*4,t.strokeStyle=n%2?`rgba(170,255,225,0.28)`:`rgba(255,255,255,0.3)`,t.stroke(),t.filter=`none`,t.lineWidth=1.5,t.strokeStyle=`rgba(255,255,255,0.55)`,t.stroke()}),t.globalCompositeOperation=`source-over`;let m=new je(e);return m.mapping=303,m.colorSpace=Le,m}function b_(t){let r=new El({canvas:t,antialias:!1,stencil:!1,depth:!1,powerPreference:`high-performance`}),i=window.devicePixelRatio,a=Math.min(i,v_.pixelRatioMax);r.toneMapping=0,r.shadowMap.enabled=!1,r.info.autoReset=!1;let o=new dt;o.background=y_(),o.fog=new _(v_.fogColor,v_.fogNear,v_.fogFar);let c=new Be(62,1,.3,700),l=new Ge(v_.sunColor,v_.sunIntensity);l.position.set(...v_.sunDir).normalize().multiplyScalar(60),o.add(l),o.add(new ue(v_.skyLight,v_.groundLight,v_.hemiIntensity));let u=new Eg(r,{frameBufferType:s,multisampling:Math.min(4,r.capabilities.maxSamples)});u.addPass(new n_(o,c));let d=new t_({luminanceThreshold:v_.bloom.threshold,luminanceSmoothing:.15,intensity:v_.bloom.intensity,radius:v_.bloom.radius,mipmapBlur:!0});u.addPass(new h_(c,d,new c_({mode:r_.LINEAR})));function f(){window.devicePixelRatio!==i&&(i=window.devicePixelRatio,a=Math.min(i,v_.pixelRatioMax));let o=t.clientWidth,s=t.clientHeight;r.setPixelRatio(a*n()),u.setSize(o,s,!1);let l=e();c.aspect=l.w/l.h,c.setViewOffset(l.w,l.h,(l.w-o)/2,(l.h-s)/2,o,s),c.updateProjectionMatrix()}window.addEventListener(`resize`,f),f();let p=performance.now(),m=0;return{renderer:r,scene:o,camera:c,render(e){r.info.reset(),u.render(e);let t=performance.now(),n=t-p;p=t,n>250||(m+=(n-m)*.02,m>v_.slowFrameMs&&a>1&&(a=Math.max(1,a-v_.pixelRatioStep),f(),m=0))},pixelRatio:()=>a,warm(){r.setRenderTarget(u.inputBuffer),r.compile(o,c),r.setRenderTarget(null)}}}var x_=44,S_=-3.2,C_=80,w_=160,T_=.75,E_=.9,D_=9,O_=7,k_=.8,A_={play:null,side:{pos:[6.5,1.4,-1.2],look:[0,1,-1.2]},front:{pos:[1.6,1.5,-5.5],look:[0,1,0]},shop:null},j_=1.25;function M_(e,t,n=``){let r=document.createElement(e);return r.className=t,r.innerHTML=n,document.body.append(r),r}async function N_(e,t,n,i){await document.fonts.load(`bold 76px "DejaVu Sans"`).catch(()=>void 0);let a=b_(e),{scene:o,camera:s}=a,c=pr(t),l=J.lanes,u=e=>Ht(e,l.count,l.width),d=i.loop,f=i.course;function p(e,t){let n=((e-t)%d+d)%d;return n>d-x_?n-d:n}let m=ef(a.renderer);m.accent(an[2].from,Z.cyan),o.add(m.group);let h=Bm(a.renderer,-Yd);o.add(h.mesh);let g=an[2].from,v=Hm(a.renderer,-Yd+.06,g);o.add(v.mesh);let y=[],b=new bt;for(let e=0;e<12;e++){let t=e%2==0?-1:1,n=Ym(e+5,!0),r=1.6+c()*1.6;n.position.set(t*(9+4.8*r+Math.floor(e/2)*11+c()*4),-.7*r,c()*6-3),n.scale.setScalar(r),b.add(n)}o.add(b);let C=`#${new ze(Z.grassLight).lerp(new ze(Z.haze),.62).getHexString()}`,w=Lt(`hillRange`,new B);if(zt(`hillRange`))w.material=new et({vertexColors:!0,fog:!1}),w.position.set(0,-Yd,-330),o.add(w),y.push(w);else for(let e=0;e<7;e++){let t=Zm(60+c()*50,16+c()*14,C,!1);t.position.set(-330+e*110+c()*40,-Yd,-300-c()*60),o.add(t),y.push(t)}for(let e=0;e<6;e++){let t=Ym(e+2),n=e%2==0?-1:1;t.position.set(n*(22+c()*120),10+c()*18,-230-c()*110),t.scale.setScalar(10+c()*8),o.add(t)}let T=[],E=(e,t,n,r=0,i=0,a=1,s=0,c=1)=>{e.position.set(n,r,0),e.rotation.y=i,e.scale.setScalar(a),o.add(e),T.push({obj:e,d:t,zone:s,every:c})},ee=[Z.grass,Z.grassLight,Z.grassDeep];for(let e=10;e<d;e+=30)for(let t of[-1,1]){let n=16+c()*22,r=Zm(n,5+c()*8,ee[Math.floor(c()*ee.length)],!0,Math.floor(c()*4)),i=(c()-.5)*.8;E(r,e+c()*14,t*(n+14+c()*46),-Yd,i,1,3)}let D=oh,O=([e,t])=>e+c()*(t-e),te=[0,1,2].map(e=>Ch(e));for(let e=4,t=0;e<d-2;e+=D.shrubs.step,t++){let n=t%2==0?-1:1;E(te[Math.floor(c()*te.length)].clone(),e+c()*4,n*O(D.shrubs.x),-Yd,c()*Math.PI*2,O(D.shrubs.scale),3)}let k={cursor:Lt(`cursor`,Im()),bin:Lt(`deskBig_bin`,_h(`bin`)),floppy:Lt(`floppy`,Fm()),clock:Lt(`deskBig_clock`,_h(`clock`)),gadgetWeather:Lt(`gadgetWeather`,_h(`clock`)),gadgetMeter:Lt(`gadgetMeter`,_h(`clock`))};for(let e of Object.values(k))e.material=Eh();let ne=(e,t,n,r,i,a=0,o=0)=>{let s=D.sculptures.hill,c=-Math.sign(n)*.45;E(Zm(s.radius,s.height,Z.grassLight,!0,0),t,n,-Yd,0,1,i);let l=new bt;e.rotation.x=a,l.add(e);let u=new ct().makeRotationY(c).multiply(new ct().makeScale(r,r,r)).multiply(new ct().makeRotationX(a)),d=e.geometry.getAttribute(`position`),f=new S,p=1/0,m=-1/0;for(let e=0;e<d.count;e++){let t=f.fromBufferAttribute(d,e).applyMatrix4(u).y;p=Math.min(p,t),m=Math.max(m,t)}let h=p+(m-p)*s.edge,g=1/0;for(let e=0;e<d.count;e++)f.fromBufferAttribute(d,e).applyMatrix4(u),f.y>h||(g=Math.min(g,th(s.radius,s.height,Math.hypot(f.x,f.z),0)-f.y));E(l,t,n,-Yd+g-s.sink+o,c,r,i)};for(let e=D.sculptures.from,t=0;e<d-6;e+=D.sculptures.step,t++){let n=D.sculptures.models[t%D.sculptures.models.length],r=t%2==0?1:-1;ne(k[n.name].clone(),e,r*O(D.sculptures.x),n.scale,1)}let re=Lt(`selectionFrame`,new B);re.material=Dt();for(let e=D.selection.from,t=0;e<d-6;e+=D.selection.step,t++){let n=t%2==0?-1:1,r=(c()-.5)*.3;E(re.clone(),e,n*O(D.selection.x),-Yd,r,D.selection.scale,1)}let A=Lt(`skyWindow`,new B);A.material=Eh();for(let e of D.skyWindows.spots){let t=-Math.sign(e.x)*D.skyWindows.turn;E(A.clone(),e.d,e.x,e.y,t,D.skyWindows.scale,1)}let j=Lt(`folderArch`,km());for(let e=30;e<d-6;e+=136)E(j.clone(),e,0,-Yd,0,1,2);{let e=D.binderTowers,[t,n]=ah.binders.height,r=[t,(t+n)/2,n],i=D.docsProps,a=i.models.map(e=>{let t=Lt(e.name,new B);return t.material=Eh(),t});for(let t=e.from,n=0;t<d-6;t+=e.step,n++){let o=[-1,1,1,-1][n%4];if(n%2==1){let e=Math.floor(n/2)%i.models.length,r=i.models[e];ne(a[e].clone(),t,o*O(i.x),r.scale,2,r.tilt,r.lift);continue}let s=new bt,l=Math.round(O(e.per));for(let t=0;t<l;t++){let n=r[Math.floor(c()*r.length)],i=vh[Math.floor(c()*vh.length)],a=Lt(`piece_binder_${n}_${i.slice(1).toUpperCase()}`,yh(n,i));a.material=Eh(),a.position.x=(t-(l-1)/2)*e.gap,s.add(a)}E(s,t,o*O(e.x),-Yd,-o*.3,1,2)}}let ie=wh(),M=Array.from({length:D.planes.count},(e,t)=>{let n=ie.clone();return n.scale.setScalar(D.planes.scale),o.add(n),{mesh:n,d:t/D.planes.count*D.planes.loop,x:O(D.planes.x),y:O(D.planes.height)}}),ae=(e,t,n)=>{let r=Lt(e,new B);return r.material=Dt(),Array.from({length:t.count},(e,i)=>{let a=r.clone();a.scale.setScalar(t.scale),o.add(a);let s=n?(i%2==0?-1:1)*O(t.x):O(t.x);return{mesh:a,d:i/t.count*t.loop,x:s,y:O(t.height),phase:c()*6}})},N=ae(`paperSheet`,D.sheets,!0),P=ae(`envelope`,D.envelopes,!1),oe=Array.from({length:D.bubbles.count},(e,t)=>{let n=new mt(new ce({map:Oh(),transparent:!0,depthWrite:!1}));return n.scale.setScalar(O(D.bubbles.size)),o.add(n),{sprite:n,d:c()*D.bubbles.loop,x:(t%2==0?-1:1)*O(D.bubbles.x),y:O(D.bubbles.y),rise:O(D.bubbles.rise),phase:c()*6}}),se=Dt().clone();se.fog=!1;let le=new ze(v_.fogColor),ue=new ze(ih.fog),F=Rh(),de=new bt;{let e=ih,t=Lt(`cloudIsland`,Ym(7,!0));t.scale.setScalar(e.island),F.root.scale.setScalar(e.modem),F.root.position.y=e.top*e.island;for(let e of F.leds)e.material.fog=!1;de.add(t,F.root)}let fe=[{mesh:Lt(`folder`,Om()),spec:rh.landmark,from:an[0].from,to:an[1].from},{mesh:Lt(`globe`,bh()),spec:ah.landmark,from:an[1].from,to:an[2].from},{mesh:de,spec:ih.landmark,from:an[2].from,to:J.story.finish}];for(let{mesh:e,spec:t}of fe)e.traverse(e=>{e instanceof B&&!F.leds.includes(e)&&(e.material=se,e.castShadow=!1)}),e.scale.setScalar(t.scale),e.rotation.y=-Math.sign(t.x)*.35,o.add(e);let pe=8.2,me=Lt(`netPylon`,Pm(40)),he=[];for(let e=20;e<d-6;e+=40){he.push(e);for(let t of[-1,1])E(me.clone(),e,t*pe,-Yd-1,0,1,4)}let ge=new x(new at(1,1,1.6),Nh(),he.length*2*nh.packets.per);ge.frustumCulled=!1,ge.count=0,o.add(ge),E(Lt(`taskbarTunnel`,kh()),nh.taskbar.d,0,-Yd,0,1,1),E(Lt(`windowTrail`,Ah()),nh.trail.d,0,-Yd,0,1,1),E(Lt(`folderTunnel`,jh()),nh.folderTunnel.d,0,-Yd,0,1,2),E(Lt(`signalArch`,Mh()),nh.signal.d,0,-Yd,0,1,4);for(let e=6;e<d-6;e+=10){let t=Math.round(e/10)%2==0?-1:1,n=Ym(Math.round(e/10)+3,!0),r=1.5+c()*2.2;E(n,e,t*(8+c()*22+r*2),-Yd-.1*r,0,r,4)}let _e=Lt(`cloudIsland`,new B);_e.material=Eh();{let e=D.cloudIslands;for(let t=e.from,n=0;t<d-6;t+=e.step,n++){let r=n%2==0?1:-1,i=c()*Math.PI*2;E(_e.clone(),t,r*O(e.x),-Yd+O(e.y),i,O(e.scale),4)}}{let e=D.dishes,t=Lt(`satelliteDish`,new B);t.material=Dt(),E(t,nh.signal.d-e.ahead,e.x,-Yd,-.6,e.scale,4,e.everyLap)}let ve=Em(),ye=Object.keys(ve),be={},xe=Et(J.camera.clearNear,J.camera.clearFar);for(let e of ye){let t=e===`shelf`?xe:Dt();be[e]=ve[e].map(e=>{let n=new x(e.geometry,t,C_);return n.castShadow=!0,n.receiveShadow=!0,n.frustumCulled=!1,n.count=0,o.add(n),n})}let Se=e=>Dm(e.d,e.lane,ve[e.kind].length),Ce={},we=e=>{let t=f.obstacles[e];t&&J.obstacles[t.kind].length===0&&t.kind!==`gap`&&st.set(e,H.clock)},Te=Xf(),Ee=[],De=Kp(w_);o.add(De.group);let Oe=Hp();o.add(Oe.mesh);let ke=bp(o),Ae=rg(o,e),je=Wt(),Me=i.hero??{accent:Z.blue,ext:`.txt`},Ne=wu(Me,!0);o.add(Ne.root);function Pe(e){Me=e,o.remove(Ne.root),Ne.root.traverse(e=>{e instanceof B&&(e.geometry.dispose(),e.material instanceof it&&(e.material.map?.dispose(),e.material.dispose()))}),Ne=wu(e,!0),o.add(Ne.root)}let I=zp(o);n.has(`flat`)&&(J.curve.on=0);let Fe=dp(document.body,i.game?` · Esc пауза`:``),Ie={distance:0,bytes:0,zone:``,cleanerGap:J.cleaner.lead,cleanerGapMax:J.cleaner.lead,cleanerSays:``,bonus:null,effects:[]},Le=M_(`div`,`gym-banner`),Re=M_(`div`,`gym-flash`),Be=lg(document.body),Ve=performance.now(),He=M_(`div`,`gym-danger`),Ue=M_(`div`,`gym-death`,`<div class="win gym-dialog"><div class="win-title">Корзина<span class="win-dots"><i></i><i></i><i></i></span></div><div class="win-body"><b>Файл удалён</b><span class="gym-death-text"></span><span class="gym-pills"><span class="pill gym-again"><span class="keycap">R</span><span>Заново</span></span></span></div></div>`);Ue.hidden=!0;let L=Ue.querySelector(`.gym-death-text`),We=null,R=()=>[...Ue.querySelectorAll(`.pill`)].filter(e=>e.offsetParent!==null&&e.closest(`.revive:not(.on)`)===null);function Ge(e=0){let t=R(),n=We?t.indexOf(We):-1;n=n<0?0:(n+e+t.length)%t.length,We=t[n]??null;for(let e of Ue.querySelectorAll(`.pill`))e.classList.toggle(`on`,e===We)}Ue.querySelector(`.gym-again`).addEventListener(`click`,()=>{H.menu||i.game&&!V.dead||wt()}),Ue.addEventListener(`pointerover`,e=>{let t=e.target.closest(`.pill`);t&&t!==We&&R().includes(t)&&(We=t,Ge())});let z=M_(`div`,`gym-death gym-start gym-ready`,`<div class="win gym-dialog"><div class="win-title">${i.title}<span class="win-dots"><i></i><i></i><i></i></span></div><div class="win-body"><b>Готовы бежать?</b>${`← → полоса · ↑ прыжок · ↓ подкат${i.controls?` · ${i.controls}`:``}`.replaceAll(` · `,`&nbsp;· `)}<span class="gym-death-text"></span><span class="gym-pills"><span class="pill"><span class="keycap wide">Пробел</span><span>Старт</span></span></span></div></div>`),Ke=z.querySelector(`.gym-death-text`),qe=op(document.body,n.get(`overlay`)===`1`),Je=0;function Ye(){clearTimeout(Je),Le.classList.remove(`on`)}function Xe(e){i.quiet?.(K)||(Le.textContent=e,Le.classList.add(`on`),clearTimeout(Je),Je=window.setTimeout(()=>Le.classList.remove(`on`),1500))}function Ze(){Re.classList.remove(`on`),Re.offsetWidth,Re.classList.add(`on`)}let Qe=Number(n.get(`speed`))||0,V=Cn(J),$e=Vf(),tt=[],rt=Qu(),H={bot:n.has(`bot`),waiting:i.game===!0||!(n.has(`bot`)||n.has(`go`)),slow:!1,preset:`1`,clock:0,step:0,deaths:0,bytes:0,deadFor:0,from:0,number:0,counted:!1,shot:n.get(`shot`)??`play`,pendingStep:-1,slotAt:0,menu:!1,paused:!1,kick:!1};H.shot in A_||(H.shot=`play`);let U={prevX:V.x,prevY:0,prevDistance:0,phase:ru,lean:0,air:0,roll:0,stagger:0,squash:0,camY:0,fov:J.camera.fov,shake:0,shakeTime:1,shakeAmp:0,stop:0,byteChain:0,byteAt:-1,byteCarry:0,obstacleCursor:0,watching:!1,held:!1,shown:0},ot={phase:0,lean:0,y:0,air:0,rise:0,roll:0,stagger:0,time:0,squash:0},st=new Map,lt={head:{},foot:{},prevHead:0,prevFoot:0},W={completed:!1,passed:!1,events:[],seed:t,distance:0,speed:0,stumbles:0,nearMisses:0,deaths:0,revives:0,bytes:0,causes:[],reactionSteps:0,inputLagMs:0,fps:0,worstFrameMs:0,drawCalls:0,triangles:0,geometries:0,textures:0,pixelRatio:0,lead:0,cleanerTop:0,barks:[],bonus:{picked:0,used:0,shields:0,smashed:0},prank:{coming:0,taken:0,blocked:0},sounds:Fr,motion:lt};window.__metrics=W;let ut=e=>{W.events.length<200&&W.events.push(`${V.distance.toFixed(0)}м ${e}`)},dt={says:``,saysUntil:0,hurt:!1,lastHitAt:0,startedAt:0,knockIn:0,topMax:0},ft=tp(pr(t+24301),J),pt=()=>r.clamp(1-V.lead/J.cleaner.show,0,1),ht=()=>{let{lead:e,hitCost:t,show:n}=J.cleaner,i=Math.max(0,e-t);return r.clamp((n-V.lead)/Math.max(.5,n-i),0,1)**.6};function gt(e){let t=ft.say(e,H.clock,i.recall?.(K)??{run:H.number});t&&(dt.says=t,dt.saysUntil=H.clock+J.story.barkShow,Y(`grumble`),W.barks.length<80&&W.barks.push(`${H.clock.toFixed(1)}с ${e}: ${t}`))}function _t(){let e=i.startAt?.()??0;f.reset(e),f.extend(e+214+30),Object.assign(V,Cn(J)),V.distance=e,V.graceTo=e+J.crash.grace,V.speed=Qe||En(e,J),$e.handled=-1,st.clear(),Te.cursor=0,Te.taken.length=0,je.cursor=0,je.taken.length=0,je.blocked=-1,H.from=e,H.kick=!1,H.counted=!1,H.bytes=0,H.deadFor=0,H.pendingStep=-1,Object.assign(U,{prevX:V.x,prevY:0,prevDistance:e,lean:0,air:0,roll:0,stagger:0,squash:0,obstacleCursor:0,byteCarry:0}),dt.hurt=!1,dt.lastHitAt=dt.startedAt=H.clock,dt.knockIn=0,I.reset(),Ue.hidden=!0,i.begin?.(K)}function vt(e){z.hidden!==!e&&(z.hidden=!e,e&&Ke.replaceChildren(i.lobby?.(K)??``))}function yt(){_t(),H.waiting=!0,vt(!1),ut(`hold`)}let xt=null;function St(e){H.shot=e?`shop`:`play`,Fe.setVisible(!e&&xt===null),e?I.hide():(Ne.armL.rotation.z=Ne.armR.rotation.z=Ne.root.rotation.z=0,Tu(Ne))}function Ct(e){xt=e,Fe.setVisible(e===null&&H.shot===`play`),e&&(I.hide(),U.phase=ru)}function G(){H.counted||(H.counted=!0,H.number++),gt(`start`)}function wt(){_t(),Y(`restart`),G(),ut(`restart`)}function Tt(e,t=-1){Y(`caught`),t>=0&&we(t),H.deaths++,H.deadFor=0,U.shake=U.shakeTime=.3,U.shakeAmp=.4,Ze(),Oe.burst({...Pt,x:V.x,y:V.y+.8,count:26,color:Z.white,speed:6});let n=i.death?i.death(K):``;n!==null&&(L.replaceChildren(n),Ue.hidden=!1,We=null,Ge()),W.causes.push(`удалён:${e}@${V.distance.toFixed(0)}`),ut(`caught ${e}`),gt(`caught`)}function Ot(){if(V.dead){for(let e of zn(V,f.obstacles,J))st.set(e,H.clock);Ue.hidden=!0,H.deadFor=0,H.pendingStep=-1,dt.hurt=!1,dt.lastHitAt=H.clock,I.hide(),U.squash=1,U.prevX=V.x,U.prevY=V.y,U.prevDistance=V.distance,Y(`revive`),Ze(),Oe.burst({...Pt,x:V.x,y:V.y+.8,z:-.8,count:22,color:Z.byte,speed:3.4,up:1.4,size:.11}),Oe.burst({...Pt,x:V.x,y:V.y+.8,z:-.8,count:10,color:Z.white,speed:2.4,size:.1}),Xe(`Файл восстановлен!`),gt(`revive`),W.revives++,W.causes.push(`восстановлен@${V.distance.toFixed(0)}`),ut(`revive`)}}let K={s:V,scene:o,run:H,threat:0,place:E,banner:Xe,say:gt,burst:Oe.burst,restart:wt,revive:Ot,hold:yt,start(){H.waiting&&(H.kick=!0)},setHero:Pe,showcase:St,direct:Ct};for(let e of i.pills??[])for(let t of[Ue,z]){let n=document.createElement(`span`);n.className=`pill pill-own pill-alt`,n.innerHTML=`<span class="keycap${e.key.length>1?` wide`:``}">${e.key}</span><span>${e.text}</span>`,n.addEventListener(`click`,()=>e.press(K)),t.querySelector(`.gym-pills`).append(n)}i.setup?.(K),_t(),H.waiting||G();let kt=J,At={};for(let e of Object.keys(Qt)){let[t,n]=e.split(`.`);At[e]=kt[t][n]}let jt=new rp(window);window.addEventListener(`keydown`,e=>{if(Br(),!e.repeat){if(e.code===`KeyR`)H.menu||i.game&&!V.dead||wt();else{if(V.dead&&!Ue.hidden&&!H.menu){if(e.code===`ArrowUp`||e.code===`ArrowDown`){e.preventDefault(),Ge(e.code===`ArrowUp`?-1:1),Y(`choose`);return}if(e.code===`Enter`||e.code===`NumpadEnter`){e.preventDefault(),Ge(),We?.click();return}}(i.keys?.[e.code]??i.keys?.[e.key])?.(K)}}});let Mt=new S,Nt={x:0,y:.05,z:.1,count:6,color:Z.white,speed:1.6,up:.9,life:.35,size:.11},Pt={x:0,y:1,z:-.3,count:16,color:Z.danger,speed:5,up:.8,life:.45,size:.14},q={x:0,y:1,z:0,count:5,color:Z.byte,speed:2.4,up:1,life:.3,size:.1};function Ft(){return V.dead?`удалён`:V.staggerLeft>0?`спотыкание`:V.dropping?`спуск`:V.airborne?V.vy>0?`взлёт`:`падение`:V.rollLeft>0?`подкат`:`бег`}function It(){if(H.paused){for(;jt.take(););U.prevX=V.x,U.prevY=V.y,U.prevDistance=V.distance;return}if(U.stop>0){U.stop-=mr,U.prevX=V.x,U.prevY=V.y,U.prevDistance=V.distance;return}let e=mr*(H.slow?.25:1);H.clock+=e,H.step++,i.tick?.(K,e),U.shake=Math.max(0,U.shake-e),tt.length=0;for(let e=jt.take();e;e=jt.take())tt.push(e);H.menu&&(tt.length=0);let t=tt.length>0;if(H.waiting){if(vt(!H.menu&&!H.kick),!H.kick&&!t){let t=H.shot===`shop`;I.update(e,V.x,t||xt?0:T_,!1,!0),Oe.update(e,0),U.held=!0,U.prevX=V.x,U.prevY=V.y,U.prevDistance=V.distance;return}H.kick&&Ze(),H.kick=!1,H.waiting=!1,vt(!1),Y(`restart`),dt.lastHitAt=dt.startedAt=H.clock,G(),tt.length=0,t=!1}if(U.held&&(U.held=!1,dt.lastHitAt=dt.startedAt=H.clock),t&&!H.bot&&(W.inputLagMs=Math.max(W.inputLagMs,performance.now()-jt.lastPressAt),H.pendingStep<0&&(H.pendingStep=H.step)),V.dead){H.deadFor+=mr,U.lean-=U.lean*Math.min(1,14*e),U.camY-=U.camY*Math.min(1,10*e),Oe.update(e,0),U.watching||I.update(e,V.x,1,!0);let n=i.dead?.(K,tt)??!1;if(!V.dead)return;!n&&(t&&H.deadFor>.35||H.bot&&H.deadFor>1.2)&&!H.menu&&wt();return}if(f.extend(V.distance+214+30),H.bot){let e=f.bonuses?Yt(V,f.bonuses,je):null;$e.wish=e?e.lane:$f(V,f.bytes,Te,J),$e.wishD=e?e.d:-1;let t=tt.includes(`use`);Jf(V,f.obstacles,J,$e,tt),t&&tt.push(`use`),V.slot!==``&&H.clock-H.slotAt>k_&&tt.push(`use`)}U.prevX=V.x,U.prevY=V.y,U.prevDistance=V.distance;let n=V.airborne,r=V.rollLeft;Vn(V,tt,f.obstacles,J,e);let a=V.distance-U.prevDistance;if(H.pendingStep>=0){let e=V.x!==U.prevX||V.airborne!==n||V.rollLeft>r||V.dropping,t=V.events.some(e=>e.type===`bump`);e||t?(W.reactionSteps=Math.max(W.reactionSteps,H.step-H.pendingStep+1),H.pendingStep=-1):H.step-H.pendingStep>12&&(H.pendingStep=-1)}for(let e of V.events)switch(e.type){case`lane`:Y(`lane`);break;case`bump`:Y(`bump`),U.lean=e.dir*.7;break;case`jump`:Y(`jump`),Oe.burst({...Nt,x:V.x});break;case`land`:Y(`land`),U.phase=Math.PI/2,U.squash=1,U.camY-=.07,Oe.burst({...Nt,x:V.x,count:9});break;case`roll`:Y(`roll`),Oe.burst({...Nt,x:V.x,z:-.4,count:8,speed:2.2});break;case`drop`:Y(`drop`);break;case`hit`:Y(`hit`),xi(),we(e.index),U.stop=J.stumble.hitStop,U.shake=U.shakeTime=.18,U.shakeAmp=.25,Ze(),Oe.burst({...Pt,x:V.x,y:V.y+.9}),W.causes.push(`${f.obstacles[e.index].kind}${e.side?`:бок`:``}@${V.distance.toFixed(0)}`),ut(`hit ${f.obstacles[e.index].kind}`),dt.hurt=!0,dt.lastHitAt=H.clock,gt(V.lead<J.cleaner.lead-J.cleaner.hitCost-.5?`close`:`hit`);break;case`nearMiss`:{Y(`nearMiss`),Oe.burst({...q,x:V.x,y:V.y+.9,color:Z.white,count:8});let e=cn(V.hero,J).nearBytes;e>0&&(H.bytes+=e,Oe.burst({...q,x:V.x,y:V.y+1.2,count:e*5})),Xe(e>0?`Впритирку! +${e}`:`Впритирку!`),ut(`nearMiss`),gt(`nearMiss`);break}case`crash`:Xe(`Врезался!`),W.causes.push(`лоб:${f.obstacles[e.index].kind}@${V.distance.toFixed(0)}`),ut(`crash ${f.obstacles[e.index].kind}`);break;case`spare`:Ze(),Y(`shieldBreak`),Xe(`Вспышка! Удар не в счёт`),ut(`spare`);break;case`caught`:Tt(f.obstacles[e.index].kind,e.index);break;case`bonus`:{let t=Ni[e.kind];Y(`bonusUse`),Xe(`${t.name}: ${t.hint}`),Oe.burst({...q,x:V.x,y:V.y+1,color:t.color,count:14,speed:3.4}),W.bonus.used++,ut(`bonus ${e.kind}`),e.kind===`dash`&&Si();break}case`startup`:Y(`bonusUse`),Ze(),Oe.burst({...q,x:V.x,y:V.y+1,color:Z.byte,count:26,speed:4.5}),ut(`startup ${e.meters}`),Si();break;case`startupEnd`:Y(`bonusEnd`),ut(`startup end`);break;case`bonusEnd`:case`prankEnd`:Y(`bonusEnd`);break;case`omen`:Y(`prankOmen`),W.prank.coming++,ut(`omen ${e.kind}`);break;case`prank`:{let t=ip[e.kind];Y(`prankHit`),Xe(`${t.name}: ${t.hint}`),Oe.burst({...Pt,x:V.x,y:V.y+1.2,color:Z.prank,count:16}),W.prank.taken++,ut(`prank ${e.kind}`);break}case`prankBlocked`:Y(`shieldBreak`),Xe(`Антивирус отбил пакость`),Oe.burst({...Pt,x:V.x,y:V.y+.9,color:Ni.shield.color,count:20}),W.prank.blocked++,ut(`prank blocked ${e.kind}`);break;case`frozen`:case`noBonus`:Y(`bump`);break;case`shield`:Y(`shieldBreak`),we(e.index),Oe.burst({...Pt,x:V.x,y:V.y+.9,color:Ni.shield.color,count:20}),Xe(`Антивирус отбил удар`),W.bonus.shields++,ut(`shield`);break;case`shift`:Y(`shift`),U.lean=(f.obstacles[e.index].to??0)<f.obstacles[e.index].lane?-1:1,Oe.burst({...q,x:V.x,y:.3,color:Z.cyan,count:10,speed:3}),ut(`shift`);break;case`smash`:Y(`smash`),st.set(e.index,H.clock),Oe.burst({...Pt,x:V.x,y:V.y+.9,color:Z.white,count:12}),W.bonus.smashed++}Zf(V,U.prevDistance,f.bytes,Te,J,Ee);for(let e of Ee){let t=f.bytes[e],[n,r]=un(Qf(V),U.byteCarry,V.hero,J);U.byteCarry=r,H.bytes+=n,H.clock-U.byteAt>Pr.gap&&(U.byteChain=0),U.byteAt=H.clock,Y(`byte`,2**(Pr.steps[Math.min(U.byteChain++,Pr.steps.length-1)]/12)),Oe.burst({...q,x:t.x,y:t.y,z:V.distance-t.d,count:n*5})}if(f.bonuses){let e=je.blocked,t=Xt(V,U.prevDistance,f.bonuses,je,J);if(je.blocked!==e&&V.slot!==``&&(Y(`bump`),Xe(`Запас занят: ${Ni[V.slot].name} — нажмите E`),ut(`slot full`)),t>=0){let e=f.bonuses[t].kind;H.slotAt=H.clock,W.bonus.picked++,ut(`pick ${e}`)}}On(V)&&Oe.burst({...Nt,x:V.x,y:.7,z:.5,count:2,color:Z.byte,size:.13}),dt.hurt&&V.lead>=J.cleaner.lead?(dt.hurt=!1,gt(`away`)):H.clock-dt.lastHitAt>J.story.barkIdle&&gt(`clean`);let o=Math.max(pt(),K.threat);o>0&&!V.dead?(dt.knockIn-=e,dt.knockIn<=0&&(dt.knockIn=.6-.35*o,Y(`brush`))):dt.knockIn=0;let s=H.clock-dt.startedAt<E_?T_:0;I.update(e,V.x,V.dead?1:Math.max(ht(),s,K.threat),V.dead);let c=t=>Math.min(1,t*e);U.air+=(+!!V.airborne-U.air)*c(18),U.roll+=(+(V.rollLeft>0)-U.roll)*c(V.rollLeft>0?24:12),U.stagger+=(+(V.staggerLeft>0)-U.stagger)*c(16),U.squash=Math.max(0,U.squash-e/.16);let l=V.x-U.prevX;U.lean+=((l===0?0:Math.sign(l))-U.lean)*c(14),U.phase+=J.run.stepsPerSecond*Math.PI*e*Math.sqrt(Dn(V,J)/J.run.startSpeed),U.camY+=(V.y*.22-U.camY)*c(10),Oe.update(e,a),i.step?.(K),Rt(V.y),Ne.root.updateMatrixWorld(!0);let u=Ne.torso.localToWorld(Mt.set(0,.58,0)).y,d=Ne.legL.localToWorld(Mt.set(0,-.37,-.05)).y,p=Ft();V.time>.03333333333333333&&(lt.head[p]=Math.max(lt.head[p]??0,Math.abs(u-lt.prevHead)),lt.foot[p]=Math.max(lt.foot[p]??0,Math.abs(d-lt.prevFoot))),lt.prevHead=u,lt.prevFoot=d}function Rt(e){ot.phase=U.phase,ot.lean=U.lean,ot.y=e,ot.air=U.air,ot.rise=r.clamp(V.vy*J.jump.apexTime/(2*J.jump.height),-1,1),ot.roll=U.roll,ot.stagger=U.stagger,ot.time=H.clock,ot.squash=U.squash,Fu(Ne,ot)}let Bt=r.degToRad(J.camera.pitchDeg),Vt=new S,Gt=new nt,Kt=0,qt=[];function Jt(e){if(!Ue.hidden&&We&&!R().includes(We)&&Ge(),window.__GAME__||(window.__GAME__={ready:!0},dg()),od.covers())return;let n=i.watch?.(K,e)??null;n!==null!==U.watching&&(U.watching=n!==null,U.watching&&(I.hide(),Ze())),n&&f.extend(n.distance+214+30);let c=V.dead?1:e,l=n?n.distance:U.prevDistance+(V.distance-U.prevDistance)*c,x=n?n.x:U.prevX+(V.x-U.prevX)*c,S=U.prevY+(V.y-U.prevY)*c;U.shown=l;let C=J.curve;Jh(o),Wh.curveBend.value=C.on?C.bend:0,Wh.curveSide.value=C.on?C.side*Math.sin(l/C.swayPeriod*Math.PI*2):0,Wh.curveReach.value=C.reach,m.scroll(l),h.scroll(l),v.scroll(l),b.position.z=l-g,b.visible=g-l<214&&g-l>-44;let w=r.smoothstep(l,g-260,g-40);for(let e of y)e.position.y=-Yd-w*48,e.visible=w<1;if(o.fog instanceof _){let e=r.smoothstep(l,g-ih.fogBlend,g);o.fog.color.copy(le).lerp(ue,e)}Uh(F,H.clock,`dial`);for(let{mesh:e,spec:t,from:n,to:i}of fe){let a=n<=0?1:r.smoothstep(l,n-40,n+160),[o,s]=t.set??[-180,20],c=r.smoothstep(l,i+o,i+s),u=r.clamp((l-n)/(i-n),0,1);e.position.set(t.x,-Yd-t.sink-(1-a+c)*60,-r.lerp(t.zStart,t.zEnd,u)),e.visible=a>0&&c<1}{let e=nh.packets,t=H.clock*e.speed,n=0;for(let r of he){let i=p(r,l);if(!(i>214||on(l+i)!==3))for(let a of[-1,1])for(let o=0;o<e.per;o++){let s=1-((t+o/e.per+r*.013+(a>0?.5/e.per:0))%1+1)%1;Gt.position.set(a*pe,-Yd-1+Nm(s),-(i+40*s)),Gt.rotation.set(0,0,0),Gt.scale.setScalar(e.size),Gt.updateMatrix(),ge.setMatrixAt(n++,Gt.matrix)}}ge.count=n,ge.instanceMatrix.needsUpdate=!0}for(let e of T){let t=p(e.d,l);e.obj.position.z=-t,e.obj.visible=t<214&&(e.zone===0||(e.zone>>on(l+t)-1&1)==1)&&Math.floor((l+t)/d)%e.every===0}for(let e of M){let t=D.planes.loop,n=((e.d+H.clock*D.planes.speed-l)%t+t)%t-12,r=Math.sin(H.clock*.7+e.d);e.mesh.position.set(e.x+r*2,e.y+r*.6,-n),e.mesh.rotation.set(.08*Math.cos(H.clock*.7+e.d),0,-r*.35),e.mesh.visible=n<214&&on(l+n)===2}for(let e of N){let t=D.sheets,n=((e.d+H.clock*t.speed-l)%t.loop+t.loop)%t.loop-10,r=H.clock*t.spin*Math.PI*2+e.phase,i=Math.sin(H.clock*.9+e.phase);e.mesh.position.set(e.x+i*1.5,e.y+Math.sin(r*.5)*.8,-n),e.mesh.rotation.set(Math.sin(r)*.9,r,i*.6),e.mesh.visible=n<214&&on(l+n)===2}for(let e of P){let t=D.envelopes,n=((e.d+H.clock*t.speed-l)%t.loop+t.loop)%t.loop-12,r=Math.sin(H.clock*.8+e.phase);e.mesh.position.set(e.x+r*2,e.y+r*.7,-n),e.mesh.rotation.set(-.35+.15*Math.sin(H.clock*3+e.phase),.5*Math.sin(H.clock*.5+e.phase),-r*.3),e.mesh.visible=n<214&&on(l+n)===3}{let e=D.bubbles,t=e.y[1]-e.y[0];for(let n of oe){let r=((n.d-l)%e.loop+e.loop)%e.loop-8;n.sprite.position.set(n.x+Math.sin(H.clock*.6+n.phase)*.3,-Yd+e.y[0]+(H.clock*n.rise+n.phase)%t,-r)}}i.frame?.(K,l),Le.classList.contains(`on`)&&i.quiet?.(K)&&Ye();let E=f.obstacles;for(let e of ye)Ce[e]=be[e].map(()=>0);for(let e=U.obstacleCursor;e<E.length;e++){let t=E[e],n=t.d-l;if(n>214)break;if(Fn(t,J)-l<S_){e===U.obstacleCursor&&U.obstacleCursor++;continue}let r=Se(t);if(Ce[t.kind][r]>=C_)continue;if(Gt.position.set(Nn(t,l,J),0,l-Pn(t,l,J)),Gt.rotation.set(0,0,0),Gt.scale.setScalar(1),t.kind===`packet`)Gt.position.y=Math.sin(H.clock*7+e)*.07,Gt.rotation.x=n>0?.1:0;else if(t.kind===`shift`)t.to!==void 0&&t.to<t.lane&&(Gt.rotation.y=Math.PI);else if(t.to!==void 0){let e=t.to<t.lane?-1:1,n=Mn(t,l,J);Gt.rotation.y=e<0?Math.PI:0,Gt.rotation.z=-e*Math.sin(n*Math.PI)*.22,Gt.position.y=Math.sin(n*Math.PI)*.12}let i=st.get(e);if(i!==void 0){let e=Math.min(1,(H.clock-i)/.3);Gt.position.y=e*.9,Gt.position.z-=e*2.4,Gt.rotation.x=-e*1.3,Gt.scale.setScalar(1-e*e)}Gt.updateMatrix(),be[t.kind][r].setMatrixAt(Ce[t.kind][r]++,Gt.matrix)}for(let e of ye)be[e].forEach((t,n)=>{t.count=Ce[e][n],t.instanceMatrix.needsUpdate=!0});let ee=f.bytes,O=!n&&!V.dead&&V.boost.magnet>0,te=J.bonus.magnetReach,k=0;for(let e=Te.cursor;e<ee.length&&k<w_;e++){let t=ee[e],r=t.d-l;if(r>214)break;if(Te.taken[e]||r<(n?.4:S_))continue;let i=t.x,a=t.y;if(O&&r<D_&&r>-.5&&Math.abs(i-x)<te){let e=(1-Math.max(0,r)/D_)**2;i+=(x-i)*e,a+=(S+.9-a)*e}De.set(k++,i,a,-r,H.clock,e)}De.commit(k),f.bonuses&&ke.frame(f.bonuses,je,l,214,H.clock,u),ke.hero(x,S,V.boost,H.clock,!n&&!V.dead),Ae.hero(x,S,V.hex,V.omens,H.clock,!n&&!V.dead),Ae.screen(V.hex,V.omens,H.clock,!n&&!V.dead),Ne.root.position.x=x,Ne.root.rotation.y=0,H.shot===`shop`?(Ne.root.position.y=S,rt.pose(Ne,H.clock)):H.waiting&&!V.dead?(Ne.root.position.y=S,Eu(Ne,H.clock)):Rt(S);let ne=!H.paused&&V.invulnLeft>0&&Math.floor(H.clock*14)%2==0;Ne.root.visible=!n&&!ne&&!(V.dead&&H.deadFor>.12),Ne.root.scale.setScalar(V.dead?Math.max(.01,1-H.deadFor/.12):1);let re=n?0:V.dead?1:Math.max(pt(),K.threat);He.style.opacity=re>0?String(Math.min(1,re*1.3)*(.72+.28*Math.sin(H.clock*9))):`0`;let A=J.camera,j=r.clamp((Dn(V,J)-J.run.startSpeed)/Math.max(1,J.run.maxSpeed-J.run.startSpeed),0,1),ie=A.fov+(A.fovMax-A.fov)*j+(On(V)&&!V.dead?O_:0);U.fov+=(ie-U.fov)*.08;let ae=A_[H.shot];if(xt)U.fov=xt(s,Ne,e);else if(H.shot===`shop`){let e=s.aspect<j_,t=e?0:1.7,n=e?3.25:1.15;s.position.set(x+t,n,e?-9.2:-5.6),s.lookAt(Vt.set(x+t,e?n:1,0)),U.fov=42}else if(ae)s.position.set(ae.pos[0]+x,ae.pos[1],ae.pos[2]),s.lookAt(Vt.set(ae.look[0]+x,ae.look[1],ae.look[2])),U.fov=42;else{let e=Dr.shake&&U.shake>0?U.shakeAmp*(U.shake/U.shakeTime):0;s.position.set(x*A.follow+Math.sin(H.clock*97)*e,A.height+U.camY+Math.cos(H.clock*83)*e*.6,A.distance),s.rotation.set(-Bt,0,-U.lean*.012)}Math.abs(s.fov-U.fov)>.01&&(s.fov=U.fov,s.updateProjectionMatrix());let se=J.speedFx,ce=H.shot===`play`&&xt===null&&!n&&!V.dead&&!H.paused&&!H.waiting,de=r.clamp((Dn(V,J)-se.from)/Math.max(1,J.run.maxSpeed-se.from),0,1),me=On(V)?se.turbo:0,_e=performance.now();Be.frame(ce?Math.min(1,de*se.lines+me):0,Math.min(.1,(_e-Ve)/1e3)),Ve=_e;let ve=I.frame(s,x,H.clock,re);if(!V.dead&&!ae&&(dt.topMax=Math.max(dt.topMax,ve)),++Kt%6==0){Ie.distance=V.distance,Ie.bytes=H.bytes,Ie.zone=i.zone(K),Ie.cleanerGap=V.lead,Ie.cleanerGapMax=J.cleaner.lead,Ie.cleanerSays=H.clock<dt.saysUntil?dt.says:``,Ie.bonus=null,qt.length=0;for(let e of Ut){let t=V.dead?0:V.boost[e];t<=0||qt.push({name:Ni[e].name,icon:e,color:Ni[e].color,left:Math.min(1,t/dn(V,e,J)),ending:t<gp})}!V.dead&&V.bootTo>0&&qt.push({name:`Автозагрузка`,icon:`startup`,color:Z.deepBlue,left:kn(V),ending:!1});for(let e of fn){let t=V.dead?0:V.hex[e];t<=0||qt.push({name:ip[e].name,left:t/mn(e,J),ending:t<1,bad:!0})}Ie.effects=qt,Ie.flipped=!V.dead&&V.hex.flip>0,i.hud?.(K,Ie),Fe.update(Ie),W.distance=Math.round(V.distance),W.speed=Number(Dn(V,J).toFixed(2)),W.stumbles=V.stumbles,W.nearMisses=V.nearMisses,W.deaths=H.deaths,W.bytes=H.bytes,W.fps=Math.round(qe.fps),W.worstFrameMs=Math.round(qe.worstMs),W.drawCalls=a.renderer.info.render.calls,W.triangles=a.renderer.info.render.triangles,W.geometries=a.renderer.info.memory.geometries,W.textures=a.renderer.info.memory.textures,W.pixelRatio=a.pixelRatio(),W.lead=Number(V.lead.toFixed(1)),W.cleanerTop=Number(dt.topMax.toFixed(3)),Object.assign(W,i.metrics(K))}Ma()||a.render(1/60),qe.frame(()=>[`${Ft()} · полоса ${V.lane} · x ${V.x.toFixed(2)} · y ${V.y.toFixed(2)}`,`скорость ${Dn(V,J).toFixed(1)} м/с · путь ${V.distance.toFixed(0)} м`,`отклик ${W.reactionSteps} шаг · клавиша→шаг ${W.inputLagMs.toFixed(1)} мс`,`спотыканий ${V.stumbles} · впритирку ${V.nearMisses} · удалений ${H.deaths}`,`отрыв ${V.lead.toFixed(1)} м · Чистильщик доставал до ${(dt.topMax*100).toFixed(0)} % кадра · забег № ${H.number}`,`набор ${H.preset} · автопилот ${H.bot?`вкл`:`выкл`} · время ×${H.slow?`0,25`:`1`} · зерно ${t}`,...f.bonuses?[`запас ${V.slot===``?`—`:Ni[V.slot].name} · действуют: ${Ut.filter(e=>V.boost[e]>0).map(e=>`${Ni[e].name} ${V.boost[e].toFixed(1)} с`).join(`, `)||`—`} · подобрано ${W.bonus.picked} · включено ${W.bonus.used} · отбито ${W.bonus.shields} · снесено ${W.bonus.smashed}`]:[],`пакости на себе: летит ${V.omens.length} · действуют: ${fn.filter(e=>V.hex[e]>0).map(e=>`${ip[e].name} ${V.hex[e].toFixed(1)} с`).join(`, `)||`—`} · получено ${W.prank.taken} · отбито ${W.prank.blocked}`,...i.overlay?.(K)??[]])}z.hidden=!0,vt(H.waiting&&!H.menu),Fe.setVisible(H.shot===`play`&&xt===null),Ie.zone=i.zone(K),Fe.update(Ie),a.warm(),hr(It,Jt)}var P_=new Intl.NumberFormat(`ru-RU`),F_=e=>Math.min(5,Math.max(1,Math.round(e)));function I_(e,t,n,r=()=>e,i=!1,a){let o=J.lanes,s=Number(t.get(`goal`))||300,c=Tf(e,J),l={startTier:F_(Number(t.get(`tier`))||1),tier:0,phrase:0,best:0,beaten:!1,nextMark:100,nextTier:2},u=[],d=[],f={obstacles:c.obstacles,bytes:[],bonuses:i?c.bonuses:void 0,extend(e){Ef(c,e,J);for(let e=f.bytes.length;e<c.bytes.length;e++){let t=c.bytes[e];f.bytes.push({d:t.d,x:Ht(t.lane,o.count,o.width),y:t.y})}},reset(e){let t=J.track.lead*En(e,J)/J.run.startSpeed;c=Tf(r(),J,e>0?e+t:0,a?.()),f.obstacles=c.obstacles,f.bytes=[],i&&(f.bonuses=c.bonuses),l.tier=0,l.phrase=0,l.beaten=!1,l.nextMark=(Math.floor(e/100)+1)*100,l.nextTier=Sf(e,J)+1;for(let e of u)e.d=-1/0}};function p(e,t,n,r,i=``){let a=d.pop();a?a.write(r,i):(a=Gd(r,i),e.scene.add(a.group)),a.group.position.set(n*5.6,-Yd,0),a.group.rotation.y=-n*.3,a.group.visible=!0,u.push({sign:a,d:t})}function m(e,t){l.startTier=F_(l.startTier+t),e.restart(),e.banner(`Старт с уровня ${l.startTier}: ${tf[l.startTier]}`)}let h=e=>e.s.time>3?Math.round(e.run.bytes/(e.s.time/60)):0,g=e=>e.startsWith(`track.`)?0:e.startsWith(`run.`)?1:2;return{id:n,title:`Зал ${n} — трасса из фраз`,keysHint:`− / + уровень старта`,keys:{Minus:e=>m(e,-1),NumpadSubtract:e=>m(e,-1),"-":e=>m(e,-1),Equal:e=>m(e,1),NumpadAdd:e=>m(e,1),"=":e=>m(e,1),"+":e=>m(e,1)},loop:480,ranges:Object.fromEntries(Object.entries(Qt).sort((e,t)=>g(e[0])-g(t[0]))),presetB:$t,presetBName:`ряды по секундам, как было`,presetRestarts:!0,course:f,startAt:()=>Cf(l.startTier,J),zone:()=>`зал ${n} · уровень ${l.tier||l.startTier}`,step(e){let{s:t}=e,n=Sf(t.distance,J);n!==l.tier&&(l.tier!==0&&(Y(`tier`),e.banner(`Уровень ${n}: ${tf[n]}`),e.say(`tier`)),l.tier=n);let r=c.phrases;for(;l.phrase+1<r.length&&r[l.phrase+1].d<=t.distance+6;)l.phrase++;!t.dead&&e.run.from===0&&!l.beaten&&l.best>0&&t.distance>l.best&&(l.beaten=!0,Y(`tier`),e.banner(`Новый рекорд!`),e.say(`record`))},frame(e,t){for(;l.nextMark<t+214;l.nextMark+=100)p(e,l.nextMark,-1,`${P_.format(l.nextMark)} м`);for(;l.nextTier<=5;l.nextTier++){let n=Cf(l.nextTier,J);if(n>=t+214)break;p(e,n,1,`Уровень ${l.nextTier}`,tf[l.nextTier])}for(let e=u.length-1;e>=0;e--){let n=u[e].d-t;n<-6?(u[e].sign.group.visible=!1,d.push(u[e].sign),u.splice(e,1)):u[e].sign.group.position.z=-n}},overlay(e){let t=e.s.distance;return[`уровень ${Sf(t,J)} · фраза «${c.phrases[l.phrase]?.id??`—`}» · ряды через ${wf(t,J).toFixed(2)} с`,`байтов в минуту ${h(e)} · рекорд ${l.best} м · старт с уровня ${l.startTier}`]},death(e){let t=Math.floor(e.s.distance),n=`${P_.format(t)} м · байтов ${e.run.bytes}`;if(e.run.from>0)return n;if(t>l.best){let e=l.best===0;return l.best=t,e?n:`${n} · новый рекорд!`}return`${n} · рекорд ${P_.format(l.best)} м`},metrics(e){let t=e.s.distance-e.run.from;return{completed:t>=s||e.run.deaths>=1,passed:t>=s&&e.s.stumbles===0&&e.run.deaths===0,ran:Math.round(t),tier:l.tier,phrase:c.phrases[l.phrase]?.id??``,phrases:l.phrase,best:l.best,bytesPerMinute:h(e),time:Number(e.s.time.toFixed(1))}}}}function L_(e){let t=e.camera,n=t.pitchDeg*Math.PI/180,r=t.distance/Math.cos(n);return{pos:[0,t.height,t.distance],look:[0,t.height-Math.sin(n)*r,0],fov:t.fov}}var R_={files:[{at:[-2.2,.5],flee:[-15,-9]},{at:[2.2,.5],flee:[15,-9]},{at:[-1.1,1.9],flee:[-13,-3]},{at:[1.1,1.9],flee:[13,-3]}],props:[{kind:`floppy`,scale:.8,at:[1.4,0,13.5],turn:-.2,freed:`1,4 МБ`},{kind:`folder`,scale:.8,at:[-1.3,0,8.6],turn:.25,freed:`6,2 МБ`}],cleaner:{from:30,to:2.7,len:4.6},fleeTime:2.6},z_={bpm:92,sceneBeats:12,blend:.7,hugGap:.3,waveWidth:2.2,waveEvery:2.6,ringRadius:2,ringCentre:1,ringTurns:1,speakers:[[-5.2,4.2,-.5],[5.2,4.2,.5]],garland:{x:6,z:5.8,height:4.1,sag:.9,flags:15},balloons:[[-9,16],[7,22],[-16,30]],balloonTop:30,balloonTime:34,confettiBeats:4,props:[[`sign`,-8.5,30,1.9,.3],[`cursor`,-14.5,24,3,0],[`folder`,-27,48,5.5,.3],[`floppy`,-36,80,7,.3],[`sign`,-56,98,4,.35],[`rack`,-44,92,2.4,.3],[`floppy`,-62,110,8,.2],[`folder`,8.5,10.5,1.6,-.45],[`sign`,11.5,20,1.4,-.35],[`floppy`,16,28,3.6,-.3],[`cursor`,22,38,4.5,0],[`folder`,30,54,6,-.25],[`rack`,42,86,2.4,-.3],[`sign`,58,105,4,-.3],[`arch`,0,57,.5,0],[`folder`,-9,128,9,.1],[`floppy`,14,140,9,-.1]],nearHills:[[-46,70,26,9],[44,64,22,8],[-82,125,36,13],[84,118,32,12],[-18,160,34,10],[34,175,40,12],[-130,190,48,16],[128,200,46,15]],plane:[0,4.6,5],planeRadius:6,planeSpeed:.45,cursorHeight:2.75,cursorScale:.5,hills:[[-250,300,85,24],[-95,320,100,30],[55,290,70,20],[200,310,95,26],[330,300,80,22]],clouds:[[-150,40,230,6],[-60,54,280,7.5],[20,34,200,5],[110,46,260,7],[190,38,220,5.5],[-110,20,130,3.4],[-30,26,150,4],[70,22,120,3.2],[150,28,170,4.4]],cloudSpeed:1.2,cloudSpan:230},B_=[{at:0,text:`Поиск ненужных файлов…`},{at:6.4,text:`Удаление: старые значки`},{at:16.7,text:`Следующий файл: {file}`}],V_={dir:`./comic/cs01`,turn:.6,cam:.5,overview:.7,type:38,pages:[{grid:`"a a" 1.1fr "b c" 1fr / 1fr 1.45fr`,at:0,mood:`sky`,panels:[{area:`a`,img:`fest`,at:.2,pan:[70,55,6],fx:[{kind:`confetti`,at:.4,len:8.6,x:50,y:0}]},{area:`b`,at:3,tilt:-1.2,zoom:1.5},{area:`c`,img:`wake`,at:5,zoom:1.45,fx:[{kind:`glow`,at:5.45,len:3.75,x:64,y:14,size:7}]}],marks:[{panel:0,at:.8,kind:`caption`,text:`Рабочий стол. Праздник. Свободно на диске: 0 байт.`,place:`left:2%;top:5%`},{panel:2,at:5.9,kind:`bubble`,line:0,place:`left:3%;top:4%;max-width:40%`,tail:85}]},{grid:`"a b" 1fr "a c" 1fr / 1fr 1.25fr`,at:9.2,mood:`alarm`,panels:[{area:`a`,img:`stomp`,at:9.4,zoom:1.12,fx:[{kind:`speed`,at:9.85,len:1,x:50,y:45},{kind:`dust`,at:10,len:1.3,x:26,y:84}]},{area:`b`,img:`crunch`,at:10.8,tilt:1,zoom:1.5,fx:[{kind:`pixels`,at:11.35,len:1.8,x:66,y:73}]},{area:`c`,img:`freeze`,at:13,zoom:1.4}],marks:[{panel:0,at:10,kind:`sfx`,text:`ТОП!`,place:`left:6%;bottom:8%`,tilt:-8},{panel:0,at:10,kind:`shake`,place:``},{panel:1,at:11.35,kind:`sfx`,text:`ХРУМ!`,place:`right:4%;top:6%`,tilt:9},{panel:1,at:11.35,kind:`shake`,place:``},{panel:1,at:11.7,kind:`bubble`,line:1,place:`left:3%;top:6%`,tail:80},{panel:2,at:13.55,kind:`sfx`,text:`?!`,place:`left:46%;top:2%`,tilt:6}]},{grid:`"a b" 1fr "a c" 1fr / 0.62fr 1fr`,at:14.8,mood:`run`,panels:[{area:`a`,img:`close_{hero}`,at:15,tilt:-.8,zoom:1.12},{area:`b`,img:`scatter`,at:18,zoom:1.4,fx:[{kind:`speed`,at:18.45,len:2.5,x:45,y:35},{kind:`confetti`,at:18.45,len:2.5,x:50,y:0}]},{area:`c`,img:`start_{hero}`,at:20.9,pan:[30,80,3],zoom:1.35,fx:[{kind:`glow`,at:21.35,len:2.85,x:41.5,y:26,size:9,color:`#5fd0ff`}]}],marks:[{panel:0,at:15.6,kind:`bubble`,line:2,place:`left:5%;top:3%`,tail:60},{panel:1,at:18.5,kind:`sfx`,text:`ВРАССЫПНУЮ!`,place:`left:3%;bottom:5%`,tilt:-6},{panel:1,at:18.5,kind:`shake`,place:``},{panel:1,at:18.9,kind:`bubble`,line:3,place:`left:50%;top:3%;max-width:36%`,tail:18,byHero:{txt:[`left:2%;top:3%;max-width:27%`,30],mp3:[`left:2%;top:3%;max-width:27%`,85],zip:[`left:50%;top:3%;max-width:36%`,18],jpg:[`right:2%;top:3%;max-width:36%`,30],exe:[`right:2%;top:3%;max-width:36%`,78]}},{panel:2,at:21.8,kind:`caption`,line:4,place:`left:2%;bottom:6%`}]}]};function H_(e){return{comic:{...V_,end:24.2,dip:.4,fade:.4},shots:[{id:`comic`,len:24.999999999999996,from:L_(e),to:L_(e)}],lines:[{at:5.9,len:3.2,who:`cleaner`,text:`Очистка диска запущена. Ничего личного.`},{at:11.7,len:2.9,who:`cleaner`,text:`У меня тут ноль байт свободно.`},{at:15.6,len:2.7,who:`hero`,text:``,heroLine:0},{at:18.9,len:2.7,who:`hero`,text:``,heroLine:1},{at:21.8,len:2.4,who:`narrator`,text:`Добеги до сети — там он тебя не сотрёт.`}],cues:{wake:1,cleaner:9.2,lookBack:13,panic:15,scatter:18,ready:22.2},sounds:[{at:0,name:`choose`},{at:3,name:`shift`},{at:4.3,name:`choose`},{at:5.5,name:`drop`},{at:9.2,name:`lane`},{at:14.8,name:`lane`},{at:10,name:`land`},{at:11.35,name:`smash`},{at:13.55,name:`hit`},{at:18.5,name:`jump`},{at:18.7,name:`jump`},{at:21.4,name:`modem`},{at:24,name:`shift`}]}}var U_={stands:[{d:28,x:-6.6},{d:54,x:6.6}],oldFiles:[{ext:`.doc`,accent:Z.steel,face:{eyes:`round`,mouth:`tiny`}},{ext:`.bak`,accent:Z.cyan,face:{eyes:`sleepy`,mouth:`wave`}},{ext:`.old`,accent:Z.line,face:{eyes:`dot`,mouth:`smile`}},{ext:`.tmp`,accent:Z.steel,face:{eyes:`uneven`,mouth:`flat`}}],modem:{d:62,x:6.8}},W_=[{id:`CS02`,zone:`docs`,len:5.6,window:`Мои документы`,status:[{at:0,text:`Открытие папки…`,share:.3},{at:1.4,text:`Объектов: 214`,share:.7},{at:2.9,text:`Не открывались с 2001 года`,share:1}],lines:[{at:.5,len:2.5,who:`extra`,name:`Старые файлы`,color:Z.steel,text:`Свежий файл! Беги, не останавливайся!`},{at:3.2,len:2.3,who:`cleaner`,text:`Архив. До вас очередь тоже дойдёт.`}],sounds:[{at:.4,name:`jump`},{at:.7,name:`jump`}]},{id:`CS03`,zone:`net`,len:5.6,window:`Удалённый доступ`,status:[{at:0,text:`Набор номера…`,share:.2},{at:1.5,text:`Проверка имени и пароля…`,share:.6},{at:2.9,text:`Подключено: 56 кбит/с`,share:1}],lines:[{at:.4,len:2.6,who:`extra`,name:`Модем`,color:Z.cyan,text:`Пи-и-и… кх-х-х… дзынь! Вы в сети.`},{at:3.2,len:2.3,who:`cleaner`,text:`Сеть? У меня и там доступ есть.`}],sounds:[]}],G_={modemAt:16,modemScale:2.2,stop:-9.6,cleanerFrom:30,cleanerTo:-6.9,cleanerTime:3.8,twinFrom:2.7},K_={globe:[-17,2,-46,8],pylons:[[-9.5,-7],[10,-10],[-9,-29],[9.5,-31]],balloons:[[-3.4,-14],[3.4,-14],[-4.6,-3]],bunting:{z:-12,half:6.5,height:5.4,sag:1,flags:17},clouds:[[-15,-2,-12,.9],[16,-2,-18,1],[-17,-1.6,-30,1.2],[18,-1.8,-36,1.1],[-14,-2,4,.8]],icons:[[`floppy`,-7.5,6.5,-21,2.2],[`folder`,8.5,8.5,-25,2.6],[`cursor`,4.5,12,-36,2],[`sign`,-10,10,-34,1.4]]};function q_(e){return G_.twinFrom+e+.55*e*e}var J_={dir:`./comic/cs04`,turn:.6,cam:.5,overview:.7,type:38,end:18.6,dip:.4,fade:.4,pages:[{grid:`"a a" 1.6fr "b c" 1fr / 1fr 1.5fr`,at:0,mood:`sky`,panels:[{area:`a`,img:`arrive_{hero}`,at:.3,pan:[92,80,5],fx:[{kind:`dust`,at:.8,len:1.4,x:20,y:90},{kind:`glow`,at:.8,len:4.6,x:71,y:64,size:8,color:`#ffc43d`}]},{area:`b`,at:5.6,win:`copy`,tilt:-1.2,zoom:1.5},{area:`c`,img:`catch_{hero}`,at:7,pan:[20,28,3],zoom:1.4,fx:[{kind:`dust`,at:7.5,len:1.3,x:22,y:80}]}],marks:[{panel:0,at:.8,kind:`caption`,line:0,place:`left:2%;top:5%`},{panel:0,at:3,kind:`bubble`,line:1,place:`left:34%;top:6%;max-width:36%`,tail:15},{panel:2,at:7.5,kind:`sfx`,text:`ТОП-ТОП!`,place:`left:4%;bottom:6%`,tilt:-7},{panel:2,at:7.5,kind:`shake`,place:``},{panel:2,at:7.8,kind:`bubble`,line:2,place:`left:3%;top:4%;max-width:44%`,tail:30}]},{grid:`"a b" 1fr "a c" 1fr / 0.8fr 1fr`,at:10.6,mood:`run`,panels:[{area:`a`,img:`fly_{hero}`,at:10.8,pan:[5,45,4],tilt:-.8,zoom:1.12,fx:[{kind:`confetti`,at:11.3,len:3,x:50,y:0},{kind:`glow`,at:11.3,len:3,x:87,y:8,size:10,color:`#5fd0ff`}]},{area:`b`,at:12.8,win:`done`,tilt:1,zoom:1.5},{area:`c`,img:`pair_{hero}`,at:13.8,zoom:1.35,fx:[{kind:`glow`,at:14.3,len:4.3,x:68,y:23,size:3,color:`#9ff3ff`}]}],marks:[{panel:0,at:11.3,kind:`sfx`,text:`ДЗЫНЬ!`,place:`left:5%;top:4%`,tilt:-8},{panel:0,at:11.3,kind:`shake`,place:``},{panel:2,at:14.4,kind:`bubble`,line:3,place:`left:3%;top:5%;max-width:42%`,tail:85},{panel:2,at:16,kind:`caption`,line:4,place:`left:2%;bottom:6%;max-width:46%`}]}]};function Y_(){let e={pos:[6.8,1.1,-2.5],look:[0,17,-16],fov:46};return{comic:J_,video:{file:`titry.avi`,buffer:0,open:.8,close:1.2},shots:[{id:`plug`,len:4.5,from:{pos:[4.6,2.3,-.6],look:[0,1.5,-11],fov:44},to:{pos:[4.8,1.7,-4.2],look:[0,1.9,-13],fov:40}},{id:`copy`,len:8.5,from:{pos:[-2.4,1.2,-13.4],look:[.2,1,-8],fov:42},to:{pos:[-1.5,.55,-12.6],look:[.3,1.15,-7.6],fov:40}},{id:`done`,len:6,from:{pos:[5.6,1.5,-3.5],look:[0,2.2,-13],fov:42},to:e},{id:`credits`,len:11,from:e,to:{pos:[9,6,-5],look:[0,34,-40],fov:50}}],lines:[{at:.8,len:2.2,who:`narrator`,text:`Модем. За ним — только сеть.`},{at:3,len:2.6,who:`hero`,text:``},{at:7.8,len:2.8,who:`cleaner`,text:`Стоять. Этот файл в очереди на удаление.`},{at:14.4,len:1.6,who:`cleaner`,text:`Ушёл. Хоть кто-то отсюда выбрался.`},{at:16,len:2.6,who:`narrator`,text:`Копия в сети. На диске по-прежнему 0 байт свободно.`},{at:21.1,len:3.2,who:`cleaner`,text:`Ну что, оригинал. Ты ещё здесь — и я ещё здесь.`},{at:26.1,len:3.4,who:`narrator`,text:`Бег продолжается.`}],cues:{stop:3,copy:4.8,cleaner:6.2,turn:6.9,done:13,fly:13.3,credits:J_.end+J_.dip},sounds:[{at:.8,name:`modem`},...[.8,1.05,1.3].map(e=>({at:e,name:`bump`})),{at:6.1,name:`choose`},...Pr.steps.slice(0,5).map((e,t)=>({at:6.3+t*.15,name:`byte`,pitch:2**(e/12)})),{at:7.5,name:`land`},{at:7.75,name:`land`},{at:10.6,name:`lane`},{at:11.3,name:`win`},{at:11.65,name:`shift`},{at:13.3,name:`tier`},{at:J_.end-.2,name:`pause`}]}}function X_(e,t,n=``){let r=document.createElement(e);return r.className=t,r.innerHTML=n,r}var Z_=`<span class="win-dots"><i></i><i></i><i></i></span>`;function Q_(e,t){let n=X_(`div`,`gym-death gym-start cut-ask`,`<div class="win gym-dialog"><div class="win-title">Диск C:${Z_}</div><div class="win-body"><b>Недостаточно места</b>Свободно: 0 байт из 40 ГБ<span class="cut-disk"><i></i></span>Удалить ненужные файлы?<span class="gym-pills"><span class="pill pill-own"><span class="keycap wide">Пробел</span><span>Очистить диск</span></span></span></div></div>`);n.hidden=!0,n.querySelector(`.pill`).addEventListener(`click`,t);let r=X_(`div`,`cut`,`<div class="cut-bar top"></div><div class="cut-bar bottom"></div><div class="win cut-sys"><div class="win-title">Очистка диска${Z_}</div><div class="win-body"><span class="cut-status"></span><span class="cut-progress"><i></i></span><span class="cut-freed"></span></div></div><div class="cut-sub" hidden><b></b><span></span></div><div class="cut-skip"><span>Удерживайте <span class="keycap wide">Пробел</span> — пропустить</span><i></i></div>`);e.append(r,n);let i=r.querySelector(`.cut-status`),a=r.querySelector(`.cut-progress i`),o=r.querySelector(`.cut-freed`),s=r.querySelector(`.cut-sub`),c=s.querySelector(`b`),l=s.querySelector(`span`),u=r.querySelector(`.cut-skip`),d=u.querySelector(`i`),f={line:``,status:``,freed:``,share:-1,skip:-1};return{ask(e){n.hidden=!e},play(e){r.classList.toggle(`on`,e),e||(s.hidden=!0,f.line=``)},comic(e){r.classList.toggle(`comic-on`,e)},line(e,t,n){n!==f.line&&(f.line=n,s.hidden=n===``,s.classList.toggle(`narrator`,e===``),c.textContent=e,s.style.setProperty(`--who`,t),l.textContent=n)},status(e,t,n){e!==f.status&&(i.textContent=f.status=e),t!==f.freed&&(o.textContent=f.freed=t);let r=Math.round(n*20);r!==f.share&&(f.share=r,a.style.width=`${r*5}%`)},skip(e,t){u.classList.toggle(`on`,t||e>0);let n=Math.round(e*100);n!==f.skip&&(f.skip=n,d.style.width=`${n}%`)}}}var $_=.84,e1=28,t1=40,n1=`<span class="win-dots"><i></i><i></i><i></i></span>`;function r1(e,t,n=``){let r=document.createElement(e);return r.className=t,r.innerHTML=n,r}var i1=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},a1=e=>{let t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`};function o1(t){let n=r1(`div`,`vid-desk`);n.style.backgroundImage=`url(./menu-video/c6/base.webp)`;let r=r1(`div`,`vid-win`,`<div class="win-title"><span class="vid-ico"></span><span class="vid-name"></span>${n1}</div><div class="vid-screen"><div class="vid-crt" hidden><i></i><i></i><b></b></div><video class="vid-clip" muted playsinline preload="auto" hidden></video><div class="vid-buffer" hidden><span>Буферизация видео…</span><span class="vid-bar"><i></i></span><small></small></div></div><div class="vid-controls"><span class="vid-pause"><i></i><i></i></span><span class="vid-bar vid-seek"><i></i></span><span class="vid-time"></span></div>`);document.body.append(n,r);let i=r.querySelector(`.vid-name`),a=r.querySelector(`.vid-buffer`),o=a.querySelector(`i`),s=a.querySelector(`small`),c=r.querySelector(`.vid-seek i`),l=r.querySelector(`.vid-time`),u=r.querySelector(`.vid-clip`),d=r.querySelector(`.vid-crt`),f=document.documentElement.style,{w:p,h:m}=e(),h={open:-1,time:``,seek:-1,buffer:-2};function g(e){if(e===h.open)return;h.open=e;let n=e>.001;if(document.body.classList.toggle(`vid-on`,n),!n){t.style.transform=t.style.clipPath=``;return}let r=1+(Math.min($_,(m-40-e1-t1)/m,(p-40-20)/p)-1)*e,i=p*r,a=m*r,o=(p-i)/2,s=((m-a-e1-t1)/2+e1)*e;t.style.transformOrigin=`var(--pad-x, 0px) var(--pad-y, 0px)`,t.style.clipPath=`inset(var(--pad-y, 0px) var(--pad-x, 0px))`,t.style.transform=`translate(${o}px, ${s}px) scale(${r})`,f.setProperty(`--vid-x`,`${o}px`),f.setProperty(`--vid-y`,`${s}px`),f.setProperty(`--vid-w`,`${i}px`),f.setProperty(`--vid-h`,`${a}px`),f.setProperty(`--vid-open`,String(e))}return{name(e){i.textContent=`Видеоролик — ${e}`},clip(e,t,n){t===null?(u.hidden||u.pause(),u.hidden=!0):(u.src.endsWith(e)||(u.src=e),u.hidden=!1,u.playbackRate=n,Math.abs(u.currentTime-t)>.25&&(u.currentTime=t),u.paused&&u.play().catch(()=>{}))},crt(e,t){let n=e>0||t>0;if(d.hidden=!n,!n){u.style.transform=u.style.filter=``;return}let r=1-.994*i1(e/.7),i=1-i1((e-.7)/.3);u.style.transform=`scale(${Math.max(.002,i)}, ${r})`,u.style.filter=`brightness(${1+3*e}) saturate(${1-.6*e})`,d.style.setProperty(`--crt-open`,String(i1(t))),d.style.setProperty(`--crt-line`,String(t>0?1-i1(t):0))},preload(e){u.src.endsWith(e)||(u.src=e)},frame(e,t,n,r=1,i=!1){a.classList.toggle(`vid-stall`,i),g(i1(n));let u=`${a1(e)} / ${a1(t)}`;u!==l.textContent&&(l.textContent=u);let d=Math.round(e/t*400);d!==h.seek&&(h.seek=d,c.style.width=`${Math.min(100,d/4)}%`);let f=r>=1?-1:Math.round(r*40);f!==h.buffer&&(h.buffer=f,a.hidden=f<0,o.style.width=`${f*2.5}%`,s.textContent=`Получено ${Math.round(r*412)} из 412 КБ · 56 кбит/с`)},hide(){g(0),u.pause(),u.hidden=!0,u.style.transform=u.style.filter=``,d.hidden=!0,a.hidden=!0,h.buffer=-2}}}var s1=null;function c1(){return s1??=o1(document.getElementById(`game`)),s1}var l1=Math.PI*2,u1=e=>Math.min(1,Math.max(0,e)),d1=(e,t)=>Math.atan2(-e,-t),$={dx:0,dz:0,y:0,yaw:0,tilt:0,lean:0,armL:0,armR:0,outL:0,outR:0,legL:0,legR:0,squash:0,bob:0,laugh:0};function f1(e,t){let n=(e+t*1.37)%(2.9+t%3*.6);return n<.14?1-Math.abs(n/.07-1):0}function p1(e){let t=new G().add(K(1,12,8),e,{at:[0,0,0],scale:[.16,.12,.1],rot:[0,0,.4]}).add(q(.05,.5,.05,.02,1),e,{at:[.13,.26,0]}).add(q(.22,.09,.05,.03,1),e,{at:[.23,.46,0],rot:[0,0,-.4]}).build();return t.castShadow=!1,t}function m1(){let e=kt([{x:0,y:.9,r:.02},{x:.62,y:-.7,r:.03},{x:.08,y:-.5,r:.02}]),t=kt([{x:0,y:.9,r:.02},{x:-.08,y:-.5,r:.02},{x:-.62,y:-.7,r:.03}]),n=new G().add(St(e,.03,.01,2),Z.white,{rot:[-Math.PI/2,-.22,0]}).add(St(t,.03,.01,2),Z.trackA,{rot:[-Math.PI/2,.22,0]}).add(q(.04,.24,1.3,.015,1),Z.line,{at:[0,-.1,.1]}).build();return n.castShadow=!1,n}function h1(){let e=new bt;e.add(new G().add(q(1,1.5,.7,.14),Z.deepBlue,{at:[0,.78,0]}).add(q(.5,.1,.1,.04,1),Z.steel,{at:[0,1.6,0]}).add(It(.36,.36,.06,20),Z.steel,{at:[0,.55,-.36],rot:[Math.PI/2,0,0]}).add(It(.2,.2,.06,16),Z.steel,{at:[0,1.18,-.36],rot:[Math.PI/2,0,0]}).build());let t=new G().add(K(1,16,10),Z.ink,{at:[0,.55,0],scale:[.29,.29,.1]}).add(K(1,12,8),Z.byte,{at:[0,.55,-.07],scale:[.1,.1,.06]}).add(K(1,14,8),Z.ink,{at:[0,1.18,0],scale:[.15,.15,.07]}).build();return t.castShadow=!1,t.position.z=-.39,e.add(t),{root:e,cones:t}}function g1(e,t,n,r){let i=r=>[e*(1-2*r),t-n*(1-(2*r-1)**2)],a=new G;for(let n of[-1,1])a.add(wt(.08,t),Z.white,{at:[n*e,t/2,0]}).add(K(.16,12,8),Z.byte,{at:[n*e,t+.1,0]});for(let e=0;e<18;e++){let t=i(e/18),n=i((e+1)/18);a.add(q(Math.hypot(n[0]-t[0],n[1]-t[1])+.03,.04,.04,.012,1),Z.ink,{at:[(t[0]+n[0])/2,(t[1]+n[1])/2,0],rot:[0,0,Math.atan2(n[1]-t[1],n[0]-t[0])]})}for(let e=0;e<r;e++){let[t,n]=i((e+.5)/r);a.add(St(b1,.03,.01,1),y1[e%y1.length],{at:[t,n-.02,0],rot:[.12+Math.sin(e*1.7)*.25,0,Math.sin(e*2.3)*.12]})}return a.build()}function _1(e){let t=new G;e.forEach((n,r)=>{let i=(r-(e.length-1)/2)*.42,a=1+r%2*.35,o=Math.sin(i),s=Math.cos(i);t.add(q(.02,a,.02,.005,1),Z.white,{at:[o*a/2,s*a/2,0],rot:[0,0,-i]}).add(K(1,16,12),n,{at:[o*(a+.34),s*(a+.34),0],scale:[.31,.38,.31]}).add(K(1,8,6),n,{at:[o*a,s*a,0],scale:[.06,.05,.06]})});let n=t.build();return n.castShadow=!1,n}var v1={folder:Om,floppy:Fm,cursor:Im,sign:Lm,rack:Am,arch:km},y1=[Z.byte,Z.blue,Z.grassLight,Z.cyan,Z.white],b1=kt([{x:-.22,y:0},{x:0,y:-.52,r:.03},{x:.22,y:0}]);function x1(e,t=z_.bpm){let n=z_,r=60/t,i=n.sceneBeats*r,a=new bt;a.visible=!1,e.add(a);let o=n.speakers.map(([e,t,n])=>{let r=h1();return r.root.position.set(e,-Yd,t),r.root.rotation.y=n,a.add(r.root),r}),s=[Z.ink,Z.deepBlue,Z.cyan].map(e=>{let t=p1(e);return a.add(t),t}),c=n.garland,l=c.height-Yd,u=e=>[c.x*(1-2*e),l-c.sag*(1-(2*e-1)**2)],d=new G;for(let e of[-1,1])d.add(wt(.08,c.height),Z.white,{at:[e*c.x,l-c.height/2,0]}).add(K(.16,12,8),Z.byte,{at:[e*c.x,l+.1,0]});for(let e=0;e<18;e++){let t=u(e/18),n=u((e+1)/18);d.add(q(Math.hypot(n[0]-t[0],n[1]-t[1])+.03,.04,.04,.012,1),Z.ink,{at:[(t[0]+n[0])/2,(t[1]+n[1])/2,0],rot:[0,0,Math.atan2(n[1]-t[1],n[0]-t[0])]})}let f=d.build();f.position.z=c.z,a.add(f);let p=y1.map(e=>{let t=new G().add(St(b1,.03,.01,1),e).build();return t.castShadow=!1,t}),m=Array.from({length:c.flags},(e,t)=>{let[n,r]=u((t+.5)/c.flags),i=p[t%p.length].clone();return i.position.set(n,r-.02,c.z),a.add(i),i}),h=[-1,1].map((e,t)=>{let n=_1(t===0?[Z.byte,Z.cyan,Z.grassLight]:[Z.blue,Z.white,Z.byte]);return n.position.set(e*c.x,l+.1,c.z),a.add(n),n}),g=n.balloons.map(([e,t],n)=>{let r=_1([[Z.cyan,Z.byte,Z.blue][n%3]]);return r.scale.setScalar(1.5),a.add(r),{balloon:r,x:e,z:t}}),_=m1();a.add(_);let v=Im();v.castShadow=!1,a.add(v);let y=new S(0,n.cursorHeight,0),b=`#${new ze(Z.grassLight).lerp(new ze(Z.haze),.62).getHexString()}`;n.hills.forEach(([e,t,n,r])=>{let i=Zm(n,r,b,!1);i.position.set(e,-Yd,t),a.add(i)});let x=[Z.grassLight,Z.grass,Z.grassDeep];n.nearHills.forEach(([e,t,n,r],i)=>{let o=Zm(n,r,x[i%x.length]);o.position.set(e,-Yd,t),a.add(o)});let C=new Map;for(let[e,t,r,i,o]of n.props){let n=C.get(e);n||(n=v1[e](),C.set(e,n));let s=n.clone();s.position.set(t,-Yd,r),s.rotation.y=Math.PI+o,s.scale.setScalar(i),s.castShadow=r<24,a.add(s)}let w=n.clouds.map(([e,t,n,r],i)=>{let o=Ym(i+2);return o.position.set(e,t,n),o.scale.setScalar(r),a.add(o),{cloud:o,x:e}}),T=0;function E(e,t,n){Nu(e,n,0,$.squash),e.root.position.set(t[0]+$.dx,$.y,t[1]+$.dz),e.root.rotation.y=$.yaw,e.root.rotation.z=$.tilt,e.torso.rotation.x=$.lean,Au(e),e.torso.position.y+=$.bob,e.armL.rotation.x=$.armL,e.armR.rotation.x=$.armR,e.armL.rotation.z=-$.outL,e.armR.rotation.z=$.outR,e.legL.rotation.x=$.legL,e.legR.rotation.x=$.legR}function ee(e){let t=Math.max(0,Math.cos(Math.PI*e/r))**6;for(let{root:e,cones:n}of o)n.scale.set(1+t*.16,1+t*.16,1+t*.9),e.scale.y=1+t*.04;s.forEach((t,r)=>{let i=(e*.3+r/s.length)%1;t.position.set(n.speakers[0][0]+Math.sin(i*5+r*2)*.5+i*.6,1.5+i*2.6,n.speakers[0][1]-.2),t.rotation.set(0,Math.PI,Math.sin(e*3+r)*.35),t.scale.setScalar(Math.sin(Math.PI*i)*1.1+.001)}),m.forEach((t,n)=>{t.rotation.set(.12+Math.sin(e*3.1+n*.9)*.38,0,Math.sin(e*2.3+n*1.7)*.14)}),h.forEach((t,n)=>{t.rotation.z=Math.sin(e*1.3+n*2)*.1,t.rotation.x=Math.sin(e*.9+n)*.08}),g.forEach(({balloon:t,x:r,z:i},a)=>{let o=(e/n.balloonTime+a/g.length)%1;t.position.set(r+Math.sin(e*.5+a*2)*1.6,-1.6+o*n.balloonTop,i),t.rotation.z=Math.sin(e*.9+a)*.16});let i=e*n.planeSpeed;_.position.set(n.plane[0]+Math.sin(i)*n.planeRadius,n.plane[1]+Math.sin(i*2.3)*.5,n.plane[2]-Math.cos(i)*n.planeRadius*.6),_.rotation.set(Math.cos(i*2.3)*.15,d1(Math.cos(i)*n.planeRadius,Math.sin(i)*n.planeRadius*.6),-.45,`YXZ`);for(let{cloud:t,x:r}of w){let i=n.cloudSpan;t.position.x=((r+e*n.cloudSpeed+i)%(2*i)+2*i)%(2*i)-i}}return{show(e){a.visible=e},scenery(e){a.visible=!0,v.visible=!1,o[1].root.visible=!0,ee(e)},rest(e){for(let t of e)Tu(t),t.armL.rotation.z=t.armR.rotation.z=0,t.root.rotation.z=0},frame(e,t,a,s,u,d=!0){let f=Math.floor(e/i),p=f%5,m=e-f*i,h=zu(Math.min(m,i-m)/n.blend),g=u1((m-n.blend)/(i-2*n.blend)),_=Math.sin(Math.PI*m/r),b=Math.abs(_),x=t=>T<f*i+t&&e>=f*i+t,S=[t,...a],C=[[0,0],...s],w=Math.floor(f/5)%2==0?[1,3]:[2,4],D=[(C[w[0]][0]+C[w[1]][0])/2,(C[w[0]][1]+C[w[1]][1])/2],O=[0,0];S.forEach((t,r)=>{let a=C[r];if($.dx=$.dz=$.y=$.yaw=$.tilt=$.lean=0,$.armL=$.armR=$.outL=$.outR=$.legL=$.legR=0,$.squash=$.bob=$.laugh=0,p===0)$.dx=_*.2*h,$.tilt=-_*.1*h,$.y=b*.14*h,$.legL=Math.max(0,_)*.6*h,$.legR=Math.max(0,-_)*.6*h,r===0?($.armL=$.armR=2.5*h,$.outL=(.25+_*.3)*h,$.outR=(.25-_*.3)*h):r===1?($.yaw=l1*zu((g-.3)/.4),$.outL=$.outR=1.3*h):r===2?($.dx*=.3,$.y*=.4,$.lean=-b*.14*h,$.armL=$.armR=.35*h):r===3?($.armL=(1.3+_*1.2)*h,$.armR=(1.3-_*1.2)*h):($.outL=(1.2+_*.5)*h,$.outR=(1.2-_*.5)*h,$.yaw=_*.35*h),$.laugh=.3*h,O=[C[1][0],C[1][1]];else if(p===1){let e=zu((m-n.blend)/1.1)*zu((i-n.blend-m)/1.1);if(w.includes(r)){let t=C[w[0]===r?w[1]:w[0]],i=t[0]-a[0],o=t[1]-a[1],s=Math.hypot(i,o),c=e*(s/2-n.hugGap)/s;$.dx=i*c,$.dz=o*c,$.yaw=d1(i,o)*h;let l=e*(1-e)*4;$.y=Math.abs(Math.sin(m*9))*.07*l,$.legL=Math.sin(m*9)*.7*l,$.legR=-$.legL,$.armL=$.armR=1.45*e,$.outL=$.outR=-.3*e,$.lean=-.2*e,$.tilt=Math.sin(m*2.6)*.09*e*(w[0]===r?1:-1),$.squash=.12*e,$.laugh=e}else r===0?($.outR=(2.5+Math.sin(m*9)*.35)*h,$.tilt=-.08*h,$.y=b*.05*h,$.laugh=.4*h):($.yaw=d1(D[0]-a[0],D[1]-a[1])*.6*h,$.armL=$.armR=2.4*h,$.outL=$.outR=(.2+b*.35)*h,$.y=b*.12*h,$.laugh=.6*h);O=D}else if(p===2){let e=zu((m-2.2)/.5)*h;if(r===4){let t=h*(1-e*.5);$.y=Math.abs(Math.sin(m*5))*.2*t,$.outL=(1.4+Math.sin(m*7)*.6)*t,$.outR=(1.4-Math.sin(m*7)*.6)*t,$.yaw=Math.sin(m*2.2)*.6*h,$.laugh=.5*h}else{let t=Math.sin(m*17+r),n=r%2==0?-.42:.24;$.yaw=d1(C[4][0]-a[0],C[4][1]-a[1])*.5*h,$.lean=(n+t*.06)*e,$.bob=t*.035*e,$.armL=$.armR=(r%2==0?.9:2.2)*e,$.outL=$.outR=(r%2==0?-.35:.5)*e,$.tilt=Math.sin(m*3.1+r*2)*.1*e,$.squash=.08*e,$.laugh=e}O=[C[4][0],C[4][1]]}else if(p===3){let e=(n.waveWidth-a[0])/(2*n.waveWidth),t=((m-n.blend-e*.9)%n.waveEvery+n.waveEvery)%n.waveEvery,r=m>n.blend?u1(t/.62):1,i=Math.sin(Math.PI*r),o=r<1||m<=n.blend?0:zu((t-.62)/.2)*(1-zu((t-.9)/.3));$.y=i*.55*h,$.armL=$.armR=i*2.6*h,$.outL=$.outR=i*.3*h,$.legL=i*.5*h,$.legR=-i*.3*h,$.squash=o*.3*h,$.laugh=i*h,r<.5&&(O=[a[0],a[1]])}else{let e=l1*n.ringTurns*zu(g);if(r===0)$.dz=n.ringCentre*h,$.yaw=-e,$.armL=$.armR=2.5*h,$.outL=$.outR=(.3+b*.3)*h,$.y=b*.16*h,$.laugh=h;else{let t=Math.PI*(.25+.5*(r-1))+e,i=Math.sin(t)*n.ringRadius,o=n.ringCentre-Math.cos(t)*n.ringRadius;$.dx=(i-a[0])*h,$.dz=(o-a[1])*h;let s=zu(g/.08)*zu((1-g)/.08);$.yaw=d1(Math.cos(t),Math.sin(t))*h*(.25+.75*s);let c=Math.sin(m*13+r);$.legL=c*.85*s,$.legR=-c*.85*s,$.armL=-c*.8*s,$.armR=c*.8*s,$.y=Math.abs(Math.cos(m*13+r))*.08*s,$.lean=-.14*s,$.laugh=.5*h}O=[0,n.ringCentre]}E(t,a,.5+.5*Math.sin(e*3+r)),Tu(t,f1(e,r),$.laugh)});let te={count:14,speed:3.2,up:1.3,life:.7,size:.13};p===1&&x(n.blend+1.3)&&u({...te,x:D[0],y:1.5,z:D[1],color:Z.byte}),p===2&&x(2.5)&&u({...te,x:C[4][0],y:1.7,z:C[4][1],color:Z.cyan}),p===4&&x(i-n.blend-.3)&&u({...te,count:22,x:0,y:2,z:n.ringCentre,color:Z.byte}),ee(e),v.visible=!0,o[1].root.visible=!d;let k=n.confettiBeats*r,ne=Math.floor(e/k);T>0&&ne!==Math.floor(T/k)&&u({x:(ne%2==0?1:-1)*c.x,y:l+1.5,z:c.z,count:12,color:y1[ne%y1.length],speed:2.6,up:.5,life:1.2,size:.12});let re=Math.min(.1,Math.max(0,e-T)),A=1-Math.exp(-re*3.5);y.x+=(O[0]-y.x)*A,y.z+=(O[1]-y.z)*A,v.position.set(y.x,n.cursorHeight+Math.sin(e*2.4)*.12,y.z),v.rotation.set(0,Math.PI+Math.sin(e*.8)*.3,0),v.scale.setScalar(n.cursorScale),T=e}}}var S1=.42,C1=.4,w1=.16,T1=2.7,E1=5.2*Math.PI,D1=3.3,O1=.28,k1=.2,A1=1.4,j1=e=>Math.min(1,Math.max(0,e)),M1=(e,t)=>Math.atan2(-e,-t);function N1(e,t,n,r=0){return e.position.set(t,-Yd,n),e.rotation.y=Math.PI+r,e}function P1(e,t){let n=R_,r=new bt;r.visible=!1,e.add(r);let i=t.map(e=>{let t=wu(e,!0);return t.root.userData.hero=!0,r.add(t.root),t}),a=i.slice(0,n.files.length),o=Np();r.add(o.root);let s=n.props.map(e=>{let t=e.kind===`floppy`?Fm():Om();return r.add(t),t}),c=x1(r),l=new bt;for(let[e,t]of[0,rh.near.strip].entries())for(let n of[-1,1])l.add(N1(fh(n,e*2+5),0,t));ph.forEach((e,t)=>{let n=t%2==0?1:-1,r=_h(e);r.scale.setScalar(rh.mid.scale),l.add(N1(r,n*(rh.mid.x+4+t%3*5),26+t*18,n*.45))}),r.add(l);let u=null,d={phase:0,lean:0,y:0,air:0,rise:0,roll:0,stagger:0,time:0,squash:0};function f(e,t){let{from:r,to:i,len:a}=n.cleaner,o=j1((t-e.cues.cleaner)/a);return r+(i-r)*(1-(1-o)**3)}let p=new WeakMap;function m(e){let t=p.get(e);return t||(t=n.props.map(t=>{let r=e.cues.cleaner+n.cleaner.len;for(let n=e.cues.cleaner;n<r;n+=1/120)if(f(e,n)-k1<=t.at[2])return n;return r}),p.set(e,t)),t}function h(e,t,n,r){if(t<0){Nu(e),e.root.position.y=0,e.root.rotation.y=0;return}let i=t/C1;if(i<1){Nu(e,0,Math.sin(Math.PI*i)),e.root.position.y=S1*4*i*(1-i),e.root.rotation.y=0;return}let a=j1(1-(t-C1)/w1);Nu(e,.5+.5*Math.sin(n*3.1+r),0,a),e.root.position.y=0,e.root.rotation.y=Math.sin(n*1.7+r*2.1)*.45*(1-a)}function g(e,t,n,r,i){let a=zu(t/.35);Nu(e,.5+.5*Math.sin(n*9),0,.22*a),e.root.position.y=0,e.root.rotation.y=e.root.rotation.y*(1-a)+r*T1*a+Math.sin(n*38)*.03*i}return{eatTimes:m,show(e){r.visible=e},party(e,t,r,i){u=t,t.root.userData.hero=!0,c.show(!0),l.visible=!1,o.root.visible=!1;for(let e of s)e.visible=!1;c.frame(e,t,a,n.files.map(e=>e.at),r,i)},calm(){c.show(!1),c.rest(u?[...i,u]:i),u=null},cast(e){a=i.filter((t,n)=>n!==e).slice(0,n.files.length);for(let e of i)e.root.visible=a.includes(e)},frame(e,t,r,i){let{cues:u}=e,p=zu((t-u.cleaner)/n.cleaner.len);if(c.scenery(Math.max(0,t)),l.visible=!0,[r,...a].forEach((e,n)=>{let r=(Math.max(0,t)+n*1.37)%(2.9+n%3*.6);Tu(e,t>=u.wake&&r<.14?1-Math.abs(r/.07-1):0)}),r.root.position.z=0,t<u.lookBack)h(r,t-u.wake,t,0);else if(t<u.panic)h(r,t-u.wake,t,0),g(r,t-u.lookBack,t,1,p);else if(t<u.ready){let e=t-u.panic;d.phase=ru-E1*(i-u.ready)/2-E1*(u.ready-t),d.lean=Math.sin(t*3.3)*.5*zu(e-.8),d.stagger=j1((1.1-e)/.3),d.time=t,d.y=0,Fu(r,d),r.root.rotation.y=T1*(1-zu(e/.25))}else{let e=Math.max(0,i-t),n=i-u.ready;d.phase=ru-E1*e*e/(2*n),d.lean=0,d.stagger=0,d.time=t;let a=j1((t-u.ready)/C1);d.y=a<1?S1*.6*4*a*(1-a):0,Fu(r,d),r.root.rotation.y=0}a.forEach((e,r)=>{let i=n.files[r],a=i.at[0]<0?-1:1,o=u.scatter+r*.16;if(e.root.visible=t<o+n.fleeTime,e.root.position.set(i.at[0],0,i.at[1]),t<u.lookBack+r*.1)h(e,t-u.wake-.12*(r+1),t,r+1);else if(t<o)h(e,t-u.wake-.12*(r+1),t,r+1),g(e,t-u.lookBack-r*.1,t,-a,p);else{let r=t-o,s=j1(r/n.fleeTime)**2,c=i.at[0]+(i.flee[0]-i.at[0])*s,l=i.at[1]+(i.flee[1]-i.at[1])*s;Du(e,r*E1*1.3);let u=zu((Math.abs(c)-D1+.3)/.6);e.root.position.set(c,-Yd*u,l);let d=zu(r/.25);e.root.rotation.y=-a*T1*(1-d)+M1(i.flee[0]-i.at[0],i.flee[1]-i.at[1])*d}});let _=f(e,t);o.root.visible=t>=u.cleaner;let v=j1((t-u.cleaner)/n.cleaner.len);Pp(o,Math.max(0,t),p,j1(3*(1-v)**2)),o.root.position.x=0,o.root.position.z=_;let y=m(e);s.forEach((e,r)=>{let i=n.props[r],a=j1((t-y[r])/O1);e.visible=a<1,e.position.set(i.at[0]*(1-a),i.at[1]+(A1-i.at[1])*a,i.at[2]+(_-k1-i.at[2])*a),e.rotation.set(0,Math.PI+i.turn+a*5,a*2),e.scale.setScalar(i.scale*(1-a*a))})}}}var F1={altitude:400,hero:[1.5,0],cam:[.2,1.75,5],look:[.4,1.3,-10],fov:40,orbit:{angle:.09,rate:.3},rise:.6},I1={disk:{radius:2.4,height:.45,rings:[.95,1.75],ring:.14,segments:128,side:`#0A3FA8`,rim:`#FFD23F`,top:`#CFE6FF`,lines:`#3A8DFF`},rays:{at:[3.6,2.5,-8],radius:32,count:18,speed:.06},rayColors:[`#FFC61A`,`#FFDA4D`],glowColor:`#FFF6D0`,glow:1.5,swing:.16,swingRate:.5},L1={aero:{backdrop:{at:[.4,1.6,-16],size:[48,24]},sky:[`#1C6FD9`,`#5DB6F5`,`#BDE8FF`,`#EAF9FF`],hill:[`#9BE866`,`#46B034`],disk:{side:`#2FA8F0`,rim:`#FFFFFF`,top:`#DDF1FF`,lines:`#3DB8FF`,glowRings:!1},light:{sun:1,hemi:1,key:null,rim:[`#FFFFFF`,1.4]},gloss:.35,beam:null,bubbles:14},mini:{backdrop:{at:[.4,1.6,-16],size:[48,24]},sky:[`#040A22`,`#0E2363`,`#1E3F96`,`#1E3F96`],hill:null,disk:{side:`#0B1430`,rim:`#FF8A1F`,top:`#131E44`,lines:`#FF8A1F`,glowRings:!0},light:{sun:.3,hemi:.3,key:[`#FFFFFF`,2.2],rim:[`#5FD0FF`,3.2]},gloss:.3,beam:{color:`#A8D4FF`,radius:1.9,height:10,alpha:.2,dust:140},bubbles:0}},R1={dusk:{sky:[[0,`#4A5FD0`],[.3,`#8A7FE0`],[.55,`#FF9FB0`],[.7,`#FFC07A`],[.85,`#FFE2A8`],[1,`#FFF3D8`]],stars:90,sun:{at:[6.5,.6,-15],radius:2.4,glow:18,color:`#FFF4C8`,haze:`rgba(255,196,120,0.95)`},heroX:-.05,island:{x:1.45,z:-.2,width:3.2,top:.3,seed:3},pedestal:{sink:.16,profile:[[0,0],[1,0],[1.06,.05],[1.06,.15],[1,.2],[.84,.23],[.8,.3],[.78,.44],[.82,.5],[.9,.53],[.95,.56],[.96,.6],[.94,.63],[.88,.65],[0,.65]],body:`#FFF3EA`,top:`#FFE2C2`,gold:`#FFC24A`,belts:[[1.07,.1,.045],[.965,.58,.04]]},sea:[[-7,-1.2,-12,9],[-1,-1.5,-14,10],[5.5,-1.3,-13,9],[11,-1.1,-15,10],[-4.5,-1.4,-7,5],[8,-1.6,-8,6],[2,-2.2,-6,7]],cloud:{color:`#FFE9DE`,glow:`#FF9C7A`,power:.32},modem:{at:[-2.6,.2,-8],scale:.5,turn:.45,cloud:3},light:{color:`#FFB878`,power:1.6,at:[6,3,-6]}}};function z1(e,t,n=`x`){let r=new V().setFromObject(e).getSize(new S);e.scale.multiplyScalar(t/(n===`x`?r.x:r.y));let i=new V().setFromObject(e);e.position.y-=i.min.y;let a=new bt;return a.add(e),a}function B1(e,t){let n=document.createElement(`canvas`);n.width=n.height=128;let r=n.getContext(`2d`),i=r.createRadialGradient(64,64,0,64,64,64);i.addColorStop(0,e),i.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=i,r.fillRect(0,0,128,128);let a=new mt(new ce({map:new je(n),transparent:!0,depthWrite:!1,blending:2,fog:!1}));return a.scale.setScalar(t),a}function V1(e,t,n,r,i,a){let o=Lt(`cloud_${e%5}`,Ym(e,!0));a&&(o.material=a);let s=z1(o,i),c=new V().setFromObject(s).max.y;return s.position.set(t,n-c,r),s}function H1(e,t,n,r){let i=new bt;i.visible=!1,e.add(i);let a=[],o=R1.dusk,s=document.createElement(`canvas`);s.width=1024,s.height=512;let c=s.getContext(`2d`),l=c.createLinearGradient(0,0,0,512);for(let[e,t]of o.sky)l.addColorStop(e,t);c.fillStyle=l,c.fillRect(0,0,1024,512);let u=7,d=()=>((u=u*16807%0x7fffffff)-1)/0x7ffffffe;for(let e=0;e<o.stars;e++){c.fillStyle=`rgba(255,255,255,${.4+d()*.6})`;let e=.8+d()*1.4;c.beginPath(),c.arc(d()*1024,d()*200,e,0,Math.PI*2),c.fill()}let f=new je(s);f.colorSpace=Le,f.wrapS=Je;let m=new B(new tt(o.sun.radius,64),new it({color:o.sun.color,fog:!1}));m.position.set(...o.sun.at);let h=B1(o.sun.haze,o.sun.glow);h.position.set(o.sun.at[0],o.sun.at[1],o.sun.at[2]+.1),i.add(h,m);let g=new et({vertexColors:!0,color:o.cloud.color,emissive:o.cloud.glow,emissiveIntensity:o.cloud.power,fog:!1});o.sea.forEach(([e,t,n,r],a)=>i.add(V1(a,e,t,n,r,g)));let _=o.island;i.add(V1(_.seed,_.x,_.top,_.z,_.width,g));let v=o.pedestal,y=new bt;y.add(new B(new de(v.profile.map(([e,t])=>new F(e,t)),128),n(v.body)));let b=v.profile[v.profile.length-1][1],x=v.profile[v.profile.length-2][0],S=new B(new tt(x,96),n(v.top));S.rotation.x=-Math.PI/2,S.position.y=b+.002,y.add(S);for(let[e,t,r]of v.belts){let i=new B(new p(e,r,16,128),n(v.gold));i.rotation.x=Math.PI/2,i.position.y=t,y.add(i)}y.position.set(r.x+o.heroX,_.top-v.sink,r.z),i.add(y);let C=y.position.y+b,w=Rh();w.root.scale.setScalar(o.modem.scale),w.root.rotation.y=o.modem.turn,w.root.position.set(...o.modem.at),i.add(w.root,V1(2,o.modem.at[0],o.modem.at[1]+.1,o.modem.at[2],o.modem.cloud,g)),a.push(e=>Uh(w,e,`online`));let T=new Ge(o.light.color,o.light.power);T.position.set(...o.light.at),T.target.position.set(_.x,C+1,_.z),i.add(T,T.target);let E=t.material.map;return{show(e){i.visible=e;let n=t.material;n.map=e?f:E,n.needsUpdate=!0},heroLift:()=>C,heroShift:()=>o.heroX,frame:e=>{i.visible&&a.forEach(t=>t(e))}}}function U1(e){return()=>(e=e*16807%0x7fffffff,(e-1)/0x7ffffffe)}function W1(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new je(r);return i.colorSpace=Le,i.anisotropy=4,i}var G1=3;function K1(e,t){let n=new xe(e*G1,t*G1),r=n.attributes.uv;for(let e=0;e<r.count;e++)r.setXY(e,(r.getX(e)-.5)*G1+.5,(r.getY(e)-.5)*G1+.5);return n}function q1(e){return e.wrapS=Je,e.wrapT=Ye,e}function J1(e){return t=>{let{width:n,height:r}=t.canvas,i=t.createLinearGradient(0,0,0,r);e.sky.forEach((e,t)=>i.addColorStop([0,.42,.68,.8][t],e)),t.fillStyle=i,t.fillRect(0,0,n,r);let a=t.createRadialGradient(n*.62,r*.34,0,n*.62,r*.34,n*.32);a.addColorStop(0,`rgba(255,255,255,0.95)`),a.addColorStop(.25,`rgba(255,255,255,0.45)`),a.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=a,t.fillRect(0,0,n,r),t.globalCompositeOperation=`screen`;let o=[[.78,.2,150,`rgba(255,255,255,0.32)`],[.86,.3,110,`rgba(150,255,215,0.3)`],[.7,.12,90,`rgba(130,215,255,0.38)`],[.92,.4,70,`rgba(255,255,255,0.22)`]],s=(e,i)=>{t.beginPath(),t.moveTo(-n*.1,r*e),t.bezierCurveTo(n*.3,r*(e+.08),n*.55,r*(i+.35),n*1.1,r*i)};t.filter=`blur(22px)`;for(let[e,n,r,i]of o)s(e,n),t.lineWidth=r,t.strokeStyle=i,t.stroke();t.filter=`none`;for(let[e,n]of o)s(e-.02,n-.01),t.lineWidth=3,t.strokeStyle=`rgba(255,255,255,0.55)`,t.stroke();if(t.globalCompositeOperation=`source-over`,e.hill){let i=r*.74;t.beginPath(),t.moveTo(0,i+r*.04),t.quadraticCurveTo(n*.45,i-r*.06,n,i+r*.02),t.lineTo(n,r),t.lineTo(0,r),t.closePath();let a=t.createLinearGradient(0,i-r*.04,0,r);a.addColorStop(0,e.hill[0]),a.addColorStop(.5,e.hill[1]),t.fillStyle=a,t.fill(),t.filter=`blur(6px)`,t.lineWidth=8,t.strokeStyle=`rgba(255,255,255,0.55)`,t.stroke(),t.filter=`none`}let c=U1(7);for(let e=0;e<26;e++)Y1(t,n*c(),r*(.12+c()*.6),6+c()*26)}}function Y1(e,t,n,r){let i=e.createRadialGradient(t,n,r*.55,t,n,r);i.addColorStop(0,`rgba(255,255,255,0.04)`),i.addColorStop(.85,`rgba(255,255,255,0.32)`),i.addColorStop(1,`rgba(255,255,255,0.7)`),e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill(),e.fillStyle=`rgba(255,255,255,0.85)`,e.beginPath(),e.ellipse(t-r*.38,n-r*.42,r*.26,r*.14,-.7,0,Math.PI*2),e.fill()}function X1(e){return t=>{let{width:n,height:r}=t.canvas,[i,a,o]=e.sky;t.fillStyle=i,t.fillRect(0,0,n,r);let s=t.createRadialGradient(n*.58,r*.45,0,n*.58,r*.45,n*.5);s.addColorStop(0,o),s.addColorStop(.4,a),s.addColorStop(1,i),t.fillStyle=s,t.fillRect(0,0,n,r);let c=t.createLinearGradient(0,0,n,0);c.addColorStop(0,`rgba(140,190,255,0)`),c.addColorStop(.58,`rgba(140,190,255,0.35)`),c.addColorStop(1,`rgba(140,190,255,0)`),t.fillStyle=c,t.fillRect(0,r*.7,n,2);let l=t.createRadialGradient(n/2,r/2,r*.3,n/2,r/2,n*.6);l.addColorStop(0,`rgba(0,0,0,0)`),l.addColorStop(1,`rgba(0,0,0,0.55)`),t.fillStyle=l,t.fillRect(0,0,n,r);let u=t.getImageData(0,0,n,r),d=U1(11);for(let e=0;e<u.data.length;e+=4){let t=(d()-.5)*6;u.data[e]+=t,u.data[e+1]+=t,u.data[e+2]+=t}t.putImageData(u,0,0)}}function Z1(e){return W1(512,256,t=>{t.fillStyle=`#000`,t.fillRect(0,0,512,256),t.filter=`blur(6px)`,t.fillStyle=e===`mini`?`rgba(255,255,255,0.7)`:`#fff`,t.fillRect(0,26,512,30),t.fillStyle=e===`mini`?`#5FD0FF`:`rgba(255,255,255,0.85)`,t.fillRect(300,70,34,120),t.fillStyle=`rgba(255,255,255,0.5)`,t.fillRect(110,80,22,100)})}function Q1(e,t){return new ot({vertexColors:!0,specular:`#777777`,shininess:80,envMap:e,combine:2,reflectivity:t})}function $1(e,t){let{radius:n,height:r,rings:i,ring:a}=I1.disk,{side:o,rim:s,top:c,lines:l,glowRings:u}=e.disk,d=new bt,f=new G().add(It(n,n+.12,r*.62,128),o,{at:[0,r*.31,0]}).add(It(n-.02,n+.02,r*.22,128),s,{at:[0,r*.73,0]}).add(It(n-.08,n-.02,r*.16,128),c,{at:[0,r*.92,0]}),p=e=>new Me(e-a/4,e+a/4,128).rotateX(-Math.PI/2).translate(0,r+.004,0);if(!u)for(let e of i)f.add(p(e),l);if(d.add(f.build(t,1)),u){let e=new it({color:l});for(let t of i)d.add(new B(p(t),e))}return d}function e0(e){let t=new ye(e.radius,e.height,64,1,!0);t.translate(0,e.height/2,0);let n=new vt({uniforms:{color:{value:new ze(e.color)},alpha:{value:e.alpha}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz);
        vY = uv.y;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,fragmentShader:`
      uniform vec3 color; uniform float alpha;
      varying vec3 vN; varying vec3 vV; varying float vY;
      void main() {
        float face = pow(abs(dot(normalize(vN), normalize(vV))), 1.6);
        float k = face * mix(0.3, 1.0, vY) * smoothstep(0.0, 0.18, vY) * smoothstep(1.0, 0.8, vY);
        gl_FragColor = vec4(color * k * alpha, 1.0);
      }`,transparent:!0,depthWrite:!1,blending:2,side:2});return new B(t,n)}function t0(e){return W1(64,64,t=>{let n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,e),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64)})}function n0(e,t,n,r,i){let a=L1[e],o=new bt;n.add(o);let s=e===`aero`?J1(a):X1(a),c=new B(K1(...a.backdrop.size),new it({map:q1(W1(2048,1024,s)),fog:!1,depthWrite:!1}));c.position.set(...a.backdrop.at),c.renderOrder=-1,o.add(c);let l=Z1(e);l.mapping=303;let u=Q1(l,a.gloss),d=e=>{let t=u.clone();return t.vertexColors=!1,t.color.set(e),t},{side:f,rim:p,top:m,lines:h,glowRings:g}=a.disk,_=Ct({base:d(f),rim:d(p),top:d(m),ring:g?new it({color:h}):d(h)})??$1(a,u);_.position.copy(r),o.add(_);let v=H1(o,c,d,r),y=!1,b=new nt;b.position.set(r.x,i+1,r.z),o.add(b);let x=[],S=(e,t)=>{if(!e)return;let n=new Ge(e[0],e[1]);n.position.set(r.x+t[0],i+t[1],r.z+t[2]),n.target=b,o.add(n),x.push(n)};S(a.light.key,[1.5,6,5]),S(a.light.rim,[-2.5,4,-5]);let C=null,w=[];if(a.beam){let e=e0(a.beam);e.position.set(r.x,i,r.z),o.add(e);let t=[],n=U1(3);for(let e=0;e<a.beam.dust;e++){let e=n()*Math.PI*2,o=Math.sqrt(n())*a.beam.radius*.8;t.push(r.x+Math.cos(e)*o,i+n()*4.5,r.z+Math.sin(e)*o),w.push(.04+n()*.08)}let s=new Ke;s.setAttribute(`position`,new ne(t,3)),C=new yt(s,new De({map:t0(`rgba(220,240,255,1)`),size:.05,transparent:!0,opacity:.8,depthWrite:!1,blending:2})),o.add(C)}let T=[];if(a.bubbles){let e=W1(128,128,e=>Y1(e,64,64,60)),t=U1(5);for(let n=0;n<a.bubbles;n++){let n=new mt(new ce({map:e,transparent:!0,depthWrite:!1,fog:!1})),r=.25+t()*.6;n.scale.setScalar(r),n.position.set(-4+t()*12,t()*6,-3-t()*7),n.userData={x:n.position.x,speed:.15+t()*.25,phase:t()*6},o.add(n),T.push(n)}}let ee=new Map;return jt(),{show(e){o.visible=e;for(let n of t.children)if(n instanceof E&&!x.includes(n)){if(e){ee.has(n)||ee.set(n,n.intensity);let e=n instanceof ue?a.light.hemi:a.light.sun;n.intensity=ee.get(n)*e}else ee.has(n)&&(n.intensity=ee.get(n))}for(let t of Nt)t.envMap=e?l:null,t.combine=2,t.reflectivity=a.gloss,t.needsUpdate=!0},stage(e){y=e===`win`,_.visible=!y,v.show(y)},heroLift:()=>y?v.heroLift():null,heroShift:()=>y?v.heroShift():0,still:()=>y,frame(e){if(v.frame(e),C){let t=C.geometry.getAttribute(`position`);for(let n=0;n<t.count;n++){let r=i+(e*w[n]+n*.37)%4.5;t.setY(n,r)}t.needsUpdate=!0}for(let t of T){let{x:n,speed:r,phase:i}=t.userData;t.position.y=(e*r+i)%7-.5,t.position.x=n+Math.sin(e*.6+i)*.3}}}}var r0=Math.PI*2;function i0(){let{radius:e,count:t}=I1.rays,n=I1.rayColors.map(e=>new ze(e)),r=[],i=[];for(let a=0;a<t;a++){let o=a/t*r0,s=(a+1)/t*r0;r.push(0,0,0,Math.cos(o)*e,Math.sin(o)*e,0),r.push(Math.cos(s)*e,Math.sin(s)*e,0);let c=n[a%n.length];for(let e=0;e<3;e++)i.push(c.r,c.g,c.b)}let a=new Ke;return a.setAttribute(`position`,new ne(r,3)),a.setAttribute(`color`,new ne(i,3)),new B(a,new it({vertexColors:!0,fog:!1}))}function a0(){let{radius:e,height:t,rings:n,ring:r,segments:i}=I1.disk,{side:a,rim:o,top:s,lines:c}=I1.disk,l=new G().add(It(e,e+.16,t*.62,i),a,{at:[0,t*.31,0]}).add(It(e-.02,e,t*.22,i),o,{at:[0,t*.73,0]}).add(It(e-.08,e-.02,t*.16,i),s,{at:[0,t*.92,0]});for(let e of n)l.add(new Me(e-r/2,e+r/2,i),c,{at:[0,t+.004,0],rot:[-Math.PI/2,0,0]});return l.build(Dt(),.75)}function o0(e){let[t,n]=F1.hero,r=I1.disk.height,i=F1.altitude,a=new bt;a.position.y=i;let o=i0();o.position.set(...I1.rays.at);let s=new B(new tt(I1.glow,48),new it({color:I1.glowColor,fog:!1}));s.position.copy(o.position).z+=.05;let c=a0();c.position.set(t,0,n),a.add(o,s,c);let l=Ua===`vitrina`?null:n0(Ua,e,a,new S(t,0,n),r);o.visible=s.visible=c.visible=!l,a.visible=!1,e.add(a);let u=Qu(F1.rise),d=new S(t,i+1,n),f=new S,p=new S(...F1.look).setY(F1.look[1]+i);return{show(e){a.visible=e,l?.show(e)},stage(e){l?.stage(e)},frame(e,a,s){let c=a.root;c.position.set(t,0,n),u.pose(a,s),c.rotation.y+=Math.PI,c.position.x=2*t-c.position.x+(l?.heroShift()??0),c.position.y+=i+(l?.heroLift()??r),c.rotation.y+=Math.sin(s*I1.swingRate)*I1.swing,l?.still()&&(c.rotation.y=Math.PI),o.rotation.z=s*I1.rays.speed,l?.frame(s);let{rate:m}=F1.orbit,h=l?.still()?0:F1.orbit.angle;return f.set(...F1.cam).setY(F1.cam[1]+i).sub(d).applyAxisAngle(nt.DEFAULT_UP,Math.sin(s*m)*h).add(d),e.position.copy(f),e.lookAt(p),F1.fov}}}var s0=[`Space`,`Enter`,`Escape`],c0=3,l0=1.3,u0=1/60;function d0(e,t){let n={mode:`off`,time:0,prev:0,clock:0,sway:0,hold:0,holding:!1,hintUntil:0,back:!1,plays:0,skips:0},r=H_(J),i=null,a=o0(e.scene),o=Q_(document.body,()=>f()),s={x:0,y:0,z:0,lookX:0,lookY:0,lookZ:0,fov:40},c=e=>Math.sin(e*.45)*.5,l=()=>n.mode===`ask`||n.mode===`desk`;function u(e,t,o){if(n.mode===`desk`)return a.frame(e,t,n.clock+o*u0);let u=Iu(r),d=l()?-1:n.prev+(n.time-n.prev)*o;i?.frame(r,d,t,u),Vu(r,Math.max(0,d),s);let f=l()?1:Math.exp(-4*d),p=l()?c(n.clock):n.sway*f;if(e.position.set(s.x+p,s.y,s.z),e.lookAt(s.lookX,s.lookY,s.lookZ),n.mode===`play`&&r.comic)Na().frame(d);else if(n.mode===`play`&&r.video){let{video:e}=r,t=Math.min(d/e.open,(u-d)/e.close),n=e.stalls?.find(e=>d>=e.at&&d<e.at+e.len),i=n?(d-n.at)/n.len:e.buffer>0?d/e.buffer:1;if(c1().frame(d,u,t,i,!!n),e.clip){let t=d-e.buffer,n=t>=0&&t<e.clip.len;c1().clip(e.clip.src,n?t:null,J.story.pace);let r=e.crt;if(r){let n=t-e.clip.len,i=n<-r.off?0:n<0?1+n/r.off:+(n<r.dark+r.on),a=n<r.dark||n>=r.dark+r.on?0:(n-r.dark)/r.on;c1().crt(i,a)}}}let{index:m,k:h}=Lu(r,Math.max(0,d)),g=m===r.shots.length-1?zu(h):0,_=1+(Math.max(1,l0/e.aspect)-1)*(1-g);return 2*Math.atan(Math.tan(s.fov*Math.PI/360)*_)*180/Math.PI}function d(a){n.mode=`off`,n.holding=!1,n.hold=0,a&&(n.skips++,Y(`choose`)),o.ask(!1),o.play(!1),o.comic(!1),o.skip(0,!1),c1().hide(),n.back&&r.comic||Na().hide(),i?.show(!1),e.direct(null),e.run.menu=!1,t.done(a)}function f(){l()&&(Br(),i?.calm(),n.mode=`play`,n.time=n.prev=0,n.sway=c(n.clock),n.hold=0,n.holding=!1,n.hintUntil=n.clock+c0,n.plays++,n.back=t.back?.()??!1,o.ask(!1),o.play(!0),o.comic(!!r.comic),r.comic?Na().show(r.comic,p(),m(),h):r.video&&c1().name(r.video.file))}let p=()=>t.hero().ext.slice(1),m=()=>`${t.hero().name}${t.hero().ext}`;function h(e){let n=r.lines[e],i=t.hero();if(n.who===`hero`){let e=i.intro?.[n.heroLine??0]??i.says??``;return{name:i.name,color:i.accent,text:e}}return n.who===`cleaner`?{name:`Чистильщик`,color:Z.danger,text:n.text}:{name:``,color:``,text:n.text}}function g(){let n=t.heroes();i??=P1(e.scene,n),i.cast(n.indexOf(t.hero())),i.show(!0),r=H_(J),r.video?.clip&&c1().preload(r.video.clip.src),r.comic&&Na().preload(r.comic,p()),e.run.menu=!0,e.direct(u)}function _(e){n.mode!==`play`&&n.mode!==`ask`&&(n.mode===`desk`&&(a.show(!1),ho(!1)),(n.mode===`off`||n.mode===`desk`)&&(g(),n.mode=`ask`),e?(n.mode=`ask`,o.ask(!0)):f())}function v(t,r=`menu`){t&&a.stage(r),t&&n.mode===`off`?(n.mode=`desk`,a.show(!0),ho(!0),e.run.menu=!0,e.direct(u)):!t&&n.mode===`desk`&&(n.mode=`off`,a.show(!1),ho(!1),e.direct(null))}let y=e=>e>=n.prev&&e<n.time;function b(a){if(n.clock+=a,n.mode!==`play`)return;n.prev=n.time,n.time+=a*J.story.pace;let s=Iu(r),c=n.back&&r.comic?r.comic.end:s;for(let e of r.sounds)y(e.at)&&Y(e.name,e.pitch);for(let e of r.lines)y(e.at)&&e.who!==`narrator`&&Y(e.who===`cleaner`?`grumble`:`chirp`);let l=i?.eatTimes(r)??[],u=`0 байт`;l.forEach((t,r)=>{let i=R_.props[r];n.time>=t&&(u=i.freed),y(t)&&(Y(`gulp`),e.burst({x:i.at[0],y:.9,z:i.at[2],count:18,color:Z.white,speed:5,up:.9,life:.5,size:.16}))});let f=t.hero(),p=r.comic?void 0:Ru(r,n.time);p?p.who===`hero`?o.line(f.name,f.accent,f.intro?.[p.heroLine??0]??f.says??``):p.who===`cleaner`?o.line(`Чистильщик`,Z.danger,p.text):o.line(``,``,p.text):o.line(``,``,``);let m=``;for(let e of B_)n.time>=e.at&&(m=e.text);o.status(m.replace(`{file}`,`${f.name}${f.ext}`),`Освобождено: ${u}`,n.time/s),n.hold=n.holding?n.hold+a:0,o.skip(n.hold/J.story.skipHold,n.clock<n.hintUntil),n.hold>=J.story.skipHold?d(!0):n.time>=c&&d(!1)}window.addEventListener(`keydown`,e=>{e.repeat||n.mode===`off`||n.mode===`desk`||(n.mode===`ask`?(e.code===`Space`||e.code===`Enter`)&&f():(n.hintUntil=n.clock+c0,s0.includes(e.code)&&(n.holding=!0)))}),window.addEventListener(`keyup`,e=>{s0.includes(e.code)&&(n.holding=!1)}),window.addEventListener(`pointerdown`,()=>{n.mode===`play`&&(n.hintUntil=n.clock+c0,n.holding=!0)});for(let e of[`pointerup`,`pointercancel`,`blur`])window.addEventListener(e,()=>{n.holding=!1});return{open:_,desk:v,tick:b,on:()=>n.mode===`ask`||n.mode===`play`,metrics(){let e=n.mode===`play`?r.shots[Lu(r,n.time).index].id:``;return{mode:n.mode,time:Number(n.time.toFixed(2)),shot:e,line:Ru(r,n.time)?.who??``,plays:n.plays,skips:n.skips}}}}function f0(e,t,n=``){let r=document.createElement(e);return r.className=t,r.innerHTML=n,r}var p0=`<span class="win-dots"><i></i><i></i><i></i></span>`;function m0(e){let t=f0(`div`,`cut scene`,`<div class="cut-bar top"></div><div class="cut-bar bottom"></div><div class="win cut-sys"><div class="win-title"><span class="scene-title"></span>${p0}</div><div class="win-body"><span class="cut-status"></span><span class="cut-progress"><i></i></span><span class="cut-freed"></span></div></div><div class="scene-roll" hidden><div></div></div><div class="cut-sub" hidden><b></b><span></span></div><div class="cut-skip"><span>Удерживайте <span class="keycap wide">Пробел</span> — пропустить</span><i></i></div>`);e.append(t);let n=t.querySelector(`.scene-title`),r=t.querySelector(`.cut-sys`),i=t.querySelector(`.cut-status`),a=t.querySelector(`.cut-progress i`),o=t.querySelector(`.cut-freed`),s=t.querySelector(`.cut-sub`),c=s.querySelector(`b`),l=s.querySelector(`span`),u=t.querySelector(`.cut-skip`),d=u.querySelector(`i`),f=t.querySelector(`.scene-roll`),p=f.querySelector(`div`),m={line:``,status:``,note:``,share:-1,skip:-1,roll:-1};return{show(e,r=!1,i=``){t.classList.toggle(`on`,e),e&&t.classList.toggle(`free`,r),i&&(n.textContent=i),e||(s.hidden=!0,f.hidden=!0,m.line=``,m.roll=-1)},sys(e){r.classList.toggle(`off`,!e)},comic(e){t.classList.toggle(`comic-on`,e)},line(e,t,n){n!==m.line&&(m.line=n,s.hidden=n===``,s.classList.toggle(`narrator`,e===``),c.textContent=e,s.style.setProperty(`--who`,t),l.textContent=n)},status(e,t,n){e!==m.status&&(i.textContent=m.status=e),t!==m.note&&(o.textContent=m.note=t);let r=Math.round(n*20);r!==m.share&&(m.share=r,a.style.width=`${r*5}%`)},skip(e,t){u.classList.toggle(`on`,t||e>0);let n=Math.round(e*100);n!==m.skip&&(m.skip=n,d.style.width=`${n}%`)},roll(e,t=0){if(!e){f.hidden=!0,m.roll=-1;return}if(f.hidden){f.hidden=!1,p.replaceChildren();for(let[t,n]of e){let e=f0(`p`,``),r=f0(`b`,``);r.textContent=t,e.append(r);for(let t of n){let n=f0(`span`,``);n.textContent=t,e.append(n)}p.append(e)}}let n=Math.round(t*1e3);if(n===m.roll)return;m.roll=n;let r=f.clientHeight+p.offsetHeight;p.style.transform=`translateY(${f.clientHeight-r*n/1e3}px)`}}}var h0=e=>Math.min(1,Math.max(0,e)),g0=(e,t)=>Math.atan2(-e,-t),_0=5.2*Math.PI,v0=.4,y0=.4,b0=2.7;function x0([e,t]){let n=G_.modemScale,r=new S((Ih.width/2-.75)*n,1.79*n,-.4*n),i=new S(e-Math.sign(e)*.7,-Yd-1+Nm(0),t+G_.modemAt),a=r.clone().add(new S(0,3,-.6)),o=r.clone().lerp(i,.7);o.y-=1.2;let s=new ht(r,a,o,i);return new G().add(new j(s,48,.15,8),Z.blue).build(void 0,1)}function S0(e,t){let n=an.find(e=>e.id===`docs`).from,r=an.find(e=>e.id===`net`).from,i=0,a=U_.stands.map(t=>{let n=new bt;n.add(Fh());let r=[-.75,.75].map(e=>{let t=wu(U_.oldFiles[i++%U_.oldFiles.length]);return t.root.position.set(e,Ph,0),t.root.scale.setScalar(.92),n.add(t.root),t});return n.visible=!1,e.add(n),{spot:t,group:n,files:r}});function o(e,t){let n=new bt,r=new G().add(wt(.2,t),Z.deepBlue,{at:[0,t/2,0]}).add(q(.9,.18,.9,.08),Z.deepBlue,{at:[0,.09,0]}).build();return e.root.position.y=t,n.add(r,e.root),n}let s=Rh();s.root.scale.setScalar(1.5);let c=o(s,1.3);c.visible=!1,e.add(c);let l=Rh(),u=new bt;l.root.scale.setScalar(G_.modemScale);let d=K_;u.add(l.root,x0(d.pylons[d.pylons.length-1])),u.visible=!1,e.add(u);let f=new bt;f.visible=!1,e.add(f);let p=Lt(`globe`,bh());p.position.set(d.globe[0],d.globe[1],d.globe[2]),p.scale.setScalar(d.globe[3]),p.castShadow=!1;let m=Lt(`netPylon`,Pm(12));for(let[e,t]of d.pylons){let n=m.clone();n.position.set(e,-Yd-1,t),f.add(n)}d.clouds.forEach(([e,t,n,r],i)=>{let a=Ym(i+5);a.position.set(e,t,n),a.scale.setScalar(r),f.add(a)});let h=g1(d.bunting.half,d.bunting.height,d.bunting.sag,d.bunting.flags);h.position.set(0,-Yd,d.bunting.z),f.add(p,h);let g=d.balloons.map(([e,t],n)=>{let r=_1(n%2==0?[Z.byte,Z.cyan,Z.grassLight]:[Z.blue,Z.white,Z.byte]);return r.position.set(e,1.6,t),f.add(r),r}),_={floppy:()=>Lt(`floppy`,Fm()),folder:()=>Lt(`folder`,Om()),cursor:()=>Lt(`cursor`,Im()),sign:()=>Lt(`windowSign`,Lm())},v=d.icons.map(([e,t,n,r,i])=>{let a=_[e]();return a.position.set(t,n,r),a.scale.setScalar(i),a.castShadow=!1,f.add(a),{icon:a,y:n}}),y=Np();y.root.visible=!1,e.add(y.root);let b=null,x=``,S=!1,C={phase:0,lean:0,y:0,air:0,rise:0,roll:0,stagger:0,time:0,squash:0};return{frame(e,i,o,d){a.forEach(({spot:r,group:a,files:s},c)=>{let l=n+r.d-e;if(a.visible=l<t&&l>-12,!a.visible)return;let u=-Math.sign(r.x)*.45;a.position.set(r.x,-Yd,-l),a.rotation.y=u;let d=zu((70-l)/25);s.forEach((e,t)=>{let n=c*2+t,a=Math.max(0,Math.sin(o*6.2+n*1.7))*.24*d;Nu(e,.5+.5*Math.sin(o*3+n),(.72+.28*Math.sin(o*11+n*2))*d),e.root.position.y=Ph+a,e.root.rotation.y=g0(i-r.x,l)-u})});let m=r+U_.modem.d-e;c.visible=m<t&&m>-12,c.visible&&(c.position.set(U_.modem.x,-Yd,-m),c.rotation.y=-Math.sign(U_.modem.x)*.5,Uh(s,o,m>36?`dial`:m>8?`check`:`online`));let h=d===null?t:d+G_.modemAt-e;u.visible=h<t&&h>-24,u.visible&&(u.position.set(0,0,-h),S||Uh(l,o,`dial`)),f.visible=u.visible,f.visible&&(f.position.z=G_.modemAt-h,g.forEach((e,t)=>{e.rotation.z=Math.sin(o*1.3+t*2)*.1,e.rotation.x=Math.sin(o*.9+t)*.08}),v.forEach(({icon:e,y:t},n)=>{e.position.y=t+Math.sin(o*.8+n*1.9)*.5,e.rotation.set(.15*Math.sin(o*.6+n),Math.PI+o*.25+n,0)}),p.rotation.y=o*.08)},stage(t,n){S=t,y.root.visible=!1,b&&(b.root.visible=!1),t&&n&&(b&&x===n.ext+n.accent||(b&&e.remove(b.root),b=wu(n),x=n.ext+n.accent,b.root.visible=!1,e.add(b.root)))},ending(e,t,n){let{cues:r}=e,i=G_,a=zu((t-r.cleaner)/i.cleanerTime);n.root.visible=!0,n.root.scale.setScalar(1);let o=0;if(t<r.stop){let e=h0(t/r.stop);n.root.position.z=i.stop*(1-(1-e)**2),C.phase=ru+_0*(t-t*t/(2*r.stop)),C.time=t,C.y=0,Fu(n,C),n.root.rotation.y=0}else{if(n.root.position.z=i.stop,t<r.turn){let e=(t-r.stop)/y0;Nu(n,.5+.5*Math.sin(t*3),e<1?Math.sin(Math.PI*e):0,h0(1-(e-1)*2.5)*+(e>=1)),o=e<1?v0*4*e*(1-e):0,n.root.rotation.y=0}else if(t<r.done){let e=zu((t-r.turn)/.35);Nu(n,.5+.5*Math.sin(t*9),0,.22*e),n.root.rotation.y=b0*e+Math.sin(t*38)*.03*a}else{let e=t-r.done;Nu(n,0,.8+.2*Math.sin(t*9)),o=Math.abs(Math.sin(e*4.2))*.3*Math.exp(-e*.12),n.root.rotation.y=b0*(1-zu(e/.3))}n.root.position.y=o}let s=h0((t-r.cleaner)/i.cleanerTime);if(y.root.visible=t>=r.cleaner,Pp(y,t,t<r.done?a:h0(1-(t-r.done)/.8),h0(3*(1-s)**2)),y.root.position.x=0,y.root.position.z=i.cleanerFrom+(i.cleanerTo-i.cleanerFrom)*(1-(1-s)**3),b){let e=t-r.fly,n=q_(e);b.root.visible=e>=0&&n<120,Nu(b,0,1),b.root.position.set(0,n,-i.modemAt+.4),b.root.rotation.y=Math.PI+e*3.4,b.root.scale.setScalar(.3+1.1*zu(e/.5))}Uh(l,t,t<r.stop?`dial`:t<r.done?`check`:`online`)},release(e){e.root.position.z=0,e.root.position.y=0,e.root.rotation.y=0}}}var C0=[`Space`,`Enter`,`Escape`],w0=3,T0=1.3,E0=.22,D0=.1,O0=6;function k0(e,t){let n=S0(e.scene,214),r=m0(document.body),i={scene:null,time:0,prev:0,plays:0},a={on:!1,part:`scene`,time:0,prev:0,from:0,until:0,credits:0,clock:0,hold:0,holding:!1,hintUntil:0,burst:0,plays:0,skips:0,done:null},o=Y_(),s=null,c={x:0,y:0,z:0,lookX:0,lookY:0,lookZ:0,fov:40};function l(e,n){let i=t.hero();e?e.who===`hero`?r.line(i.name,i.accent,n):e.who===`cleaner`?r.line(`Чистильщик`,Z.danger,e.text):e.who===`extra`?r.line(e.name??``,e.color??Z.blue,e.text):r.line(``,``,e.text):r.line(``,``,``)}function u(e,t,n,r){let i=e=>e>=n&&e<r;for(let t of e)i(t.at)&&Y(t.name,t.pitch);for(let e of t)i(e.at)&&e.who!==`narrator`&&Y(e.who===`cleaner`?`grumble`:`chirp`)}function d(e){i.scene&&(e&&t.mark(i.scene.id),i.scene=null,r.show(!1))}function f(e){let n=W_.find(t=>t.zone===e);!n||a.on||t.seen(n.id)||(i.scene=n,i.time=i.prev=0,i.plays++,r.sys(!0),r.roll(null),r.show(!0,!0,n.window))}function p(t){let n=i.scene;if(!n)return;if(e.s.dead||e.run.waiting){d(!1);return}i.prev=i.time,i.time+=t*J.story.pace,u(n.sounds,n.lines,i.prev,i.time),l(n.lines.find(e=>i.time>=e.at&&i.time<e.at+e.len)??null,``);let a=n.status[0];for(let e of n.status)i.time>=e.at&&(a=e);r.status(a.text,``,a.share),i.time>=n.len&&d(!0)}function m(e,t,r){s=t;let i=a.prev+(a.time-a.prev)*r;n.ending(o,i,t),Vu(o,i,c),e.position.set(c.x,c.y,c.z),e.lookAt(c.lookX,c.lookY,c.lookZ),a.part!==`credits`&&Na().frame(i);let{video:l}=o,u=i-a.credits,d=a.until-a.credits;u>=0&&d>0&&c1().frame(u,d,Math.min(u/l.open,(d-u)/l.close));let f=Math.max(1,T0/e.aspect);return 2*Math.atan(Math.tan(c.fov*Math.PI/360)*f)*180/Math.PI}function h(t){a.on=!1,a.holding=!1,a.hold=0,t&&(a.skips++,Y(`choose`)),r.show(!1),r.comic(!1),r.skip(0,!1),c1().hide(),a.part===`scene`&&!t?Na().fade(o.comic.fade*1e3):a.part!==`replay`&&Na().hide(),n.stage(!1),s&&n.release(s),e.direct(null),e.run.menu=!1;let i=a.done;a.done=null,i?.(t)}function g(i,s){if(d(!1),o=Y_(),a.credits=o.cues.credits,a.time=a.prev=a.from=i===`credits`?a.credits:0,a.until=i===`credits`?Iu(o):a.credits,a.part=i,c1().name(o.video.file),a.on=!0,a.hold=0,a.holding=!1,a.hintUntil=a.clock+w0,a.burst=0,a.plays++,a.done=s,n.stage(!0,t.hero()),r.show(!0),r.sys(!1),r.roll(null),i!==`credits`){let e=t.hero();Na().show(o.comic,e.ext.slice(1),`${e.name}${e.ext}`,v)}e.run.menu=!0,e.direct(m)}function _(n){if(a.clock+=n,!a.on)return;a.prev=a.time,a.time+=n*J.story.pace;let{cues:i}=o,s=t.hero();u(o.sounds,o.lines,a.prev,a.time);let c=a.time>=a.credits;r.comic(!c),l(c?Ru(o,a.time):null,s.ending??s.says??``);let d=a.credits+o.video.open;r.roll(a.time>=d?md():null,(a.time-d)/(Iu(o)-d-1));let f=G_;a.time>=i.copy&&a.time<i.done&&a.time>=a.burst&&(a.burst=a.time+E0,e.burst({x:0,y:1.1,z:f.stop-.6,count:4,color:Z.byte,speed:3.4,up:1.4,life:.6,size:.13}));let p=a.time-i.fly;if(p>=0&&p<O0&&a.time>=a.burst&&(a.burst=a.time+D0,e.burst({x:0,y:q_(p)+.4,z:-f.modemAt+.4,count:3,color:p%.2<.1?Z.byte:Z.white,speed:1.6,up:.2,life:.9,size:.16})),a.prev<i.done&&a.time>=i.done)for(let[t,n]of[[Z.byte,-1.6],[s.accent,0],[Z.white,1.6]])e.burst({x:n,y:3,z:-f.modemAt+.4,count:24,color:t,speed:5,up:1.3,life:1.1,size:.17});a.hold=a.holding?a.hold+n:0,r.skip(a.hold/J.story.skipHold,a.clock<a.hintUntil),a.hold>=J.story.skipHold?h(!0):a.time>=a.until&&h(!1)}window.addEventListener(`keydown`,e=>{!e.repeat&&a.on&&(a.hintUntil=a.clock+w0,C0.includes(e.code)&&(a.holding=!0))}),window.addEventListener(`keyup`,e=>{C0.includes(e.code)&&(a.holding=!1)}),window.addEventListener(`pointerdown`,()=>{a.on&&(a.hintUntil=a.clock+w0,a.holding=!0)});for(let e of[`pointerup`,`pointercancel`,`blur`])window.addEventListener(e,()=>{a.holding=!1});function v(e){let n=o.lines[e],r=t.hero();return n.who===`hero`?{name:r.name,color:r.accent,text:r.ending??r.says??``}:n.who===`cleaner`?{name:`Чистильщик`,color:Z.danger,text:n.text}:{name:``,color:``,text:n.text}}let y=(e,t)=>e.shots[Lu(e,t).index].id;return{enter:f,ending:g,on:()=>a.on,talking:()=>i.scene!==null,tick(e){p(e),_(e)},frame(r,i){n.frame(r,i,e.run.clock,t.finish())},metrics(){return{zone:i.scene?.id??``,zoneTime:Number(i.time.toFixed(2)),zonePlays:i.plays,ending:a.on,time:Number(a.time.toFixed(2)),shot:a.on?y(o,a.time):``,plays:a.plays,skips:a.skips}}}}var A0={id:`M07`,title:`Зал M07 — байты и магазин`,label:`Магазин`},j0=new Intl.NumberFormat(`ru-RU`);[...new Set([...Mi.start.lines.flatMap(e=>e.on??[]),...Mi.hit.lines.flatMap(e=>e.from??[])])].sort((e,t)=>e-t);var M0=e=>String(Math.round(e*10)/10).replace(`.`,`,`),N0=`Браузер не даёт хранить данные: прогресс пропадёт, когда вкладка закроется.`,P0=500,F0=60,I0=Qn,L0=-1;function R0(e,t,n,r=A0){let i=r.game===!0,a=ki(),o=i&&!n.has(`seed`),s=()=>Math.floor(Math.random()*0xffffffff)>>>0,c=o&&a.runs>0?s():t,l=I_(t,n,r.id,()=>c,!0,i?()=>ce()-F0:void 0),u=r.startup?`startup.`:r.heroes?`heroes.`:r.story?`story.`:`economy.`,d=e=>e.startsWith(u)?0:e.startsWith(`bonus.`)?1:2,f={stored:!0,dirty:!1,banked:0,bestWas:a.best,beaten:!1,zone:1,bought:0,replay:!1,firstRun:!1,wins:0,stageAt:null,tryHero:Zn.includes(n.get(`hero`)??``)?n.get(`hero`):null,offered:!1,booted:0,chaosAt:null,chaosRng:pr(t^805381),chaosThrown:0,revived:0,reviveOpen:!1,botDead:0,undo:null,reviveSpent:0},p=()=>a.hero,m=null,h=null;function g(){f.dirty&&(f.dirty=!1,f.stored=Ai(a))}let _=()=>{f.dirty=!0,g()};document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?g():f.stored&&Object.assign(a,ki())});let v=()=>!!(P?.open||N.open||m?.on()||h?.on()||h?.talking()||j?.s.dead),y=()=>f.booted?[[`Автозагрузка`,`разгон ${j0.format(f.booted)} м`]]:[],b=()=>{let e=le();return e?[[`Сложность`,Pi[e].name]]:[]};function x(e,t){let n=Math.floor(e.s.distance);return[[`Дистанция`,a.best>n?`${j0.format(n)} м · рекорд ${j0.format(a.best)} м`:`${j0.format(n)} м`],[`Байты за забег`,`+${j0.format(e.run.bytes)}`],...y(),[`Забег №`,j0.format(t)]]}function S(e){e.run.bytes<=f.banked||(a.bytes+=e.run.bytes-f.banked,f.banked=e.run.bytes,f.dirty=!0)}let C=e=>`${Ii(e).name}${Ii(e).ext}`,w=()=>f.stored?``:N0;function T(e,t,n,r=!1,o=!0,s=!0){let c=sr(a),l=c?{name:C(c),price:nr(c,J)}:null;return Md({cheer:e,rows:t,from:a.bytes-n,bytes:a.bytes,goal:l,hot:o&&s&&cr(a,J)?`Хватает на ${l&&a.bytes>=l.price?l.name:`обновление`}${i?` — загляните в магазин`:` · магазин: M`}`:``,warning:w(),bare:r,aim:o},()=>Y(`tally`))}let E=document.createElement(`span`);E.className=`revive`;let ee=document.createElement(`span`);ee.className=`pill offer revive-pill`;let D=document.createElement(`span`),O=document.createElement(`span`);O.className=`keycap`,O.textContent=`E`,ee.append(O,D);let te=document.createElement(`span`);te.className=`revive-note`,E.append(ee,te),ee.addEventListener(`click`,()=>{j&&re(j)});function k(){let e=fr(f.revived,J);return D.textContent=`Восстановить · ${Sd(e)}`,f.reviveOpen=a.bytes>=e,ne(),te.textContent=f.reviveOpen?f.revived>0?`Уже восстанавливали: ${f.revived}. Каждый раз — вдвое дороже`:`Файл вернётся на тот же метр, Чистильщик — назад`:`Не хватает ${Sd(e-a.bytes)}`,te.textContent}function ne(){E.classList.toggle(`on`,f.reviveOpen),ee.classList.toggle(`offer`,f.reviveOpen)}function re(e){if(!e.s.dead||!f.reviveOpen||e.run.menu)return;let t=fr(f.revived,J);a.bytes<t?Y(`deny`):(a.bytes-=t,f.undo&&Object.assign(a,f.undo),f.undo=null,f.revived++,f.reviveOpen=!1,f.reviveSpent+=t,ne(),_(),e.revive())}function A(){let{upgradeLevels:e}=J.economy,t=Zn.map(e=>{let t=Ii(e),n=a.heroes.includes(e)?null:nr(e,J);return{id:e,name:C(e),text:t.trait?`${t.about??``} · «${t.trait.name}»`:t.about??``,color:t.accent,price:n,enough:n!==null&&a.bytes>=n,state:a.hero===e?`Выбран`:`Выбрать`,chosen:a.hero===e}}),n=Ut.map(t=>{let n=Ni[t],r=a.levels[t],i=ir(a,{type:`upgrade`,kind:t},J),o=cn(a.hero,J).bonusTime,s=M0(Kt(t,J,r)*o);return{id:t,name:n.name,text:i===null?`версия ${r+1}.0 · действует ${s} с`:`версия ${r+1}.0 → ${r+2}.0 · ${s} с → ${M0(Kt(t,J,r+1)*o)} с`,color:n.color,level:r,max:e,price:i,enough:i!==null&&a.bytes>=i,state:`Максимум`,chosen:!1}}),r=a.startup,i=qn(J),o=ir(a,{type:`startup`},J),s=j0.format(Yn(r,J)),c=j0.format(Yn(r+1,J));return n.push({id:`startup`,name:`Автозагрузка`,text:o===null?`разгон ${s} м со старта`:r===0?`не установлена → разгон ${c} м`:`разгон ${s} м → ${c} м`,color:Z.deepBlue,level:r,max:i,price:o,enough:o!==null&&a.bytes>=o,state:`Максимум`,chosen:!1}),{bytes:a.bytes,heroes:t,upgrades:n,warning:w()}}let j=null;function ie(e,t){let n=j;if(!n)return`none`;let r=`none`;if(e===`heroes`){let e=t;if(a.heroes.includes(e))a.hero!==e&&or(a,e)&&(r=`chosen`);else{let t=ar(a,{type:`hero`,id:e},J);r=t===`ok`?`bought`:t===`poor`?`poor`:`none`}(r===`bought`||r===`chosen`)&&(f.tryHero=null,n.setHero(Ii(a.hero)),ln(n.s,a.hero,J))}else{let e=ar(a,t===`startup`?{type:`startup`}:{type:`upgrade`,kind:t},J);r=e===`ok`?`bought`:e===`poor`?`poor`:`none`,r===`bought`&&(n.s.levels={...a.levels})}return r===`bought`?(f.bought++,Y(`buy`)):Y(r===`chosen`?`choose`:`deny`),(r===`bought`||r===`chosen`)&&_(),N.render(A()),r}function M(){let e=j;e&&N.open&&(N.hide(),e.showcase(!1),e.run.menu=!1,Y(`choose`),i&&pe(Ae))}function ae(e){m?.on()||h?.on()||we||be||(N.open?M():!e.s.dead&&!e.run.waiting?e.banner(`Магазин открыт на старте и после забега`):(e.s.dead&&e.hold(),e.run.menu=!0,e.showcase(!0),N.show(A()),Y(`choose`)))}let N=Pd(document.body,{act:ie,move:()=>Y(`choose`),close:M},i?`Esc — в меню`:void 0),P=i?eo(document.body,{move:()=>Y(`choose`),act:()=>Y(`choose`),touch:Br}):null,oe=()=>Number(n.get(`finish`))||J.story.finish,se=()=>i&&(n.has(`endless`)||a.mode===`endless`&&$n(a)),ce=()=>se()&&f.stageAt===null?1/0:oe(),le=()=>i&&!se()?a.difficulty:null;function ue(){let e=le(),t=e?Un(e,J):1;return J.run.accelBy!==t&&(J.run.accelBy=t,!0)}let F={intro:`Вступление`,ending:`Финал`},de=P?pd(P,()=>{ji(),f.dirty=!1,location.reload()},hd(P),()=>[{text:F.intro,act:()=>Te(()=>{ke(!1),m?.desk(!1),f.replay=!0,m?.open(!1)})},...a.seen.includes(I0)?[{text:F.ending,act:()=>Te(()=>{ke(!1),j&&Re(j,`replay`,()=>De(F.ending))})}]:[]]):null,fe=i||r.from!==void 0?an.slice(1).map(e=>({at:()=>e.from,obj:Kd(e.name,`новая зона`)})):[];i&&fe.push({at:ce,obj:Kd(`Модем`,`финиш`)}),fe.length&&fe.push({at:()=>12,obj:Kd(`Копирование…`,`файл → Сеть`)});function pe(e=0){let t=j;t&&P&&(Se(),t.run.paused=!1,Di(!1),t.hold(),t.showcase(!1),t.run.menu=!0,m?.desk(!0),P.show(je,e))}function me(){$n(a)?P?.push(ye):se()?Ee():ge()}function he(e){let t=a.mode!==e;a.mode=e,_(),(ue()||t)&&j?.hold(),Ee()}function ge(){P?.push(_e,Hn.indexOf(a.difficulty))}function _e(){return{title:`Сложность`,side:!0,head:`Насколько жёстко?`,sub:`Скорость растёт весь забег, предел у всех один — разный только разгон. «Не влезай» — ещё и пакости Чистильщика.`,rows:[...Hn.map(e=>({text:Pi[e].name,value:Pi[e].hint,act:()=>{a.difficulty=e,he(`story`)}})),{text:`Назад`,act:()=>P?.pop()}]}}function ve(e){let{s:t,run:n}=e;f.chaosAt??=n.clock+Wn(f.chaosRng(),J),n.clock<f.chaosAt||v()||t.bootTo>0||t.omens.length>0||fn.some(e=>t.hex[e]>0)||!Gn(t,l.course.obstacles,J)||(gn(t,fn[Math.floor(f.chaosRng()*fn.length)],L0,J),e.say(`prank`),f.chaosThrown++,f.chaosAt=n.clock+Wn(f.chaosRng(),J))}function ye(){return{title:`Режим забега`,side:!0,head:`Куда бежим?`,sub:`Сюжет — до модема. Бесконечный — без финиша: сколько продержитесь.`,rows:[{text:`Сюжет`,value:`до модема · ${j0.format(oe())} м`,act:ge},{text:`Бесконечный`,value:a.best>0?`рекорд ${j0.format(a.best)} м`:`на рекорд`,act:()=>he(`endless`)},{text:`Назад`,act:()=>P?.pop()}]}}let be=null;function xe(e){be?.stop(),be={stop:Fa(J.story.countStep,()=>{be=null,e()}).cancel,go:e}}function Se(){let e=be?.go??null;return be?.stop(),be=null,e}function Ce(e){e.run.menu=!0,xe(()=>{e.run.menu=!1,e.start()})}let we=!1;function Te(e,t,n=1){P&&!we&&(we=!0,P.close(),ca(e,()=>{we=!1,t?.()},n))}function Ee(){let e=j;if(!e||!P||we)return;e.showcase(!1);let t=i&&m!==null&&!a.intro;Te(()=>{m?.desk(!1),t&&(f.firstRun=!0,m?.open(!1))},()=>{t||Ce(e)})}function De(e){j&&(j.run.menu=!0),Te(()=>{Na().hide(),pe(),P&&de&&(ke(!0),P.push(de,Math.max(0,de().rows.findIndex(t=>t.text===e))))},void 0,-1)}function Oe(){let e=j;e&&P&&(P.close(),m?.desk(!0),ae(e))}function ke(e){od.show(e),mo(od.layers()),P?.setSide(e||od.covers())}let Ae=1;function je(){return ke(!1),{title:`Меню`,logo:!0,side:!0,rows:[{text:`Играть`,main:!0,act:me},{text:`Магазин`,act:Oe},{text:`Настройки`,act:()=>{de&&(ke(!0),P?.push(de))}}],tiles:[{icon:`byte`,value:Cd(a.bytes),label:`в кошельке`},{icon:`flag`,value:wd(a.best),label:`рекорд`}],foot:w()}}function Me(){let e=j;e&&P&&(P.close(),xe(()=>{e.run.paused=!1,Di(!1)}))}function Ne(){let e=j;if(e&&P&&!P.open&&!we){if(be&&e.run.waiting){let t=Se();window.addEventListener(`focus`,()=>{e.run.waiting&&!P.open&&!be&&xe(t)},{once:!0})}else Se()===null&&e.run.paused||e.s.dead||e.run.waiting||e.run.menu||(e.run.paused=!0,I(e,Me,()=>{e.restart(),Me()}))}}function Pe(e){let t=Se();if(!t||!P)return;let n=()=>{P.close(),xe(()=>{Di(!1),t()})};I(e,n,n)}function I(e,t,n){if(!P)return;Di(!0),Y(`pause`);let r=T(``,x(e,a.runs+1),0,!1,!0,!1);P.show(()=>({title:`Копирование приостановлено`,head:`Пауза`,sub:se()?`Бесконечный забег`:`До модема ${j0.format(Math.max(0,Math.ceil(oe()-e.s.distance)))} м`,body:r,rows:[{text:`Продолжить`,main:!0,key:`Esc`,act:t},{text:`Заново`,key:`R`,code:`KeyR`,act:n},{text:`Настройки`,act:()=>de&&P.push(de)},{text:`В меню`,act:pe}],back:t}))}function Fe(e,t,n){if(!P)return;e.run.menu=!0;let r=()=>{e.run.menu=!1,P.close()};P.show(()=>({title:`Корзина`,head:`Файл удалён`,sub:n,body:t,rows:[{text:D.textContent??``,main:!0,key:`E`,code:`KeyE`,off:!f.reviveOpen,act:()=>{r(),re(e)}},{text:`Заново`,key:`R`,code:`KeyR`,act:()=>{r(),e.restart()}},{text:`Настройки`,act:()=>de&&P.push(de)},{text:`В меню`,key:`Esc`,act:pe}],back:pe}))}function Ie(e){!P||P.open||N.open||m?.on()||h?.on()||we||(be&&e.run.waiting?Pe(e):e.s.dead||e.run.waiting?(Y(`choose`),pe()):Ne())}i&&(window.addEventListener(`blur`,Ne),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&Ne()}));function Le(e){if(!P)return;let t=Math.floor(oe()),n=e.run.bytes;S(e);let r=lr(a,e.run.from===0?t:0);a.last=t,a.lastRecord=r,_(),f.wins++;let i={d:t,bytes:n,record:r,opened:!$n(a)},o=Ci();h&&!a.seen.includes(I0)?Re(e,`scene`,t=>ze(e,i,t)):ze(e,i,!o)}function Re(e,t,n){h&&(m?.desk(!1),P?.close(),f.stageAt=oe(),e.hold(),e.showcase(!1),h.ending(t,e=>{f.stageAt=null,t!==`credits`&&!a.seen.includes(I0)&&(a.seen.push(I0),_()),n(e)}))}function ze(e,{d:t,bytes:n,record:r,opened:i},o){if(!P)return;o&&Y(`win`);let s=T(r?`Новый рекорд: ${j0.format(t)} м!`:``,[[`Дистанция`,`${j0.format(t)} м`],...b(),[`Байты за забег`,`+${j0.format(n)}`],...y(),[`Забег №`,j0.format(a.runs)]],n,!1,!1);e.hold(),e.showcase(!1),m?.desk(!0,`win`),e.run.menu=!0,P.show(()=>({title:`Копирование завершено`,head:`${C(p())} в сети!`,sub:i?`Файл скопирован наружу — Чистильщику его уже не стереть. Открыт бесконечный забег: без финиша, на рекорд.`:`Файл скопирован наружу — Чистильщику его уже не стереть. Но диск всё ещё полон: бегите снова.`,body:s,side:!0,rows:[{text:`Бесконечный забег`,main:!0,act:()=>he(`endless`)},{text:`Сюжет ещё раз`,act:ge},{text:`Магазин`,act:Oe},{text:`Титры`,act:()=>Re(e,`credits`,()=>pe())},{text:`В меню`,act:pe}],back:pe}))}function Be(){let e=a.startup;return e===0?[[`Автозагрузка`,`не установлена — M, вкладка «Обновления»; 9 даст 500 байт`]]:[[`Автозагрузка`,`разгон ${j0.format(Yn(e,J))} м`],[`Запуск`,`E в первые ${M0(J.startup.window)} с забега`]]}function Ve(){let e=Ii(p()).trait;return e?[[`Герой`,`${C(p())} · «${e.name}»`],[`Умеет`,e.plus],...e.minus?[[`Платит`,e.minus]]:[]]:[]}function He(e){!m||m.on()||h?.on()||(!e.s.dead&&!e.run.waiting?e.banner(`Вступление — на старте и после забега`):(M(),e.s.dead&&e.hold(),m.open(!1)))}function Ue(){let e=[];return a.last>=0&&(a.last<J.story.shortRun&&e.push(`short`),a.last>=J.story.farRun&&e.push(`far`),a.lastRecord&&e.push(`record`)),{run:a.runs+1,tags:e,facts:{last:j0.format(a.last)}}}let L={KeyM:ae};i&&(L.Escape=Ie);let We=[{key:`M`,text:`Магазин`,press:ae}];return i?We.push({key:`Esc`,text:`В меню`,press:Ie}):r.story&&We.push({key:`I`,text:`Вступление`,press:He}),N_(e,t,n,{...l,game:i,startAt:()=>f.stageAt??(n.has(`from`)?Number(n.get(`from`))||0:r.from===void 0?l.startAt?.()??0:r.from),title:r.title,keysHint:`H примерить героя · ${r.story?`I вступление · 8 следующая веха · `:``}M магазин · 3–7 выдать бонус · 9 +${P0} байт · 0 стереть прогресс · ${l.keysHint??``}`,keys:L,pills:We,hero:Ii(p()),ranges:Object.fromEntries(Object.entries(Qt).sort((e,t)=>d(e[0])-d(t[0]))),presetB:r.startup?nn:r.heroes?tn:r.story?rn:en,presetBName:r.startup?`разгон вдвое дальше и быстрее`:r.heroes?`особенности резче`:r.story?`болтливый Чистильщик, быстрая сценка`:`магазин вдвое дешевле`,presetRestarts:!1,setup(e){j=e,ue(),l.setup?.(e);for(let t of fe)t.obj.visible=!1,e.scene.add(t.obj);h=k0(e,{hero:()=>Ii(p()),seen:e=>i&&a.seen.includes(e),mark(e){i&&!a.seen.includes(e)&&(a.seen.push(e),_())},finish:()=>i&&(f.stageAt!==null||!se())?oe():null}),r.story&&(m=d0(e,{hero:()=>Ii(p()),heroes:()=>Zn.map(Ii),done(){a.intro||(a.intro=!0,_()),f.replay&&(f.replay=!1,De(F.intro)),f.firstRun&&(f.firstRun=!1,Ce(e))},back:()=>f.replay}),i?pe():!a.intro&&e.run.waiting&&m.open(!0))},recall:r.story?Ue:void 0,tick(e,t){l.tick?.(e,t),m?.tick(t),h?.tick(t),i&&(Ei(e.run.waiting?be?null:`menu`:`run`),yi({distance:e.s.distance,toFinish:se()?null:oe()-e.s.distance,danger:1-e.s.lead/J.cleaner.show,dead:e.s.dead}))},begin(e){o&&(c=a.runs>0||f.wins>0?s():t),g(),f.banked=0,f.bestWas=a.best,f.beaten=!1,e.s.levels={...a.levels},ln(e.s,p(),J),f.offered=!1,f.booted=0,f.revived=0,f.reviveOpen=!1,f.undo=null,f.chaosAt=null,f.chaosRng=pr(c^805381)},lobby:()=>T(``,i?[...se()?[[`Режим`,`бесконечный`],[`Задача`,`убежать как можно дальше`],[`Рекорд`,a.best>0?`${j0.format(a.best)} м`:`ещё нет`]]:[[`Задача`,`добежать до сети`],[`Финиш`,`модем · ${j0.format(oe())} м`],...b()],...a.runs>0?Ve().slice(0,1):[]]:r.story?[[`Задача`,`добежать до сети`],[`Забег №`,j0.format(a.runs+1)]]:r.startup?Be():r.heroes?Ve():[],0,i&&a.runs===0&&a.bytes===0),zone:e=>i?se()?`${an[on(e.s.distance)-1].name} · ${f.beaten?`новый рекорд!`:a.best>0?`рекорд ${j0.format(a.best)} м`:`без финиша`}`:`${an[on(e.s.distance)-1].name} · до модема ${j0.format(Math.max(0,Math.ceil(oe()-e.s.distance)))} м`:l.zone(e).replace(`зал ${r.id}`,`зал ${r.id} «${r.label}»`),frame(e,t){l.frame?.(e,t);for(let e of fe){let n=e.at()-t;e.obj.visible=n<214&&n>-8,e.obj.position.set(0,-Yd,-n)}h?.frame(t,e.s.x)},quiet:v,step(e){l.step?.(e),S(e);let{s:t}=e;!f.offered&&!t.dead&&(f.offered=!0,Xn(a.startup,t,J));for(let n of t.events)n.type===`startup`&&(f.booted=n.meters,e.banner(`Автозагрузка: разгон ${j0.format(n.meters)} м`));if(i&&!t.dead&&t.distance>=ce()){Le(e);return}le()===`chaos`&&!t.dead&&ve(e);let n=on(t.distance);n>f.zone&&t.distance-an[n-1].from<10&&!t.dead&&(Y(`tier`),an[n-1].id===`net`&&Y(`modem`),e.banner(`Зона ${n}: «${an[n-1].name}»`),h?.enter(an[n-1].id)),f.zone=n,!t.dead&&e.run.from===0&&f.bestWas>0&&!f.beaten&&Math.floor(t.distance)>f.bestWas&&(f.beaten=!0,Y(`tier`),e.banner(`Новый рекорд!`),e.say(`record`))},death(e){let t=Math.floor(e.s.distance);S(e),f.undo={runs:a.runs,best:a.best,last:a.last,lastRecord:a.lastRecord};let n=lr(a,e.run.from===0?t:0);a.last=t,a.lastRecord=n,_();let r=T(n?`Новый рекорд: ${j0.format(t)} м!`:``,x(e,a.runs),e.run.bytes,!1,!0,!P),i=k();if(f.botDead=0,P)return Fe(e,r,i),null;let o=document.createElement(`span`);return o.className=`revive-box`,o.append(r,E),o},dead(e,t){return e.run.bot?(f.botDead+=mr,P?.open&&f.botDead>1.2&&(e.run.menu=!1,P.close()),!1):!f.reviveOpen||e.run.menu?!1:(t.includes(`use`)&&re(e),!0)},hud(e,t){let n=e.s.startup;n>0&&e.s.slot===``&&!e.s.dead?(t.bonus=`Автозагрузка · разгон ${j0.format(n)} м`,t.offer=Math.max(0,e.s.startupLeft/J.startup.window)):t.offer=0,N.open&&N.render(A())},overlay(e){return[...l.overlay?.(e)??[],`кошелёк ${a.bytes} · герой ${C(p())}${e.s.hero?` «${Ii(p()).trait?.name??``}»`:``} · куплено героев ${a.heroes.length} из ${Zn.length} · уровни ${Ut.map(e=>a.levels[e]).join(` `)}`,`рекорд ${a.best} м · забегов ${a.runs} · запись ${f.stored?`есть`:`не удалась`} · магазин ${N.open?`открыт`:`закрыт`}`,`автозагрузка ур. ${a.startup} · предложение ${e.s.startup?`${e.s.startup} м, ${e.s.startupLeft.toFixed(1)} с`:`нет`} · разгон ${e.s.bootTo>0?`до ${Math.round(e.s.bootTo)} м`:`—`} · был ${f.booted||`—`}`,...m?[`вступление ${m.metrics().mode} ${m.metrics().time} с · план ${m.metrics().shot||`—`} · видел ${a.intro?`да`:`нет`} · забег № ${a.runs+1} · память ${Ue().tags?.join(` `)||`—`}`]:[]]},metrics(e){return{...l.metrics(e),...i?{completed:f.wins>0,passed:f.wins>0,wins:f.wins,mode:se()?`endless`:`story`,difficulty:le()??`—`,accelBy:J.run.accelBy,chaos:f.chaosThrown,menu:P?.open??!1,paused:e.run.paused,music:qr.track}:{},wallet:a.bytes,revived:f.revived,reviveSpent:f.reviveSpent,hero:p(),trait:Ii(p()).trait?.name??``,spare:e.s.spare,heroes:a.heroes.join(` `),levels:Ut.map(e=>a.levels[e]).join(` `),best:a.best,runs:a.runs,bought:f.bought,stored:f.stored,shop:N.open,...m?{intro:m.metrics(),introSeen:a.intro,runNumber:a.runs+1}:{},...h?{scenes:h.metrics(),scenesSeen:a.seen.join(` `)}:{}}}})}var z0={id:`GAME`,title:`Файлы в бегах`,label:``,story:!0,game:!0};function B0(e,t,n){return R0(e,t,n,z0)}export{B0 as startGame};