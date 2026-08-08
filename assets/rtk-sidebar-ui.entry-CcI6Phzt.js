import{r as b,i as d,f as p,u as h,h as a,H as f}from"./index-BHzuNE_E.js";import{S as u}from"./index-e677f28b-DdChsoEo.js";const v=`:host {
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
  height: 100%;
  width: 100%;
  font-family: var(--rtk-font-family, sans-serif);
  z-index: 50;
  display: flex;
  flex-direction: column;

  container-type: size;
  container-name: sidebarui;
}

@container sidebarui (height < 370px) {
  .main-header {
    height: var(--rtk-space-8, 32px) !important;
  }
  .close {
    top: var(--rtk-space-0\\.5, 2px) !important;
    left: var(--rtk-space-0, 0px) !important;
    color: rgba(var(--rtk-colors-danger, 255 45 45) / 0.6);
  }
}

:host([view='sidebar']) {
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-background-900, 26 26 26) / var(--tw-bg-opacity));
}

:host([view='full-screen']) {
  position: absolute;
  top: var(--rtk-space-0, 0px);
  right: var(--rtk-space-0, 0px);
  bottom: var(--rtk-space-0, 0px);
  left: var(--rtk-space-0, 0px);
  max-width: 100%;
  border: none;
}

::slotted(*) {
  flex-grow: 1;
}

.close {
  position: absolute;
  top: var(--rtk-space-2, 8px);
  left: var(--rtk-space-2, 8px);
  z-index: 10;
}

.main-header {
  position: relative;
  display: flex;
  height: var(--rtk-space-12, 48px);
  place-items: center;
  justify-content: center;
}

.main-header, 
.mobile-tabs {
  flex-shrink: 0;
}

.mobile-tabs {
  display: flex;
  place-items: center;
  justify-content: space-evenly;
  border-bottom: 1px solid rgb(var(--rtk-colors-background-700, 44 44 44));
}

.mobile-tabs button {
  margin: var(--rtk-space-0, 0px);
  border-width: var(--rtk-border-width-none, 0);
  border-style: none;
  background-color: transparent;
  padding: var(--rtk-space-0, 0px);
  color: rgb(var(--rtk-colors-text-600, 255 255 255 / 0.52));
  height: var(--rtk-space-10, 40px);
  cursor: pointer;
  padding-left: var(--rtk-space-4, 16px);
  padding-right: var(--rtk-space-4, 16px);
  font-weight: 500;
  border-bottom: 1px solid transparent;
}

.mobile-tabs button.active {
  --tw-border-opacity: 1;
  border-color: rgba(var(--rtk-colors-brand-300, 73 124 253) / var(--tw-border-opacity));
  --tw-text-opacity: 1;
  color: rgba(var(--rtk-colors-brand-300, 73 124 253) / var(--tw-text-opacity));
}

header h3 {
  font-size: 14px;
  font-weight: 500;
}

@media only screen and (max-device-height: 480px) and (orientation: landscape) {
  .main-header {
    display: none !important;
  }
}

.tab-participant-count-badge {
  display: inline-block;
  padding: 2px 5px;
  border-radius: 9999px;
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-brand-500, 33 96 253) / var(--tw-bg-opacity));
  font-size: 12px;
  color: rgb(var(--rtk-colors-text-700, 255 255 255 / 0.64));
}

.tab-participant-count-badge:not(.selected-tab) {
  --tw-bg-opacity: 1;
  background-color: rgba(var(--rtk-colors-background-600, 60 60 60) / var(--tw-bg-opacity));
}

.tab-participant-count-badge.requests-pending{
  background-color: rgba(var(--rtk-colors-danger));
}
`,k=v;var g=function(e,t,n,o){var i=arguments.length,r=i<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,n):o,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,n,o);else for(var c=e.length-1;c>=0;c--)(s=e[c])&&(r=(i<3?s(r):i>3?s(t,n,r):s(t,n))||r);return i>3&&r&&Object.defineProperty(t,n,r),r};const l=class{constructor(e){b(this,e),this.tabChange=d(this,"tabChange",7),this.sidebarClose=d(this,"sidebarClose",7),this.view="sidebar",this.tabs=[],this.hideHeader=!1,this.hideCloseAction=!1,this.iconPack=p,this.focusCloseButton=!0,this.t=h(),this.onClose=()=>{var t;this.sidebarClose.emit(),document.activeElement instanceof HTMLElement&&(!((t=document.activeElement.tagName)===null||t===void 0)&&t.includes("RTK-"))&&document.activeElement.blur instanceof Function&&document.activeElement.blur()}}componentDidLoad(){this.keydownListener=e=>{e.key==="Escape"&&this.onClose()},this.hostEl.addEventListener("keydown",this.keydownListener),this.handleFocusCloseButton()}handleFocusCloseButton(){this.currentTab!=="chat"&&!this.hideCloseAction&&this.closeButton.focus()}disconnectedCallback(){this.hostEl.removeEventListener("keydown",this.keydownListener)}render(){const e=this.view==="full-screen",t=this.tabs.find(n=>n.id===this.currentTab);return a(f,{key:"c82b2c0115417c6da59813f5dda1f306cf8ddba6",ref:n=>this.hostEl=n,class:this.view},!this.hideCloseAction&&a("rtk-button",{key:"3edc83cd51bc361031bc3a6ef6790c8f8158c696",ref:n=>this.closeButton=n,variant:"ghost",kind:"icon",class:"close",onClick:this.onClose,"aria-label":this.t("close")},a("rtk-icon",{key:"d519be5840e46b9b0ca594fb7783f4432ee2df2a",icon:this.iconPack.dismiss})),t&&!this.hideHeader&&a("header",{key:"097e785b39dd9fdc678e7029638faa7b897878b1",class:"main-header"},a("h3",{key:"bf75453843c0fe9ec2df142cfc08e9e1767768a6"},t.name),a("slot",{key:"fadc034a7574c72cba40f1e1a365b044622b9ebb",name:"pinned-state"})),e&&a("header",{key:"d75a18fc3bf34d462e036d0ffd235a3cdd59cc22",class:"mobile-tabs"},this.tabs.map(n=>a("button",{onClick:()=>{this.tabChange.emit(n.id)},class:{active:this.currentTab===n.id}},n.name))),a("slot",{key:"b11a84e677553f44e51b0f0b7209ddc769a8094e",name:this.currentTab}))}static get watchers(){return{currentTab:["handleFocusCloseButton"]}}};g([u()],l.prototype,"t",void 0);l.style=k;export{l as rtk_sidebar_ui};
