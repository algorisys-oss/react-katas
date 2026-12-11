import{r as s,j as t,R as $,b as se,d as oe}from"./react-vendor-olMRkPl8.js";import{t as ae}from"./playground-runtime-BRBIY9uN.js";import{C as U,E as ce,b as ie,k as le,a as D,i as ue,o as T,c as de,j as me}from"./codemirror-BmX1DPFU.js";function pe(e,o){var c,i;const r=o.endsWith(".ts")||o.endsWith(".tsx"),l=o.endsWith(".tsx")||o.endsWith(".jsx"),a=["imports"];r&&a.push("typescript"),l&&a.push("jsx");try{const d=ae(e,{transforms:a,jsxRuntime:"automatic",production:!0,filePath:o});return{code:_e(d.code),error:null}}catch(d){const n=d;return{code:"",error:{type:"transpile",fileName:o,message:n.message,line:(c=n.loc)==null?void 0:c.line,column:(i=n.loc)==null?void 0:i.column}}}}function _e(e){let o=0;const r=[],l=e.replace(/((?:while|for)\s*\([^)]*\)\s*\{|do\s*\{)/g,a=>{o++;const c=`__lc${o}`;return r.push(`let ${c}=0;`),`${a}if(++${c}>100000)throw new Error("Infinite loop detected");`});return r.length===0?e:r.join("")+l}function fe(e,o){const r=`
var __modules = {};
var __moduleCache = {};

function require(name) {
    if (name === 'react') {
        return window.parent.__PLAYGROUND_REACT__;
    }
    if (name === 'react/jsx-runtime' || name === 'react/jsx-dev-runtime') {
        return window.parent.__PLAYGROUND_JSX_RUNTIME__;
    }
    if (name === 'react-dom' || name === 'react-dom/client') {
        return window.parent.__PLAYGROUND_REACT_DOM__;
    }

    var resolved = __resolveFile(name);
    if (!resolved) throw new Error('Module not found: ' + name);
    if (__moduleCache[resolved]) return __moduleCache[resolved].exports;

    var module = { exports: {} };
    __moduleCache[resolved] = module;
    __modules[resolved](module, module.exports, require);
    return module.exports;
}

function __resolveFile(name) {
    var clean = name.replace(/^\\.\\/?/, '');
    var candidates = [clean, clean + '.tsx', clean + '.ts', clean + '.jsx', clean + '.js'];
    for (var i = 0; i < candidates.length; i++) {
        if (__modules[candidates[i]]) return candidates[i];
    }
    return null;
}
`;let l="";for(const[c,i]of e)l+=`__modules[${JSON.stringify(c)}] = function(module, exports, require) {
${i}
};
`;const a=`
var React = window.parent.__PLAYGROUND_REACT__;
var ReactDOM = window.parent.__PLAYGROUND_REACT_DOM__;

var __entry = require(${JSON.stringify(o)});
var App = __entry.default || __entry;

var ErrorBoundary = (function() {
    function EB(props) {
        React.Component.call(this, props);
        this.state = { error: null };
    }
    EB.prototype = Object.create(React.Component.prototype);
    EB.prototype.constructor = EB;
    EB.getDerivedStateFromError = function(error) { return { error: error }; };
    EB.prototype.componentDidCatch = function(error, info) {
        window.parent.postMessage({
            type: 'PLAYGROUND_RUNTIME_ERROR',
            message: error.message,
            stack: (error.stack || '') + '\\n' + (info.componentStack || '')
        }, '*');
    };
    EB.prototype.render = function() {
        if (this.state.error) {
            return React.createElement('pre', {
                style: { color: '#ef4444', padding: '16px', fontFamily: 'monospace', whiteSpace: 'pre-wrap', margin: 0 }
            }, this.state.error.message);
        }
        return this.props.children;
    };
    return EB;
})();

var root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(ErrorBoundary, null, React.createElement(App)));
window.parent.postMessage({ type: 'PLAYGROUND_READY' }, '*');
`;return r+l+a}function he(e,o){return`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<style>
*,*::before,*::after{box-sizing:border-box}
:root{
  --pg-card:#fafafa;
  --pg-card-border:#ddd;
  --pg-card-text:#1f2937;
  --pg-muted:#6b7280;
  --pg-input-bg:#fff;
  --pg-input-border:#d1d5db;
}
body{margin:0;padding:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:14px;color:#1a1a2e;background:#fff;color-scheme:light}
pre{background:#f3f4f6;color:#1f2937;padding:12px;border-radius:6px;overflow-x:auto;margin-bottom:8px;font-size:13px}
code{font-size:13px}
input,textarea,select{color-scheme:inherit}
body.dark{
  color:#e2e8f0;
  background:#1a1a2e;
  color-scheme:dark;
  --pg-card:#1f2937;
  --pg-card-border:#374151;
  --pg-card-text:#e2e8f0;
  --pg-muted:#9ca3af;
  --pg-input-bg:#0f172a;
  --pg-input-border:#374151;
}
body.dark pre{background:#1e293b;color:#e2e8f0}
body.dark code{color:#e2e8f0}
body.dark input,body.dark textarea,body.dark select{background:var(--pg-input-bg);color:var(--pg-card-text);border-color:var(--pg-input-border)}
${o}
</style>
</head>
<body>
<div id="root"></div>
<script>
function __applyTheme(dark){
if(dark){document.body.classList.add('dark');document.querySelector('meta[name=color-scheme]').content='dark'}
else{document.body.classList.remove('dark');document.querySelector('meta[name=color-scheme]').content='light'}
}
__applyTheme(window.parent.document.documentElement.dataset.theme==='dark');
new MutationObserver(function(){__applyTheme(window.parent.document.documentElement.dataset.theme==='dark')}).observe(window.parent.document.documentElement,{attributes:true,attributeFilter:['data-theme']});

// Console capture: proxy log/info/warn/error/debug to parent window
(function(){
    function serialize(value, seen, depth){
        seen = seen || [];
        depth = depth || 0;
        if (depth > 4) return '[…]';
        if (value === null) return 'null';
        if (value === undefined) return 'undefined';
        var t = typeof value;
        if (t === 'string') return value;
        if (t === 'number' || t === 'boolean' || t === 'bigint') return String(value);
        if (t === 'symbol') return value.toString();
        if (t === 'function') return '[Function' + (value.name ? ': ' + value.name : '') + ']';
        if (value instanceof Error) return value.name + ': ' + value.message;
        if (typeof Element !== 'undefined' && value instanceof Element) {
            return '<' + value.tagName.toLowerCase() + (value.id ? ' id="' + value.id + '"' : '') + '>';
        }
        if (seen.indexOf(value) !== -1) return '[Circular]';
        seen = seen.concat([value]);
        if (Array.isArray(value)) {
            var items = value.slice(0, 50).map(function(v){ return serialize(v, seen, depth + 1); });
            return '[' + items.join(', ') + (value.length > 50 ? ', …' : '') + ']';
        }
        if (t === 'object') {
            try {
                var keys = Object.keys(value).slice(0, 30);
                var pairs = keys.map(function(k){
                    return k + ': ' + serialize(value[k], seen, depth + 1);
                });
                return '{ ' + pairs.join(', ') + (Object.keys(value).length > 30 ? ', …' : '') + ' }';
            } catch (e) {
                return '[Object]';
            }
        }
        return String(value);
    }
    var __orig = {};
    ['log','info','warn','error','debug'].forEach(function(method){
        __orig[method] = console[method] ? console[method].bind(console) : function(){};
        console[method] = function(){
            var args = Array.prototype.slice.call(arguments);
            try {
                window.parent.postMessage({
                    type: 'PLAYGROUND_CONSOLE',
                    method: method,
                    args: args.map(function(a){ return serialize(a); }),
                    timestamp: Date.now()
                }, '*');
            } catch(e) {}
            __orig[method].apply(null, args);
        };
    });
})();

window.onerror = function(msg, source, line, col, error) {
    window.parent.postMessage({
        type: 'PLAYGROUND_RUNTIME_ERROR',
        message: String(msg),
        stack: error ? error.stack : ''
    }, '*');
};
try {
${e}
} catch(e) {
    window.parent.postMessage({
        type: 'PLAYGROUND_RUNTIME_ERROR',
        message: e.message,
        stack: e.stack || ''
    }, '*');
}
<\/script>
</body>
</html>`}function ge(e,o,r=300){const[l,a]=s.useState({iframeDoc:"",errors:[]}),c=s.useRef(0),i=s.useRef(null),d=s.useRef(""),n=s.useCallback(()=>{const g=++c.current,u=[],f=new Map;let h="";for(const[R,E]of e){if(R.endsWith(".css")){h+=E+`
`;continue}const{code:k,error:j}=pe(E,R);j?u.push(j):f.set(R,k)}if(g!==c.current)return;if(u.length>0){a({iframeDoc:d.current,errors:u});return}const C=fe(f,o),_=he(C,h);d.current=_,a({iframeDoc:_,errors:[]})},[e,o]);return s.useEffect(()=>(i.current&&clearTimeout(i.current),i.current=setTimeout(n,r),()=>{i.current&&clearTimeout(i.current)}),[n,r]),l}const ye="_editor_lc7sr_1",ve={editor:ye};function B(e){return e==="css"?de():me({jsx:e==="tsx",typescript:!0})}function we(){const[e,o]=s.useState(()=>document.documentElement.dataset.theme==="dark");return s.useEffect(()=>{const r=new MutationObserver(()=>{o(document.documentElement.dataset.theme==="dark")});return r.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),()=>r.disconnect()},[]),e}function xe({code:e,language:o,onChange:r}){const l=s.useRef(null),a=s.useRef(null),c=s.useRef(new U),i=s.useRef(new U),d=s.useRef(r);d.current=r;const n=we(),g=s.useRef(!1);return s.useEffect(()=>{if(!l.current)return;const u=ce.create({doc:e,extensions:[ie,le.of([ue]),c.current.of(B(o)),i.current.of(n?T:[]),D.updateListener.of(h=>{h.docChanged&&!g.current&&d.current(h.state.doc.toString())}),D.theme({"&":{height:"100%",fontSize:"13px"},".cm-scroller":{overflow:"auto"}})]}),f=new D({state:u,parent:l.current});return a.current=f,()=>{f.destroy(),a.current=null}},[]),s.useEffect(()=>{const u=a.current;u&&u.dispatch({effects:i.current.reconfigure(n?T:[])})},[n]),s.useEffect(()=>{const u=a.current;if(!u)return;u.state.doc.toString()!==e&&(g.current=!0,u.dispatch({changes:{from:0,to:u.state.doc.length,insert:e}}),g.current=!1)},[e]),s.useEffect(()=>{const u=a.current;u&&u.dispatch({effects:c.current.reconfigure(B(o))})},[o]),t.jsx("div",{ref:l,className:ve.editor})}const be="_bar_glwkn_1",Re="_tabs_glwkn_27",Ee="_tab_glwkn_27",ke="_active_glwkn_79",je="_ext_glwkn_91",Ne="_actions_glwkn_121",Ce="_reset_glwkn_135",Se="_maximize_glwkn_169",v={bar:be,tabs:Re,tab:Ee,active:ke,ext:je,actions:Ne,reset:Ce,maximize:Se},De={tsx:"TSX",ts:"TS",css:"CSS",jsx:"JSX",js:"JS"};function Oe(e){const o=e.split(".").pop()||"";return De[o]||o.toUpperCase()}function Me({files:e,activeFile:o,onSelectFile:r,onReset:l,isMaximized:a,onToggleMaximize:c}){return t.jsxs("div",{className:v.bar,children:[t.jsx("div",{className:v.tabs,children:e.map(i=>t.jsxs("button",{className:`${v.tab} ${i===o?v.active:""}`,onClick:()=>r(i),children:[t.jsx("span",{className:v.ext,children:Oe(i)}),i]},i))}),t.jsxs("div",{className:v.actions,children:[t.jsx("button",{className:v.reset,onClick:l,title:"Reset all files to original",children:"Reset"}),c&&t.jsx("button",{className:v.maximize,onClick:c,title:a?"Restore":"Maximize","aria-label":a?"Restore editor":"Maximize editor",children:a?"⧉":"⤢"})]})]})}const Ae="_container_vtcuk_1",Le="_iframe_vtcuk_15",z={container:Ae,iframe:Le};function Pe({iframeDoc:e,height:o,onError:r,onReady:l,onConsole:a}){const c=s.useRef(null);return s.useEffect(()=>{function i(d){if(!c.current||d.source!==c.current.contentWindow)return;const n=d.data;(n==null?void 0:n.type)==="PLAYGROUND_RUNTIME_ERROR"?r({type:"runtime",message:n.message||"Unknown runtime error",stack:n.stack}):(n==null?void 0:n.type)==="PLAYGROUND_READY"?l():(n==null?void 0:n.type)==="PLAYGROUND_CONSOLE"&&a&&a(n.method,Array.isArray(n.args)?n.args:[],typeof n.timestamp=="number"?n.timestamp:Date.now())}return window.addEventListener("message",i),()=>window.removeEventListener("message",i)},[r,l,a]),t.jsx("div",{className:z.container,style:{height:o},children:t.jsx("iframe",{ref:c,srcDoc:e,className:z.iframe,title:"Playground Preview"})})}const $e="_container_ypmw6_1",Ue="_header_ypmw6_15",Te="_title_ypmw6_33",Be="_dismiss_ypmw6_45",ze="_list_ypmw6_73",Ge="_error_ypmw6_83",Ye="_badge_ypmw6_111",Fe="_location_ypmw6_133",Ie="_message_ypmw6_145",y={container:$e,header:Ue,title:Te,dismiss:Be,list:ze,error:Ge,badge:Ye,location:Fe,message:Ie};function Je({errors:e,onDismiss:o}){return e.length===0?null:t.jsxs("div",{className:y.container,children:[t.jsxs("div",{className:y.header,children:[t.jsxs("span",{className:y.title,children:[e.length," ",e.length===1?"Error":"Errors"]}),t.jsx("button",{className:y.dismiss,onClick:o,children:"Clear"})]}),t.jsx("div",{className:y.list,children:e.map((r,l)=>t.jsxs("div",{className:y.error,children:[t.jsx("span",{className:y.badge,children:r.type==="transpile"?"Syntax":"Runtime"}),r.type==="transpile"&&r.line!=null&&t.jsxs("span",{className:y.location,children:[r.fileName,":",r.line,r.column!=null?`:${r.column}`:""]}),t.jsx("span",{className:y.message,children:r.message})]},l))})]})}const We="_panel_1ay8c_1",Xe="_collapsed_1ay8c_19",qe="_header_1ay8c_27",He="_toggle_1ay8c_57",Ve="_chevron_1ay8c_87",Ke="_title_1ay8c_101",Qe="_badge_1ay8c_139",Ze="_clear_1ay8c_187",et="_list_1ay8c_219",tt="_empty_1ay8c_235",rt="_entry_1ay8c_251",m={panel:We,collapsed:Xe,header:qe,toggle:He,chevron:Ve,title:Ke,"count-group":"_count-group_1ay8c_109","count-total":"_count-total_1ay8c_123",badge:Qe,"badge-error":"_badge-error_1ay8c_171","badge-warn":"_badge-warn_1ay8c_179",clear:Ze,list:et,empty:tt,entry:rt,"entry-method":"_entry-method_1ay8c_277","entry-args":"_entry-args_1ay8c_299","entry-error":"_entry-error_1ay8c_311","entry-warn":"_entry-warn_1ay8c_335","entry-info":"_entry-info_1ay8c_351","entry-debug":"_entry-debug_1ay8c_359"},nt={log:"log",info:"info",warn:"warn",error:"error",debug:"debug"};function st({messages:e,onClear:o}){const[r,l]=s.useState(!1),a=s.useRef(null);s.useEffect(()=>{r||!a.current||(a.current.scrollTop=a.current.scrollHeight)},[e,r]);const c=e.length,i=e.filter(n=>n.method==="error").length,d=e.filter(n=>n.method==="warn").length;return t.jsxs("div",{className:`${m.panel} ${r?m.collapsed:""}`,children:[t.jsxs("div",{className:m.header,children:[t.jsxs("button",{className:m.toggle,onClick:()=>l(n=>!n),"aria-expanded":!r,"aria-label":r?"Expand console":"Collapse console",children:[t.jsx("span",{className:m.chevron,children:r?"▸":"▾"}),t.jsx("span",{className:m.title,children:"Console"}),c>0&&t.jsxs("span",{className:m["count-group"],children:[t.jsx("span",{className:m["count-total"],children:c}),i>0&&t.jsx("span",{className:`${m.badge} ${m["badge-error"]}`,children:i}),d>0&&t.jsx("span",{className:`${m.badge} ${m["badge-warn"]}`,children:d})]})]}),c>0&&!r&&t.jsx("button",{className:m.clear,onClick:o,"aria-label":"Clear console",children:"Clear"})]}),!r&&t.jsx("div",{className:m.list,ref:a,children:c===0?t.jsx("div",{className:m.empty,children:"console.log() output appears here."}):e.map(n=>t.jsxs("div",{className:`${m.entry} ${m[`entry-${n.method}`]}`,children:[t.jsx("span",{className:m["entry-method"],children:nt[n.method]}),t.jsx("span",{className:m["entry-args"],children:n.args.join(" ")})]},n.id))})]})}const ot="_layout_15o7h_1",at="_editorPane_15o7h_11",ct="_editorBody_15o7h_27",it="_splitter_15o7h_37",lt="_previewPane_15o7h_105",ut="_previewHeader_15o7h_121",dt="_maximizeBtn_15o7h_145",b={layout:ot,editorPane:at,editorBody:ct,splitter:it,previewPane:lt,previewHeader:ut,maximizeBtn:dt},G=500;function mt(){const e=window;e.__PLAYGROUND_REACT__||(e.__PLAYGROUND_REACT__={...$,default:$},e.__PLAYGROUND_REACT_DOM__=se,e.__PLAYGROUND_JSX_RUNTIME__=oe)}function pt(e=50){const[o,r]=s.useState(e),l=s.useRef(null),a=s.useRef(!1),c=s.useCallback(i=>{i.preventDefault(),a.current=!0,document.body.style.cursor="col-resize",document.body.style.userSelect="none";const d=g=>{if(!a.current||!l.current)return;const u=l.current.getBoundingClientRect(),f=(g.clientX-u.left)/u.width*100;r(Math.min(80,Math.max(20,f)))},n=()=>{a.current=!1,document.body.style.cursor="",document.body.style.userSelect="",document.removeEventListener("mousemove",d),document.removeEventListener("mouseup",n)};document.addEventListener("mousemove",d),document.addEventListener("mouseup",n)},[]);return{splitPercent:o,setSplitPercent:r,layoutRef:l,onMouseDown:c}}function gt({config:e}){var P;const o=e.entryFile||"App.tsx",r=e.height||400,l=()=>new Map(e.files.map(p=>[p.name,p.code])),a=s.useRef(l()),[c,i]=s.useState(l),[d,n]=s.useState(o),[g,u]=s.useState([]),[f,h]=s.useState([]),C=s.useRef(0),[_,R]=s.useState(null),{splitPercent:E,setSplitPercent:k,layoutRef:j,onMouseDown:Y}=pt(50),O=s.useCallback(p=>{R(w=>{const x=w===p?null:p;return x===null&&k(50),x})},[k]);s.useEffect(mt,[]);const{iframeDoc:F,errors:I}=ge(c,o),M=[...I,...g],J=s.useCallback(p=>{i(w=>{const x=new Map(w);return x.set(d,p),x}),u([]),h([])},[d]),W=s.useCallback(()=>{i(new Map(a.current)),u([]),h([])},[]),X=s.useCallback(p=>{u(w=>[...w,p])},[]),q=s.useCallback(()=>{u([])},[]),H=s.useCallback(()=>{u([])},[]),V=s.useCallback((p,w,x)=>{h(ne=>{const N=[...ne,{id:++C.current,method:p,args:w,timestamp:x}];return N.length>G?N.slice(N.length-G):N})},[]),K=s.useCallback(()=>{h([])},[]),Q=c.get(d)||"",Z=((P=e.files.find(p=>p.name===d))==null?void 0:P.language)||"tsx",ee=e.files.map(p=>p.name),A=_!=="preview",L=_!=="editor",S=A&&L,te=_==="editor"?{flex:1}:S?{width:`${E}%`,flexShrink:0}:{},re=_==="preview"?{flex:1}:S?{width:`${100-E}%`,flexShrink:0}:{};return t.jsxs("div",{className:b.layout,ref:j,children:[A&&t.jsxs("div",{className:b.editorPane,style:te,children:[t.jsx(Me,{files:ee,activeFile:d,onSelectFile:n,onReset:W,isMaximized:_==="editor",onToggleMaximize:()=>O("editor")}),t.jsx("div",{className:b.editorBody,children:t.jsx(xe,{code:Q,language:Z,onChange:J})})]}),S&&t.jsx("div",{className:b.splitter,onMouseDown:Y,role:"separator","aria-orientation":"vertical","aria-label":"Resize code and preview panels"}),L&&t.jsxs("div",{className:b.previewPane,style:re,children:[t.jsxs("div",{className:b.previewHeader,children:[t.jsx("span",{children:"Preview"}),t.jsx("button",{className:b.maximizeBtn,onClick:()=>O("preview"),title:_==="preview"?"Restore":"Maximize","aria-label":_==="preview"?"Restore preview":"Maximize preview",children:_==="preview"?"⧉":"⤢"})]}),t.jsx(Pe,{iframeDoc:F,height:_==="preview"?r+200:r,onError:X,onReady:q,onConsole:V}),M.length>0&&t.jsx(Je,{errors:M,onDismiss:H}),t.jsx(st,{messages:f,onClear:K})]})]})}export{gt as PlaygroundLayout};
//# sourceMappingURL=index-DoJqT9_i.js.map
