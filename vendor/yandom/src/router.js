/// <reference path="../@types/router.js" />

"use strict";
import { currentUri, trim, value } from "./helper.js";
import Memory from "./memory.js";
import Hooks from "./hooks.js";
import VDOMBASE from "./vdom-core.js";

/**
 * @param {any} v
 * @returns {v is RadixNode}
 */
function isRadixNode(v) {
    return v instanceof RadixNode;
}

/**
 * @param {any} v
 * @returns {v is LazyComponent}
 */
function isLazyComponent(v) {
    return v !== null && typeof v === "object" && v.lazy === true;
}

/**
 * @param {() => Promise<{ default: VNodeFunction }>} importFn
 * @returns {LazyComponent}
 */
function lazyLoad(importFn) {
    return {
        lazy: true,
        importFn,
        importedFn: undefined,
    };
}

/**
 * Fresh copy of a vnode tree. patch/cleanupVNode mutate and empty the tree they
 * are given, so a stored static tree must never be handed to them directly.
 */
function cloneVNode(node) {
    if (!node || typeof node !== "object") return node;
    if (node.isComp) return { ...node };
    if (node.tag === "#text") {
        return { ...node, children: [...node.children], props: {}, el: document.createTextNode(node.text) };
    }
    return {
        ...node,
        el: undefined,
        _end: undefined,
        props: node.props && { ...node.props },
        children: node.children?.map(cloneVNode),
    };
}

class RadixNode {
    /** @type {Map<string, RadixNode>} */
    children = new Map();
    /** @type {RouteComponent | null} */
    route = null;
    /** @type {string} */
    path = "";
    /** @type {string[]} */
    paramKeys = [];
    /** @type {boolean} */
    isParam = false;
    /** @type {boolean} */
    isWildcard = false;
    /** @type {boolean} */
    isLeaf = false;

    /**
     * @param {string} [path]
     */
    constructor(path = "") {
        this.path = path;
    }
}

class Router {
    /** @type {VDOMBASE} */
    vdom;
    /** @type {Hooks} */
    hooks;
    /** @type {RadixNode} */
    root;
    /** @type {(() => void) | undefined} */
    trigger;
    /** @type {Record<string, any>} */
    errors = {};
    /** @type {string} */
    element = "a";
    /** @type {Memory} */
    cache;
    /** @type {Record<string, any>} */
    elementProps = {};
    /** @type {string} */
    cachePath = "";
    /** @type {Record<string, RouteComponent>} */
    routes = {};
    /**
     * @type {RouterOptions}
     */
    option;

    /** @type {Record<string, string | undefined>} */
    params = {};

    /** @type {((to: string, from: string, next: Function) => void) | undefined} */
    middleware;

    /** @type {Record<string, string | undefined> | undefined} */
    proxy;

    /** @type {VNodeFunction | null} */
    placeholder = null;

    /**
     * @returns {void}
     */
    prepare(root) {
      this.trigger = () => root.rerender();
      window.addEventListener('popstate', () => root.rerender());
    }

    /**
     *
     * @param {Route|Route[]} route
     * @private
     */
    _registerRoute(route) {
        route = Array.isArray(route) ? route : [route];

        route.forEach((route) => {
            this.register(`/${trim(route.uri, "/")}`, {
                component: route.component,
                title: route?.title,
                setting: route?.cache || {},
                static: route?.static,
                cacheExp: route?.cacheExp || this.option.cacheExp || 0,
            });

            if (route.children) {
                route.children.forEach((subroute) => {
                    this.register(`/${trim(route.uri, "/")}/${trim(subroute.uri, "/")}`, {
                        component: subroute.component,
                        title: subroute?.title,
                        setting: subroute?.cache || {},
                        static: subroute?.static,
                        cacheExp: subroute?.cacheExp || this.option.cacheExp || 0,
                    });
                });
            }
            this.routes[route.uri] = route;
        });
    }

    /**
     *  Register routes
     * @param {Route[]} routes
     */
    useRoutes(routes) {
        this._registerRoute(routes);
    }

    /**
     * Register a route
     * @param {Route} route
     */
    route(route) {
        this._registerRoute(route);
    }

    /**
     * @param {(to: string, from: string, next: Function) => void} callback
     */
    beforeEach(callback) {
        this.middleware = callback;
        return this;
    }

    /**
     * @returns {Record<string, string | undefined>}
     */
    getParams() {
        return new Proxy(this.params, {
            get(target, prop, receiver) {
                if (!(prop in target)) {
                    return undefined;
                }

                return Reflect.get(target, prop, receiver);
            },
        });
    }

    /**
     * @param {VDOMBASE} vdom
     * @param {Hooks} hooks
     * @param {RouterOptions} option
     * @returns {Router}
     */
    static make(vdom, hooks, option) {
        return new Router(vdom, hooks, option);
    }

    /**
     * @param {string} hash
     * @param {ScrollLogicalPosition} block
     * @returns {void}
     */
    scrollToHash(hash, block = "start") {
        const el = document.querySelector(hash);
        if (!el) return;
        el.scrollIntoView({ behavior: "smooth", block: block });
        history.replaceState(null, "", hash);
    }

    /**
     * @param {VDOMBASE} vdom
     * @param {Hooks} hooks
     * @param {RouterOptions} option
     */
    constructor(vdom, hooks, option) {
        this.vdom = vdom;
        this.hooks = hooks
        this.root = new RadixNode();
        this.cache = new Memory(value(option?.cleanUpInterval, 300000));
        this.option = option;

        if (Array.isArray(option?.routes)) {
            this._registerRoute(option.routes);
        }

        if (option?.element) {
            this.element = option.element;
        }

        if (option?.placeholder) {
            this.placeholder = option.placeholder;
        }

        if (option?.defaultRoute) {
            this.fallback(option.defaultRoute);
        }

        this.vdom.registerVdom("routerLink", (props = {}, ...children) => {
            let destination = props?.to || "";
            let scroll = props?.scrollTo || "";
            let block = props?.block || "start";
            let finalDestination = (props.href = `${destination}${scroll}`);

            delete props.to;
            delete props.scrollTo;

            return this.vdom.createVNode(
                this.element,
                {
                    ...this.elementProps,
                    ...props,
                    /**
                     * @param {PointerEvent} e
                     */
                    onclick: (e) => {
                        e.preventDefault();
                        let different = currentUri() !== destination;

                        if (different) {
                            this.go(finalDestination);
                        }
                        if (scroll) {
                            if (different) {
                                this.vdom.pushJob(() => {
                                    this.scrollToHash(scroll, block);
                                });
                            } else {
                                this.scrollToHash(scroll, block);
                            }
                        }
                    },
                },
                children,
            );
        });
    }

    /**
     * Register fallback route
     * @param {VNodeFunction} component
     * @param {VNodeComponentSetting} opt
     */
    fallback(component, opt = {}) {
        let c;
        if (typeof component == "function") {
            c = this.hooks.comp(component, {}, { name: "defaultRoute", ...opt });
        } else {
            c = component;
        }

        this.option.defaultRoute = c;
    }

    /**
     * Insert a route into the radix tree
     * @param {string} path
     * @param {RadixNode} node
     * @param {string[]} paramKeys
     * @returns {void}
     * @private
     */
    _insertPath(path, node, paramKeys = []) {
        if (path === "") {
            node.route = this.routes[path];
            node.paramKeys = paramKeys;
            return;
        }

        // Find common prefix with existing children
        let matched = false;
        for (let [childPath, childNode] of node.children) {
            const commonPrefix = this._getCommonPrefix(path, childPath);

            if (commonPrefix) {
                if (commonPrefix === childPath) {
                    // Child is fully matched, continue down
                    this._insertPath(
                        path.slice(commonPrefix.length),
                        childNode,
                        paramKeys,
                    );
                } else if (commonPrefix === path) {
                    // New path is shorter, need to split child
                    const remainingChildPath = childPath.slice(commonPrefix.length);
                    const newChildNode = new RadixNode(remainingChildPath);
                    newChildNode.children = childNode.children;
                    newChildNode.route = childNode.route;
                    newChildNode.paramKeys = childNode.paramKeys;
                    newChildNode.isParam = childNode.isParam;

                    childNode.path = commonPrefix;
                    childNode.children = new Map();
                    childNode.children.set(remainingChildPath, newChildNode);
                    childNode.route = null;
                    childNode.paramKeys = [];

                    this._insertPath("", childNode, paramKeys);
                } else {
                    // Split both paths
                    const remainingNewPath = path.slice(commonPrefix.length);
                    const remainingChildPath = childPath.slice(commonPrefix.length);

                    const newInternalNode = new RadixNode(commonPrefix);
                    newInternalNode.children = new Map();

                    // Update child node
                    childNode.path = remainingChildPath;
                    newInternalNode.children.set(remainingChildPath, childNode);

                    // Create new node for the remaining path
                    const newNode = new RadixNode(remainingNewPath);
                    newNode.route = this.routes[path];
                    newNode.paramKeys = paramKeys;
                    newInternalNode.children.set(remainingNewPath, newNode);

                    // Replace current node with internal node
                    node.children.delete(childPath);
                    node.children.set(commonPrefix, newInternalNode);
                }
                matched = true;
                break;
            }
        }

        if (!matched) {
            // No common prefix, add as new child
            const newNode = new RadixNode(path);
            newNode.route = this.routes[path];
            newNode.paramKeys = paramKeys;
            node.children.set(path, newNode);
        }
    }

    /**
     * Get common prefix between two strings
     * @param {string} a
     * @param {string} b
     * @returns {string}
     * @private
     */
    _getCommonPrefix(a, b) {
        let i = 0;
        while (i < a.length && i < b.length && a[i] === b[i]) {
            i++;
        }
        return a.slice(0, i);
    }

    /**
     * Parse path and extract parameter names
     * @param {string} path
     * @returns {{segments: string[], paramKeys: string[]}}
     */
    _parsePath(path) {
        const segments = path.split("/").filter(Boolean);
        const paramKeys = [];

        for (const segment of segments) {
            if (segment.startsWith(":")) {
                paramKeys.push(segment.slice(1));
            }
        }

        return { segments, paramKeys };
    }

    /**
     * Insert route into radix tree
     * @param {string} uri
     * @param {RouteComponent} comp
     * @returns {void}
     */
    _insertRoute(uri, comp) {
        if (this.option?.prefix) {
            uri = `${this.option?.prefix}${uri}`;
        }

        this.routes[uri] = comp;

        // Parse path and handle parameters
        const { segments, paramKeys } = this._parsePath(uri);
        let currentNode = this.root;

        for (let i = 0; i < segments.length; i++) {
            const segment = segments[i];
            const isParam = segment.startsWith(":");
            const key = isParam ? ":param" : segment;

            let node = currentNode.children.get(key);

            if (!isRadixNode(node)) {
                const newNode = new RadixNode(segment);
                newNode.isParam = isParam;
                if (isParam) {
                    newNode.paramKeys = [segment.slice(1)];
                }
                currentNode.children.set(key, newNode);
                currentNode = newNode;
            } else {
                currentNode = node;
            }
        }

        currentNode.route = comp;
        currentNode.paramKeys = paramKeys;
        currentNode.isLeaf = true;
    }

    /**
     * @param {string} uri
     * @param {RouteComponent} comp
     * @returns {Router}
     */
    register(uri, comp) {
        this._insertRoute(uri, comp);
        return this;
    }

    /**
     * @param {string} uri
     * @returns {void}
     */
    go(uri) {
        const from = currentUri();

        /**
         * @param {string} target
         */
        const navigate = (target) => {
            history.pushState({ path: target }, "", target);
            // @ts-ignore
            this.trigger();
        };

        if (typeof this.middleware === "function") {
            let settled = false;
            /**
             * @param {string | false} [arg]
             */
            const next = (arg) => {
                if (settled) return;
                settled = true;

                if (arg === false) {
                    // navigation cancelled
                    return;
                }
                if (typeof arg === "string" && arg !== uri) {
                    // redirected to a different route
                    this.go(arg);
                    return;
                }
                navigate(uri);
            };

            this.middleware(uri, from, next);
        } else {
            navigate(uri);
        }
    }

    /**
     * Search for route using radix tree
     * @param {string} path
     * @param {Record<string, string | undefined>} params
     * @returns {RouteComponent | null}
     */
    _findRoute(path, params = {}) {
        const segments = path.split("/").filter(Boolean);
        let currentNode = this.root;
        let matchedRoute = null;

        /**
         * @param {RadixNode} node
         * @param {number} index
         * @param {Record<string, string | undefined>} currentParams
         * @returns {boolean}
         */
        const search = (node, index, currentParams) => {
            if (index === segments.length) {
                if (node.route) {
                    matchedRoute = node.route;
                    Object.assign(params, currentParams);
                    return true;
                }
                return false;
            }

            const segment = segments[index];

            // Try exact match first
            if (node.children.has(segment)) {
                const childNode = node.children.get(segment);
                if (childNode && search(childNode, index + 1, currentParams)) {
                    return true;
                }
            }

            // Try parameter match
            for (let [_, childNode] of node.children) {
                if (childNode.isParam && childNode.paramKeys[0]) {
                    const newParams = { ...currentParams };
                    newParams[childNode.paramKeys[0]] = decodeURIComponent(segment);
                    if (search(childNode, index + 1, newParams)) {
                        return true;
                    }
                }
            }

            return false;
        };

        search(currentNode, 0, params);
        return matchedRoute;
    }

    /**
     * @param {object} [args={}]
     * @param {string} [path=location.pathname]
     * @returns {VNode | VNodeComponent | string | null}
     */
    routerView(args = {}, path = location.pathname) {
        let result = this.option.defaultRoute;
        /** @type {Record<string, string|undefined>} */
        const params = {};

        this.cachePath = path;

        if (this.cache.remembered(path)) {
            result = this.cache.recall(path);
            this.params = result.params;
            if (this.option.titleEl && result.route.title) {
                this.option.titleEl.innerText = result.route.title;
            }
            return result.rendered;
        }

        const matchedRoute = this._findRoute(path, params);

        if (matchedRoute) {
            this.params = params;
            result = this._render(
                matchedRoute,
                {
                    ...args,
                    ...params,
                },
                path,
            );
            this.cache.memorize(
                path,
                { rendered: result, params, route: matchedRoute },
                matchedRoute.static ? 0 : matchedRoute.cacheExp,
            );
            return result;
        }

        if (this.option?.defaultRoute) {
            return this.option.defaultRoute;
        }

        return result;
    }

    /**
     * @param {RouteComponent} route
     * @param {object} args
     * @param {string} path
     * @returns {VNode | VNodeComponent | null}
     */
    _render(route, args, path) {
        if (this.option?.titleId && route?.title) {
            this.option.titleEl ??= document.getElementById(this.option.titleId);
            if (this.option.titleEl !== null) {
                this.option.titleEl.innerText = route.title;
            }
        }

        const component = route.component;

        try {
            if (!isLazyComponent(component)) {
                return this._component(route, component, args, path);
            }
            if (component.importedFn) {
                return this._component(route, component.importedFn, args, path);
            }
            this._scheduleFetchComponent(path, route);
            if (this.placeholder) {
                return this.hooks.comp(
                    this.placeholder,
                    {},
                    { name: "routerPlaceholder", remember: true, invalidAfter: 0 },
                );
            }
            return null;
        } catch (e) {
            return this.vdom.html.p(`Render error: ${e}`);
        }
    }

    /**
     * Builds the component for a route. A static one calls `fn` only once
     * per path and replays the result, so it must not use hooks.
     * @private
     */
    _component(route, fn, args, path) {
        let setting = route.setting;

        if (setting?.cached) {
            if (!setting.name)
                throw new Error("`name` setting must be provided if cached enabled.");
            setting = { ...setting, name: setting.name + path };
        }

        if (!route.static) return this.hooks.comp(fn, args, setting);

        const view = this.hooks.comp(fn, args, {
            ...setting,
            name: `static:${path}`,
            hook: 0,
            remember: false,
        });
        let tree;
        view.render = () => cloneVNode((tree ??= fn(args)));
        return view;
    }

    /**
     * @param {string} path
     * @param {RouteComponent} route
     * @param {object} args
     * @returns {void}
     */
    _scheduleFetchComponent(path, route) {
        const lazyComponent = route.component;
        this.vdom.pushJob(async () => {
            const { default: fn } = await lazyComponent.importFn();
            lazyComponent.importedFn = fn;
            this.cache.forget(path);

            if (location.pathname === path) {
                // @ts-ignore
                this.trigger();
            }
        });
    }

    /**
     * @param {() => void} trigger Function to trigger reload
     * @returns {void}
     */
    use(trigger) {
        this.trigger = trigger;
    }
}

export { Router, lazyLoad };