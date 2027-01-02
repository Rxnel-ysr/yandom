import { html } from "yandom";
import { Code } from "../../components/code.js";
import { BASE } from "../../../router/index.js";

export const pages = [
  {
    id: "top",
    title: "Introduction",
    text: "\n\nyandom\nyet another vdom: a small virtual dom library with hooks and a proxy-based dsl. you write uis in plain javascript, with no jsx and no compiler. mit licensed, by ronel.\nthese docs describe the upcoming 0.0.12. see more of ronel’s work in the portfolio repository.\n\n\n",
    view: () =>
      html.section(
        html.header(
          html.h1("yandom"),
          html.p(
            "Yet Another VDOM: a small virtual DOM library with hooks and a proxy-based DSL. You write UIs in plain JavaScript, with no JSX and no compiler. MIT licensed, by ",
            html.a({ href: "https://github.com/Rxnel-ysr/yandom" }, "Ronel"),
            ".",
          ),
          html.p(
            "See more of Ronel’s work in the ",
            html.a(
              { href: "https://github.com/Rxnel-ysr/rxnel-ysr.github.io" },
              "portfolio repository",
            ),
            ".",
          ),
        ),
      ),
  },
  {
    id: "install",
    title: "Installation",
    text: 'installation\nnpm install yandom\nwithout a build step, use an import map (works once 0.0.12 is published):\n<script type="importmap">\n{ "imports": {\n  "yandom": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/vdom.js",\n  "yandom/hook": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/hook.js",\n  "yandom/router": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/router.js"\n} }\n</script>\n\n',
    view: () =>
      html.section(
        html.h2({ id: "install" }, "Installation"),
        Code("npm install yandom"),
        html.p(
          "Without a build step, use an import map (works once 0.0.12 is published):",
        ),
        Code(
          '<script type="importmap">\n{ "imports": {\n  "yandom": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/vdom.js",\n  "yandom/hook": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/hook.js",\n  "yandom/router": "https://cdn.jsdelivr.net/npm/yandom@latest/entry/router.js"\n} }\n</script>',
        ),
      ),
  },
  {
    id: "start",
    title: "Quick start",
    text: "quick start\n<div id=\"app\"></div>\n<script type=\"module\" src=\"/app.js\"></script>\nimport { html, createroot } from 'yandom';\nimport { usestate } from 'yandom/hook';\n\nconst app = () => {\n  const [count, setcount] = usestate(0);\n  return html.div(\n    html.h1(`count: ${count}`),\n    html.button({ onclick: () => setcount(c => c + 1) }, 'increment')\n  );\n};\n\ncreateroot('#app').render(app);\ncreateroot(selector).render(app) draws the app. each state change schedules a re-render, and changes made close together are batched. only what differs is patched into the dom.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "start" }, "Quick start"),
        Code(
          '<div id="app"></div>\n<script type="module" src="/app.js"></script>',
        ),
        Code(
          "import { html, createRoot } from 'yandom';\nimport { useState } from 'yandom/hook';\n\nconst App = () => {\n  const [count, setCount] = useState(0);\n  return html.div(\n    html.h1(`Count: ${count}`),\n    html.button({ onClick: () => setCount(c => c + 1) }, 'Increment')\n  );\n};\n\ncreateRoot('#app').render(App);",
        ),
        html.p(
          html.code("createRoot(selector).render(App)"),
          " draws the app. Each state change schedules a re-render, and changes made close together are batched. Only what differs is patched into the DOM.",
        ),
      ),
  },
  {
    id: "dsl",
    title: "The html DSL",
    text: "the html dsl\nevery property of html creates that tag: html.tag(props?, ...children). children may be elements, strings, numbers, components or arrays. false, null and undefined are skipped, so conditions are easy:\nhtml.section({ class: ['card', active && 'on'] },\n  html.h2('title'),\n  loggedin && html.p('welcome back')\n)\nprops\npropbehavior\nclassstring or array; falsy entries are removed.\nstylecss string, or object such as { color: 'red' }.\nonclick, oninput…any on function becomes an event listener.\nreffunction or { current }, set on creation.\nkeyidentifies a list item.\nusecleanupcalled with the element when it is removed.\nshadowtrue or 'closed' attaches a shadow root. children stay in the light dom.\nboolean attributes: { disabled: false } still disables. omit it: { ...(busy && { disabled: true }) }.\nhelpers\nconst node = html._('p', {}, 'a real dom node');\nhtml.mount(node, '#target');       // replace children\nhtml.push(node, '#target');        // append\nhtml.mountshadow(node, '#host');   // into a shadow root\nhtml.element('article', {}, 'explicit vnode');\n\n",
    view: () =>
      html.section(
        html.h2({ id: "dsl" }, "The html DSL"),
        html.p(
          "Every property of ",
          html.code("html"),
          " creates that tag: ",
          html.code("html.tag(props?, ...children)"),
          ". Children may be elements, strings, numbers, components or arrays. ",
          html.code("false"),
          ", ",
          html.code("null"),
          " and ",
          html.code("undefined"),
          " are skipped, so conditions are easy:",
        ),
        Code(
          "html.section({ class: ['card', active && 'on'] },\n  html.h2('Title'),\n  loggedIn && html.p('Welcome back')\n)",
        ),
        html.h3("Props"),
        html.div(
          { class: "t" },
          html.table(
            html.tbody(
              html.tr(html.th("Prop"), html.th("Behavior")),
              html.tr(
                html.td(html.code("class")),
                html.td("String or array; falsy entries are removed."),
              ),
              html.tr(
                html.td(html.code("style")),
                html.td(
                  "CSS string, or object such as ",
                  html.code("{ color: 'red' }"),
                  ".",
                ),
              ),
              html.tr(
                html.td(html.code("onClick"), ", ", html.code("onInput"), "…"),
                html.td(
                  "Any ",
                  html.code("on"),
                  " function becomes an event listener.",
                ),
              ),
              html.tr(
                html.td(html.code("ref")),
                html.td(
                  "Function or ",
                  html.code("{ current }"),
                  ", set on creation.",
                ),
              ),
              html.tr(
                html.td(html.code("key")),
                html.td("Identifies a list item."),
              ),
              html.tr(
                html.td(html.code("useCleanup")),
                html.td("Called with the element when it is removed."),
              ),
              html.tr(
                html.td(html.code("shadow")),
                html.td(
                  html.code("true"),
                  " or ",
                  html.code("'closed'"),
                  " attaches a shadow root. Children stay in the light DOM.",
                ),
              ),
            ),
          ),
        ),
        html.p(
          html.b("Boolean attributes:"),
          " ",
          html.code("{ disabled: false }"),
          " still disables. Omit it: ",
          html.code("{ ...(busy && { disabled: true }) }"),
          ".",
        ),
        html.h3("Helpers"),
        Code(
          "const node = html._('p', {}, 'a real DOM node');\nhtml.mount(node, '#target');       // replace children\nhtml.push(node, '#target');        // append\nhtml.mountShadow(node, '#host');   // into a shadow root\nhtml.element('article', {}, 'explicit VNode');",
        ),
      ),
  },
  {
    id: "lists",
    title: "Lists, fragments and refs",
    text: "lists, fragments and refs\nhtml.ul(...todos.map(t => html.li({ key: t.id }, t.text)))\ngive every item a stable, unique key so reordering moves elements instead of rewriting them.\nhtml.$(html.dt('term'), html.dd('no wrapper element'))\nconst input = useref(null);\nhtml.div(\n  html.input({ ref: input }),\n  html.button({ onclick: () => input.current.focus() }, 'focus')\n)\na ref is not reset to null when its element is removed.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "lists" }, "Lists, fragments and refs"),
        Code("html.ul(...todos.map(t => html.li({ key: t.id }, t.text)))"),
        html.p(
          "Give every item a stable, unique ",
          html.code("key"),
          " so reordering moves elements instead of rewriting them.",
        ),
        Code("html.$(html.dt('Term'), html.dd('No wrapper element'))"),
        Code(
          "const input = useRef(null);\nhtml.div(\n  html.input({ ref: input }),\n  html.button({ onClick: () => input.current.focus() }, 'Focus')\n)",
        ),
        html.p(
          "A ref is not reset to ",
          html.code("null"),
          " when its element is removed.",
        ),
      ),
  },
  {
    id: "hooks",
    title: "Hooks",
    text: "hooks\nimport from yandom/hook. call hooks only while rendering, in the same order every time, never inside conditions or loops.\nusestate(initial, handleinputevent = false)\nconst [n, setn] = usestate(0);\nsetn(5);\nsetn(prev => prev + 1);\n\nconst [name, setname] = usestate('', true); // reads event.target.value\nhtml.input({ value: name, oninput: setname });\nreplace objects and arrays instead of mutating them. a function passed to the setter is treated as an updater.\nuseeffect(effect, deps)\ndepsrunsomittedafter every render[]once[a, b]when a value or the array length changes\nuseeffect(() => {\n  const id = setinterval(() => setn(v => v + 1), 1000);\n  return () => clearinterval(id);\n}, []);\nusememo(compute, deps)\nconst sorted = usememo(() => [...items].sort(), [items]);\nwithout deps it recomputes on every render.\nuseref(initial)\nreturns the same { current } object on every render. changing it does not re-render.\nbulksetstate(callback)\nbulksetstate(() => { seta(1); setb(2); }); // one re-render\n\n",
    view: () =>
      html.section(
        html.h2({ id: "hooks" }, "Hooks"),
        html.p(
          "Import from ",
          html.code("yandom/hook"),
          ". Call hooks only while rendering, in the same order every time, never inside conditions or loops.",
        ),
        html.h3("useState(initial, handleInputEvent = false)"),
        Code(
          "const [n, setN] = useState(0);\nsetN(5);\nsetN(prev => prev + 1);\n\nconst [name, setName] = useState('', true); // reads event.target.value, '' becomes null\nhtml.input({ value: name ?? '', onInput: setName });",
        ),
        html.p(
          "Replace objects and arrays instead of mutating them. A function passed to the setter is treated as an updater.",
        ),
        html.h3("useEffect(effect, deps)"),
        html.div(
          { class: "t" },
          html.table(
            html.tbody(
              html.tr(html.th("deps"), html.th("Runs")),
              html.tr(html.td("omitted"), html.td("after every render")),
              html.tr(html.td(html.code("[]")), html.td("once")),
              html.tr(
                html.td(html.code("[a, b]")),
                html.td("when a value or the array length changes"),
              ),
            ),
          ),
        ),
        Code(
          "useEffect(() => {\n  const id = setInterval(() => setN(v => v + 1), 1000);\n  return () => clearInterval(id);\n}, []);",
        ),
        html.h3("useMemo(compute, deps)"),
        Code("const sorted = useMemo(() => [...items].sort(), [items]);"),
        html.p(
          "Without ",
          html.code("deps"),
          " it recomputes on every render.",
        ),
        html.h3("useRef(initial)"),
        html.p(
          "Returns the same ",
          html.code("{ current }"),
          " object on every render. Changing it does not re-render.",
        ),
        html.h3("bulkSetState(callback)"),
        Code("bulkSetState(() => { setA(1); setB(2); }); // one re-render"),
      ),
  },
  {
    id: "components",
    title: "Components",
    text: "components\ncomp(fn, args, options) gives a function its own hook state.\nconst counter = ({ start }) => {\n  const [n, setn] = usestate(start);\n  return html.button({ onclick: () => setn(v => v + 1) }, n);\n};\n\nhtml.div(\n  comp(counter, { start: 1 }, { name: 'left' }),\n  comp(counter, { start: 9 }, { name: 'right' })\n)\nalways pass a unique name. without options, updates don't show. without a name, components can share state. in lists, build the name from the item id.\noptionmeaning\nnameidentity of the component.\nhooknumber of hook calls. counted from the source by default; set it if you use custom hooks.\nrememberkeep state across unmount and remount.\nrecomputere-run remembered effects on remount.\ninvalidafterlifetime of remembered state in ms; 0 means no expiry.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "components" }, "Components"),
        html.p(
          html.code("comp(fn, args, options)"),
          " gives a function its own hook state.",
        ),
        Code(
          "const Counter = ({ start }) => {\n  const [n, setN] = useState(start);\n  return html.button({ onClick: () => setN(v => v + 1) }, n);\n};\n\nhtml.div(\n  comp(Counter, { start: 1 }, { name: 'left' }),\n  comp(Counter, { start: 9 }, { name: 'right' })\n)",
        ),
        html.p(
          html.b("Always pass a unique ", html.code("name"), "."),
          " Without options, updates don't show. Without a name, components can share state. In lists, build the name from the item id.",
        ),
        html.div(
          { class: "t" },
          html.table(
            html.tbody(
              html.tr(html.th("Option"), html.th("Meaning")),
              html.tr(
                html.td(html.code("name")),
                html.td("Identity of the component."),
              ),
              html.tr(
                html.td(html.code("hook")),
                html.td(
                  "Slot count. A number sets the total and ignores ",
                  html.code("uses"),
                  "; a numeric string such as ",
                  html.code("'2'"),
                  " adds to the automatic count. Omit to count automatically.",
                ),
              ),
              html.tr(
                html.td(html.code("uses")),
                html.td(
                  "Custom hooks the component calls directly, listed once per call.",
                ),
              ),
              html.tr(
                html.td(html.code("remember")),
                html.td("Keep state across unmount and remount."),
              ),
              html.tr(
                html.td(html.code("recompute")),
                html.td("Re-run remembered effects on remount."),
              ),
              html.tr(
                html.td(html.code("invalidAfter")),
                html.td(
                  "Lifetime of remembered state in ms; 0 means no expiry.",
                ),
              ),
            ),
          ),
        ),
        html.h3("Hook counting"),
        html.p(
          html.code("comp()"),
          " reserves slots by reading the source for ",
          html.code("useState("),
          ", ",
          html.code("useRef("),
          ", ",
          html.code("useMemo("),
          " and ",
          html.code("useEffect("),
          ". A hook in a loop counts once, and renamed imports (including minified ones) are not counted. A custom hook lists its own nested hooks in ",
          html.code("fn.uses"),
          ", or sets its total with ",
          html.code("fn.slots"),
          ". Counts are cached, so set these before the first render.",
        ),
        Code(`const useToggle = () => {
  const [on, setOn] = useState(false);
  return [on, () => setOn(v => !v)];
};

const usePanel = () => {
  const ref = useRef(null);
  const [open, toggle] = useToggle();
  return { ref, open, toggle };
};
usePanel.uses = [useToggle];

comp(Panel, {}, { name: 'panel', uses: [usePanel] });`),
      ),
  },
  {
    id: "router",
    title: "Router",
    text: "router\nimport { html, createroot } from 'yandom';\nimport { createrouter, lazyload } from 'yandom/router';\n\nconst router = createrouter({\n  routes: [\n    { uri: '/', component: home, title: 'home', static: true },\n    { uri: '/users/:id', component: user, cache: { name: 'user' } },\n    { uri: '/docs', component: lazyload(() => import('./docs.js')),\n      cache: { name: 'docs' } },\n  ],\n  defaultroute: () => html.h1('404'),\n  placeholder: () => html.p('loading…'),\n  titleid: 'page-title',\n});\n\ncreateroot('#app').use(router)\n  .render(() => html.div(router.routerview()));\nkeep routerview() inside an element. a lazy module must default-export the component. your server should return index.html for every route.\nroute fields\nuripath; :id marks a parameter, passed to the component.\ncomponentfunction or lazyload(...).\ncachecomp() options. give dynamic routes a unique name.\nstaticcalls the component once per path and reuses the output. no hooks allowed inside.\ncacheexplifetime in ms of the cached route (ignored for static).\nchildrenone level of nested routes, prefixed with the parent path.\nrouter options also include prefix, element (link tag, default a), cacheexp and cleanupinterval.\nnavigation\nhtml.routerlink({ to: '/users/5', scrollto: '#bio', block: 'start' }, 'profile')\nrouter.go('/users/5');\nrouter.getparams().id;\nrouter.scrolltohash('#bio');\n\nrouter.beforeeach((to, from, next) => {\n  if (to === '/admin' && !isadmin) return next('/');\n  next();            // next(false) cancels\n});\nback and forward work once the router is attached with .use(router), but they skip beforeeach.\n\n",
    view: ({ link }) =>
      html.section(
        html.h2({ id: "router" }, "Router"),
        Code(
          "import { html, createRoot } from 'yandom';\nimport { createRouter, lazyLoad } from 'yandom/router';\n\nconst router = createRouter({\n  routes: [\n    { uri: '/', component: Home, title: 'Home', static: true },\n    { uri: '/users/:id', component: User, cache: { name: 'user' } },\n    { uri: '/setting', component: Setting, cache: { name: 'setting', uses: [customHook] } },\n    { uri: '/docs', component: lazyLoad(() => import('./Docs.js')),\n      cache: { name: 'docs' } },\n  ],\n  defaultRoute: () => html.h1('404'),\n  placeholder: () => html.p('Loading…'),\n  titleId: 'page-title',\n});\n\ncreateRoot('#app').use(router)\n  .render(() => html.div(router.routerView()));",
        ),
        html.p(
          "Keep ",
          html.code("routerView()"),
          " inside an element. A lazy module must default-export the component. Your server should return ",
          html.code("index.html"),
          " for every route.",
        ),
        html.h3("Route fields"),
        html.div(
          { class: "t" },
          html.table(
            html.tbody(
              html.tr(
                html.td(html.code("uri")),
                html.td(
                  "Path; ",
                  html.code(":id"),
                  " marks a parameter, passed to the component.",
                ),
              ),
              html.tr(
                html.td(html.code("component")),
                html.td("Function or ", html.code("lazyLoad(...)"), "."),
              ),
              html.tr(
                html.td(html.code("cache")),
                html.td(
                  html.code("comp()"),
                  " options. Give dynamic routes a unique ",
                  html.code("name"),
                  " or other option. ",
                  link(`#components`, "Refer to Components section."),
                ),
              ),
              html.tr(
                html.td(html.code("static")),
                html.td(
                  "Calls the component once per path and reuses the output. No hooks allowed inside.",
                ),
              ),
              html.tr(
                html.td(html.code("cacheExp")),
                html.td(
                  "Lifetime in ms of the cached route (ignored for static).",
                ),
              ),
              html.tr(
                html.td(html.code("children")),
                html.td(
                  "One level of nested routes, prefixed with the parent path.",
                ),
              ),
            ),
          ),
        ),
        html.p(
          "Router options also include ",
          html.code("prefix"),
          ", ",
          html.code("element"),
          " (link tag, default ",
          html.code("a"),
          "), ",
          html.code("cacheExp"),
          " and ",
          html.code("cleanUpInterval"),
          ".",
        ),
        html.h3("Navigation"),
        Code(
          "html.routerLink({ to: '/users/5', scrollTo: '#bio', block: 'start' }, 'Profile')\nrouter.go('/users/5');\nrouter.getParams().id;\nrouter.scrollToHash('#bio');\n\nrouter.beforeEach((to, from, next) => {\n  if (to === '/admin' && !isAdmin) return next('/');\n  next();            // next(false) cancels\n});",
        ),
        html.p(
          "Back and Forward work once the router is attached with ",
          html.code(".use(router)"),
          ", but they skip ",
          html.code("beforeEach"),
          ".",
        ),
      ),
  },
  {
    id: "memory",
    title: "Memory",
    text: "memory\na key and value store with expiry, used by the router and remembered components. you can use it too.\nimport { memory } from 'yandom';\nconst memory = new memory(300000); // cleanup interval, ms\n\nmemory.memorize('user:1', data, 30000, (value, reason) => {});\nmemory.recall('user:1');      // value or undefined\nmemory.remembered('user:1');  // boolean\nmemory.forget('user:1');\n\nmemory.registervalidator('user:*', async value => value.isvalid);\nmemory.unregistervalidator('user:*');\nawait memory.validateall();\nawait memory.cleanupexpired();\nawait memory.findorphans();\nmemory.getstats();\nmemory.clear();\nmemory.destroy();             // also stops the cleanup timer\na validator returning false removes the entry. in node scripts, call destroy() so timers don't keep the process alive.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "memory" }, "Memory"),
        html.p(
          "A key and value store with expiry, used by the router and remembered components. You can use it too.",
        ),
        Code(
          "import { Memory } from 'yandom';\nconst memory = new Memory(300000); // cleanup interval, ms\n\nmemory.memorize('user:1', data, 30000, (value, reason) => {});\nmemory.recall('user:1');      // value or undefined\nmemory.remembered('user:1');  // boolean\nmemory.forget('user:1');\n\nmemory.registerValidator('user:*', async value => value.isValid);\nmemory.unregisterValidator('user:*');\nawait memory.validateAll();\nawait memory.cleanupExpired();\nawait memory.findOrphans();\nmemory.getStats();\nmemory.clear();\nmemory.destroy();             // also stops the cleanup timer",
        ),
        html.p(
          "A validator returning ",
          html.code("false"),
          " removes the entry. In Node scripts, call ",
          html.code("destroy()"),
          " so timers don't keep the process alive.",
        ),
      ),
  },
  {
    id: "extend",
    title: "Extending",
    text: "extending\ncustom tags\nimport { html, registervdom, createvnode } from 'yandom';\nregistervdom('card', (props = {}, ...kids) =>\n  createvnode('div', { class: 'card', ...props }, kids));\nhtml.card({ id: 'a' }, 'hello');\nafter-render jobs\npushjob(() => document.queryselector('#x')?.scrollintoview());\nseparate instances\nimport { createsetup } from 'yandom';\nconst [root, vdom, hooks] = createsetup('#widget');\nroot.render(() => vdom.html.p('independent'));\nhot reload\nhmr(config, root, enabled) from yandom/hook opens a websocket (default port 4040). on a { type: 'reload', path, timestamp } message it re-imports config.main and renders its default export. you provide the server.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "extend" }, "Extending"),
        html.h3("Custom tags"),
        Code(
          "import { html, registerVdom, createVNode } from 'yandom';\nregisterVdom('card', (props = {}, ...kids) =>\n  createVNode('div', { class: 'card', ...props }, kids));\nhtml.card({ id: 'a' }, 'Hello');",
        ),
        html.h3("After-render jobs"),
        Code("pushJob(() => document.querySelector('#x')?.scrollIntoView());"),
        html.h3("Separate instances"),
        Code(
          "import { createSetup } from 'yandom';\nconst [root, vdom, hooks] = createSetup('#widget');\nroot.render(() => vdom.html.p('Independent'));",
        ),
        html.h3("Hot reload"),
        html.p(
          html.code("hmr(config, root, enabled)"),
          " from ",
          html.code("yandom/hook"),
          " opens a WebSocket (default port 4040). On a ",
          html.code("{ type: 'reload', path, timestamp }"),
          " message it re-imports ",
          html.code("config.main"),
          " and renders its default export. You provide the server.",
        ),
      ),
  },
  {
    id: "patterns",
    title: "Common patterns",
    text: "forms input submit fetch data loading conditional ref cleanup",
    view: () =>
      html.section(
        html.h2("Common patterns"),
        html.h3("Forms"),
        html.p(
          "Pass true to useState and the setter reads the input's value for you.",
        ),
        Code(`const [name, setName] = useState('', true);

return html.form(
  { onSubmit: (e) => { e.preventDefault(); save(name); } },
  html.input({ value: name, onInput: setName }),
  html.button('Save')
);`),
        html.h3("Fetching data"),
        html.p(
          "Use braces in the effect so it doesn't return the promise. Only a cleanup function should be returned.",
        ),
        Code(`const [users, setUsers] = useState(null);

useEffect(() => {
  fetch('/api/users').then(r => r.json()).then(setUsers);
}, []);

return users
  ? html.ul(...users.map(u => html.li({ key: u.id }, u.name)))
  : html.p('Loading…');`),
        html.h3("Third-party widgets"),
        html.p(
          "ref gives you the element, and useCleanup runs when it is removed.",
        ),
        Code(`html.div({
  ref: (el) => { if (el) el.chart = new Chart(el); },
  useCleanup: (el) => el.chart?.destroy()
})`),
      ),
  },
  {
    id: "tricks",
    title: "Tricks",
    text: "tricks reset state custom hooks localstorage remember focus pushjob bulksetstate batch",
    view: () =>
      html.section(
        html.h2("Tricks"),
        html.h3("Reset state with undefined"),
        html.p(
          "Setting a state to undefined brings back its initial value on the next render.",
        ),
        Code(`const [draft, setDraft] = useState('hello');
setDraft(undefined); // 'hello' again`),
        html.h3("Custom hooks"),
        html.p("A hook that saves to localStorage:"),
        Code(`const useStored = (key, initial) => {
  const [value, setValue] = useState(localStorage.getItem(key) ?? initial);
  useEffect(() => localStorage.setItem(key, value), [value]);
  return [value, setValue];
};`),
        html.p(
          "List it in ",
          html.code("uses"),
          " so ",
          html.code("comp()"),
          " reserves its slots:",
        ),
        Code(`comp(Settings, {}, { name: 'settings', uses: [useStored] })`),
        html.p("In route definition : "),
        Code(
          `{ uri: "/setting", component: Setting, cache: { name: "setting", uses: [useStore] } }`,
        ),
        html.h3("Keep state after unmount"),
        html.p(
          "A remembered component gets its state back when it returns, such as a half-filled form in a closed tab.",
        ),
        Code(`comp(Form, {}, { name: 'signup', remember: true })`),
        html.h3("Act after the DOM updates"),
        html.p("Queue a job, then change state. The job runs after rendering."),
        Code(`pushJob(() => document.querySelector('#new-item')?.focus());
setEditing(true);`),
        html.h3("One render for many updates"),
        Code(`bulkSetState(() => { setName(''); setEmail(''); });`),
      ),
  },
  {
    id: "api",
    title: "API reference",
    text: "api reference\nimportexports\nyandomhtml, createroot, createsetup, memory, vdom, vdom, vnode, createvnode, rendervnode, patch, cleanupvnode, updateprops, gettarget, getkey, registervdom, pushjob, executejobs\nyandom/hookusestate, useeffect, usememo, useref, bulksetstate, comp, hmr, triggerrerender, plus low-level hook-chain tools: resetcontext, resets, allocate, orphan, overwrite, destroy, getdata, getcurrenthooknode, hooks, hooks, root\nyandom/routercreaterouter, lazyload, router\nroot methods: render(fn), use(plugin), rerender(fn?), setrenderfn(fn). the low-level tools are for internal work; most apps never need them.\n\n",
    view: () =>
      html.section(
        html.h2({ id: "api" }, "API reference"),
        html.div(
          { class: "t" },
          html.table(
            html.tbody(
              html.tr(html.th("Import"), html.th("Exports")),
              html.tr(
                html.td(html.code("yandom")),
                html.td(
                  html.code(
                    "html, createRoot, createSetup, Memory, VDOM, vdom, vnode, createVNode, renderVNode, patch, cleanupVNode, updateProps, getTarget, getKey, registerVdom, pushJob, executeJobs",
                  ),
                ),
              ),
              html.tr(
                html.td(html.code("yandom/hook")),
                html.td(
                  html.code(
                    "useState, useEffect, useMemo, useRef, bulkSetState, comp, hmr, triggerRerender",
                  ),
                  ", plus low-level hook-chain tools: ",
                  html.code(
                    "resetContext, resets, allocate, orphan, overwrite, destroy, getData, getCurrentHookNode, Hooks, hooks, Root",
                  ),
                ),
              ),
              html.tr(
                html.td(html.code("yandom/router")),
                html.td(html.code("createRouter, lazyLoad, Router")),
              ),
            ),
          ),
        ),
        html.p(
          "Root methods: ",
          html.code("render(fn)"),
          ", ",
          html.code("use(plugin)"),
          ", ",
          html.code("rerender(fn?)"),
          ", ",
          html.code("setRenderFn(fn)"),
          ". The low-level tools are for internal work; most apps never need them.",
        ),
      ),
  },
  {
    id: "help",
    title: "Troubleshooting",
    text: "troubleshooting\na component doesn't updatepass { name } to comp().\nstate appears in the wrong placecheck for duplicate names, hooks inside conditions, hooks in static routes, or uncounted custom hooks.\nrooterror: called without an active roota hook ran outside rendering, for example at module level or in a timer.\nthe page shows a stack tracea render threw. the trace replaces the target's content and is also logged to the console.\n",
    view: () =>
      html.section(
        html.h2({ id: "help" }, "Troubleshooting"),
        html.h3("A component doesn't update"),
        html.p(
          "Pass ",
          html.code("{ name }"),
          " to ",
          html.code("comp()"),
          ".",
        ),
        html.h3("State appears in the wrong place"),
        html.p(
          "Check for duplicate names, hooks inside conditions or loops, hooks in static routes, or custom hooks missing from ",
          html.code("uses"),
          ".",
        ),
        html.h3("RootError: called without an active root"),
        html.p(
          "A hook ran outside rendering, for example at module level or in a timer.",
        ),
        html.h3("The page shows a stack trace"),
        html.p(
          "A render threw. The trace replaces the target's content and is also logged to the console.",
        ),
      ),
  },
];
