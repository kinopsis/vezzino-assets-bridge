import{r as f,i as h,f as v,u as g,w as m,h as t,H as u,l as b}from"./index-BHzuNE_E.js";import{i as k,r as x,e as w,a as y}from"./full-screen-1f58c594-LxcQ8Rji.js";import{S as l}from"./index-e677f28b-DdChsoEo.js";const S=`:host {
  line-height: initial;
  font-family: var(--rtk-font-family, sans-serif);

  font-feature-settings: normal;
  font-variation-settings: normal;
}

p {
  margin: var(--rtk-space-0, 0px);
  padding: var(--rtk-space-0, 0px);
}


:host {
  height: 100%;
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: var(--rtk-border-radius-lg, 12px);
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-video-bg, 24 24 24) / var(--tw-bg-opacity));
  container-type: inline-size;
  container-name: screentile;
}

::slotted(rtk-name-tag) {
  position: absolute;
  left: var(--rtk-space-3, 12px);
  bottom: var(--rtk-space-3, 12px);
  opacity: 0.8;
}

#video-container {
  position: absolute;
  display: block;
  height: 100%;
  width: 100%;
}

#video-container .fit-in-container {
  -o-object-fit: fill;
     object-fit: fill;
}

video {
  height: 100%;
  width: 100%;
  -o-object-fit: contain;
     object-fit: contain;
}

:host([variant='gradient']) ::slotted(rtk-audio-visualizer) {
  position: absolute;
  top: var(--rtk-space-2, 8px);
  right: var(--rtk-space-2, 8px);
  border-radius: 9999px;
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-brand-500, 33 96 253) / var(--tw-bg-opacity));
  padding: var(--rtk-space-2, 8px);
}

:host([variant='gradient']) ::slotted(rtk-name-tag) {
  bottom: var(--rtk-space-0, 0px);
  left: var(--rtk-space-0, 0px);
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: transparent;
  background-image: linear-gradient(to top, var(--tw-gradient-stops));
  --tw-gradient-from: rgb(var(--rtk-colors-background-1000, 8 8 8));
  --tw-gradient-to: rgba(var(--rtk-colors-background-1000, 8 8 8) / 0);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
  --tw-gradient-to: transparent;
}

:host([size='sm'][variant='gradient']) ::slotted(rtk-audio-visualizer) {
  height: var(--rtk-space-5, 20px);
  width: var(--rtk-space-5, 20px);
}

video.visible {
  animation: video-fadein 0.4s ease;
}

#controls {
  display: none;
  position: absolute;
  top: var(--rtk-space-3, 12px);
  right: var(--rtk-space-3, 12px);
  align-items: center;
  justify-content: flex-end;
  gap: var(--rtk-space-2, 8px);
}

:host(:hover) #controls, 
:host(:active) #controls, 
:host(:focus-visible) #controls {
  display: flex;
}

#full-screen-btn {
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-background-700, 44 44 44) / var(--tw-bg-opacity));
}

/** For self view */

h3 {
  margin-top: var(--rtk-space-10, 40px);
  margin-bottom: var(--rtk-space-6, 24px);
  text-align: center;
  font-size: 20px;
  font-weight: 500;
}

:host([size='sm']) h3 {
  font-size: 16px;
}

#self-message {
  padding-left: var(--rtk-space-4, 16px);
  padding-right: var(--rtk-space-4, 16px);
}

:host(.isSelf) #self-view {
  flex: 1 1 0%;
}

:host(.isSelf) #video-container {
  position: static;
  aspect-ratio: auto;
  height: auto;
  width: 50%;
  max-width: var(--rtk-space-96, 384px);
  border-radius: var(--rtk-border-radius-md, 8px);
  transition: 0.6s ease;
}

:host(.isSelf) #video-container.expand {
  width: 60%;
  max-width: 100%;
}

.actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--rtk-space-2, 8px);
}

:host([size='sm'].isSelf) #video-container,
:host([size='md'].isSelf) #video-container,
:host([size='sm'].isSelf) #expand-btn,
:host([size='md'].isSelf) #expand-btn {
  /** Hide video, fullscreen buttons in sm and md breakpoints */
  display: none;
}

/** Remote control */

p {
  margin: var(--rtk-space-0, 0px);
  padding: var(--rtk-space-0, 0px);
}

.remote-control {
  z-index: 10;
  height: 100%;
  max-height: 100%;
  flex: 0 1 auto;
}

#remote-control-self {
  position: absolute;
  top: var(--rtk-space-0, 0px);
  left: 50%;
  z-index: 10;
  width: -moz-max-content;
  width: max-content;
  max-width: 100%;
  box-sizing: border-box;
  display: flex;
  height: var(--rtk-space-8, 32px);
  align-items: center;
  overflow: hidden;
  border-radius: var(--rtk-border-radius-sm, 4px);
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-warning, 255 205 7) / var(--tw-bg-opacity));
  font-size: 12px;
  color: rgb(var(--rtk-colors-text-1000, 255 255 255));
  transform: translateX(-50%);
}

#remote-control-self p {
  padding-left: var(--rtk-space-3, 12px);
  padding-right: var(--rtk-space-3, 12px);
  padding-top: var(--rtk-space-2, 8px);
  padding-bottom: var(--rtk-space-2, 8px);
}

#remote-control-self rtk-button {
  height: 100%;
  border-radius: var(--rtk-border-radius-none, 0);
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-danger, 255 45 45) / var(--tw-bg-opacity));
  font-size: 12px;
}

:host([size='sm']) #remote-control-self {
  height: auto;
  flex-direction: column;
}

:host([size='sm']) #remote-control-self rtk-button {
  width: 100%;
  padding-top: var(--rtk-space-1, 4px);
  padding-bottom: var(--rtk-space-1, 4px);
}

/** Name tag positions */

:host([name-tag-position='bottom-right']) ::slotted(rtk-name-tag) {
  left: auto;
  right: var(--rtk-space-3, 12px);
}

:host([name-tag-position='bottom-center']) ::slotted(rtk-name-tag) {
  left: auto;
  right: auto;
}

:host([name-tag-position='top-left']) ::slotted(rtk-name-tag) {
  top: var(--rtk-space-3, 12px);
  bottom: auto;
}

:host([name-tag-position='top-right']) ::slotted(rtk-name-tag) {
  top: var(--rtk-space-3, 12px);
  right: var(--rtk-space-3, 12px);
  left: auto;
  bottom: auto;
}

:host([name-tag-position='top-center']) ::slotted(rtk-name-tag) {
  left: auto;
  right: auto;
  bottom: auto;
  top: var(--rtk-space-3, 12px);
}

/** Keyframes */

@keyframes video-fadein {
  0% {
    opacity: 0;
    transform: scale(1.4) translateY(20px);
  }

  100% {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

::slotted(rtk-network-indicator) {
  position: absolute;
  right: var(--rtk-space-3, 12px);
  bottom: var(--rtk-space-3, 12px);
}

@media only screen and (max-height: 480px) and (orientation: landscape) {
    :host([size='sm'][variant='solid']) ::slotted(rtk-name-tag), 
    :host([size='sm'][variant='solid']) rtk-name-tag {
    left: var(--rtk-space-0, 0px);
    bottom: var(--rtk-space-0, 0px);
    border-radius: var(--rtk-border-radius-none, 0);
      transform-origin: 0% 110%;
      transform: scale(0.6);
  }
}

@container screentile (max-width: 400px) {
  ::slotted(rtk-name-tag) {
    transform-origin: 0 130%;
    transform: scale(0.7);
  }
}
`,z=S;var p=function(n,e,a,r){var s=arguments.length,i=s<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,a):r,o;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")i=Reflect.decorate(n,e,a,r);else for(var d=n.length-1;d>=0;d--)(o=n[d])&&(i=(s<3?o(i):s>3?o(e,a,i):o(e,a))||i);return s>3&&i&&Object.defineProperty(e,a,i),i};const c=class{constructor(n){f(this,n),this.stateUpdate=h(this,"rtkStateUpdate",7),this.play=h(this,"screensharePlay",7),this.fullScreenListener=()=>{this.isFullScreen=k()},this.participantScreenshareUpdate=e=>{e.id===this.participant.id&&this.screenShareListener(e)},this.hideFullScreenButton=!1,this.nameTagPosition="bottom-left",this.variant="solid",this.iconPack=v,this.t=g(),this.videoExpanded=!1,this.screenShareEnabled=!1,this.isFullScreen=!1,this.toggleFullScreen=()=>{this.isFullScreen?(w(),this.isFullScreen=!1):(x(this.host),this.isFullScreen=!0)}}connectedCallback(){window==null||window.addEventListener("fullscreenchange",this.fullScreenListener),window==null||window.addEventListener("webkitfullscreenchange",this.fullScreenListener)}componentDidLoad(){this.participantChanged(this.participant)}disconnectedCallback(){if(!this.meeting)return;const{self:n}=this.meeting;this.participant.id===n.id&&this.screenShareListener?this.participant.removeListener("screenShareUpdate",this.screenShareListener):this.meeting.participants.joined.removeListener("screenShareUpdate",this.participantScreenshareUpdate),window==null||window.removeEventListener("fullscreenchange",this.fullScreenListener),window==null||window.removeEventListener("webkitfullscreenchange",this.fullScreenListener)}participantChanged(n){if(n!=null&&this.meeting){const{self:e}=this.meeting;this.screenShareListener=({screenShareEnabled:a,screenShareTracks:r})=>{const s=a&&r.video!=null;if(m(()=>{this.screenShareEnabled=s}),s){const i=new MediaStream;i.addTrack(r.video),this.videoEl!=null&&(this.videoEl.srcObject=i,this.videoEl.play())}else this.videoEl!=null&&(this.videoEl.srcObject=void 0)},this.screenShareListener(n),n.id===e.id?n.addListener("screenShareUpdate",this.screenShareListener):this.meeting.participants.joined.addListener("screenShareUpdate",this.participantScreenshareUpdate)}}render(){var n,e;const a=((n=this.participant)===null||n===void 0?void 0:n.id)===((e=this.meeting)===null||e===void 0?void 0:e.self.id),r=this.isFullScreen?this.t("full_screen.exit"):this.t("full_screen"),s=this.isFullScreen?this.iconPack.full_screen_minimize:this.iconPack.full_screen_maximize;return t(u,{key:"df55771dd36de2c1014e47c8d713b6d1d7ef08ad",class:{isSelf:a}},t("div",{key:"video-container",id:"video-container",class:{expand:this.videoExpanded}},t("video",{key:"83fe484dc37fce119266950f3584b8af79fcc14b",ref:i=>this.videoEl=i,class:{visible:this.screenShareEnabled,"fit-in-container":this.participant.supportsRemoteControl},playsInline:!0,onPlay:()=>{this.play.emit({screenshareParticipant:this.participant,participant:this.meeting.self})},autoPlay:!0,muted:!0,id:`screen-share-video-${this.participant.id}`})),t("div",{id:"controls",key:"controls"},!this.hideFullScreenButton&&!a&&y()&&t("rtk-tooltip",{key:"6b27dd39bea31267c5e3167aa3e5d922955c27cd",label:r},t("rtk-button",{key:"2421ac7332eac3ff164412adcabfad0a0260a4af",id:"full-screen-btn",kind:"icon",onClick:this.toggleFullScreen,title:r},t("rtk-icon",{key:"98480f5f702d93bdcfaa98afd317eccaa053a5d1",icon:s,"aria-hidden":!0,tabIndex:-1})))),a&&t("div",{id:"self-message",key:"self-message"},t("h3",{key:"66d58882193ac51ee9527934a9203fd66d7d7c52"},this.t("screenshare.shared")),t("div",{key:"023c29fddee876bccef4052c51197b759a6bab2e",class:"actions"},this.meeting!=null&&t("rtk-button",{key:"c267d7178808f282c7c6d275c449bcaab934bc08",variant:"danger",onClick:()=>{this.meeting.self.disableScreenShare()}},t("rtk-icon",{key:"bc63ef8e2f217a6b87e99d99e7e4098474d05b39",icon:this.iconPack.share_screen_stop,slot:"start"}),this.t("screenshare.stop")),t("rtk-button",{key:"397f312bbd347f61566df2659c75f82de34b3808",variant:"secondary",id:"expand-btn",onClick:()=>{this.videoExpanded=!this.videoExpanded}},t("rtk-icon",{key:"feaf388308067f245ec3ed422d2591db23001ba3",icon:this.videoExpanded?this.iconPack.full_screen_minimize:this.iconPack.full_screen_maximize,slot:"start"}),this.videoExpanded?this.t("screenshare.min_preview"):this.t("screenshare.max_preview")))),t("slot",{key:"794b21a6d0df0eb104a56efd930e7e52ee1c5fcb"}))}get host(){return b(this)}static get watchers(){return{participant:["participantChanged"]}}};p([l()],c.prototype,"meeting",void 0);p([l()],c.prototype,"iconPack",void 0);p([l()],c.prototype,"t",void 0);c.style=z;export{c as rtk_screenshare_view};
