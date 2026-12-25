/*
  Split.js - v1.3.5
  MIT License
  https://github.com/nathancahill/Split.js
*/
!function(e,t){"object"==typeof exports&&"undefined"!=typeof module?module.exports=t():"function"==typeof define&&define.amd?define(t):e.Split=t()}(this,function(){"use strict";var e=window,t=e.document,n="addEventListener",i="removeEventListener",r="getBoundingClientRect",s=function(){return!1},o=e.attachEvent&&!e[n],a=["","-webkit-","-moz-","-o-"].filter(function(e){var n=t.createElement("div");return n.style.cssText="width:"+e+"calc(9px)",!!n.style.length}).shift()+"calc",l=function(e){return"string"==typeof e||e instanceof String?t.querySelector(e):e};return function(u,c){function z(e,t,n){var i=A(y,t,n);Object.keys(i).forEach(function(t){return e.style[t]=i[t]})}function h(e,t){var n=B(y,t);Object.keys(n).forEach(function(t){return e.style[t]=n[t]})}function f(e){var t=E[this.a],n=E[this.b],i=t.size+n.size;t.size=e/this.size*i,n.size=i-e/this.size*i,z(t.element,t.size,this.aGutterSize),z(n.element,n.size,this.bGutterSize)}function m(e){var t;this.dragging&&((t="touches"in e?e.touches[0][b]-this.start:e[b]-this.start)<=E[this.a].minSize+M+this.aGutterSize?t=E[this.a].minSize+this.aGutterSize:t>=this.size-(E[this.b].minSize+M+this.bGutterSize)&&(t=this.size-(E[this.b].minSize+this.bGutterSize)),f.call(this,t),c.onDrag&&c.onDrag())}function g(){var e=E[this.a].element,t=E[this.b].element;this.size=e[r]()[y]+t[r]()[y]+this.aGutterSize+this.bGutterSize,this.start=e[r]()[G]}function d(){var t=this,n=E[t.a].element,r=E[t.b].element;t.dragging&&c.onDragEnd&&c.onDragEnd(),t.dragging=!1,e[i]("mouseup",t.stop),e[i]("touchend",t.stop),e[i]("touchcancel",t.stop),t.parent[i]("mousemove",t.move),t.parent[i]("touchmove",t.move),delete t.stop,delete t.move,n[i]("selectstart",s),n[i]("dragstart",s),r[i]("selectstart",s),r[i]("dragstart",s),n.style.userSelect="",n.style.webkitUserSelect="",n.style.MozUserSelect="",n.style.pointerEvents="",r.style.userSelect="",r.style.webkitUserSelect="",r.style.MozUserSelect="",r.style.pointerEvents="",t.gutter.style.cursor="",t.parent.style.cursor=""}function S(t){var i=this,r=E[i.a].element,o=E[i.b].element;!i.dragging&&c.onDragStart&&c.onDragStart(),t.preventDefault(),i.dragging=!0,i.move=m.bind(i),i.stop=d.bind(i),e[n]("mouseup",i.stop),e[n]("touchend",i.stop),e[n]("touchcancel",i.stop),i.parent[n]("mousemove",i.move),i.parent[n]("touchmove",i.move),r[n]("selectstart",s),r[n]("dragstart",s),o[n]("selectstart",s),o[n]("dragstart",s),r.style.userSelect="none",r.style.webkitUserSelect="none",r.style.MozUserSelect="none",r.style.pointerEvents="none",o.style.userSelect="none",o.style.webkitUserSelect="none",o.style.MozUserSelect="none",o.style.pointerEvents="none",i.gutter.style.cursor=j,i.parent.style.cursor=j,g.call(i)}function v(e){e.forEach(function(t,n){if(n>0){var i=F[n-1],r=E[i.a],s=E[i.b];r.size=e[n-1],s.size=t,z(r.element,r.size,i.aGutterSize),z(s.element,s.size,i.bGutterSize)}})}function p(){F.forEach(function(e){e.parent.removeChild(e.gutter),E[e.a].element.style[y]="",E[e.b].element.style[y]=""})}void 0===c&&(c={});var y,b,G,E,w=l(u[0]).parentNode,D=e.getComputedStyle(w).flexDirection,U=c.sizes||u.map(function(){return 100/u.length}),k=void 0!==c.minSize?c.minSize:100,x=Array.isArray(k)?k:u.map(function(){return k}),L=void 0!==c.gutterSize?c.gutterSize:10,M=void 0!==c.snapOffset?c.snapOffset:30,O=c.direction||"horizontal",j=c.cursor||("horizontal"===O?"ew-resize":"ns-resize"),C=c.gutter||function(e,n){var i=t.createElement("div");return i.className="gutter gutter-"+n,i},A=c.elementStyle||function(e,t,n){var i={};return"string"==typeof t||t instanceof String?i[e]=t:i[e]=o?t+"%":a+"("+t+"% - "+n+"px)",i},B=c.gutterStyle||function(e,t){return n={},n[e]=t+"px",n;var n};"horizontal"===O?(y="width","clientWidth",b="clientX",G="left","paddingLeft"):"vertical"===O&&(y="height","clientHeight",b="clientY",G="top","paddingTop");var F=[];return E=u.map(function(e,t){var i,s={element:l(e),size:U[t],minSize:x[t]};if(t>0&&(i={a:t-1,b:t,dragging:!1,isFirst:1===t,isLast:t===u.length-1,direction:O,parent:w},i.aGutterSize=L,i.bGutterSize=L,i.isFirst&&(i.aGutterSize=L/2),i.isLast&&(i.bGutterSize=L/2),"row-reverse"===D||"column-reverse"===D)){var a=i.a;i.a=i.b,i.b=a}if(!o&&t>0){var c=C(t,O);h(c,L),c[n]("mousedown",S.bind(i)),c[n]("touchstart",S.bind(i)),w.insertBefore(c,s.element),i.gutter=c}0===t||t===u.length-1?z(s.element,s.size,L/2):z(s.element,s.size,L);var f=s.element[r]()[y];return f<s.minSize&&(s.minSize=f),t>0&&F.push(i),s}),o?{setSizes:v,destroy:p}:{setSizes:v,getSizes:function(){return E.map(function(e){return e.size})},collapse:function(e){if(e===F.length){var t=F[e-1];g.call(t),o||f.call(t,t.size-t.bGutterSize)}else{var n=F[e];g.call(n),o||f.call(n,n.aGutterSize)}},destroy:p}}});

///////////////////////////////////////////////

///////////////////////////////////////////////
// Copyright (c) 2013 Pieroxy <pieroxy@pieroxy.net>
// This work is free. You can redistribute it and/or modify it
// under the terms of the WTFPL, Version 2
// For more information see LICENSE.txt or http://www.wtfpl.net/
//
// For more information, the home page:
// http://pieroxy.net/blog/pages/lz-string/testing.html
//
// LZ-based compression algorithm, version 1.4.4
var LZString=function(){var o=String.fromCharCode,i={};var n={decompressFromBase64:function(o){return null==o?"":""==o?null:n._decompress(o.length,32,function(n){return function(o,n){if(!i[o]){i[o]={};for(var t=0;t<o.length;t++)i[o][o.charAt(t)]=t}return i[o][n]}("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",o.charAt(n))})},_decompress:function(i,n,t){var r,e,a,s,p,u,l,f=[],c=4,d=4,h=3,v="",g=[],m={val:t(0),position:n,index:1};for(r=0;r<3;r+=1)f[r]=r;for(a=0,p=Math.pow(2,2),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;switch(a){case 0:for(a=0,p=Math.pow(2,8),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;l=o(a);break;case 1:for(a=0,p=Math.pow(2,16),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;l=o(a);break;case 2:return""}for(f[3]=l,e=l,g.push(l);;){if(m.index>i)return"";for(a=0,p=Math.pow(2,h),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;switch(l=a){case 0:for(a=0,p=Math.pow(2,8),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;f[d++]=o(a),l=d-1,c--;break;case 1:for(a=0,p=Math.pow(2,16),u=1;u!=p;)s=m.val&m.position,m.position>>=1,0==m.position&&(m.position=n,m.val=t(m.index++)),a|=(s>0?1:0)*u,u<<=1;f[d++]=o(a),l=d-1,c--;break;case 2:return g.join("")}if(0==c&&(c=Math.pow(2,h),h++),f[l])v=f[l];else{if(l!==d)return null;v=e+e.charAt(0)}g.push(v),f[d++]=e+v.charAt(0),e=v,0==--c&&(c=Math.pow(2,h),h++)}}};return n}();"function"==typeof define&&define.amd?define(function(){return LZString}):"undefined"!=typeof module&&null!=module?module.exports=LZString:"undefined"!=typeof angular&&null!=angular&&angular.module("LZString",[]).factory("LZString",function(){return LZString});
///////////////////////////////////////////////

///////////////////////////////////////////////
/*!
 * PEP v0.4.3 | https://github.com/jquery/PEP
 * Copyright jQuery Foundation and other contributors | http://jquery.org/license
 */
!function(a,b){"object"==typeof exports&&"undefined"!=typeof module?module.exports=b():"function"==typeof define&&define.amd?define(b):a.PointerEventsPolyfill=b()}(this,function(){"use strict";function a(a,b){b=b||Object.create(null);var c=document.createEvent("Event");c.initEvent(a,b.bubbles||!1,b.cancelable||!1);
for(var d,e=2;e<m.length;e++)d=m[e],c[d]=b[d]||n[e];c.buttons=b.buttons||0;
var f=0;return f=b.pressure&&c.buttons?b.pressure:c.buttons?.5:0,c.x=c.clientX,c.y=c.clientY,c.pointerId=b.pointerId||0,c.width=b.width||0,c.height=b.height||0,c.pressure=f,c.tiltX=b.tiltX||0,c.tiltY=b.tiltY||0,c.twist=b.twist||0,c.tangentialPressure=b.tangentialPressure||0,c.pointerType=b.pointerType||"",c.hwTimestamp=b.hwTimestamp||0,c.isPrimary=b.isPrimary||!1,c}function b(){this.array=[],this.size=0}function c(a,b,c,d){this.addCallback=a.bind(d),this.removeCallback=b.bind(d),this.changedCallback=c.bind(d),A&&(this.observer=new A(this.mutationWatcher.bind(this)))}function d(a){return"body /shadow-deep/ "+e(a)}function e(a){return'[touch-action="'+a+'"]'}function f(a){return"{ -ms-touch-action: "+a+"; touch-action: "+a+"; }"}function g(){if(F){D.forEach(function(a){String(a)===a?(E+=e(a)+f(a)+"\n",G&&(E+=d(a)+f(a)+"\n")):(E+=a.selectors.map(e)+f(a.rule)+"\n",G&&(E+=a.selectors.map(d)+f(a.rule)+"\n"))});var a=document.createElement("style");a.textContent=E,document.head.appendChild(a)}}function h(){if(!window.PointerEvent){if(window.PointerEvent=a,window.navigator.msPointerEnabled){var b=window.navigator.msMaxTouchPoints;Object.defineProperty(window.navigator,"maxTouchPoints",{value:b,enumerable:!0}),u.registerSource("ms",_)}else Object.defineProperty(window.navigator,"maxTouchPoints",{value:0,enumerable:!0}),u.registerSource("mouse",N),void 0!==window.ontouchstart&&u.registerSource("touch",V);u.register(document)}}function i(a){if(!u.pointermap.has(a)){var b=new Error("InvalidPointerId");throw b.name="InvalidPointerId",b}}function j(a){for(var b=a.parentNode;b&&b!==a.ownerDocument;)b=b.parentNode;if(!b){var c=new Error("InvalidStateError");throw c.name="InvalidStateError",c}}function k(a){var b=u.pointermap.get(a);return 0!==b.buttons}function l(){window.Element&&!Element.prototype.setPointerCapture&&Object.defineProperties(Element.prototype,{setPointerCapture:{value:W},releasePointerCapture:{value:X},hasPointerCapture:{value:Y}})}
var m=["bubbles","cancelable","view","detail","screenX","screenY","clientX","clientY","ctrlKey","altKey","shiftKey","metaKey","button","relatedTarget","pageX","pageY"],n=[!1,!1,null,null,0,0,0,0,!1,!1,!1,!1,0,null,0,0],o=window.Map&&window.Map.prototype.forEach,p=o?Map:b;b.prototype={set:function(a,b){return void 0===b?this["delete"](a):(this.has(a)||this.size++,void(this.array[a]=b))},has:function(a){return void 0!==this.array[a]},"delete":function(a){this.has(a)&&(delete this.array[a],this.size--)},get:function(a){return this.array[a]},clear:function(){this.array.length=0,this.size=0},forEach:function(a,b){return this.array.forEach(function(c,d){a.call(b,c,d,this)},this)}};var q=["bubbles","cancelable","view","detail","screenX","screenY","clientX","clientY","ctrlKey","altKey","shiftKey","metaKey","button","relatedTarget","buttons","pointerId","width","height","pressure","tiltX","tiltY","pointerType","hwTimestamp","isPrimary","type","target","currentTarget","which","pageX","pageY","timeStamp"],r=[!1,!1,null,null,0,0,0,0,!1,!1,!1,!1,0,null,0,0,0,0,0,0,0,"",0,!1,"",null,null,0,0,0,0],s={pointerover:1,pointerout:1,pointerenter:1,pointerleave:1},t="undefined"!=typeof SVGElementInstance,u={pointermap:new p,eventMap:Object.create(null),captureInfo:Object.create(null),eventSources:Object.create(null),eventSourceList:[],registerSource:function(a,b){var c=b,d=c.events;d&&(d.forEach(function(a){c[a]&&(this.eventMap[a]=c[a].bind(c))},this),this.eventSources[a]=c,this.eventSourceList.push(c))},register:function(a){for(var b,c=this.eventSourceList.length,d=0;d<c&&(b=this.eventSourceList[d]);d++)
b.register.call(b,a)},unregister:function(a){for(var b,c=this.eventSourceList.length,d=0;d<c&&(b=this.eventSourceList[d]);d++)
b.unregister.call(b,a)},contains:function(a,b){try{return a.contains(b)}catch(c){return!1}},down:function(a){a.bubbles=!0,this.fireEvent("pointerdown",a)},move:function(a){a.bubbles=!0,this.fireEvent("pointermove",a)},up:function(a){a.bubbles=!0,this.fireEvent("pointerup",a)},enter:function(a){a.bubbles=!1,this.fireEvent("pointerenter",a)},leave:function(a){a.bubbles=!1,this.fireEvent("pointerleave",a)},over:function(a){a.bubbles=!0,this.fireEvent("pointerover",a)},out:function(a){a.bubbles=!0,this.fireEvent("pointerout",a)},cancel:function(a){a.bubbles=!0,this.fireEvent("pointercancel",a)},leaveOut:function(a){this.out(a),this.propagate(a,this.leave,!1)},enterOver:function(a){this.over(a),this.propagate(a,this.enter,!0)},eventHandler:function(a){if(!a._handledByPE){var b=a.type,c=this.eventMap&&this.eventMap[b];c&&c(a),a._handledByPE=!0}},listen:function(a,b){b.forEach(function(b){this.addEvent(a,b)},this)},unlisten:function(a,b){b.forEach(function(b){this.removeEvent(a,b)},this)},addEvent:function(a,b){a.addEventListener(b,this.boundHandler)},removeEvent:function(a,b){a.removeEventListener(b,this.boundHandler)},makeEvent:function(b,c){this.captureInfo[c.pointerId]&&(c.relatedTarget=null);var d=new a(b,c);return c.preventDefault&&(d.preventDefault=c.preventDefault),d._target=d._target||c.target,d},fireEvent:function(a,b){var c=this.makeEvent(a,b);return this.dispatchEvent(c)},cloneEvent:function(a){for(var b,c=Object.create(null),d=0;d<q.length;d++)b=q[d],c[b]=a[b]||r[d],!t||"target"!==b&&"relatedTarget"!==b||c[b]instanceof SVGElementInstance&&(c[b]=c[b].correspondingUseElement);return a.preventDefault&&(c.preventDefault=function(){a.preventDefault()}),c},getTarget:function(a){var b=this.captureInfo[a.pointerId];return b?a._target!==b&&a.type in s?void 0:b:a._target},propagate:function(a,b,c){for(var d=a.target,e=[];d!==document&&!d.contains(a.relatedTarget);) if(e.push(d),d=d.parentNode,!d)return;c&&e.reverse(),e.forEach(function(c){a.target=c,b.call(this,a)},this)},setCapture:function(b,c,d){this.captureInfo[b]&&this.releaseCapture(b,d),this.captureInfo[b]=c,this.implicitRelease=this.releaseCapture.bind(this,b,d),document.addEventListener("pointerup",this.implicitRelease),document.addEventListener("pointercancel",this.implicitRelease);var e=new a("gotpointercapture");e.pointerId=b,e._target=c,d||this.asyncDispatchEvent(e)},releaseCapture:function(b,c){var d=this.captureInfo[b];if(d){this.captureInfo[b]=void 0,document.removeEventListener("pointerup",this.implicitRelease),document.removeEventListener("pointercancel",this.implicitRelease);var e=new a("lostpointercapture");e.pointerId=b,e._target=d,c||this.asyncDispatchEvent(e)}},dispatchEvent:/*scope.external.dispatchEvent || */function(a){var b=this.getTarget(a);if(b)return b.dispatchEvent(a)},asyncDispatchEvent:function(a){requestAnimationFrame(this.dispatchEvent.bind(this,a))}};u.boundHandler=u.eventHandler.bind(u);var v={shadow:function(a){if(a)return a.shadowRoot||a.webkitShadowRoot},canTarget:function(a){return a&&Boolean(a.elementFromPoint)},targetingShadow:function(a){var b=this.shadow(a);if(this.canTarget(b))return b},olderShadow:function(a){var b=a.olderShadowRoot;if(!b){var c=a.querySelector("shadow");c&&(b=c.olderShadowRoot)}return b},allShadows:function(a){for(var b=[],c=this.shadow(a);c;)b.push(c),c=this.olderShadow(c);return b},searchRoot:function(a,b,c){if(a){var d,e,f=a.elementFromPoint(b,c);for(e=this.targetingShadow(f);e;){if(d=e.elementFromPoint(b,c)){var g=this.targetingShadow(d);return this.searchRoot(g,b,c)||d} e=this.olderShadow(e)} return f}},owner:function(a){
for(var b=a;b.parentNode;)b=b.parentNode;
return b.nodeType!==Node.DOCUMENT_NODE&&b.nodeType!==Node.DOCUMENT_FRAGMENT_NODE&&(b=document),b},findTarget:function(a){var b=a.clientX,c=a.clientY,d=this.owner(a.target);
return d.elementFromPoint(b,c)||(d=document),this.searchRoot(d,b,c)}},w=Array.prototype.forEach.call.bind(Array.prototype.forEach),x=Array.prototype.map.call.bind(Array.prototype.map),y=Array.prototype.slice.call.bind(Array.prototype.slice),z=Array.prototype.filter.call.bind(Array.prototype.filter),A=window.MutationObserver||window.WebKitMutationObserver,B="[touch-action]",C={subtree:!0,childList:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["touch-action"]};c.prototype={watchSubtree:function(a){
//
this.observer&&v.canTarget(a)&&this.observer.observe(a,C)},enableOnSubtree:function(a){this.watchSubtree(a),a===document&&"complete"!==document.readyState?this.installOnLoad():this.installNewSubtree(a)},installNewSubtree:function(a){w(this.findElements(a),this.addElement,this)},findElements:function(a){return a.querySelectorAll?a.querySelectorAll(B):[]},removeElement:function(a){this.removeCallback(a)},addElement:function(a){this.addCallback(a)},elementChanged:function(a,b){this.changedCallback(a,b)},concatLists:function(a,b){return a.concat(y(b))},
installOnLoad:function(){document.addEventListener("readystatechange",function(){"complete"===document.readyState&&this.installNewSubtree(document)}.bind(this))},isElement:function(a){return a.nodeType===Node.ELEMENT_NODE},flattenMutationTree:function(a){
var b=x(a,this.findElements,this);
return b.push(z(a,this.isElement)),b.reduce(this.concatLists,[])},mutationWatcher:function(a){a.forEach(this.mutationHandler,this)},mutationHandler:function(a){if("childList"===a.type){var b=this.flattenMutationTree(a.addedNodes);b.forEach(this.addElement,this);var c=this.flattenMutationTree(a.removedNodes);c.forEach(this.removeElement,this)}else"attributes"===a.type&&this.elementChanged(a.target,a.oldValue)}};var D=["none","auto","pan-x","pan-y",{rule:"pan-x pan-y",selectors:["pan-x pan-y","pan-y pan-x"]}],E="",F=window.PointerEvent||window.MSPointerEvent,G=!window.ShadowDOMPolyfill&&document.head.createShadowRoot,H=u.pointermap,I=25,J=[1,4,2,8,16],K=!1;try{K=1===new MouseEvent("test",{buttons:1}).buttons}catch(L){}
var M,N={POINTER_ID:1,POINTER_TYPE:"mouse",events:["mousedown","mousemove","mouseup","mouseover","mouseout"],register:function(a){u.listen(a,this.events)},unregister:function(a){u.unlisten(a,this.events)},lastTouches:[],
isEventSimulatedFromTouch:function(a){for(var b,c=this.lastTouches,d=a.clientX,e=a.clientY,f=0,g=c.length;f<g&&(b=c[f]);f++){
var h=Math.abs(d-b.x),i=Math.abs(e-b.y);if(h<=I&&i<=I)return!0}},prepareEvent:function(a){var b=u.cloneEvent(a),c=b.preventDefault;return b.preventDefault=function(){a.preventDefault(),c()},b.pointerId=this.POINTER_ID,b.isPrimary=!0,b.pointerType=this.POINTER_TYPE,b},prepareButtonsForMove:function(a,b){var c=H.get(this.POINTER_ID);
0!==b.which&&c?a.buttons=c.buttons:a.buttons=0,b.buttons=a.buttons},mousedown:function(a){if(!this.isEventSimulatedFromTouch(a)){var b=H.get(this.POINTER_ID),c=this.prepareEvent(a);K||(c.buttons=J[c.button],b&&(c.buttons|=b.buttons),a.buttons=c.buttons),H.set(this.POINTER_ID,a),b&&0!==b.buttons?u.move(c):u.down(c)}},mousemove:function(a){if(!this.isEventSimulatedFromTouch(a)){var b=this.prepareEvent(a);K||this.prepareButtonsForMove(b,a),b.button=-1,H.set(this.POINTER_ID,a),u.move(b)}},mouseup:function(a){if(!this.isEventSimulatedFromTouch(a)){var b=H.get(this.POINTER_ID),c=this.prepareEvent(a);if(!K){var d=J[c.button];
c.buttons=b?b.buttons&~d:0,a.buttons=c.buttons}H.set(this.POINTER_ID,a),
c.buttons&=~J[c.button],0===c.buttons?u.up(c):u.move(c)}},mouseover:function(a){if(!this.isEventSimulatedFromTouch(a)){var b=this.prepareEvent(a);K||this.prepareButtonsForMove(b,a),b.button=-1,H.set(this.POINTER_ID,a),u.enterOver(b)}},mouseout:function(a){if(!this.isEventSimulatedFromTouch(a)){var b=this.prepareEvent(a);K||this.prepareButtonsForMove(b,a),b.button=-1,u.leaveOut(b)}},cancel:function(a){var b=this.prepareEvent(a);u.cancel(b),this.deactivateMouse()},deactivateMouse:function(){H["delete"](this.POINTER_ID)}},O=u.captureInfo,P=v.findTarget.bind(v),Q=v.allShadows.bind(v),R=u.pointermap,S=2500,T=200,U="touch-action",V={events:["touchstart","touchmove","touchend","touchcancel"],register:function(a){M.enableOnSubtree(a)},unregister:function(){},elementAdded:function(a){var b=a.getAttribute(U),c=this.touchActionToScrollType(b);c&&(a._scrollType=c,u.listen(a,this.events),
Q(a).forEach(function(a){a._scrollType=c,u.listen(a,this.events)},this))},elementRemoved:function(a){a._scrollType=void 0,u.unlisten(a,this.events),
Q(a).forEach(function(a){a._scrollType=void 0,u.unlisten(a,this.events)},this)},elementChanged:function(a,b){var c=a.getAttribute(U),d=this.touchActionToScrollType(c),e=this.touchActionToScrollType(b);
d&&e?(a._scrollType=d,Q(a).forEach(function(a){a._scrollType=d},this)):e?this.elementRemoved(a):d&&this.elementAdded(a)},scrollTypes:{EMITTER:"none",XSCROLLER:"pan-x",YSCROLLER:"pan-y",SCROLLER:/^(?:pan-x pan-y)|(?:pan-y pan-x)|auto$/},touchActionToScrollType:function(a){var b=a,c=this.scrollTypes;return"none"===b?"none":b===c.XSCROLLER?"X":b===c.YSCROLLER?"Y":c.SCROLLER.exec(b)?"XY":void 0},POINTER_TYPE:"touch",firstTouch:null,isPrimaryTouch:function(a){return this.firstTouch===a.identifier},setPrimaryTouch:function(a){
(0===R.size||1===R.size&&R.has(1))&&(this.firstTouch=a.identifier,this.firstXY={X:a.clientX,Y:a.clientY},this.scrolling=!1,this.cancelResetClickCount())},removePrimaryPointer:function(a){a.isPrimary&&(this.firstTouch=null,this.firstXY=null,this.resetClickCount())},clickCount:0,resetId:null,resetClickCount:function(){var a=function(){this.clickCount=0,this.resetId=null}.bind(this);this.resetId=setTimeout(a,T)},cancelResetClickCount:function(){this.resetId&&clearTimeout(this.resetId)},typeToButtons:function(a){var b=0;return"touchstart"!==a&&"touchmove"!==a||(b=1),b},touchToPointer:function(a){var b=this.currentTouchEvent,c=u.cloneEvent(a),d=c.pointerId=a.identifier+2;c.target=O[d]||P(c),c.bubbles=!0,c.cancelable=!0,c.detail=this.clickCount,c.button=0,c.buttons=this.typeToButtons(b.type),c.width=2*(a.radiusX||a.webkitRadiusX||0),c.height=2*(a.radiusY||a.webkitRadiusY||0),c.pressure=a.force||a.webkitForce||.5,c.isPrimary=this.isPrimaryTouch(a),c.pointerType=this.POINTER_TYPE,
c.altKey=b.altKey,c.ctrlKey=b.ctrlKey,c.metaKey=b.metaKey,c.shiftKey=b.shiftKey;
var e=this;return c.preventDefault=function(){e.scrolling=!1,e.firstXY=null,b.preventDefault()},c},processTouches:function(a,b){var c=a.changedTouches;this.currentTouchEvent=a;for(var d,e=0;e<c.length;e++)d=c[e],b.call(this,this.touchToPointer(d))},
shouldScroll:function(a){if(this.firstXY){var b,c=a.currentTarget._scrollType;if("none"===c)
b=!1;else if("XY"===c)
b=!0;else{var d=a.changedTouches[0],e=c,f="Y"===c?"X":"Y",g=Math.abs(d["client"+e]-this.firstXY[e]),h=Math.abs(d["client"+f]-this.firstXY[f]);
b=g>=h}return this.firstXY=null,b}},findTouch:function(a,b){for(var c,d=0,e=a.length;d<e&&(c=a[d]);d++)if(c.identifier===b)return!0},
vacuumTouches:function(a){var b=a.touches;
if(R.size>=b.length){var c=[];R.forEach(function(a,d){
if(1!==d&&!this.findTouch(b,d-2)){var e=a.out;c.push(e)}},this),c.forEach(this.cancelOut,this)}},touchstart:function(a){this.vacuumTouches(a),this.setPrimaryTouch(a.changedTouches[0]),this.dedupSynthMouse(a),this.scrolling||(this.clickCount++,this.processTouches(a,this.overDown))},overDown:function(a){R.set(a.pointerId,{target:a.target,out:a,outTarget:a.target}),u.enterOver(a),u.down(a)},touchmove:function(a){this.scrolling||(this.shouldScroll(a)?(this.scrolling=!0,this.touchcancel(a)):(a.preventDefault(),this.processTouches(a,this.moveOverOut)))},moveOverOut:function(a){var b=a,c=R.get(b.pointerId);
if(c){var d=c.out,e=c.outTarget;u.move(b),d&&e!==b.target&&(d.relatedTarget=b.target,b.relatedTarget=e,
d.target=e,b.target?(u.leaveOut(d),u.enterOver(b)):(
b.target=e,b.relatedTarget=null,this.cancelOut(b))),c.out=b,c.outTarget=b.target}},touchend:function(a){this.dedupSynthMouse(a),this.processTouches(a,this.upOut)},upOut:function(a){this.scrolling||(u.up(a),u.leaveOut(a)),this.cleanUpPointer(a)},touchcancel:function(a){this.processTouches(a,this.cancelOut)},cancelOut:function(a){u.cancel(a),u.leaveOut(a),this.cleanUpPointer(a)},cleanUpPointer:function(a){R["delete"](a.pointerId),this.removePrimaryPointer(a)},
dedupSynthMouse:function(a){var b=N.lastTouches,c=a.changedTouches[0];
if(this.isPrimaryTouch(c)){
var d={x:c.clientX,y:c.clientY};b.push(d);var e=function(a,b){var c=a.indexOf(b);c>-1&&a.splice(c,1)}.bind(null,b,d);setTimeout(e,S)}}};M=new c(V.elementAdded,V.elementRemoved,V.elementChanged,V);var W,X,Y,Z=u.pointermap,$=window.MSPointerEvent&&"number"==typeof window.MSPointerEvent.MSPOINTER_TYPE_MOUSE,_={events:["MSPointerDown","MSPointerMove","MSPointerUp","MSPointerOut","MSPointerOver","MSPointerCancel","MSGotPointerCapture","MSLostPointerCapture"],register:function(a){u.listen(a,this.events)},unregister:function(a){u.unlisten(a,this.events)},POINTER_TYPES:["","unavailable","touch","pen","mouse"],prepareEvent:function(a){var b=a;return $&&(b=u.cloneEvent(a),b.pointerType=this.POINTER_TYPES[a.pointerType]),b},cleanup:function(a){Z["delete"](a)},MSPointerDown:function(a){Z.set(a.pointerId,a);var b=this.prepareEvent(a);u.down(b)},MSPointerMove:function(a){var b=this.prepareEvent(a);u.move(b)},MSPointerUp:function(a){var b=this.prepareEvent(a);u.up(b),this.cleanup(a.pointerId)},MSPointerOut:function(a){var b=this.prepareEvent(a);u.leaveOut(b)},MSPointerOver:function(a){var b=this.prepareEvent(a);u.enterOver(b)},MSPointerCancel:function(a){var b=this.prepareEvent(a);u.cancel(b),this.cleanup(a.pointerId)},MSLostPointerCapture:function(a){var b=u.makeEvent("lostpointercapture",a);u.dispatchEvent(b)},MSGotPointerCapture:function(a){var b=u.makeEvent("gotpointercapture",a);u.dispatchEvent(b)}},aa=window.navigator;aa.msPointerEnabled?(W=function(a){i(a),j(this),k(a)&&(u.setCapture(a,this,!0),this.msSetPointerCapture(a))},X=function(a){i(a),u.releaseCapture(a,!0),this.msReleasePointerCapture(a)}):(W=function(a){i(a),j(this),k(a)&&u.setCapture(a,this)},X=function(a){i(a),u.releaseCapture(a)}),Y=function(a){return!!u.captureInfo[a]},g(),h(),l();var ba={dispatcher:u,Installer:c,PointerEvent:a,PointerMap:p,targetFinding:v};return ba});

///////////////////////////////////////////////

///////////////////////////////////////////////
var config = {"dark_mode": true, "show_pads": true, "show_fabrication": false, "show_silkscreen": false, "highlight_pin1": "none", "redraw_on_drag": true, "board_rotation": 0.0, "checkboxes": "Sourced,Placed", "bom_view": "left-right", "layer_view": "F", "offset_back_rotation": false, "kicad_text_formatting": true, "fields": ["Value", "Footprint"]}
///////////////////////////////////////////////

///////////////////////////////////////////////
var pcbdata = JSON.parse(LZString.decompressFromBase64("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mNcZaRxGJ9ieWB4H69ceOJg3HgfrOJn0mntHqR8AkriaaRy3Hjgcrde4mzgceJm/QHcca3G0H0dzeJ13GPideB4ZGfidGRv4nb4neBin7A8emR8/6Q8Y9xsPGuwahJlfGYSb1JmPGHfoRJ5f7Nkbu+gX7YQdTxhEHMSbSRzPHJftxJ+XGMkblxsSnZKfSpivHKKfLx6inqSbeR6kGa8e6BuvHvkcbx35Hm8bZJq3628aBR38R/9C7xvvjeSZ12SFHhQf+kUUGh8ZFJifGaAdUJrQn3welJ0P72PVnx7j1o/sVJvFHlScjx1UnBIfVJvz1N8az+7fGKUctBvUmD8cNJ5dG6UYdB0/GzSY0B3T1fUY9Blv7b8cm9e/G/QYdJ9v6gwZmR4VGe/o/x8/6v8f3+n/GRwb/xsf6ACaQJoAmUwaU0UAm1UabdDVGIyaQsaAmdUZVRlL1RAf3keMnz/uQJ41HUCZTJ9Am0ydP+gsnyvSzJlsH8CdzJ+/78yedRosm0LTdRwCQBwfLJqgm9KdHB2gnBvVrJhgn6yaYJxsmQ0bDdMNH2CYjR+H0o0Y3B2NGNvVOUfgnUAb29A8HByaPB4cnQMgkJvAGJybZBln7pyaMgAtGxScUJjc5qAelBrqmvwY0Jtcn1Cfw9TcmOAcbRtvHm0b3J4wnyftkJj/F0fVHJkQGe0ZsJuCG7CcJ9BwmbyZHRu8mXCYfJr2onyanRjQGvCaZ9J5QWfQZsL8nlqZ/J1dGyIZCJ/pHAKdnRiImQKb3R6InwKcPR7Ehj0YSJ8/6FfWSJ/7SuIe9p7wG+IZvR3VG0KdXMDCnPJvEhsIGcKbN9Yon8KfkhwinFIe/R+ymmPUhTADGaieAx790cqbopponKSagxjomZiaYpgumRKaqB6IAecfSDYY5AEGHdav8A9m1AASmFo2tdYunLgZopgkGZcZzpqSmskfSR2X6lic49cN0PJE2JxSmefp2JlSnE3Xjxg4nBgiOJ00GTiZ0p2pHziYMp9kZzqZLdG4nTKdyJ2MwLKc6Rqynukadxuym7gbbdd3Gvia9x34nfcfcpiZHPKdy9IPGfgcmrOZHfAwWRud1oSegpn0nQQc5+8EGNkdVi/n6dkbRJ2KmDkeJUI5HT3ROR5KmzkZWJgkn6KcWJ/PHJKdyp4kGKSayp15Gq8YKpsD0GSa+RpkmfkZZJv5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irapXVasU1fVqw7VzTr4nXnOv4tYZawu1pBrebXl2uRNbqXna19drX8hqxRIlJ3ejEqF1rLKXNGv7tYya1C16mLorXcmtPFeYljkkWBYIcgoMh9qHla3s1o1rXTXTWvxxf7ay+185rb7WQkZvSbjs27ANRqiwhyuveNcq6zY19NrNXW52u9Rcta0vVr5rY0Wfmv3VcS6x6AaQJzeSvuXVR3La2C1/Or6TXq2uZNdy69Y1/LrJlXB6CLJBAhLXVm9YD9WDWu3tekQIB1p5rwHWXmvPteYy8x109rLSW3pOftfFdKuEPEgOzWn6sYtb269i1j+r6yXM2sudb661F16qryDX82tDdeNKgl1i5LADXkJSjtIG+k1AHp0u7XwWuTxeeSzl1shrd7WcmsrNepK5K1vYMhYxb6t78XxRO11spr1jXW6vVdcPi7V147r9XWWOtnde0QJdrOA1bXWbuv/tah61V1g7rkbWjutz1c4q6E1plrcjXvmuGIA5a6N1i5JyvICSkUjWB6wQ11Jrs3WIWvZdcPa3l1mHrErXFKtb1accet1nj6PkQUet3deNa/t13FLIHXecvsNcHa5jVgzrLSWYRAXdd5fir6a7rvHXbutHta66xj1vSrvXX+mv7Jei60u1iJrrLXwQCM9d+651AU+aE3WnjLs9ZSa6bLQVr7bWfAsQ9YnSxfV/nrp3WR2vC9Zrq7QwsXrxPWdutcgHu6+G1nFrT3WsetLZZO6wbVozrh7dilaPMKFiL+17brFXWAOuS9Ye6w5V4PrF1W3utXVY+67F1zGL0TXhwv/NYI60A4djJCoUJMmgtYy63RFrLr1bXFmvkleW69w1zMA89F2MniZKGC8OVydrICADmtS9bLS4d10DrdXWY2trVabayhovPrPGS9+B8ZN464316RAzfXE+sppee6xF1+drEHWPmsDdeta2NF7uLAlWc+uwvzbFh3kguMRJTUOtENe562X13nrQFXXeth9ZaSwPCHeryU6iSnMlYxaxbl0fr09XzWty9Y1a4r18umB/WIKz+iGdyvX14NrvvXgUsPtel62312XrfTXgmvU9cg6zP16Drc/W/ABm9bdS93spw4SJS2eTklKL64Q1rnrYPXbQvl9bkq961htrqzXBevp1ZpXuiU6/oEA2Hespta0q2T19/rFPX2+vY9c765q17vrHwhQBukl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"))
///////////////////////////////////////////////

///////////////////////////////////////////////
/* Utility functions */

var storagePrefix = 'KiCad_HTML_BOM__' + pcbdata.metadata.title + '__' +
  pcbdata.metadata.revision + '__#';
var storage;

function initStorage(key) {
  try {
    window.localStorage.getItem("blank");
    storage = window.localStorage;
  } catch (e) {
    // localStorage not available
  }
  if (!storage) {
    try {
      window.sessionStorage.getItem("blank");
      storage = window.sessionStorage;
    } catch (e) {
      // sessionStorage also not available
    }
  }
}

function readStorage(key) {
  if (storage) {
    return storage.getItem(storagePrefix + key);
  } else {
    return null;
  }
}

function writeStorage(key, value) {
  if (storage) {
    storage.setItem(storagePrefix + key, value);
  }
}

function fancyDblClickHandler(el, onsingle, ondouble) {
  return function () {
    if (el.getAttribute("data-dblclick") == null) {
      el.setAttribute("data-dblclick", 1);
      setTimeout(function () {
        if (el.getAttribute("data-dblclick") == 1) {
          onsingle();
        }
        el.removeAttribute("data-dblclick");
      }, 200);
    } else {
      el.removeAttribute("data-dblclick");
      ondouble();
    }
  }
}

function smoothScrollToRow(rowid) {
  document.getElementById(rowid).scrollIntoView({
    behavior: "smooth",
    block: "center",
    inline: "nearest"
  });
}

function focusInputField(input) {
  input.scrollIntoView(false);
  input.focus();
  input.select();
}

function saveBomTable(output) {
  var text = '';
  for (var node of bomhead.childNodes[0].childNodes) {
    if (node.firstChild) {
      text += (output == 'csv' ? `"${node.firstChild.nodeValue}"` : node.firstChild.nodeValue);
    }
    if (node != bomhead.childNodes[0].lastChild) {
      text += (output == 'csv' ? ',' : '\t');
    }
  }
  text += '\n';
  for (var row of bombody.childNodes) {
    for (var cell of row.childNodes) {
      let val = '';
      for (var node of cell.childNodes) {
        if (node.nodeName == "INPUT") {
          if (node.checked) {
            val += '✓';
          }
        } else if ((node.nodeName == "MARK") || (node.nodeName == "A")) {
          val += node.firstChild.nodeValue;
        } else {
          val += node.nodeValue;
        }
      }
      if (output == 'csv') {
        val = val.replace(/\"/g, '\"\"'); // pair of double-quote characters
        if (isNumeric(val)) {
          val = +val;                     // use number
        } else {
          val = `"${val}"`;               // enclosed within double-quote
        }
      }
      text += val;
      if (cell != row.lastChild) {
        text += (output == 'csv' ? ',' : '\t');
      }
    }
    text += '\n';
  }

  if (output != 'clipboard') {
    // To file: csv or txt
    var blob = new Blob([text], {
      type: `text/${output}`
    });
    saveFile(`${pcbdata.metadata.title}.${output}`, blob);
  } else {
    // To clipboard
    var textArea = document.createElement("textarea");
    textArea.classList.add('clipboard-temp');
    textArea.value = text;

    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      if (document.execCommand('copy')) {
        console.log('Bom copied to clipboard.');
      }
    } catch (err) {
      console.log('Can not copy to clipboard.');
    }

    document.body.removeChild(textArea);
  }
}

function isNumeric(str) {
  /* https://stackoverflow.com/a/175787 */
  return (typeof str != "string" ? false : !isNaN(str) && !isNaN(parseFloat(str)));
}

function removeGutterNode(node) {
  for (var i = 0; i < node.childNodes.length; i++) {
    if (node.childNodes[i].classList &&
      node.childNodes[i].classList.contains("gutter")) {
      node.removeChild(node.childNodes[i]);
      break;
    }
  }
}

function cleanGutters() {
  removeGutterNode(document.getElementById("bot"));
  removeGutterNode(document.getElementById("canvasdiv"));
}

var units = {
  prefixes: {
    giga: ["G", "g", "giga", "Giga", "GIGA"],
    mega: ["M", "mega", "Mega", "MEGA"],
    kilo: ["K", "k", "kilo", "Kilo", "KILO"],
    milli: ["m", "milli", "Milli", "MILLI"],
    micro: ["U", "u", "micro", "Micro", "MICRO", "μ", "µ"], // different utf8 μ
    nano: ["N", "n", "nano", "Nano", "NANO"],
    pico: ["P", "p", "pico", "Pico", "PICO"],
  },
  unitsShort: ["R", "r", "Ω", "F", "f", "H", "h"],
  unitsLong: [
    "OHM", "Ohm", "ohm", "ohms",
    "FARAD", "Farad", "farad",
    "HENRY", "Henry", "henry"
  ],
  getMultiplier: function (s) {
    if (this.prefixes.giga.includes(s)) return 1e9;
    if (this.prefixes.mega.includes(s)) return 1e6;
    if (this.prefixes.kilo.includes(s)) return 1e3;
    if (this.prefixes.milli.includes(s)) return 1e-3;
    if (this.prefixes.micro.includes(s)) return 1e-6;
    if (this.prefixes.nano.includes(s)) return 1e-9;
    if (this.prefixes.pico.includes(s)) return 1e-12;
    return 1;
  },
  valueRegex: null,
}

function initUtils() {
  var allPrefixes = units.prefixes.giga
    .concat(units.prefixes.mega)
    .concat(units.prefixes.kilo)
    .concat(units.prefixes.milli)
    .concat(units.prefixes.micro)
    .concat(units.prefixes.nano)
    .concat(units.prefixes.pico);
  var allUnits = units.unitsShort.concat(units.unitsLong);
  units.valueRegex = new RegExp("^([0-9\.]+)" +
    "\\s*(" + allPrefixes.join("|") + ")?" +
    "(" + allUnits.join("|") + ")?" +
    "(\\b.*)?$", "");
  units.valueAltRegex = new RegExp("^([0-9]*)" +
    "(" + units.unitsShort.join("|") + ")?" +
    "([GgMmKkUuNnPp])?" +
    "([0-9]*)" +
    "(\\b.*)?$", "");
  if (config.fields.includes("Value")) {
    var index = config.fields.indexOf("Value");
    pcbdata.bom["parsedValues"] = {};
    for (var id in pcbdata.bom.fields) {
      pcbdata.bom.parsedValues[id] = parseValue(pcbdata.bom.fields[id][index])
    }
  }
}

function parseValue(val, ref) {
  var inferUnit = (unit, ref) => {
    if (unit) {
      unit = unit.toLowerCase();
      if (unit == 'Ω' || unit == "ohm" || unit == "ohms") {
        unit = 'r';
      }
      unit = unit[0];
    } else {
      ref = /^([a-z]+)\d+$/i.exec(ref);
      if (ref) {
        ref = ref[1].toLowerCase();
        if (ref == "c") unit = 'f';
        else if (ref == "l") unit = 'h';
        else if (ref == "r" || ref == "rv") unit = 'r';
        else unit = null;
      }
    }
    return unit;
  };
  val = val.replace(/,/g, "");
  var match = units.valueRegex.exec(val);
  var unit;
  if (match) {
    val = parseFloat(match[1]);
    if (match[2]) {
      val = val * units.getMultiplier(match[2]);
    }
    unit = inferUnit(match[3], ref);
    if (!unit) return null;
    else return {
      val: val,
      unit: unit,
      extra: match[4],
    }
  }
  match = units.valueAltRegex.exec(val);
  if (match && (match[1] || match[4])) {
    val = parseFloat(match[1] + "." + match[4]);
    if (match[3]) {
      val = val * units.getMultiplier(match[3]);
    }
    unit = inferUnit(match[2], ref);
    if (!unit) return null;
    else return {
      val: val,
      unit: unit,
      extra: match[5],
    }
  }
  return null;
}

function valueCompare(a, b, stra, strb) {
  if (a === null && b === null) {
    // Failed to parse both values, compare them as strings.
    if (stra != strb) return stra > strb ? 1 : -1;
    else return 0;
  } else if (a === null) {
    return 1;
  } else if (b === null) {
    return -1;
  } else {
    if (a.unit != b.unit) return a.unit > b.unit ? 1 : -1;
    else if (a.val != b.val) return a.val > b.val ? 1 : -1;
    else if (a.extra != b.extra) return a.extra > b.extra ? 1 : -1;
    else return 0;
  }
}

function validateSaveImgDimension(element) {
  var valid = false;
  var intValue = 0;
  if (/^[1-9]\d*$/.test(element.value)) {
    intValue = parseInt(element.value);
    if (intValue <= 16000) {
      valid = true;
    }
  }
  if (valid) {
    element.classList.remove("invalid");
  } else {
    element.classList.add("invalid");
  }
  return intValue;
}

function saveImage(layer) {
  var width = validateSaveImgDimension(document.getElementById("render-save-width"));
  var height = validateSaveImgDimension(document.getElementById("render-save-height"));
  var bgcolor = null;
  if (!document.getElementById("render-save-transparent").checked) {
    var style = getComputedStyle(topmostdiv);
    bgcolor = style.getPropertyValue("background-color");
  }
  if (!width || !height) return;

  // Prepare image
  var canvas = document.createElement("canvas");
  var layerdict = {
    transform: {
      x: 0,
      y: 0,
      s: 1,
      panx: 0,
      pany: 0,
      zoom: 1,
    },
    bg: canvas,
    fab: canvas,
    silk: canvas,
    highlight: canvas,
    layer: layer,
  }
  // Do the rendering
  recalcLayerScale(layerdict, width, height);
  prepareLayer(layerdict);
  clearCanvas(canvas, bgcolor);
  drawBackground(layerdict, false);
  drawHighlightsOnLayer(layerdict, false);

  // Save image
  var imgdata = canvas.toDataURL("image/png");

  var filename = pcbdata.metadata.title;
  if (pcbdata.metadata.revision) {
    filename += `.${pcbdata.metadata.revision}`;
  }
  filename += `.${layer}.png`;
  saveFile(filename, dataURLtoBlob(imgdata));
}

function saveSettings() {
  var data = {
    type: "InteractiveHtmlBom settings",
    version: 1,
    pcbmetadata: pcbdata.metadata,
    settings: settings,
  }
  var blob = new Blob([JSON.stringify(data, null, 4)], {
    type: "application/json"
  });
  saveFile(`${pcbdata.metadata.title}.settings.json`, blob);
}

function loadSettings() {
  var input = document.createElement("input");
  input.type = "file";
  input.accept = ".settings.json";
  input.onchange = function (e) {
    var file = e.target.files[0];
    var reader = new FileReader();
    reader.onload = readerEvent => {
      var content = readerEvent.target.result;
      var newSettings;
      try {
        newSettings = JSON.parse(content);
      } catch (e) {
        alert("Selected file is not InteractiveHtmlBom settings file.");
        return;
      }
      if (newSettings.type != "InteractiveHtmlBom settings") {
        alert("Selected file is not InteractiveHtmlBom settings file.");
        return;
      }
      var metadataMatches = newSettings.hasOwnProperty("pcbmetadata");
      if (metadataMatches) {
        for (var k in pcbdata.metadata) {
          if (!newSettings.pcbmetadata.hasOwnProperty(k) || newSettings.pcbmetadata[k] != pcbdata.metadata[k]) {
            metadataMatches = false;
          }
        }
      }
      if (!metadataMatches) {
        var currentMetadata = JSON.stringify(pcbdata.metadata, null, 4);
        var fileMetadata = JSON.stringify(newSettings.pcbmetadata, null, 4);
        if (!confirm(
          `Settins file metadata does not match current metadata.\n\n` +
          `Page metadata:\n${currentMetadata}\n\n` +
          `Settings file metadata:\n${fileMetadata}\n\n` +
          `Press OK if you would like to import settings anyway.`)) {
          return;
        }
      }
      overwriteSettings(newSettings.settings);
    }
    reader.readAsText(file, 'UTF-8');
  }
  input.click();
}

function resetSettings() {
  if (!confirm(
    `This will reset all checkbox states and other settings.\n\n` +
    `Press OK if you want to continue.`)) {
    return;
  }
  if (storage) {
    var keys = [];
    for (var i = 0; i < storage.length; i++) {
      var key = storage.key(i);
      if (key.startsWith(storagePrefix)) keys.push(key);
    }
    for (var key of keys) storage.removeItem(key);
  }
  location.reload();
}

function overwriteSettings(newSettings) {
  initDone = false;
  Object.assign(settings, newSettings);
  writeStorage("bomlayout", settings.bomlayout);
  writeStorage("bommode", settings.bommode);
  writeStorage("canvaslayout", settings.canvaslayout);
  writeStorage("bomCheckboxes", settings.checkboxes.join(","));
  document.getElementById("bomCheckboxes").value = settings.checkboxes.join(",");
  for (var checkbox of settings.checkboxes) {
    writeStorage("checkbox_" + checkbox, settings.checkboxStoredRefs[checkbox]);
  }
  writeStorage("markWhenChecked", settings.markWhenChecked);
  padsVisible(settings.renderPads);
  document.getElementById("padsCheckbox").checked = settings.renderPads;
  fabricationVisible(settings.renderFabrication);
  document.getElementById("fabricationCheckbox").checked = settings.renderFabrication;
  silkscreenVisible(settings.renderSilkscreen);
  document.getElementById("silkscreenCheckbox").checked = settings.renderSilkscreen;
  referencesVisible(settings.renderReferences);
  document.getElementById("referencesCheckbox").checked = settings.renderReferences;
  valuesVisible(settings.renderValues);
  document.getElementById("valuesCheckbox").checked = settings.renderValues;
  tracksVisible(settings.renderTracks);
  document.getElementById("tracksCheckbox").checked = settings.renderTracks;
  zonesVisible(settings.renderZones);
  document.getElementById("zonesCheckbox").checked = settings.renderZones;
  dnpOutline(settings.renderDnpOutline);
  document.getElementById("dnpOutlineCheckbox").checked = settings.renderDnpOutline;
  setRedrawOnDrag(settings.redrawOnDrag);
  document.getElementById("dragCheckbox").checked = settings.redrawOnDrag;
  setDarkMode(settings.darkMode);
  document.getElementById("darkmodeCheckbox").checked = settings.darkMode;
  setHighlightPin1(settings.highlightpin1);
  document.forms.highlightpin1.highlightpin1.value = settings.highlightpin1;
  writeStorage("boardRotation", settings.boardRotation);
  document.getElementById("boardRotation").value = settings.boardRotation / 5;
  document.getElementById("rotationDegree").textContent = settings.boardRotation;
  setOffsetBackRotation(settings.offsetBackRotation);
  document.getElementById("offsetBackRotationCheckbox").checked = settings.offsetBackRotation;
  initDone = true;
  prepCheckboxes();
  changeBomLayout(settings.bomlayout);
}

function saveFile(filename, blob) {
  var link = document.createElement("a");
  var objurl = URL.createObjectURL(blob);
  link.download = filename;
  link.href = objurl;
  link.click();
}

function dataURLtoBlob(dataurl) {
  var arr = dataurl.split(','),
    mime = arr[0].match(/:(.*?);/)[1],
    bstr = atob(arr[1]),
    n = bstr.length,
    u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], {
    type: mime
  });
}

var settings = {
  canvaslayout: "FB",
  bomlayout: "left-right",
  bommode: "grouped",
  checkboxes: [],
  checkboxStoredRefs: {},
  darkMode: false,
  highlightpin1: "none",
  redrawOnDrag: true,
  boardRotation: 0,
  offsetBackRotation: false,
  renderPads: true,
  renderReferences: true,
  renderValues: true,
  renderSilkscreen: true,
  renderFabrication: true,
  renderDnpOutline: false,
  renderTracks: true,
  renderZones: true,
  columnOrder: [],
  hiddenColumns: [],
  netColors: {},
}

function initDefaults() {
  settings.bomlayout = readStorage("bomlayout");
  if (settings.bomlayout === null) {
    settings.bomlayout = config.bom_view;
  }
  if (!['bom-only', 'left-right', 'top-bottom'].includes(settings.bomlayout)) {
    settings.bomlayout = config.bom_view;
  }
  settings.bommode = readStorage("bommode");
  if (settings.bommode === null) {
    settings.bommode = "grouped";
  }
  if (settings.bommode == "netlist" && !pcbdata.nets) {
    settings.bommode = "grouped";
  }
  if (!["grouped", "ungrouped", "netlist"].includes(settings.bommode)) {
    settings.bommode = "grouped";
  }
  settings.canvaslayout = readStorage("canvaslayout");
  if (settings.canvaslayout === null) {
    settings.canvaslayout = config.layer_view;
  }
  var bomCheckboxes = readStorage("bomCheckboxes");
  if (bomCheckboxes === null) {
    bomCheckboxes = config.checkboxes;
  }
  settings.checkboxes = bomCheckboxes.split(",").filter((e) => e);
  document.getElementById("bomCheckboxes").value = bomCheckboxes;

  var highlightpin1 = readStorage("highlightpin1") || config.highlight_pin1;
  if (highlightpin1 === "false") highlightpin1 = "none";
  if (highlightpin1 === "true") highlightpin1 = "all";
  setHighlightPin1(highlightpin1);
  document.forms.highlightpin1.highlightpin1.value = highlightpin1;

  settings.markWhenChecked = readStorage("markWhenChecked") || "";
  populateMarkWhenCheckedOptions();

  function initBooleanSetting(storageString, def, elementId, func) {
    var b = readStorage(storageString);
    if (b === null) {
      b = def;
    } else {
      b = (b == "true");
    }
    document.getElementById(elementId).checked = b;
    func(b);
  }

  initBooleanSetting("padsVisible", config.show_pads, "padsCheckbox", padsVisible);
  initBooleanSetting("fabricationVisible", config.show_fabrication, "fabricationCheckbox", fabricationVisible);
  initBooleanSetting("silkscreenVisible", config.show_silkscreen, "silkscreenCheckbox", silkscreenVisible);
  initBooleanSetting("referencesVisible", true, "referencesCheckbox", referencesVisible);
  initBooleanSetting("valuesVisible", true, "valuesCheckbox", valuesVisible);
  if ("tracks" in pcbdata) {
    initBooleanSetting("tracksVisible", true, "tracksCheckbox", tracksVisible);
    initBooleanSetting("zonesVisible", true, "zonesCheckbox", zonesVisible);
  } else {
    document.getElementById("tracksAndZonesCheckboxes").style.display = "none";
    tracksVisible(false);
    zonesVisible(false);
  }
  initBooleanSetting("dnpOutline", false, "dnpOutlineCheckbox", dnpOutline);
  initBooleanSetting("redrawOnDrag", config.redraw_on_drag, "dragCheckbox", setRedrawOnDrag);
  initBooleanSetting("darkmode", config.dark_mode, "darkmodeCheckbox", setDarkMode);

  var fields = ["checkboxes", "References"].concat(config.fields).concat(["Quantity"]);
  var hcols = JSON.parse(readStorage("hiddenColumns"));
  if (hcols === null) {
    hcols = [];
  }
  settings.hiddenColumns = hcols.filter(e => fields.includes(e));

  var cord = JSON.parse(readStorage("columnOrder"));
  if (cord === null) {
    cord = fields;
  } else {
    cord = cord.filter(e => fields.includes(e));
    if (cord.length != fields.length)
      cord = fields;
  }
  settings.columnOrder = cord;

  settings.boardRotation = readStorage("boardRotation");
  if (settings.boardRotation === null) {
    settings.boardRotation = config.board_rotation * 5;
  } else {
    settings.boardRotation = parseInt(settings.boardRotation);
  }
  document.getElementById("boardRotation").value = settings.boardRotation / 5;
  document.getElementById("rotationDegree").textContent = settings.boardRotation;
  initBooleanSetting("offsetBackRotation", config.offset_back_rotation, "offsetBackRotationCheckbox", setOffsetBackRotation);

  settings.netColors = JSON.parse(readStorage("netColors")) || {};
}

// Helper classes for user js callbacks.

const IBOM_EVENT_TYPES = {
  ALL: "all",
  HIGHLIGHT_EVENT: "highlightEvent",
  CHECKBOX_CHANGE_EVENT: "checkboxChangeEvent",
  BOM_BODY_CHANGE_EVENT: "bomBodyChangeEvent",
}

const EventHandler = {
  callbacks: {},
  init: function () {
    for (eventType of Object.values(IBOM_EVENT_TYPES))
      this.callbacks[eventType] = [];
  },
  registerCallback: function (eventType, callback) {
    this.callbacks[eventType].push(callback);
  },
  emitEvent: function (eventType, eventArgs) {
    event = {
      eventType: eventType,
      args: eventArgs,
    }
    var callback;
    for (callback of this.callbacks[eventType])
      callback(event);
    for (callback of this.callbacks[IBOM_EVENT_TYPES.ALL])
      callback(event);
  }
}
EventHandler.init();

///////////////////////////////////////////////

///////////////////////////////////////////////
/* PCB rendering code */

var emptyContext2d = document.createElement("canvas").getContext("2d");

function deg2rad(deg) {
  return deg * Math.PI / 180;
}

function calcFontPoint(linepoint, text, offsetx, offsety, tilt) {
  var point = [
    linepoint[0] * text.width + offsetx,
    linepoint[1] * text.height + offsety
  ];
  // This approximates pcbnew behavior with how text tilts depending on horizontal justification
  point[0] -= (linepoint[1] + 0.5 * (1 + text.justify[0])) * text.height * tilt;
  return point;
}

function drawText(ctx, text, color) {
  if ("ref" in text && !settings.renderReferences) return;
  if ("val" in text && !settings.renderValues) return;
  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = text.thickness;
  if ("svgpath" in text) {
    ctx.stroke(new Path2D(text.svgpath));
    ctx.restore();
    return;
  }
  if ("polygons" in text) {
    ctx.fill(getPolygonsPath(text));
    ctx.restore();
    return;
  }
  ctx.translate(...text.pos);
  ctx.translate(text.thickness * 0.5, 0);
  var angle = -text.angle;
  if (text.attr.includes("mirrored")) {
    ctx.scale(-1, 1);
    angle = -angle;
  }
  var tilt = 0;
  if (text.attr.includes("italic")) {
    tilt = 0.125;
  }
  var interline = text.height * 1.5 + text.thickness;
  var txt = text.text.split("\n");
  // KiCad ignores last empty line.
  if (txt[txt.length - 1] == '') txt.pop();
  ctx.rotate(deg2rad(angle));
  var offsety = (1 - text.justify[1]) / 2 * text.height; // One line offset
  offsety -= (txt.length - 1) * (text.justify[1] + 1) / 2 * interline; // Multiline offset
  for (var i in txt) {
    var lineWidth = text.thickness + interline / 2 * tilt;
    for (var j = 0; j < txt[i].length; j++) {
      if (txt[i][j] == '\t') {
        var fourSpaces = 4 * pcbdata.font_data[' '].w * text.width;
        lineWidth += fourSpaces - lineWidth % fourSpaces;
      } else {
        if (txt[i][j] == '~') {
          j++;
          if (j == txt[i].length)
            break;
        }
        lineWidth += pcbdata.font_data[txt[i][j]].w * text.width;
      }
    }
    var offsetx = -lineWidth * (text.justify[0] + 1) / 2;
    var inOverbar = false;
    for (var j = 0; j < txt[i].length; j++) {
      if (config.kicad_text_formatting) {
        if (txt[i][j] == '\t') {
          var fourSpaces = 4 * pcbdata.font_data[' '].w * text.width;
          offsetx += fourSpaces - offsetx % fourSpaces;
          continue;
        } else if (txt[i][j] == '~') {
          j++;
          if (j == txt[i].length)
            break;
          if (txt[i][j] != '~') {
            inOverbar = !inOverbar;
          }
        }
      }
      var glyph = pcbdata.font_data[txt[i][j]];
      if (inOverbar) {
        var overbarStart = [offsetx, -text.height * 1.4 + offsety];
        var overbarEnd = [offsetx + text.width * glyph.w, overbarStart[1]];

        if (!lastHadOverbar) {
          overbarStart[0] += text.height * 1.4 * tilt;
          lastHadOverbar = true;
        }
        ctx.beginPath();
        ctx.moveTo(...overbarStart);
        ctx.lineTo(...overbarEnd);
        ctx.stroke();
      } else {
        lastHadOverbar = false;
      }
      for (var line of glyph.l) {
        ctx.beginPath();
        ctx.moveTo(...calcFontPoint(line[0], text, offsetx, offsety, tilt));
        for (var k = 1; k < line.length; k++) {
          ctx.lineTo(...calcFontPoint(line[k], text, offsetx, offsety, tilt));
        }
        ctx.stroke();
      }
      offsetx += glyph.w * text.width;
    }
    offsety += interline;
  }
  ctx.restore();
}

function drawedge(ctx, scalefactor, edge, color) {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = Math.max(1 / scalefactor, edge.width);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if ("svgpath" in edge) {
    ctx.stroke(new Path2D(edge.svgpath));
  } else {
    ctx.beginPath();
    if (edge.type == "segment") {
      ctx.moveTo(...edge.start);
      ctx.lineTo(...edge.end);
    }
    if (edge.type == "rect") {
      ctx.moveTo(...edge.start);
      ctx.lineTo(edge.start[0], edge.end[1]);
      ctx.lineTo(...edge.end);
      ctx.lineTo(edge.end[0], edge.start[1]);
      ctx.lineTo(...edge.start);
    }
    if (edge.type == "arc") {
      ctx.arc(
        ...edge.start,
        edge.radius,
        deg2rad(edge.startangle),
        deg2rad(edge.endangle));
    }
    if (edge.type == "circle") {
      ctx.arc(
        ...edge.start,
        edge.radius,
        0, 2 * Math.PI);
      ctx.closePath();
    }
    if (edge.type == "curve") {
      ctx.moveTo(...edge.start);
      ctx.bezierCurveTo(...edge.cpa, ...edge.cpb, ...edge.end);
    }
    if("filled" in edge && edge.filled)
      ctx.fill();
    else
      ctx.stroke();
  }
}

function getChamferedRectPath(size, radius, chamfpos, chamfratio) {
  // chamfpos is a bitmask, left = 1, right = 2, bottom left = 4, bottom right = 8
  var path = new Path2D();
  var width = size[0];
  var height = size[1];
  var x = width * -0.5;
  var y = height * -0.5;
  var chamfOffset = Math.min(width, height) * chamfratio;
  path.moveTo(x, 0);
  if (chamfpos & 4) {
    path.lineTo(x, y + height - chamfOffset);
    path.lineTo(x + chamfOffset, y + height);
    path.lineTo(0, y + height);
  } else {
    path.arcTo(x, y + height, x + width, y + height, radius);
  }
  if (chamfpos & 8) {
    path.lineTo(x + width - chamfOffset, y + height);
    path.lineTo(x + width, y + height - chamfOffset);
    path.lineTo(x + width, 0);
  } else {
    path.arcTo(x + width, y + height, x + width, y, radius);
  }
  if (chamfpos & 2) {
    path.lineTo(x + width, y + chamfOffset);
    path.lineTo(x + width - chamfOffset, y);
    path.lineTo(0, y);
  } else {
    path.arcTo(x + width, y, x, y, radius);
  }
  if (chamfpos & 1) {
    path.lineTo(x + chamfOffset, y);
    path.lineTo(x, y + chamfOffset);
    path.lineTo(x, 0);
  } else {
    path.arcTo(x, y, x, y + height, radius);
  }
  path.closePath();
  return path;
}

function getOblongPath(size) {
  return getChamferedRectPath(size, Math.min(size[0], size[1]) / 2, 0, 0);
}

function getPolygonsPath(shape) {
  if (shape.path2d) {
    return shape.path2d;
  }
  if ("svgpath" in shape) {
    shape.path2d = new Path2D(shape.svgpath);
  } else {
    var path = new Path2D();
    for (var polygon of shape.polygons) {
      path.moveTo(...polygon[0]);
      for (var i = 1; i < polygon.length; i++) {
        path.lineTo(...polygon[i]);
      }
      path.closePath();
    }
    shape.path2d = path;
  }
  return shape.path2d;
}

function drawPolygonShape(ctx, scalefactor, shape, color) {
  ctx.save();
  if (!("svgpath" in shape)) {
    ctx.translate(...shape.pos);
    ctx.rotate(deg2rad(-shape.angle));
  }
  if("filled" in shape && !shape.filled) {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1 / scalefactor, shape.width);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke(getPolygonsPath(shape));
  } else {
    ctx.fillStyle = color;
    ctx.fill(getPolygonsPath(shape));
  }
  ctx.restore();
}

function drawDrawing(ctx, scalefactor, drawing, color) {
  if (["segment", "arc", "circle", "curve", "rect"].includes(drawing.type)) {
    drawedge(ctx, scalefactor, drawing, color);
  } else if (drawing.type == "polygon") {
    drawPolygonShape(ctx, scalefactor, drawing, color);
  } else {
    drawText(ctx, drawing, color);
  }
}

function getCirclePath(radius) {
  var path = new Path2D();
  path.arc(0, 0, radius, 0, 2 * Math.PI);
  path.closePath();
  return path;
}

function getCachedPadPath(pad) {
  if (!pad.path2d) {
    // if path2d is not set, build one and cache it on pad object
    if (pad.shape == "rect") {
      pad.path2d = new Path2D();
      pad.path2d.rect(...pad.size.map(c => -c * 0.5), ...pad.size);
    } else if (pad.shape == "oval") {
      pad.path2d = getOblongPath(pad.size);
    } else if (pad.shape == "circle") {
      pad.path2d = getCirclePath(pad.size[0] / 2);
    } else if (pad.shape == "roundrect") {
      pad.path2d = getChamferedRectPath(pad.size, pad.radius, 0, 0);
    } else if (pad.shape == "chamfrect") {
      pad.path2d = getChamferedRectPath(pad.size, pad.radius, pad.chamfpos, pad.chamfratio)
    } else if (pad.shape == "custom") {
      pad.path2d = getPolygonsPath(pad);
    }
  }
  return pad.path2d;
}

function drawPad(ctx, pad, color, outline) {
  ctx.save();
  ctx.translate(...pad.pos);
  ctx.rotate(-deg2rad(pad.angle));
  if (pad.offset) {
    ctx.translate(...pad.offset);
  }
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  var path = getCachedPadPath(pad);
  if (outline) {
    ctx.stroke(path);
  } else {
    ctx.fill(path);
  }
  ctx.restore();
}

function drawPadHole(ctx, pad, padHoleColor) {
  if (pad.type != "th") return;
  ctx.save();
  ctx.translate(...pad.pos);
  ctx.rotate(-deg2rad(pad.angle));
  ctx.fillStyle = padHoleColor;
  if (pad.drillshape == "oblong") {
    ctx.fill(getOblongPath(pad.drillsize));
  } else {
    ctx.fill(getCirclePath(pad.drillsize[0] / 2));
  }
  ctx.restore();
}

function drawFootprint(ctx, layer, scalefactor, footprint, colors, highlight, outline) {
  if (highlight) {
    // draw bounding box
    if (footprint.layer == layer) {
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.translate(...footprint.bbox.pos);
      ctx.rotate(deg2rad(-footprint.bbox.angle));
      ctx.translate(...footprint.bbox.relpos);
      ctx.fillStyle = colors.pad;
      ctx.fillRect(0, 0, ...footprint.bbox.size);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = colors.pad;
      ctx.lineWidth = 3 / scalefactor;
      ctx.strokeRect(0, 0, ...footprint.bbox.size);
      ctx.restore();
    }
  }
  // draw drawings
  for (var drawing of footprint.drawings) {
    if (drawing.layer == layer) {
      drawDrawing(ctx, scalefactor, drawing.drawing, colors.pad);
    }
  }
  ctx.lineWidth = 3 / scalefactor;
  // draw pads
  if (settings.renderPads) {
    for (var pad of footprint.pads) {
      if (pad.layers.includes(layer)) {
        drawPad(ctx, pad, colors.pad, outline);
        if (pad.pin1 &&
          (settings.highlightpin1 == "all" ||
            settings.highlightpin1 == "selected" && highlight)) {
          drawPad(ctx, pad, colors.outline, true);
        }
      }
    }
    for (var pad of footprint.pads) {
      drawPadHole(ctx, pad, colors.padHole);
    }
  }
}

function drawEdgeCuts(canvas, scalefactor) {
  var ctx = canvas.getContext("2d");
  var edgecolor = getComputedStyle(topmostdiv).getPropertyValue('--pcb-edge-color');
  for (var edge of pcbdata.edges) {
    drawDrawing(ctx, scalefactor, edge, edgecolor);
  }
}

function drawFootprints(canvas, layer, scalefactor, highlight) {
  var ctx = canvas.getContext("2d");
  ctx.lineWidth = 3 / scalefactor;
  var style = getComputedStyle(topmostdiv);

  var colors = {
    pad: style.getPropertyValue('--pad-color'),
    padHole: style.getPropertyValue('--pad-hole-color'),
    outline: style.getPropertyValue('--pin1-outline-color'),
  }

  for (var i = 0; i < pcbdata.footprints.length; i++) {
    var mod = pcbdata.footprints[i];
    var outline = settings.renderDnpOutline && pcbdata.bom.skipped.includes(i);
    var h = highlightedFootprints.includes(i);
    var d = markedFootprints.has(i);
    if (highlight) {
      if(h && d) {
        colors.pad = style.getPropertyValue('--pad-color-highlight-both');
        colors.outline = style.getPropertyValue('--pin1-outline-color-highlight-both');
      } else if (h) {
        colors.pad = style.getPropertyValue('--pad-color-highlight');
        colors.outline = style.getPropertyValue('--pin1-outline-color-highlight');
      } else if (d) {
        colors.pad = style.getPropertyValue('--pad-color-highlight-marked');
        colors.outline = style.getPropertyValue('--pin1-outline-color-highlight-marked');
      }
    }
    if( h || d || !highlight) {
      drawFootprint(ctx, layer, scalefactor, mod, colors, highlight, outline);
    }
  }
}

function drawBgLayer(layername, canvas, layer, scalefactor, edgeColor, polygonColor, textColor) {
  var ctx = canvas.getContext("2d");
  for (var d of pcbdata.drawings[layername][layer]) {
    if (["segment", "arc", "circle", "curve", "rect"].includes(d.type)) {
      drawedge(ctx, scalefactor, d, edgeColor);
    } else if (d.type == "polygon") {
      drawPolygonShape(ctx, scalefactor, d, polygonColor);
    } else {
      drawText(ctx, d, textColor);
    }
  }
}

function drawTracks(canvas, layer, defaultColor, highlight) {
  ctx = canvas.getContext("2d");
  ctx.lineCap = "round";

  var hasHole = (track) => (
    'drillsize' in track &&
    track.start[0] == track.end[0] &&
    track.start[1] == track.end[1]);

  // First draw tracks and tented vias
  for (var track of pcbdata.tracks[layer]) {
    if (highlight && highlightedNet != track.net) continue;
    if (!hasHole(track)) {
      ctx.strokeStyle = highlight ? defaultColor : settings.netColors[track.net] || defaultColor;
      ctx.lineWidth = track.width;
      ctx.beginPath();
      if ('radius' in track) {
        ctx.arc(
          ...track.center,
          track.radius,
          deg2rad(track.startangle),
          deg2rad(track.endangle));
      } else {
        ctx.moveTo(...track.start);
        ctx.lineTo(...track.end);
      }
      ctx.stroke();
    }
  }
  // Second pass to draw untented vias
  var style = getComputedStyle(topmostdiv);
  var holeColor = style.getPropertyValue('--pad-hole-color')

  for (var track of pcbdata.tracks[layer]) {
    if (highlight && highlightedNet != track.net) continue;
    if (hasHole(track)) {
      ctx.strokeStyle = highlight ? defaultColor : settings.netColors[track.net] || defaultColor;
      ctx.lineWidth = track.width;
      ctx.beginPath();
      ctx.moveTo(...track.start);
      ctx.lineTo(...track.end);
      ctx.stroke();
      ctx.strokeStyle = holeColor;
      ctx.lineWidth = track.drillsize;
      ctx.lineTo(...track.end);
      ctx.stroke();
    }
  }
}

function drawZones(canvas, layer, defaultColor, highlight) {
  ctx = canvas.getContext("2d");
  ctx.lineJoin = "round";
  for (var zone of pcbdata.zones[layer]) {
    if (highlight && highlightedNet != zone.net) continue;
    ctx.strokeStyle = highlight ? defaultColor : settings.netColors[zone.net] || defaultColor;
    ctx.fillStyle = highlight ? defaultColor : settings.netColors[zone.net] || defaultColor;
    if (!zone.path2d) {
      zone.path2d = getPolygonsPath(zone);
    }
    ctx.fill(zone.path2d, zone.fillrule || "nonzero");
    if (zone.width > 0) {
      ctx.lineWidth = zone.width;
      ctx.stroke(zone.path2d);
    }
  }
}

function clearCanvas(canvas, color = null) {
  var ctx = canvas.getContext("2d");
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  } else {
    if (!window.matchMedia("print").matches)
      ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  ctx.restore();
}

function drawNets(canvas, layer, highlight) {
  var style = getComputedStyle(topmostdiv);
  if (settings.renderZones) {
    var zoneColor = style.getPropertyValue(highlight ? '--zone-color-highlight' : '--zone-color');
    drawZones(canvas, layer, zoneColor, highlight);
  }
  if (settings.renderTracks) {
    var trackColor = style.getPropertyValue(highlight ? '--track-color-highlight' : '--track-color');
    drawTracks(canvas, layer, trackColor, highlight);
  }
  if (highlight && settings.renderPads) {
    var padColor = style.getPropertyValue('--pad-color-highlight');
    var padHoleColor = style.getPropertyValue('--pad-hole-color');
    var ctx = canvas.getContext("2d");
    for (var footprint of pcbdata.footprints) {
      // draw pads
      var padDrawn = false;
      for (var pad of footprint.pads) {
        if (highlightedNet != pad.net) continue;
        if (pad.layers.includes(layer)) {
          drawPad(ctx, pad, padColor, false);
          padDrawn = true;
        }
      }
      if (padDrawn) {
        // redraw all pad holes because some pads may overlap
        for (var pad of footprint.pads) {
          drawPadHole(ctx, pad, padHoleColor);
        }
      }
    }
  }
}

function drawHighlightsOnLayer(canvasdict, clear = true) {
  if (clear) {
    clearCanvas(canvasdict.highlight);
  }
  if (markedFootprints.size > 0 || highlightedFootprints.length > 0) {
    drawFootprints(canvasdict.highlight, canvasdict.layer,
      canvasdict.transform.s * canvasdict.transform.zoom, true);
  }
  if (highlightedNet !== null) {
    drawNets(canvasdict.highlight, canvasdict.layer, true);
  }
}

function drawHighlights() {
  drawHighlightsOnLayer(allcanvas.front);
  drawHighlightsOnLayer(allcanvas.back);
}

function drawBackground(canvasdict, clear = true) {
  if (clear) {
    clearCanvas(canvasdict.bg);
    clearCanvas(canvasdict.fab);
    clearCanvas(canvasdict.silk);
  }

  drawNets(canvasdict.bg, canvasdict.layer, false);
  drawFootprints(canvasdict.bg, canvasdict.layer,
    canvasdict.transform.s * canvasdict.transform.zoom, false);

  drawEdgeCuts(canvasdict.bg, canvasdict.transform.s * canvasdict.transform.zoom);

  var style = getComputedStyle(topmostdiv);
  var edgeColor = style.getPropertyValue('--silkscreen-edge-color');
  var polygonColor = style.getPropertyValue('--silkscreen-polygon-color');
  var textColor = style.getPropertyValue('--silkscreen-text-color');
  if (settings.renderSilkscreen) {
    drawBgLayer(
      "silkscreen", canvasdict.silk, canvasdict.layer,
      canvasdict.transform.s * canvasdict.transform.zoom,
      edgeColor, polygonColor, textColor);
  }
  edgeColor = style.getPropertyValue('--fabrication-edge-color');
  polygonColor = style.getPropertyValue('--fabrication-polygon-color');
  textColor = style.getPropertyValue('--fabrication-text-color');
  if (settings.renderFabrication) {
    drawBgLayer(
      "fabrication", canvasdict.fab, canvasdict.layer,
      canvasdict.transform.s * canvasdict.transform.zoom,
      edgeColor, polygonColor, textColor);
  }
}

function prepareCanvas(canvas, flip, transform) {
  var ctx = canvas.getContext("2d");
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.scale(transform.zoom, transform.zoom);
  ctx.translate(transform.panx, transform.pany);
  if (flip) {
    ctx.scale(-1, 1);
  }
  ctx.translate(transform.x, transform.y);
  ctx.rotate(deg2rad(settings.boardRotation + (flip && settings.offsetBackRotation ? - 180 : 0)));
  ctx.scale(transform.s, transform.s);
}

function prepareLayer(canvasdict) {
  var flip = (canvasdict.layer === "B");
  for (var c of ["bg", "fab", "silk", "highlight"]) {
    prepareCanvas(canvasdict[c], flip, canvasdict.transform);
  }
}

function rotateVector(v, angle) {
  angle = deg2rad(angle);
  return [
    v[0] * Math.cos(angle) - v[1] * Math.sin(angle),
    v[0] * Math.sin(angle) + v[1] * Math.cos(angle)
  ];
}

function applyRotation(bbox, flip) {
  var corners = [
    [bbox.minx, bbox.miny],
    [bbox.minx, bbox.maxy],
    [bbox.maxx, bbox.miny],
    [bbox.maxx, bbox.maxy],
  ];
  corners = corners.map((v) => rotateVector(v, settings.boardRotation + (flip && settings.offsetBackRotation ? - 180 : 0)));
  return {
    minx: corners.reduce((a, v) => Math.min(a, v[0]), Infinity),
    miny: corners.reduce((a, v) => Math.min(a, v[1]), Infinity),
    maxx: corners.reduce((a, v) => Math.max(a, v[0]), -Infinity),
    maxy: corners.reduce((a, v) => Math.max(a, v[1]), -Infinity),
  }
}

function recalcLayerScale(layerdict, width, height) {
  var flip = (layerdict.layer === "B");
  var bbox = applyRotation(pcbdata.edges_bbox, flip);
  var scalefactor = 0.98 * Math.min(
    width / (bbox.maxx - bbox.minx),
    height / (bbox.maxy - bbox.miny)
  );
  if (scalefactor < 0.1) {
    scalefactor = 1;
  }
  layerdict.transform.s = scalefactor;
  if (flip) {
    layerdict.transform.x = -((bbox.maxx + bbox.minx) * scalefactor + width) * 0.5;
  } else {
    layerdict.transform.x = -((bbox.maxx + bbox.minx) * scalefactor - width) * 0.5;
  }
  layerdict.transform.y = -((bbox.maxy + bbox.miny) * scalefactor - height) * 0.5;
  for (var c of ["bg", "fab", "silk", "highlight"]) {
    canvas = layerdict[c];
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = (width / devicePixelRatio) + "px";
    canvas.style.height = (height / devicePixelRatio) + "px";
  }
}

function redrawCanvas(layerdict) {
  prepareLayer(layerdict);
  drawBackground(layerdict);
  drawHighlightsOnLayer(layerdict);
}

function resizeCanvas(layerdict) {
  var canvasdivid = {
    "F": "frontcanvas",
    "B": "backcanvas"
  } [layerdict.layer];
  var width = document.getElementById(canvasdivid).clientWidth * devicePixelRatio;
  var height = document.getElementById(canvasdivid).clientHeight * devicePixelRatio;
  recalcLayerScale(layerdict, width, height);
  redrawCanvas(layerdict);
}

function resizeAll() {
  resizeCanvas(allcanvas.front);
  resizeCanvas(allcanvas.back);
}

function pointWithinDistanceToSegment(x, y, x1, y1, x2, y2, d) {
  var A = x - x1;
  var B = y - y1;
  var C = x2 - x1;
  var D = y2 - y1;

  var dot = A * C + B * D;
  var len_sq = C * C + D * D;
  var dx, dy;
  if (len_sq == 0) {
    // start and end of the segment coincide
    dx = x - x1;
    dy = y - y1;
  } else {
    var param = dot / len_sq;
    var xx, yy;
    if (param < 0) {
      xx = x1;
      yy = y1;
    } else if (param > 1) {
      xx = x2;
      yy = y2;
    } else {
      xx = x1 + param * C;
      yy = y1 + param * D;
    }
    dx = x - xx;
    dy = y - yy;
  }
  return dx * dx + dy * dy <= d * d;
}

function modulo(n, mod) {
  return ((n % mod) + mod) % mod;
}

function pointWithinDistanceToArc(x, y, xc, yc, radius, startangle, endangle, d) {
  var dx = x - xc;
  var dy = y - yc;
  var r_sq = dx * dx + dy * dy;
  var rmin = Math.max(0, radius - d);
  var rmax = radius + d;

  if (r_sq < rmin * rmin || r_sq > rmax * rmax)
    return false;

  var angle1 = modulo(deg2rad(startangle), 2 * Math.PI);
  var dx1 = xc + radius * Math.cos(angle1) - x;
  var dy1 = yc + radius * Math.sin(angle1) - y;
  if (dx1 * dx1 + dy1 * dy1 <= d * d)
    return true;

  var angle2 = modulo(deg2rad(endangle), 2 * Math.PI);
  var dx2 = xc + radius * Math.cos(angle2) - x;
  var dy2 = yc + radius * Math.sin(angle2) - y;
  if (dx2 * dx2 + dy2 * dy2 <= d * d)
    return true;

  var angle = modulo(Math.atan2(dy, dx), 2 * Math.PI);
  if (angle1 > angle2)
    return (angle >= angle2 || angle <= angle1);
  else
    return (angle >= angle1 && angle <= angle2);
}

function pointWithinPad(x, y, pad) {
  var v = [x - pad.pos[0], y - pad.pos[1]];
  v = rotateVector(v, pad.angle);
  if (pad.offset) {
    v[0] -= pad.offset[0];
    v[1] -= pad.offset[1];
  }
  return emptyContext2d.isPointInPath(getCachedPadPath(pad), ...v);
}

function netHitScan(layer, x, y) {
  // Check track segments
  if (settings.renderTracks && pcbdata.tracks) {
    for (var track of pcbdata.tracks[layer]) {
      if ('radius' in track) {
        if (pointWithinDistanceToArc(x, y, ...track.center, track.radius, track.startangle, track.endangle, track.width / 2)) {
          return track.net;
        }
      } else {
        if (pointWithinDistanceToSegment(x, y, ...track.start, ...track.end, track.width / 2)) {
          return track.net;
        }
      }
    }
  }
  // Check pads
  if (settings.renderPads) {
    for (var footprint of pcbdata.footprints) {
      for (var pad of footprint.pads) {
        if (pad.layers.includes(layer) && pointWithinPad(x, y, pad)) {
          return pad.net;
        }
      }
    }
  }
  return null;
}

function pointWithinFootprintBbox(x, y, bbox) {
  var v = [x - bbox.pos[0], y - bbox.pos[1]];
  v = rotateVector(v, bbox.angle);
  return bbox.relpos[0] <= v[0] && v[0] <= bbox.relpos[0] + bbox.size[0] &&
    bbox.relpos[1] <= v[1] && v[1] <= bbox.relpos[1] + bbox.size[1];
}

function bboxHitScan(layer, x, y) {
  var result = [];
  for (var i = 0; i < pcbdata.footprints.length; i++) {
    var footprint = pcbdata.footprints[i];
    if (footprint.layer == layer) {
      if (pointWithinFootprintBbox(x, y, footprint.bbox)) {
        result.push(i);
      }
    }
  }
  return result;
}

function handlePointerDown(e, layerdict) {
  if (e.button != 0 && e.button != 1) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();

  if (!e.hasOwnProperty("offsetX")) {
    // The polyfill doesn't set this properly
    e.offsetX = e.pageX - e.currentTarget.offsetLeft;
    e.offsetY = e.pageY - e.currentTarget.offsetTop;
  }

  layerdict.pointerStates[e.pointerId] = {
    distanceTravelled: 0,
    lastX: e.offsetX,
    lastY: e.offsetY,
    downTime: Date.now(),
  };
}

function handleMouseClick(e, layerdict) {
  if (!e.hasOwnProperty("offsetX")) {
    // The polyfill doesn't set this properly
    e.offsetX = e.pageX - e.currentTarget.offsetLeft;
    e.offsetY = e.pageY - e.currentTarget.offsetTop;
  }

  var x = e.offsetX;
  var y = e.offsetY;
  var t = layerdict.transform;
  var flip = layerdict.layer === "B";
  if (flip) {
    x = (devicePixelRatio * x / t.zoom - t.panx + t.x) / -t.s;
  } else {
    x = (devicePixelRatio * x / t.zoom - t.panx - t.x) / t.s;
  }
  y = (devicePixelRatio * y / t.zoom - t.y - t.pany) / t.s;
  var v = rotateVector([x, y], -settings.boardRotation + (flip && settings.offsetBackRotation ? - 180 : 0));
  if ("nets" in pcbdata) {
    var net = netHitScan(layerdict.layer, ...v);
    if (net !== highlightedNet) {
      netClicked(net);
    }
  }
  if (highlightedNet === null) {
    var footprints = bboxHitScan(layerdict.layer, ...v);
    if (footprints.length > 0) {
      footprintsClicked(footprints);
    }
  }
}

function handlePointerLeave(e, layerdict) {
  e.preventDefault();
  e.stopPropagation();

  if (!settings.redrawOnDrag) {
    redrawCanvas(layerdict);
  }

  delete layerdict.pointerStates[e.pointerId];
}

function resetTransform(layerdict) {
  layerdict.transform.panx = 0;
  layerdict.transform.pany = 0;
  layerdict.transform.zoom = 1;
  redrawCanvas(layerdict);
}

function handlePointerUp(e, layerdict) {
  if (!e.hasOwnProperty("offsetX")) {
    // The polyfill doesn't set this properly
    e.offsetX = e.pageX - e.currentTarget.offsetLeft;
    e.offsetY = e.pageY - e.currentTarget.offsetTop;
  }

  e.preventDefault();
  e.stopPropagation();

  if (e.button == 2) {
    // Reset pan and zoom on right click.
    resetTransform(layerdict);
    layerdict.anotherPointerTapped = false;
    return;
  }

  // We haven't necessarily had a pointermove event since the interaction started, so make sure we update this now
  var ptr = layerdict.pointerStates[e.pointerId];
  ptr.distanceTravelled += Math.abs(e.offsetX - ptr.lastX) + Math.abs(e.offsetY - ptr.lastY);

  if (e.button == 0 && ptr.distanceTravelled < 10 && Date.now() - ptr.downTime <= 500) {
    if (Object.keys(layerdict.pointerStates).length == 1) {
      if (layerdict.anotherPointerTapped) {
        // This is the second pointer coming off of a two-finger tap
        resetTransform(layerdict);
      } else {
        // This is just a regular tap
        handleMouseClick(e, layerdict);
      }
      layerdict.anotherPointerTapped = false;
    } else {
      // This is the first finger coming off of what could become a two-finger tap
      layerdict.anotherPointerTapped = true;
    }
  } else {
    if (!settings.redrawOnDrag) {
      redrawCanvas(layerdict);
    }
    layerdict.anotherPointerTapped = false;
  }

  delete layerdict.pointerStates[e.pointerId];
}

function handlePointerMove(e, layerdict) {
  if (!layerdict.pointerStates.hasOwnProperty(e.pointerId)) {
    return;
  }
  e.preventDefault();
  e.stopPropagation();

  if (!e.hasOwnProperty("offsetX")) {
    // The polyfill doesn't set this properly
    e.offsetX = e.pageX - e.currentTarget.offsetLeft;
    e.offsetY = e.pageY - e.currentTarget.offsetTop;
  }

  var thisPtr = layerdict.pointerStates[e.pointerId];

  var dx = e.offsetX - thisPtr.lastX;
  var dy = e.offsetY - thisPtr.lastY;

  // If this number is low on pointer up, we count the action as a click
  thisPtr.distanceTravelled += Math.abs(dx) + Math.abs(dy);

  if (Object.keys(layerdict.pointerStates).length == 1) {
    // This is a simple drag
    layerdict.transform.panx += devicePixelRatio * dx / layerdict.transform.zoom;
    layerdict.transform.pany += devicePixelRatio * dy / layerdict.transform.zoom;
  } else if (Object.keys(layerdict.pointerStates).length == 2) {
    var otherPtr = Object.values(layerdict.pointerStates).filter((ptr) => ptr != thisPtr)[0];

    var oldDist = Math.sqrt(Math.pow(thisPtr.lastX - otherPtr.lastX, 2) + Math.pow(thisPtr.lastY - otherPtr.lastY, 2));
    var newDist = Math.sqrt(Math.pow(e.offsetX - otherPtr.lastX, 2) + Math.pow(e.offsetY - otherPtr.lastY, 2));

    var scaleFactor = newDist / oldDist;

    if (scaleFactor != NaN) {
      layerdict.transform.zoom *= scaleFactor;

      var zoomd = (1 - scaleFactor) / layerdict.transform.zoom;
      layerdict.transform.panx += devicePixelRatio * otherPtr.lastX * zoomd;
      layerdict.transform.pany += devicePixelRatio * otherPtr.lastY * zoomd;
    }
  }

  thisPtr.lastX = e.offsetX;
  thisPtr.lastY = e.offsetY;

  if (settings.redrawOnDrag) {
    redrawCanvas(layerdict);
  }
}

function handleMouseWheel(e, layerdict) {
  e.preventDefault();
  e.stopPropagation();
  var t = layerdict.transform;
  var wheeldelta = e.deltaY;
  if (e.deltaMode == 1) {
    // FF only, scroll by lines
    wheeldelta *= 30;
  } else if (e.deltaMode == 2) {
    wheeldelta *= 300;
  }
  var m = Math.pow(1.1, -wheeldelta / 40);
  // Limit amount of zoom per tick.
  if (m > 2) {
    m = 2;
  } else if (m < 0.5) {
    m = 0.5;
  }
  t.zoom *= m;
  var zoomd = (1 - m) / t.zoom;
  t.panx += devicePixelRatio * e.offsetX * zoomd;
  t.pany += devicePixelRatio * e.offsetY * zoomd;
  redrawCanvas(layerdict);
}

function addMouseHandlers(div, layerdict) {
  div.addEventListener("pointerdown", function(e) {
    handlePointerDown(e, layerdict);
  });
  div.addEventListener("pointermove", function(e) {
    handlePointerMove(e, layerdict);
  });
  div.addEventListener("pointerup", function(e) {
    handlePointerUp(e, layerdict);
  });
  var pointerleave = function(e) {
    handlePointerLeave(e, layerdict);
  }
  div.addEventListener("pointercancel", pointerleave);
  div.addEventListener("pointerleave", pointerleave);
  div.addEventListener("pointerout", pointerleave);

  div.onwheel = function(e) {
    handleMouseWheel(e, layerdict);
  }
  for (var element of [div, layerdict.bg, layerdict.fab, layerdict.silk, layerdict.highlight]) {
    element.addEventListener("contextmenu", function(e) {
      e.preventDefault();
    }, false);
  }
}

function setRedrawOnDrag(value) {
  settings.redrawOnDrag = value;
  writeStorage("redrawOnDrag", value);
}

function setBoardRotation(value) {
  settings.boardRotation = value * 5;
  writeStorage("boardRotation", settings.boardRotation);
  document.getElementById("rotationDegree").textContent = settings.boardRotation;
  resizeAll();
}

function setOffsetBackRotation(value) {
  settings.offsetBackRotation = value;
  writeStorage("offsetBackRotation", value);
  resizeAll();
}

function initRender() {
  allcanvas = {
    front: {
      transform: {
        x: 0,
        y: 0,
        s: 1,
        panx: 0,
        pany: 0,
        zoom: 1,
      },
      pointerStates: {},
      anotherPointerTapped: false,
      bg: document.getElementById("F_bg"),
      fab: document.getElementById("F_fab"),
      silk: document.getElementById("F_slk"),
      highlight: document.getElementById("F_hl"),
      layer: "F",
    },
    back: {
      transform: {
        x: 0,
        y: 0,
        s: 1,
        panx: 0,
        pany: 0,
        zoom: 1,
      },
      pointerStates: {},
      anotherPointerTapped: false,
      bg: document.getElementById("B_bg"),
      fab: document.getElementById("B_fab"),
      silk: document.getElementById("B_slk"),
      highlight: document.getElementById("B_hl"),
      layer: "B",
    }
  };
  addMouseHandlers(document.getElementById("frontcanvas"), allcanvas.front);
  addMouseHandlers(document.getElementById("backcanvas"), allcanvas.back);
}

///////////////////////////////////////////////

///////////////////////////////////////////////
/*
 * Table reordering via Drag'n'Drop
 * Inspired by: https://htmldom.dev/drag-and-drop-table-column
 */

function setBomHandlers() {

  const bom = document.getElementById('bomtable');

  let dragName;
  let placeHolderElements;
  let draggingElement;
  let forcePopulation;
  let xOffset;
  let yOffset;
  let wasDragged;

  const mouseUpHandler = function(e) {
    // Delete dragging element
    draggingElement.remove();

    // Make BOM selectable again
    bom.style.removeProperty("userSelect");

    // Remove listeners
    document.removeEventListener('mousemove', mouseMoveHandler);
    document.removeEventListener('mouseup', mouseUpHandler);

    if (wasDragged) {
      // Redraw whole BOM
      populateBomTable();
    }
  }

  const mouseMoveHandler = function(e) {
    // Notice the dragging
    wasDragged = true;

    // Make the dragged element visible
    draggingElement.style.removeProperty("display");

    // Set elements position to mouse position
    draggingElement.style.left = `${e.screenX - xOffset}px`;
    draggingElement.style.top = `${e.screenY - yOffset}px`;

    // Forced redrawing of BOM table
    if (forcePopulation) {
      forcePopulation = false;
      // Copy array
      phe = Array.from(placeHolderElements);
      // populate BOM table again
      populateBomHeader(dragName, phe);
      populateBomBody(dragName, phe);
    }

    // Set up array of hidden columns
    var hiddenColumns = Array.from(settings.hiddenColumns);
    // In the ungrouped mode, quantity don't exist
    if (settings.bommode === "ungrouped")
      hiddenColumns.push("Quantity");
    // If no checkbox fields can be found, we consider them hidden
    if (settings.checkboxes.length == 0)
      hiddenColumns.push("checkboxes");

    // Get table headers and group them into checkboxes, extrafields and normal headers
    const bh = document.getElementById("bomhead");
    headers = Array.from(bh.querySelectorAll("th"))
    headers.shift() // numCol is not part of the columnOrder
    headerGroups = []
    lastCompoundClass = null;
    for (i = 0; i < settings.columnOrder.length; i++) {
      cElem = settings.columnOrder[i];
      if (hiddenColumns.includes(cElem)) {
        // Hidden columns appear as a dummy element
        headerGroups.push([]);
        continue;
      }
      elem = headers.filter(e => getColumnOrderName(e) === cElem)[0];
      if (elem.classList.contains("bom-checkbox")) {
        if (lastCompoundClass === "bom-checkbox") {
          cbGroup = headerGroups.pop();
          cbGroup.push(elem);
          headerGroups.push(cbGroup);
        } else {
          lastCompoundClass = "bom-checkbox";
          headerGroups.push([elem])
        }
      } else {
        headerGroups.push([elem])
      }
    }

    // Copy settings.columnOrder
    var columns = Array.from(settings.columnOrder)

    // Set up array with indices of hidden columns
    var hiddenIndices = hiddenColumns.map(e => settings.columnOrder.indexOf(e));
    var dragIndex = columns.indexOf(dragName);
    var swapIndex = dragIndex;
    var swapDone = false;

    // Check if the current dragged element is swapable with the left or right element
    if (dragIndex > 0) {
      // Get left headers boundingbox
      swapIndex = dragIndex - 1;
      while (hiddenIndices.includes(swapIndex) && swapIndex > 0)
        swapIndex--;
      if (!hiddenIndices.includes(swapIndex)) {
        box = getBoundingClientRectFromMultiple(headerGroups[swapIndex]);
        if (e.clientX < box.left + window.scrollX + (box.width / 2)) {
          swapElement = columns[dragIndex];
          columns.splice(dragIndex, 1);
          columns.splice(swapIndex, 0, swapElement);
          forcePopulation = true;
          swapDone = true;
        }
      }
    }
    if ((!swapDone) && dragIndex < headerGroups.length - 1) {
      // Get right headers boundingbox
      swapIndex = dragIndex + 1;
      while (hiddenIndices.includes(swapIndex))
        swapIndex++;
      if (swapIndex < headerGroups.length) {
        box = getBoundingClientRectFromMultiple(headerGroups[swapIndex]);
        if (e.clientX > box.left + window.scrollX + (box.width / 2)) {
          swapElement = columns[dragIndex];
          columns.splice(dragIndex, 1);
          columns.splice(swapIndex, 0, swapElement);
          forcePopulation = true;
          swapDone = true;
        }
      }
    }

    // Write back change to storage
    if (swapDone) {
      settings.columnOrder = columns
      writeStorage("columnOrder", JSON.stringify(columns));
    }

  }

  const mouseDownHandler = function(e) {
    var target = e.target;
    if (target.tagName.toLowerCase() != "td")
      target = target.parentElement;

    // Used to check if a dragging has ever happened
    wasDragged = false;

    // Create new element which will be displayed as the dragged column
    draggingElement = document.createElement("div")
    draggingElement.classList.add("dragging");
    draggingElement.style.display = "none";
    draggingElement.style.position = "absolute";
    draggingElement.style.overflow = "hidden";

    // Get bomhead and bombody elements
    const bh = document.getElementById("bomhead");
    const bb = document.getElementById("bombody");

    // Get all compound headers for the current column
    var compoundHeaders;
    if (target.classList.contains("bom-checkbox")) {
      compoundHeaders = Array.from(bh.querySelectorAll("th.bom-checkbox"));
    } else {
      compoundHeaders = [target];
    }

    // Create new table which will display the column
    var newTable = document.createElement("table");
    newTable.classList.add("bom");
    newTable.style.background = "white";
    draggingElement.append(newTable);

    // Create new header element
    var newHeader = document.createElement("thead");
    newTable.append(newHeader);

    // Set up array for storing all placeholder elements
    placeHolderElements = [];

    // Add all compound headers to the new thead element and placeholders
    compoundHeaders.forEach(function(h) {
      clone = cloneElementWithDimensions(h);
      newHeader.append(clone);
      placeHolderElements.push(clone);
    });

    // Create new body element
    var newBody = document.createElement("tbody");
    newTable.append(newBody);

    // Get indices for compound headers
    var idxs = compoundHeaders.map(e => getBomTableHeaderIndex(e));

    // For each row in the BOM body...
    var rows = bb.querySelectorAll("tr");
    rows.forEach(function(row) {
      // ..get the cells for the compound column
      const tds = row.querySelectorAll("td");
      var copytds = idxs.map(i => tds[i]);
      // Add them to the new element and the placeholders
      var newRow = document.createElement("tr");
      copytds.forEach(function(td) {
        clone = cloneElementWithDimensions(td);
        newRow.append(clone);
        placeHolderElements.push(clone);
      });
      newBody.append(newRow);
    });

    // Compute width for compound header
    var width = compoundHeaders.reduce((acc, x) => acc + x.clientWidth, 0);
    draggingElement.style.width = `${width}px`;

    // Insert the new dragging element and disable selection on BOM
    bom.insertBefore(draggingElement, null);
    bom.style.userSelect = "none";

    // Determine the mouse position offset
    xOffset = e.screenX - compoundHeaders.reduce((acc, x) => Math.min(acc, x.offsetLeft), compoundHeaders[0].offsetLeft);
    yOffset = e.screenY - compoundHeaders[0].offsetTop;

    // Get name for the column in settings.columnOrder
    dragName = getColumnOrderName(target);

    // Change text and class for placeholder elements
    placeHolderElements = placeHolderElements.map(function(e) {
      newElem = cloneElementWithDimensions(e);
      newElem.textContent = "";
      newElem.classList.add("placeholder");
      return newElem;
    });

    // On next mouse move, the whole BOM needs to be redrawn to show the placeholders
    forcePopulation = true;

    // Add listeners for move and up on mouse
    document.addEventListener('mousemove', mouseMoveHandler);
    document.addEventListener('mouseup', mouseUpHandler);
  }

  // In netlist mode, there is nothing to reorder
  if (settings.bommode === "netlist")
    return;

  // Add mouseDownHandler to every column except the numCol
  bom.querySelectorAll("th")
    .forEach(function(head) {
      if (!head.classList.contains("numCol")) {
        head.onmousedown = mouseDownHandler;
      }
    });

}

function getBoundingClientRectFromMultiple(elements) {
  var elems = Array.from(elements);

  if (elems.length == 0)
    return null;

  var box = elems.shift()
    .getBoundingClientRect();

  elems.forEach(function(elem) {
    var elembox = elem.getBoundingClientRect();
    box.left = Math.min(elembox.left, box.left);
    box.top = Math.min(elembox.top, box.top);
    box.width += elembox.width;
    box.height = Math.max(elembox.height, box.height);
  });

  return box;
}

function cloneElementWithDimensions(elem) {
  var newElem = elem.cloneNode(true);
  newElem.style.height = window.getComputedStyle(elem).height;
  newElem.style.width = window.getComputedStyle(elem).width;
  return newElem;
}

function getBomTableHeaderIndex(elem) {
  const bh = document.getElementById('bomhead');
  const ths = Array.from(bh.querySelectorAll("th"));
  return ths.indexOf(elem);
}

function getColumnOrderName(elem) {
  var cname = elem.getAttribute("col_name");
  if (cname === "bom-checkbox")
    return "checkboxes";
  else
    return cname;
}

function resizableGrid(tablehead) {
  var cols = tablehead.firstElementChild.children;
  var rowWidth = tablehead.offsetWidth;

  for (var i = 1; i < cols.length; i++) {
    if (cols[i].classList.contains("bom-checkbox"))
      continue;
    cols[i].style.width = ((cols[i].clientWidth - paddingDiff(cols[i])) * 100 / rowWidth) + '%';
  }

  for (var i = 1; i < cols.length - 1; i++) {
    var div = document.createElement('div');
    div.className = "column-width-handle";
    cols[i].appendChild(div);
    setListeners(div);
  }

  function setListeners(div) {
    var startX, curCol, nxtCol, curColWidth, nxtColWidth, rowWidth;

    div.addEventListener('mousedown', function(e) {
      e.preventDefault();
      e.stopPropagation();

      curCol = e.target.parentElement;
      nxtCol = curCol.nextElementSibling;
      startX = e.pageX;

      var padding = paddingDiff(curCol);

      rowWidth = curCol.parentElement.offsetWidth;
      curColWidth = curCol.clientWidth - padding;
      nxtColWidth = nxtCol.clientWidth - padding;
    });

    document.addEventListener('mousemove', function(e) {
      if (startX) {
        var diffX = e.pageX - startX;
        diffX = -Math.min(-diffX, curColWidth - 20);
        diffX = Math.min(diffX, nxtColWidth - 20);

        curCol.style.width = ((curColWidth + diffX) * 100 / rowWidth) + '%';
        nxtCol.style.width = ((nxtColWidth - diffX) * 100 / rowWidth) + '%';
        console.log(`${curColWidth + nxtColWidth} ${(curColWidth + diffX) * 100 / rowWidth + (nxtColWidth - diffX) * 100 / rowWidth}`);
      }
    });

    document.addEventListener('mouseup', function(e) {
      curCol = undefined;
      nxtCol = undefined;
      startX = undefined;
      nxtColWidth = undefined;
      curColWidth = undefined
    });
  }

  function paddingDiff(col) {

    if (getStyleVal(col, 'box-sizing') == 'border-box') {
      return 0;
    }

    var padLeft = getStyleVal(col, 'padding-left');
    var padRight = getStyleVal(col, 'padding-right');
    return (parseInt(padLeft) + parseInt(padRight));

  }

  function getStyleVal(elm, css) {
    return (window.getComputedStyle(elm, null).getPropertyValue(css))
  }
}

///////////////////////////////////////////////

///////////////////////////////////////////////
/* DOM manipulation and misc code */

var bomsplit;
var canvassplit;
var initDone = false;
var bomSortFunction = null;
var currentSortColumn = null;
var currentSortOrder = null;
var currentHighlightedRowId;
var highlightHandlers = [];
var footprintIndexToHandler = {};
var netsToHandler = {};
var markedFootprints = new Set();
var highlightedFootprints = [];
var highlightedNet = null;
var lastClicked;

function dbg(html) {
  dbgdiv.innerHTML = html;
}

function redrawIfInitDone() {
  if (initDone) {
    redrawCanvas(allcanvas.front);
    redrawCanvas(allcanvas.back);
  }
}

function padsVisible(value) {
  writeStorage("padsVisible", value);
  settings.renderPads = value;
  redrawIfInitDone();
}

function referencesVisible(value) {
  writeStorage("referencesVisible", value);
  settings.renderReferences = value;
  redrawIfInitDone();
}

function valuesVisible(value) {
  writeStorage("valuesVisible", value);
  settings.renderValues = value;
  redrawIfInitDone();
}

function tracksVisible(value) {
  writeStorage("tracksVisible", value);
  settings.renderTracks = value;
  redrawIfInitDone();
}

function zonesVisible(value) {
  writeStorage("zonesVisible", value);
  settings.renderZones = value;
  redrawIfInitDone();
}

function dnpOutline(value) {
  writeStorage("dnpOutline", value);
  settings.renderDnpOutline = value;
  redrawIfInitDone();
}

function setDarkMode(value) {
  if (value) {
    topmostdiv.classList.add("dark");
  } else {
    topmostdiv.classList.remove("dark");
  }
  writeStorage("darkmode", value);
  settings.darkMode = value;
  redrawIfInitDone();
  if (initDone) {
    populateBomTable();
  }
}

function setShowBOMColumn(field, value) {
  if (field === "references") {
    var rl = document.getElementById("reflookup");
    rl.disabled = !value;
    if (!value) {
      rl.value = "";
      updateRefLookup("");
    }
  }

  var n = settings.hiddenColumns.indexOf(field);
  if (value) {
    if (n != -1) {
      settings.hiddenColumns.splice(n, 1);
    }
  } else {
    if (n == -1) {
      settings.hiddenColumns.push(field);
    }
  }

  writeStorage("hiddenColumns", JSON.stringify(settings.hiddenColumns));

  if (initDone) {
    populateBomTable();
  }

  redrawIfInitDone();
}


function setFullscreen(value) {
  if (value) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function fabricationVisible(value) {
  writeStorage("fabricationVisible", value);
  settings.renderFabrication = value;
  redrawIfInitDone();
}

function silkscreenVisible(value) {
  writeStorage("silkscreenVisible", value);
  settings.renderSilkscreen = value;
  redrawIfInitDone();
}

function setHighlightPin1(value) {
  writeStorage("highlightpin1", value);
  settings.highlightpin1 = value;
  redrawIfInitDone();
}

function getStoredCheckboxRefs(checkbox) {
  function convert(ref) {
    var intref = parseInt(ref);
    if (isNaN(intref)) {
      for (var i = 0; i < pcbdata.footprints.length; i++) {
        if (pcbdata.footprints[i].ref == ref) {
          return i;
        }
      }
      return -1;
    } else {
      return intref;
    }
  }
  if (!(checkbox in settings.checkboxStoredRefs)) {
    var val = readStorage("checkbox_" + checkbox);
    settings.checkboxStoredRefs[checkbox] = val ? val : "";
  }
  if (!settings.checkboxStoredRefs[checkbox]) {
    return new Set();
  } else {
    return new Set(settings.checkboxStoredRefs[checkbox].split(",").map(r => convert(r)).filter(a => a >= 0));
  }
}

function getCheckboxState(checkbox, references) {
  var storedRefsSet = getStoredCheckboxRefs(checkbox);
  var currentRefsSet = new Set(references.map(r => r[1]));
  // Get difference of current - stored
  var difference = new Set(currentRefsSet);
  for (ref of storedRefsSet) {
    difference.delete(ref);
  }
  if (difference.size == 0) {
    // All the current refs are stored
    return "checked";
  } else if (difference.size == currentRefsSet.size) {
    // None of the current refs are stored
    return "unchecked";
  } else {
    // Some of the refs are stored
    return "indeterminate";
  }
}

function setBomCheckboxState(checkbox, element, references) {
  var state = getCheckboxState(checkbox, references);
  element.checked = (state == "checked");
  element.indeterminate = (state == "indeterminate");
}

function createCheckboxChangeHandler(checkbox, references, row) {
  return function () {
    refsSet = getStoredCheckboxRefs(checkbox);
    var markWhenChecked = settings.markWhenChecked == checkbox;
    eventArgs = {
      checkbox: checkbox,
      refs: references,
    }
    if (this.checked) {
      // checkbox ticked
      for (var ref of references) {
        refsSet.add(ref[1]);
      }
      if (markWhenChecked) {
        row.classList.add("checked");
        for (var ref of references) {
          markedFootprints.add(ref[1]);
        }
        drawHighlights();
      }
      eventArgs.state = 'checked';
    } else {
      // checkbox unticked
      for (var ref of references) {
        refsSet.delete(ref[1]);
      }
      if (markWhenChecked) {
        row.classList.remove("checked");
        for (var ref of references) {
          markedFootprints.delete(ref[1]);
        }
        drawHighlights();
      }
      eventArgs.state = 'unchecked';
    }
    settings.checkboxStoredRefs[checkbox] = [...refsSet].join(",");
    writeStorage("checkbox_" + checkbox, settings.checkboxStoredRefs[checkbox]);
    updateCheckboxStats(checkbox);
    EventHandler.emitEvent(IBOM_EVENT_TYPES.CHECKBOX_CHANGE_EVENT, eventArgs);
  }
}

function clearHighlightedFootprints() {
  if (currentHighlightedRowId) {
    document.getElementById(currentHighlightedRowId).classList.remove("highlighted");
    currentHighlightedRowId = null;
    highlightedFootprints = [];
    highlightedNet = null;
  }
}

function createRowHighlightHandler(rowid, refs, net) {
  return function () {
    if (currentHighlightedRowId) {
      if (currentHighlightedRowId == rowid) {
        return;
      }
      document.getElementById(currentHighlightedRowId).classList.remove("highlighted");
    }
    document.getElementById(rowid).classList.add("highlighted");
    currentHighlightedRowId = rowid;
    highlightedFootprints = refs ? refs.map(r => r[1]) : [];
    highlightedNet = net;
    drawHighlights();
    EventHandler.emitEvent(
      IBOM_EVENT_TYPES.HIGHLIGHT_EVENT, {
      rowid: rowid,
      refs: refs,
      net: net
    });
  }
}

function updateNetColors() {
  writeStorage("netColors", JSON.stringify(settings.netColors));
  redrawIfInitDone();
}

function netColorChangeHandler(net) {
  return (event) => {
    settings.netColors[net] = event.target.value;
    updateNetColors();
  }
}

function netColorRightClick(net) {
  return (event) => {
    if(event.button == 2) {
      event.preventDefault();
      event.stopPropagation();

      var style = getComputedStyle(topmostdiv);
      var defaultNetColor = style.getPropertyValue('--track-color').trim();
      event.target.value = defaultNetColor;
      delete settings.netColors[net];
      updateNetColors();
    }
  }
}

function entryMatches(entry) {
  if (settings.bommode == "netlist") {
    // entry is just a net name
    return entry.toLowerCase().indexOf(filter) >= 0;
  }
  // check refs
  if (!settings.hiddenColumns.includes("references")) {
    for (var ref of entry) {
      if (ref[0].toLowerCase().indexOf(filter) >= 0) {
        return true;
      }
    }
  }
  // check fields
  for (var i in config.fields) {
    var f = config.fields[i];
    if (!settings.hiddenColumns.includes(f)) {
      for (var ref of entry) {
        if (String(pcbdata.bom.fields[ref[1]][i]).toLowerCase().indexOf(filter) >= 0) {
          return true;
        }
      }
    }
  }
  return false;
}

function findRefInEntry(entry) {
  return entry.filter(r => r[0].toLowerCase() == reflookup);
}

function highlightFilter(s) {
  if (!filter) {
    return s;
  }
  var parts = s.toLowerCase().split(filter);
  if (parts.length == 1) {
    return s;
  }
  var r = "";
  var pos = 0;
  for (var i in parts) {
    if (i > 0) {
      r += '<mark class="highlight">' +
        s.substring(pos, pos + filter.length) +
        '</mark>';
      pos += filter.length;
    }
    r += s.substring(pos, pos + parts[i].length);
    pos += parts[i].length;
  }
  return r;
}

function checkboxSetUnsetAllHandler(checkboxname) {
  return function () {
    var checkboxnum = 0;
    while (checkboxnum < settings.checkboxes.length &&
      settings.checkboxes[checkboxnum].toLowerCase() != checkboxname.toLowerCase()) {
      checkboxnum++;
    }
    if (checkboxnum >= settings.checkboxes.length) {
      return;
    }
    var allset = true;
    var checkbox;
    var row;
    for (row of bombody.childNodes) {
      checkbox = row.childNodes[checkboxnum + 1].childNodes[0];
      if (!checkbox.checked || checkbox.indeterminate) {
        allset = false;
        break;
      }
    }
    for (row of bombody.childNodes) {
      checkbox = row.childNodes[checkboxnum + 1].childNodes[0];
      checkbox.checked = !allset;
      checkbox.indeterminate = false;
      checkbox.onchange();
    }
  }
}

function createColumnHeader(name, cls, comparator, is_checkbox = false) {
  var th = document.createElement("TH");
  th.innerHTML = name;
  th.classList.add(cls);
  if (is_checkbox)
    th.setAttribute("col_name", "bom-checkbox");
  else
    th.setAttribute("col_name", name);
  var span = document.createElement("SPAN");
  span.classList.add("sortmark");
  span.classList.add("none");
  th.appendChild(span);
  var spacer = document.createElement("div");
  spacer.className = "column-spacer";
  th.appendChild(spacer);
  spacer.onclick = function () {
    if (currentSortColumn && th !== currentSortColumn) {
      // Currently sorted by another column
      currentSortColumn.childNodes[1].classList.remove(currentSortOrder);
      currentSortColumn.childNodes[1].classList.add("none");
      currentSortColumn = null;
      currentSortOrder = null;
    }
    if (currentSortColumn && th === currentSortColumn) {
      // Already sorted by this column
      if (currentSortOrder == "asc") {
        // Sort by this column, descending order
        bomSortFunction = function (a, b) {
          return -comparator(a, b);
        }
        currentSortColumn.childNodes[1].classList.remove("asc");
        currentSortColumn.childNodes[1].classList.add("desc");
        currentSortOrder = "desc";
      } else {
        // Unsort
        bomSortFunction = null;
        currentSortColumn.childNodes[1].classList.remove("desc");
        currentSortColumn.childNodes[1].classList.add("none");
        currentSortColumn = null;
        currentSortOrder = null;
      }
    } else {
      // Sort by this column, ascending order
      bomSortFunction = comparator;
      currentSortColumn = th;
      currentSortColumn.childNodes[1].classList.remove("none");
      currentSortColumn.childNodes[1].classList.add("asc");
      currentSortOrder = "asc";
    }
    populateBomBody();
  }
  if (is_checkbox) {
    spacer.onclick = fancyDblClickHandler(
      spacer, spacer.onclick, checkboxSetUnsetAllHandler(name));
  }
  return th;
}

function populateBomHeader(placeHolderColumn = null, placeHolderElements = null) {
  while (bomhead.firstChild) {
    bomhead.removeChild(bomhead.firstChild);
  }
  var tr = document.createElement("TR");
  var th = document.createElement("TH");
  th.classList.add("numCol");

  var vismenu = document.createElement("div");
  vismenu.id = "vismenu";
  vismenu.classList.add("menu");

  var visbutton = document.createElement("div");
  visbutton.classList.add("visbtn");
  visbutton.classList.add("hideonprint");

  var viscontent = document.createElement("div");
  viscontent.classList.add("menu-content");
  viscontent.id = "vismenu-content";

  settings.columnOrder.forEach(column => {
    if (typeof column !== "string")
      return;

    // Skip empty columns
    if (column === "checkboxes" && settings.checkboxes.length == 0)
      return;
    else if (column === "Quantity" && settings.bommode == "ungrouped")
      return;

    var label = document.createElement("label");
    label.classList.add("menu-label");

    var input = document.createElement("input");
    input.classList.add("visibility_checkbox");
    input.type = "checkbox";
    input.onchange = function (e) {
      setShowBOMColumn(column, e.target.checked)
    };
    input.checked = !(settings.hiddenColumns.includes(column));

    label.appendChild(input);
    if (column.length > 0)
      label.append(column[0].toUpperCase() + column.slice(1));

    viscontent.appendChild(label);
  });

  viscontent.childNodes[0].classList.add("menu-label-top");

  vismenu.appendChild(visbutton);
  if (settings.bommode != "netlist") {
    vismenu.appendChild(viscontent);
    th.appendChild(vismenu);
  }
  tr.appendChild(th);

  var checkboxCompareClosure = function (checkbox) {
    return (a, b) => {
      var stateA = getCheckboxState(checkbox, a);
      var stateB = getCheckboxState(checkbox, b);
      if (stateA > stateB) return -1;
      if (stateA < stateB) return 1;
      return 0;
    }
  }
  var stringFieldCompareClosure = function (fieldIndex) {
    return (a, b) => {
      var fa = pcbdata.bom.fields[a[0][1]][fieldIndex];
      var fb = pcbdata.bom.fields[b[0][1]][fieldIndex];
      if (fa != fb) return fa > fb ? 1 : -1;
      else return 0;
    }
  }
  var referenceRegex = /(?<prefix>[^0-9]+)(?<number>[0-9]+)/;
  var compareRefs = (a, b) => {
    var ra = referenceRegex.exec(a);
    var rb = referenceRegex.exec(b);
    if (ra === null || rb === null) {
      if (a != b) return a > b ? 1 : -1;
      return 0;
    } else {
      if (ra.groups.prefix != rb.groups.prefix) {
        return ra.groups.prefix > rb.groups.prefix ? 1 : -1;
      }
      if (ra.groups.number != rb.groups.number) {
        return parseInt(ra.groups.number) > parseInt(rb.groups.number) ? 1 : -1;
      }
      return 0;
    }
  }
  if (settings.bommode == "netlist") {
    tr.appendChild(createColumnHeader("Net name", "bom-netname", (a, b) => {
      if (a > b) return -1;
      if (a < b) return 1;
      return 0;
    }));
    tr.appendChild(createColumnHeader("Color", "bom-color", (a, b) => {
      return 0;
    }));
  } else {
    // Filter hidden columns
    var columns = settings.columnOrder.filter(e => !settings.hiddenColumns.includes(e));
    var valueIndex = config.fields.indexOf("Value");
    var footprintIndex = config.fields.indexOf("Footprint");
    columns.forEach((column) => {
      if (column === placeHolderColumn) {
        var n = 1;
        if (column === "checkboxes")
          n = settings.checkboxes.length;
        for (i = 0; i < n; i++) {
          td = placeHolderElements.shift();
          tr.appendChild(td);
        }
        return;
      } else if (column === "checkboxes") {
        for (var checkbox of settings.checkboxes) {
          th = createColumnHeader(
            checkbox, "bom-checkbox", checkboxCompareClosure(checkbox), true);
          tr.appendChild(th);
        }
      } else if (column === "References") {
        tr.appendChild(createColumnHeader("References", "references", (a, b) => {
          var i = 0;
          while (i < a.length && i < b.length) {
            if (a[i] != b[i]) return compareRefs(a[i][0], b[i][0]);
            i++;
          }
          return a.length - b.length;
        }));
      } else if (column === "Value") {
        tr.appendChild(createColumnHeader("Value", "value", (a, b) => {
          var ra = a[0][1], rb = b[0][1];
          return valueCompare(
            pcbdata.bom.parsedValues[ra], pcbdata.bom.parsedValues[rb],
            pcbdata.bom.fields[ra][valueIndex], pcbdata.bom.fields[rb][valueIndex]);
        }));
        return;
      } else if (column === "Footprint") {
        tr.appendChild(createColumnHeader(
          "Footprint", "footprint", stringFieldCompareClosure(footprintIndex)));
      } else if (column === "Quantity" && settings.bommode == "grouped") {
        tr.appendChild(createColumnHeader("Quantity", "quantity", (a, b) => {
          return a.length - b.length;
        }));
      } else {
        // Other fields
        var i = config.fields.indexOf(column);
        if (i < 0)
          return;
        tr.appendChild(createColumnHeader(
          column, `field${i + 1}`, stringFieldCompareClosure(i)));
      }
    });
  }
  bomhead.appendChild(tr);
}

function populateBomBody(placeholderColumn = null, placeHolderElements = null) {
  const urlRegex = /^(https?:\/\/[^\s\/$.?#][^\s]*|file:\/\/([a-zA-Z]:|\/)[^\x00]+)$/;
  while (bom.firstChild) {
    bom.removeChild(bom.firstChild);
  }
  highlightHandlers = [];
  footprintIndexToHandler = {};
  netsToHandler = {};
  currentHighlightedRowId = null;
  var first = true;
  var style = getComputedStyle(topmostdiv);
  var defaultNetColor = style.getPropertyValue('--track-color').trim();
  if (settings.bommode == "netlist") {
    bomtable = pcbdata.nets.slice();
  } else {
    switch (settings.canvaslayout) {
      case 'F':
        bomtable = pcbdata.bom.F.slice();
        break;
      case 'FB':
        bomtable = pcbdata.bom.both.slice();
        break;
      case 'B':
        bomtable = pcbdata.bom.B.slice();
        break;
    }
    if (settings.bommode == "ungrouped") {
      // expand bom table
      expandedTable = []
      for (var bomentry of bomtable) {
        for (var ref of bomentry) {
          expandedTable.push([ref]);
        }
      }
      bomtable = expandedTable;
    }
  }
  if (bomSortFunction) {
    bomtable = bomtable.sort(bomSortFunction);
  }
  for (var i in bomtable) {
    var bomentry = bomtable[i];
    if (filter && !entryMatches(bomentry)) {
      continue;
    }
    var references = null;
    var netname = null;
    var tr = document.createElement("TR");
    var td = document.createElement("TD");
    var rownum = +i + 1;
    tr.id = "bomrow" + rownum;
    td.textContent = rownum;
    tr.appendChild(td);
    if (settings.bommode == "netlist") {
      netname = bomentry;
      td = document.createElement("TD");
      td.innerHTML = highlightFilter(netname ? netname : "&lt;no net&gt;");
      tr.appendChild(td);
      var color = settings.netColors[netname] || defaultNetColor;
      td = document.createElement("TD");
      var colorBox = document.createElement("INPUT");
      colorBox.type = "color";
      colorBox.value = color;
      colorBox.onchange = netColorChangeHandler(netname);
      colorBox.onmouseup = netColorRightClick(netname);
      colorBox.oncontextmenu = (e) => e.preventDefault();
      td.appendChild(colorBox);
      td.classList.add("color-column");
      tr.appendChild(td);
    } else {
      if (reflookup) {
        references = findRefInEntry(bomentry);
        if (references.length == 0) {
          continue;
        }
      } else {
        references = bomentry;
      }
      // Filter hidden columns
      var columns = settings.columnOrder.filter(e => !settings.hiddenColumns.includes(e));
      columns.forEach((column) => {
        if (column === placeholderColumn) {
          var n = 1;
          if (column === "checkboxes")
            n = settings.checkboxes.length;
          for (i = 0; i < n; i++) {
            td = placeHolderElements.shift();
            tr.appendChild(td);
          }
          return;
        } else if (column === "checkboxes") {
          for (var checkbox of settings.checkboxes) {
            if (checkbox) {
              td = document.createElement("TD");
              var input = document.createElement("input");
              input.type = "checkbox";
              input.onchange = createCheckboxChangeHandler(checkbox, references, tr);
              setBomCheckboxState(checkbox, input, references);
              if (input.checked && settings.markWhenChecked == checkbox) {
                tr.classList.add("checked");
              }
              td.appendChild(input);
              tr.appendChild(td);
            }
          }
        } else if (column === "References") {
          td = document.createElement("TD");
          td.innerHTML = highlightFilter(references.map(r => r[0]).join(", "));
          tr.appendChild(td);
        } else if (column === "Quantity" && settings.bommode == "grouped") {
          // Quantity
          td = document.createElement("TD");
          td.textContent = references.length;
          tr.appendChild(td);
        } else {
          // All the other fields
          var field_index = config.fields.indexOf(column)
          if (field_index < 0)
            return;
          var valueSet = new Set();
          references.map(r => r[1]).forEach((id) => valueSet.add(pcbdata.bom.fields[id][field_index]));
          td = document.createElement("TD");
          var output = new Array();
          for (let item of valueSet) {
            const visible = highlightFilter(String(item));
            if (typeof item === 'string' && item.match(urlRegex)) {
              output.push(`<a href="${item}" target="_blank">${visible}</a>`);
            } else {
              output.push(visible);
            }
          }
          td.innerHTML = output.join(", ");
          tr.appendChild(td);
        }
      });
    }
    bom.appendChild(tr);
    var handler = createRowHighlightHandler(tr.id, references, netname);
    tr.onmousemove = handler;
    highlightHandlers.push({
      id: tr.id,
      handler: handler,
    });
    if (references !== null) {
      for (var refIndex of references.map(r => r[1])) {
        footprintIndexToHandler[refIndex] = handler;
      }
    }
    if (netname !== null) {
      netsToHandler[netname] = handler;
    }
    if ((filter || reflookup) && first) {
      handler();
      first = false;
    }
  }
  EventHandler.emitEvent(
    IBOM_EVENT_TYPES.BOM_BODY_CHANGE_EVENT, {
    filter: filter,
    reflookup: reflookup,
    checkboxes: settings.checkboxes,
    bommode: settings.bommode,
  });
}

function highlightPreviousRow() {
  if (!currentHighlightedRowId) {
    highlightHandlers[highlightHandlers.length - 1].handler();
  } else {
    if (highlightHandlers.length > 1 &&
      highlightHandlers[0].id == currentHighlightedRowId) {
      highlightHandlers[highlightHandlers.length - 1].handler();
    } else {
      for (var i = 0; i < highlightHandlers.length - 1; i++) {
        if (highlightHandlers[i + 1].id == currentHighlightedRowId) {
          highlightHandlers[i].handler();
          break;
        }
      }
    }
  }
  smoothScrollToRow(currentHighlightedRowId);
}

function highlightNextRow() {
  if (!currentHighlightedRowId) {
    highlightHandlers[0].handler();
  } else {
    if (highlightHandlers.length > 1 &&
      highlightHandlers[highlightHandlers.length - 1].id == currentHighlightedRowId) {
      highlightHandlers[0].handler();
    } else {
      for (var i = 1; i < highlightHandlers.length; i++) {
        if (highlightHandlers[i - 1].id == currentHighlightedRowId) {
          highlightHandlers[i].handler();
          break;
        }
      }
    }
  }
  smoothScrollToRow(currentHighlightedRowId);
}

function populateBomTable() {
  populateBomHeader();
  populateBomBody();
  setBomHandlers();
  resizableGrid(bomhead);
}

function footprintsClicked(footprintIndexes) {
  var lastClickedIndex = footprintIndexes.indexOf(lastClicked);
  for (var i = 1; i <= footprintIndexes.length; i++) {
    var refIndex = footprintIndexes[(lastClickedIndex + i) % footprintIndexes.length];
    if (refIndex in footprintIndexToHandler) {
      lastClicked = refIndex;
      footprintIndexToHandler[refIndex]();
      smoothScrollToRow(currentHighlightedRowId);
      break;
    }
  }
}

function netClicked(net) {
  if (net in netsToHandler) {
    netsToHandler[net]();
    smoothScrollToRow(currentHighlightedRowId);
  } else {
    clearHighlightedFootprints();
    highlightedNet = net;
    drawHighlights();
  }
}

function updateFilter(input) {
  filter = input.toLowerCase();
  populateBomTable();
}

function updateRefLookup(input) {
  reflookup = input.toLowerCase();
  populateBomTable();
}

function changeCanvasLayout(layout) {
  document.getElementById("fl-btn").classList.remove("depressed");
  document.getElementById("fb-btn").classList.remove("depressed");
  document.getElementById("bl-btn").classList.remove("depressed");
  switch (layout) {
    case 'F':
      document.getElementById("fl-btn").classList.add("depressed");
      if (settings.bomlayout != "bom-only") {
        canvassplit.collapse(1);
      }
      break;
    case 'B':
      document.getElementById("bl-btn").classList.add("depressed");
      if (settings.bomlayout != "bom-only") {
        canvassplit.collapse(0);
      }
      break;
    default:
      document.getElementById("fb-btn").classList.add("depressed");
      if (settings.bomlayout != "bom-only") {
        canvassplit.setSizes([50, 50]);
      }
  }
  settings.canvaslayout = layout;
  writeStorage("canvaslayout", layout);
  resizeAll();
  changeBomMode(settings.bommode);
}

function populateMetadata() {
  document.getElementById("title").innerHTML = pcbdata.metadata.title;
  document.getElementById("revision").innerHTML = "Rev: " + pcbdata.metadata.revision;
  document.getElementById("company").innerHTML = pcbdata.metadata.company;
  document.getElementById("filedate").innerHTML = pcbdata.metadata.date;
  if (pcbdata.metadata.title != "") {
    document.title = pcbdata.metadata.title + " BOM";
  }
  // Calculate board stats
  var fp_f = 0,
    fp_b = 0,
    pads_f = 0,
    pads_b = 0,
    pads_th = 0;
  for (var i = 0; i < pcbdata.footprints.length; i++) {
    if (pcbdata.bom.skipped.includes(i)) continue;
    var mod = pcbdata.footprints[i];
    if (mod.layer == "F") {
      fp_f++;
    } else {
      fp_b++;
    }
    for (var pad of mod.pads) {
      if (pad.type == "th") {
        pads_th++;
      } else {
        if (pad.layers.includes("F")) {
          pads_f++;
        }
        if (pad.layers.includes("B")) {
          pads_b++;
        }
      }
    }
  }
  document.getElementById("stats-components-front").innerHTML = fp_f;
  document.getElementById("stats-components-back").innerHTML = fp_b;
  document.getElementById("stats-components-total").innerHTML = fp_f + fp_b;
  document.getElementById("stats-groups-front").innerHTML = pcbdata.bom.F.length;
  document.getElementById("stats-groups-back").innerHTML = pcbdata.bom.B.length;
  document.getElementById("stats-groups-total").innerHTML = pcbdata.bom.both.length;
  document.getElementById("stats-smd-pads-front").innerHTML = pads_f;
  document.getElementById("stats-smd-pads-back").innerHTML = pads_b;
  document.getElementById("stats-smd-pads-total").innerHTML = pads_f + pads_b;
  document.getElementById("stats-th-pads").innerHTML = pads_th;
  // Update version string
  document.getElementById("github-link").innerHTML = "InteractiveHtmlBom&nbsp;" +
    /^v\d+\.\d+/.exec(pcbdata.ibom_version)[0];
}

function changeBomLayout(layout) {
  document.getElementById("bom-btn").classList.remove("depressed");
  document.getElementById("lr-btn").classList.remove("depressed");
  document.getElementById("tb-btn").classList.remove("depressed");
  switch (layout) {
    case 'bom-only':
      document.getElementById("bom-btn").classList.add("depressed");
      if (bomsplit) {
        bomsplit.destroy();
        bomsplit = null;
        canvassplit.destroy();
        canvassplit = null;
      }
      document.getElementById("frontcanvas").style.display = "none";
      document.getElementById("backcanvas").style.display = "none";
      document.getElementById("topmostdiv").style.height = "";
      document.getElementById("topmostdiv").style.display = "block";
      break;
    case 'top-bottom':
      document.getElementById("tb-btn").classList.add("depressed");
      document.getElementById("frontcanvas").style.display = "";
      document.getElementById("backcanvas").style.display = "";
      document.getElementById("topmostdiv").style.height = "100%";
      document.getElementById("topmostdiv").style.display = "flex";
      document.getElementById("bomdiv").classList.remove("split-horizontal");
      document.getElementById("canvasdiv").classList.remove("split-horizontal");
      document.getElementById("frontcanvas").classList.add("split-horizontal");
      document.getElementById("backcanvas").classList.add("split-horizontal");
      if (bomsplit) {
        bomsplit.destroy();
        bomsplit = null;
        canvassplit.destroy();
        canvassplit = null;
      }
      bomsplit = Split(['#bomdiv', '#canvasdiv'], {
        sizes: [50, 50],
        onDragEnd: resizeAll,
        direction: "vertical",
        gutterSize: 5
      });
      canvassplit = Split(['#frontcanvas', '#backcanvas'], {
        sizes: [50, 50],
        gutterSize: 5,
        onDragEnd: resizeAll
      });
      break;
    case 'left-right':
      document.getElementById("lr-btn").classList.add("depressed");
      document.getElementById("frontcanvas").style.display = "";
      document.getElementById("backcanvas").style.display = "";
      document.getElementById("topmostdiv").style.height = "100%";
      document.getElementById("topmostdiv").style.display = "flex";
      document.getElementById("bomdiv").classList.add("split-horizontal");
      document.getElementById("canvasdiv").classList.add("split-horizontal");
      document.getElementById("frontcanvas").classList.remove("split-horizontal");
      document.getElementById("backcanvas").classList.remove("split-horizontal");
      if (bomsplit) {
        bomsplit.destroy();
        bomsplit = null;
        canvassplit.destroy();
        canvassplit = null;
      }
      bomsplit = Split(['#bomdiv', '#canvasdiv'], {
        sizes: [50, 50],
        onDragEnd: resizeAll,
        gutterSize: 5
      });
      canvassplit = Split(['#frontcanvas', '#backcanvas'], {
        sizes: [50, 50],
        gutterSize: 5,
        direction: "vertical",
        onDragEnd: resizeAll
      });
  }
  settings.bomlayout = layout;
  writeStorage("bomlayout", layout);
  changeCanvasLayout(settings.canvaslayout);
}

function changeBomMode(mode) {
  document.getElementById("bom-grouped-btn").classList.remove("depressed");
  document.getElementById("bom-ungrouped-btn").classList.remove("depressed");
  document.getElementById("bom-netlist-btn").classList.remove("depressed");
  var chkbxs = document.getElementsByClassName("visibility_checkbox");

  switch (mode) {
    case 'grouped':
      document.getElementById("bom-grouped-btn").classList.add("depressed");
      for (var i = 0; i < chkbxs.length; i++) {
        chkbxs[i].disabled = false;
      }
      break;
    case 'ungrouped':
      document.getElementById("bom-ungrouped-btn").classList.add("depressed");
      for (var i = 0; i < chkbxs.length; i++) {
        chkbxs[i].disabled = false;
      }
      break;
    case 'netlist':
      document.getElementById("bom-netlist-btn").classList.add("depressed");
      for (var i = 0; i < chkbxs.length; i++) {
        chkbxs[i].disabled = true;
      }
  }

  writeStorage("bommode", mode);
  if (mode != settings.bommode) {
    settings.bommode = mode;
    bomSortFunction = null;
    currentSortColumn = null;
    currentSortOrder = null;
    clearHighlightedFootprints();
  }
  populateBomTable();
}

function focusFilterField() {
  focusInputField(document.getElementById("filter"));
}

function focusRefLookupField() {
  focusInputField(document.getElementById("reflookup"));
}

function toggleBomCheckbox(bomrowid, checkboxnum) {
  if (!bomrowid || checkboxnum > settings.checkboxes.length) {
    return;
  }
  var bomrow = document.getElementById(bomrowid);
  var checkbox = bomrow.childNodes[checkboxnum].childNodes[0];
  checkbox.checked = !checkbox.checked;
  checkbox.indeterminate = false;
  checkbox.onchange();
}

function checkBomCheckbox(bomrowid, checkboxname) {
  var checkboxnum = 0;
  while (checkboxnum < settings.checkboxes.length &&
    settings.checkboxes[checkboxnum].toLowerCase() != checkboxname.toLowerCase()) {
    checkboxnum++;
  }
  if (!bomrowid || checkboxnum >= settings.checkboxes.length) {
    return;
  }
  var bomrow = document.getElementById(bomrowid);
  var checkbox = bomrow.childNodes[checkboxnum + 1].childNodes[0];
  checkbox.checked = true;
  checkbox.indeterminate = false;
  checkbox.onchange();
}

function setBomCheckboxes(value) {
  writeStorage("bomCheckboxes", value);
  settings.checkboxes = value.split(",").map((e) => e.trim()).filter((e) => e);
  prepCheckboxes();
  populateMarkWhenCheckedOptions();
  setMarkWhenChecked(settings.markWhenChecked);
}

function setMarkWhenChecked(value) {
  writeStorage("markWhenChecked", value);
  settings.markWhenChecked = value;
  markedFootprints.clear();
  for (var ref of (value ? getStoredCheckboxRefs(value) : [])) {
    markedFootprints.add(ref);
  }
  populateBomTable();
  drawHighlights();
}

function prepCheckboxes() {
  var table = document.getElementById("checkbox-stats");
  while (table.childElementCount > 1) {
    table.removeChild(table.lastChild);
  }
  if (settings.checkboxes.length) {
    table.style.display = "";
  } else {
    table.style.display = "none";
  }
  for (var checkbox of settings.checkboxes) {
    var tr = document.createElement("TR");
    var td = document.createElement("TD");
    td.innerHTML = checkbox;
    tr.appendChild(td);
    td = document.createElement("TD");
    td.id = "checkbox-stats-" + checkbox;
    var progressbar = document.createElement("div");
    progressbar.classList.add("bar");
    td.appendChild(progressbar);
    var text = document.createElement("div");
    text.classList.add("text");
    td.appendChild(text);
    tr.appendChild(td);
    table.appendChild(tr);
    updateCheckboxStats(checkbox);
  }
}

function populateMarkWhenCheckedOptions() {
  var container = document.getElementById("markWhenCheckedContainer");

  if (settings.checkboxes.length == 0) {
    container.parentElement.style.display = "none";
    return;
  }

  container.innerHTML = '';
  container.parentElement.style.display = "inline-block";

  function createOption(name, displayName) {
    var id = "markWhenChecked-" + name;

    var div = document.createElement("div");
    div.classList.add("radio-container");

    var input = document.createElement("input");
    input.type = "radio";
    input.name = "markWhenChecked";
    input.value = name;
    input.id = id;
    input.onchange = () => setMarkWhenChecked(name);
    div.appendChild(input);

    // Preserve the selected element when the checkboxes change
    if (name == settings.markWhenChecked) {
      input.checked = true;
    }

    var label = document.createElement("label");
    label.innerHTML = displayName;
    label.htmlFor = id;
    div.appendChild(label);

    container.appendChild(div);
  }
  createOption("", "None");
  for (var checkbox of settings.checkboxes) {
    createOption(checkbox, checkbox);
  }
}

function updateCheckboxStats(checkbox) {
  var checked = getStoredCheckboxRefs(checkbox).size;
  var total = pcbdata.footprints.length - pcbdata.bom.skipped.length;
  var percent = checked * 100.0 / total;
  var td = document.getElementById("checkbox-stats-" + checkbox);
  td.firstChild.style.width = percent + "%";
  td.lastChild.innerHTML = checked + "/" + total + " (" + Math.round(percent) + "%)";
}

function constrain(number, min, max){
  return Math.min(Math.max(parseInt(number), min), max);
}

document.onkeydown = function (e) {
  switch (e.key) {
    case "n":
      if (document.activeElement.type == "text") {
        return;
      }
      if (currentHighlightedRowId !== null) {
        checkBomCheckbox(currentHighlightedRowId, "placed");
        highlightNextRow();
        e.preventDefault();
      }
      break;
    case "ArrowUp":
      highlightPreviousRow();
      e.preventDefault();
      break;
    case "ArrowDown":
      highlightNextRow();
      e.preventDefault();
      break;
    case "ArrowLeft":
    case "ArrowRight":
      if (document.activeElement.type != "text"){
        e.preventDefault();
        let boardRotationElement = document.getElementById("boardRotation")
        settings.boardRotation = parseInt(boardRotationElement.value);  // degrees / 5
        if (e.key == "ArrowLeft"){
            settings.boardRotation += 3;  // 15 degrees
        }
        else{
            settings.boardRotation -= 3;
        }
        settings.boardRotation = constrain(settings.boardRotation, boardRotationElement.min, boardRotationElement.max);
        boardRotationElement.value = settings.boardRotation
        setBoardRotation(settings.boardRotation);
      }
      break;
    default:
      break;
  }
  if (e.altKey) {
    switch (e.key) {
      case "f":
        focusFilterField();
        e.preventDefault();
        break;
      case "r":
        focusRefLookupField();
        e.preventDefault();
        break;
      case "z":
        changeBomLayout("bom-only");
        e.preventDefault();
        break;
      case "x":
        changeBomLayout("left-right");
        e.preventDefault();
        break;
      case "c":
        changeBomLayout("top-bottom");
        e.preventDefault();
        break;
      case "v":
        changeCanvasLayout("F");
        e.preventDefault();
        break;
      case "b":
        changeCanvasLayout("FB");
        e.preventDefault();
        break;
      case "n":
        changeCanvasLayout("B");
        e.preventDefault();
        break;
      default:
        break;
    }
    if (e.key >= '1' && e.key <= '9') {
      toggleBomCheckbox(currentHighlightedRowId, parseInt(e.key));
      e.preventDefault();
    }
  }
}

function hideNetlistButton() {
  document.getElementById("bom-ungrouped-btn").classList.remove("middle-button");
  document.getElementById("bom-ungrouped-btn").classList.add("right-most-button");
  document.getElementById("bom-netlist-btn").style.display = "none";
}

function topToggle() {
  var top = document.getElementById("top");
  var toptoggle = document.getElementById("toptoggle");
  if (top.style.display === "none") {
    top.style.display = "flex";
    toptoggle.classList.remove("flipped");
  } else {
    top.style.display = "none";
    toptoggle.classList.add("flipped");
  }
}

window.onload = function (e) {
  initUtils();
  initRender();
  initStorage();
  initDefaults();
  cleanGutters();
  populateMetadata();
  dbgdiv = document.getElementById("dbg");
  bom = document.getElementById("bombody");
  bomhead = document.getElementById("bomhead");
  filter = "";
  reflookup = "";
  if (!("nets" in pcbdata)) {
    hideNetlistButton();
  }
  initDone = true;
  setBomCheckboxes(document.getElementById("bomCheckboxes").value);
  // Triggers render
  changeBomLayout(settings.bomlayout);

  // Users may leave fullscreen without touching the checkbox. Uncheck.
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement)
      document.getElementById('fullscreenCheckbox').checked = false;
  });
}

window.onresize = resizeAll;
window.matchMedia("print").addListener(resizeAll);

///////////////////////////////////////////////

///////////////////////////////////////////////
// EventHandler.registerCallback(IBOM_EVENT_TYPES.BOM_BODY_CHANGE_EVENT, () => {
//     for(var tr of bom.childNodes) {
//         tr.onclick = tr.onmousemove;
//         tr.onmousemove = null;
//     };
// });

///////////////////////////////////////////////
