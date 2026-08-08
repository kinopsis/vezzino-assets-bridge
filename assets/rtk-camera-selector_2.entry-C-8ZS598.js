import{r as u,f as k,u as f,w as x,h as o,H as b,i as m,j as w,W as y}from"./index-BHzuNE_E.js";import{S as c}from"./index-e677f28b-DdChsoEo.js";import{R as P}from"./index-3f51790f-BhqGENui.js";const _=`.rtk-select{--tw-bg-opacity:1;background-color:rgba(var(--rtk-colors-background-700, 44 44 44) / var(--tw-bg-opacity));color:rgb(var(--rtk-colors-text-1000, 255 255 255))}.rtk-select:focus{--tw-ring-offset-shadow:var(--tw-ring-inset) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color);--tw-ring-shadow:var(--tw-ring-inset) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color);box-shadow:var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow, 0 0 #0000)}.rtk-select{display:block;border-radius:var(--rtk-border-radius-sm, 4px);border-width:var(--rtk-border-width-none, 0);border-style:none;-webkit-appearance:none;-moz-appearance:none;appearance:none;padding:var(--rtk-space-3, 12px);font-size:16px;--icon-size:var(--rtk-select-chevron-size, var(--rtk-space-6, 24px));--icon-right-position:var(--rtk-select-chevron-right-position, var(--rtk-space-2, 8px));background-image:url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");background-position:right var(--icon-right-position) center;background-repeat:no-repeat;background-size:var(--icon-size) var(--icon-size);padding-right:calc(var(--icon-right-position) * 5);width:100%;max-width:100%;text-overflow:ellipsis}.inline .rtk-select{margin-top:var(--rtk-space-1, 4px);width:100%;padding-top:var(--rtk-space-1, 4px);padding-bottom:var(--rtk-space-1, 4px);padding-left:var(--rtk-space-1\\.5, 6px);padding-right:var(--rtk-space-1\\.5, 6px);padding-right:var(--rtk-space-8, 32px);font-size:14px}.row{margin-bottom:var(--rtk-space-2, 8px);display:flex;width:100%;align-items:center;justify-content:space-between;gap:var(--rtk-space-3, 12px)}.group{margin-top:var(--rtk-space-2, 8px);margin-bottom:var(--rtk-space-2, 8px)}.group>*{margin-bottom:var(--rtk-space-2, 8px)}.group>*:last-child{margin-bottom:var(--rtk-space-0, 0px)}.group select{flex:1 1 0%}.group{margin-top:var(--rtk-space-0, 0px);margin-bottom:var(--rtk-space-0, 0px)}.group>*{margin-bottom:var(--rtk-space-0, 0px)}label{display:flex;-webkit-user-select:none;-moz-user-select:none;user-select:none;align-items:center;gap:var(--rtk-space-1, 4px);font-size:14px}.inline.container{display:flex;align-items:center;justify-content:flex-start;gap:var(--rtk-space-2, 8px);padding-left:var(--rtk-space-2, 8px);padding-right:var(--rtk-space-2, 8px)}`,C=_;var g=function(e,t,i,n){var r=arguments.length,a=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(e,t,i,n);else for(var d=e.length-1;d>=0;d--)(s=e[d])&&(a=(r<3?s(a):r>3?s(t,i,a):s(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};const v=class{constructor(e){u(this,e),this.iconPack=k,this.variant="full",this.t=f(),this.videoDevices=[],this.canProduceVideo=!0,this.stageStateListener=()=>{this.canProduceVideo=this.meeting.self.permissions.canProduceVideo==="ALLOWED"},this.deviceListUpdateListener=({devices:t})=>{this.videoDevices=t.filter(i=>i.kind==="videoinput")},this.deviceUpdateListener=({device:t})=>{t.kind==="videoinput"&&(this.currentDevice=t)},this.mediaPermissionUpdateListener=async({kind:t,message:i})=>{this.meeting&&t==="video"&&i==="ACCEPTED"&&(this.videoDevices=await this.meeting.self.getVideoDevices())}}meetingChanged(e){var t,i,n;e&&((t=e.self)===null||t===void 0||t.addListener("deviceListUpdate",this.deviceListUpdateListener),(i=e.self)===null||i===void 0||i.addListener("deviceUpdate",this.deviceUpdateListener),(n=e.self)===null||n===void 0||n.addListener("mediaPermissionUpdate",this.mediaPermissionUpdateListener),x(async()=>{var r,a;const s=await e.self.getVideoDevices(),d=(r=e.self.getCurrentDevices())===null||r===void 0?void 0:r.video;d!=null?this.videoDevices=[(a=s.find(h=>h.deviceId===d.deviceId))!==null&&a!==void 0?a:d,...s.filter(h=>h.deviceId!==d.deviceId)]:this.videoDevices=s}))}connectedCallback(){this.meetingChanged(this.meeting)}disconnectedCallback(){var e,t,i,n,r;(t=(e=this.meeting)===null||e===void 0?void 0:e.stage)===null||t===void 0||t.removeListener("stageStatusUpdate",this.stageStateListener),(i=this.meeting)===null||i===void 0||i.self.removeListener("deviceListUpdate",this.deviceListUpdateListener),(n=this.meeting)===null||n===void 0||n.self.removeListener("deviceUpdate",this.deviceUpdateListener),(r=this.meeting)===null||r===void 0||r.self.removeListener("mediaPermissionUpdate",this.mediaPermissionUpdateListener)}async setDevice(e){var t;const i=this.videoDevices.find(n=>n.deviceId===e);this.currentDevice=i,i!=null&&await((t=this.meeting)===null||t===void 0?void 0:t.self.setDevice(i))}render(){if(!this.meeting)return null;let e=0;return o(b,null,this.canProduceVideo&&o("div",{class:"group container "+this.variant,part:"camera-selection"},o("label",null,this.variant!=="inline"&&this.t("camera"),o("rtk-icon",{icon:this.iconPack.video_on,size:"sm"})),o("div",{class:"row"},o("select",{class:"rtk-select",onChange:t=>this.setDevice(t.target.value)},this.videoDevices.map(({deviceId:t,label:i})=>{var n;return o("option",{selected:((n=this.currentDevice)===null||n===void 0?void 0:n.deviceId)===t,value:t},i||`Camera ${++e}`)})))))}static get watchers(){return{meeting:["meetingChanged"]}}};g([c()],v.prototype,"meeting",void 0);g([c()],v.prototype,"iconPack",void 0);g([c()],v.prototype,"t",void 0);v.style=C;const L=`:host {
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
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  aspect-ratio: 16 / 9;
  height: var(--rtk-space-56, 224px);
  overflow: hidden;
  border-radius: var(--rtk-border-radius-lg, 12px);
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-video-bg, 24 24 24) / var(--tw-bg-opacity));

  transition-property: var(--rtk-transition-property, all);
  transition-duration: 150ms;
  container-type: inline-size;
  container-name: participanttile;
}

@media (prefers-reduced-motion) {
  /* No transitions when disabled */
  :host {
    --rtk-transition-property: none;
  }
}

rtk-avatar {
  z-index: -1;
}

/**
  NOTE: provided :slotted(rtk-name-tag) & rtk-name-tag separately
  because ::slotted isn't applied on default slots.
*/

::slotted(rtk-name-tag), 
rtk-name-tag {
  position: absolute;
  left: var(--rtk-space-3, 12px);
  bottom: var(--rtk-space-3, 12px);
}

:host([size='sm'][variant='solid']) ::slotted(rtk-name-tag), 
  :host([size='sm'][variant='solid']) rtk-name-tag {
  left: var(--rtk-space-2, 8px);
  bottom: var(--rtk-space-2, 8px);
  height: var(--rtk-space-4, 16px);
}

::slotted(rtk-network-indicator), 
rtk-network-indicator {
  position: absolute;
  right: var(--rtk-space-3, 12px);
  bottom: var(--rtk-space-3, 12px);
}

:host([size='sm']) ::slotted(rtk-network-indicator), 
  :host([size='sm']) rtk-network-indicator {
  right: var(--rtk-space-2, 8px);
  bottom: var(--rtk-space-2, 8px);
}

video {
  position: absolute;
  height: 100%;
  width: 100%;
  border-radius: var(--rtk-border-radius-lg, 12px);
}

video.contain {
  -o-object-fit: contain;
     object-fit: contain;
}

video.cover {
  -o-object-fit: cover;
     object-fit: cover;
}

video::-webkit-media-controls {
  display: none !important;
}

.pinned-icon {
  position: absolute;
  left: var(--rtk-space-3, 12px);
  top: var(--rtk-space-3, 12px);
  height: var(--rtk-space-5, 20px);
  width: var(--rtk-space-5, 20px);
  padding: var(--rtk-space-1, 4px);
  border-radius: var(--rtk-border-radius-md, 8px);
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-background-700, 44 44 44) / var(--tw-bg-opacity));
}

.network-container {
  position: absolute;
  right: var(--rtk-space-3, 12px);
  bottom: var(--rtk-space-3, 12px);
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: var(--rtk-space-2, 8px);
  font-size: 12px;
  border-radius: var(--rtk-border-radius-md, 8px);
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-background-700, 44 44 44) / var(--tw-bg-opacity));
}
.network-icon {
  height: var(--rtk-space-5, 20px);
  width: var(--rtk-space-5, 20px);
  --tw-text-opacity: 1;
  color: rgba(var(--rtk-colors-danger, 255 45 45) / var(--tw-text-opacity));
}

:host([size='sm']) .pinned-icon {
  top: var(--rtk-space-2, 8px);
  left: var(--rtk-space-2, 8px);
}

:host([variant='gradient']) ::slotted(rtk-audio-visualizer), 
  :host([variant='gradient']) rtk-audio-visualizer {
  position: absolute;
  top: var(--rtk-space-2, 8px);
  right: var(--rtk-space-2, 8px);
  border-radius: 9999px;
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-brand-500, 33 96 253) / var(--tw-bg-opacity));
  padding: var(--rtk-space-2, 8px);
}

:host([variant='gradient']) ::slotted(rtk-name-tag), 
  :host([variant='gradient']) rtk-name-tag {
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

video.mirror {
  transform: scaleX(-1);
}

/** Name tag positions */

:host([name-tag-position='bottom-right']) ::slotted(rtk-name-tag), 
  :host([name-tag-position='bottom-right']) rtk-name-tag {
  left: auto;
  right: var(--rtk-space-3, 12px);
}

:host([name-tag-position='bottom-center']) ::slotted(rtk-name-tag), 
  :host([name-tag-position='bottom-center']) rtk-name-tag {
  left: auto;
  right: auto;
}

:host([name-tag-position='top-left']) ::slotted(rtk-name-tag), 
  :host([name-tag-position='top-left']) rtk-name-tag {
  top: var(--rtk-space-3, 12px);
  bottom: auto;
}

:host([name-tag-position='top-right']) ::slotted(rtk-name-tag), 
  :host([name-tag-position='top-right']) rtk-name-tag {
  top: var(--rtk-space-3, 12px);
  right: var(--rtk-space-3, 12px);
  left: auto;
  bottom: auto;
}

:host([name-tag-position='top-center']) ::slotted(rtk-name-tag), 
  :host([name-tag-position='top-center']) rtk-name-tag {
  left: auto;
  right: auto;
  bottom: auto;
  top: var(--rtk-space-3, 12px);
}

@media only screen and (max-height: 480px) and (orientation: landscape) {
  :host([size='sm']) {
    border-radius: var(--rtk-border-radius-sm, 4px);
  }

  :host([size='sm']) > video {
    border-radius: var(--rtk-border-radius-sm, 4px);
  }

  ::slotted(rtk-avatar), 
  rtk-avatar {
    height: var(--rtk-space-12, 48px);
    width: var(--rtk-space-12, 48px);
  }
    :host([size='sm'][variant='solid']) ::slotted(rtk-name-tag),
    :host([size='sm'][variant='solid']) rtk-name-tag {
      transform-origin: -2% 100%;
      transform: scale(0.6);
      z-index: 10;
      left: var(--rtk-space-0, 0px);
      bottom: var(--rtk-space-0, 0px);
      border-radius: var(--rtk-border-radius-none, 0);
    }
}

@media only screen and (max-width: 480px) and (orientation: portrait) {
  :host([size='sm']) {
    border-radius: var(--rtk-border-radius-sm, 4px);
  }

  :host([size='sm']) > video {
    border-radius: var(--rtk-border-radius-sm, 4px);
  }

  ::slotted(rtk-avatar), 
  rtk-avatar {
    height: var(--rtk-space-12, 48px);
    width: var(--rtk-space-12, 48px);
  }
    :host([size='sm'][variant='solid']) ::slotted(rtk-name-tag),
    :host([size='sm'][variant='solid']) rtk-name-tag {
      transform-origin: -5% 110%;
      transform: scale(0.6);
      z-index: 10;
      left: var(--rtk-space-0, 0px);
      bottom: var(--rtk-space-0, 0px);
      border-radius: var(--rtk-border-radius-none, 0);
    }
}

@container participanttile (max-width: 300px) {
  ::slotted(rtk-name-tag),
  rtk-name-tag {
    transform-origin: 0 100%;
    transform: scale(0.8);
  }

  ::slotted(rtk-avatar), 
  rtk-avatar {
    height: var(--rtk-space-8, 32px) !important;
    width: var(--rtk-space-8, 32px) !important;
  }
}

@container participanttile (max-width: 150px) {
  ::slotted(rtk-name-tag),
  rtk-name-tag[variant='solid'] {
    transform-origin: -10% 130%;
    transform: scale(0.6);
    z-index: 10;
    border-radius: 9999px;
  }

  ::slotted(rtk-avatar), 
  rtk-avatar {
    height: 6 !important;
    width: 6 !important;
  }
}
`,z=L;var l=function(e,t,i,n){var r=arguments.length,a=r<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")a=Reflect.decorate(e,t,i,n);else for(var d=e.length-1;d>=0;d--)(s=e[d])&&(a=(r<3?s(a):r>3?s(t,i,a):s(t,i))||a);return r>3&&a&&Object.defineProperty(t,i,a),a};const p=class{onVideoRef(e){!this.participant||!this.meeting||e===this.videoEl||(this.videoEl=e,this.participant.registerVideoElement(this.videoEl,this.isPreview),this.tileLoad.emit({participant:this.participant,videoElement:this.videoEl}))}connectedCallback(){this.meeting?this.meetingChanged(this.meeting):this.participantsChanged(this.participant)}constructor(e){u(this,e),this.tileLoad=m(this,"tileLoad",7),this.tileUnload=m(this,"tileUnload",7),this.isPinned=!1,this.mediaConnectionError=!1,this.nameTagPosition="bottom-left",this.isPreview=!1,this.config=w(),this.variant="solid",this.iconPack=k,this.t=f(),this.onPinned=({isPinned:t})=>{this.isPinned=t},this.isSelf=()=>{var t;return this.isPreview||this.participant.id===((t=this.meeting)===null||t===void 0?void 0:t.self.id)},this.onPause=t=>{var i,n;this.isSelf()&&(!((i=this.meeting)===null||i===void 0)&&i.__internals__.features.hasFeature(y.PLAY_PARTICIPANT_TILE_VIDEO_ON_PAUSE))&&(this.meeting.__internals__.logger.warn(`Video player paused for ${this.participant.id} isSelf: ${this.isSelf()}`),(n=t==null?void 0:t.target)===null||n===void 0||n.play())},this.onPlaying=()=>{this.playTimeout&&clearTimeout(this.playTimeout)},this.mediaConnectionUpdateListener=this.mediaConnectionUpdateListener.bind(this)}disconnectedCallback(){this.playTimeout&&clearTimeout(this.playTimeout),this.participant!=null&&(this.participant.deregisterVideoElement(this.videoEl,this.isPreview),this.participant.removeListener("pinned",this.onPinned),this.participant.removeListener("unpinned",this.onPinned),this.meeting.meta.off("mediaConnectionUpdate",this.mediaConnectionUpdateListener),this.tileUnload.emit(this.participant))}meetingChanged(e){e&&this.participantsChanged(this.participant)}participantsChanged(e){if(e){if(!this.meeting){this.isPreview&&this.videoEl&&this.participant.registerVideoElement(this.videoEl,this.isPreview);return}this.isPinned=e.isPinned,this.videoEl&&this.participant.registerVideoElement(this.videoEl,this.isPreview),e.addListener("pinned",this.onPinned),e.addListener("unpinned",this.onPinned),this.meeting.meta.off("mediaConnectionUpdate",this.mediaConnectionUpdateListener),this.meeting.meta.on("mediaConnectionUpdate",this.mediaConnectionUpdateListener)}}mediaConnectionUpdateListener(){var e,t,i;const{recv:n,send:r}=(i=(t=(e=this.meeting)===null||e===void 0?void 0:e.meta)===null||t===void 0?void 0:t.mediaState)!==null&&i!==void 0?i:{};(n==null?void 0:n.state)!=="connected"&&!this.isSelf()?this.mediaConnectionError=!0:(r==null?void 0:r.state)!=="connected"&&this.isSelf()?this.mediaConnectionError=!0:this.mediaConnectionError=!1}isMirrored(){var e;if(this.participant!=null&&this.isSelf()){const t=this.states,i=(e=t==null?void 0:t.prefs)===null||e===void 0?void 0:e.mirrorVideo;if(typeof i=="boolean")return i}return!1}render(){var e,t,i;if(!this.meeting)return null;const n={meeting:this.meeting,size:this.size,states:this.states,config:this.config,iconPack:this.iconPack,t:this.t};return o(b,null,o("video",{ref:r=>this.onVideoRef(r),class:{mirror:this.isMirrored(),[(i=(t=(e=this.config)===null||e===void 0?void 0:e.config)===null||t===void 0?void 0:t.videoFit)!==null&&i!==void 0?i:"cover"]:!0},onPlaying:this.onPlaying,onPause:this.onPause,autoPlay:!0,playsInline:!0,muted:!0,part:"video"}),this.isPinned&&o("rtk-icon",{class:"pinned-icon",icon:this.iconPack.pin,"aria-label":this.t("pinned"),part:"pinned-icon"}),this.mediaConnectionError&&o("div",{class:"network-container",part:"network-indicator"},o("rtk-icon",{class:"network-icon",icon:this.iconPack.disconnected,"aria-label":this.t("pinned"),part:"pinned-icon"})),o("slot",null,!this.isPreview&&o(P,{element:"rtk-participant-tile",defaults:n,childProps:{participant:this.participant},deepProps:!0,onlyChildren:!0})))}static get watchers(){return{meeting:["meetingChanged"],participant:["participantsChanged"]}}};l([c()],p.prototype,"meeting",void 0);l([c()],p.prototype,"states",void 0);l([c()],p.prototype,"config",void 0);l([c()],p.prototype,"iconPack",void 0);l([c()],p.prototype,"t",void 0);p.style=z;export{v as rtk_camera_selector,p as rtk_participant_tile};
