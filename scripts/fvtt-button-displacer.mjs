//#region node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ee = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), te = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, ne = /-\w/g, T = te((e) => e.replace(ne, (e) => e.slice(1).toUpperCase())), re = /\B([A-Z])/g, E = te((e) => e.replace(re, "-$1").toLowerCase()), ie = te((e) => e.charAt(0).toUpperCase() + e.slice(1)), ae = te((e) => e ? `on${ie(e)}` : ""), D = (e, t) => !Object.is(e, t), oe = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, O = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, se = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ce, le = () => ce ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function ue(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? me(r) : ue(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	} else if (g(e) || v(e)) return e;
}
var de = /;(?![^(]*\))/g, fe = /:([^]+)/, pe = /\/\*[^]*?\*\//g;
function me(e) {
	let t = {};
	return e.replace(pe, "").split(de).forEach((e) => {
		if (e) {
			let n = e.split(fe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function k(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = k(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var he = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", ge = /* @__PURE__ */ e(he);
he + "";
function _e(e) {
	return !!e || e === "";
}
function ve(e, t) {
	if (e.length !== t.length) return !1;
	let n = !0;
	for (let r = 0; n && r < e.length; r++) n = ye(e[r], t[r]);
	return n;
}
function ye(e, t) {
	if (e === t) return !0;
	let n = m(e), r = m(t);
	if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
	if (n = _(e), r = _(t), n || r) return e === t;
	if (n = d(e), r = d(t), n || r) return n && r ? ve(e, t) : !1;
	if (n = v(e), r = v(t), n || r) {
		if (!n || !r || Object.keys(e).length !== Object.keys(t).length) return !1;
		for (let n in e) {
			let r = e.hasOwnProperty(n), i = t.hasOwnProperty(n);
			if (r && !i || !r && i || !ye(e[n], t[n])) return !1;
		}
	}
	return String(e) === String(t);
}
var be = (e) => !!(e && e.__v_isRef === !0), A = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? be(e) ? A(e.value) : JSON.stringify(e, xe, 2) : String(e), xe = (e, t) => be(t) ? xe(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[Se(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => Se(e)) } : _(t) ? Se(t) : v(t) && !d(t) && !C(t) ? String(t) : t, Se = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, j, Ce = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && j && (j.active ? (this.parent = j, this.index = (j.scopes ||= []).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].pause();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) for (e = 0, t = this.scopes.length; e < t; e++) this.scopes[e].resume();
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = j;
			try {
				return j = this, e();
			} finally {
				j = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = j, j = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (j === this) j = this.prevScope;
			else {
				let e = j;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function we(e) {
	return new Ce(e);
}
function Te() {
	return j;
}
function Ee(e, t = !1) {
	j && j.cleanups.push(e);
}
var M, De = /* @__PURE__ */ new WeakSet(), Oe = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, j && (j.active ? j.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, De.has(this) && (De.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Me(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, We(this), Fe(this);
		let e = M, t = N;
		M = this, N = !0;
		try {
			return this.fn();
		} finally {
			Ie(this), M = e, N = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ze(e);
			this.deps = this.depsTail = void 0, We(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? De.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Le(this) && this.run();
	}
	get dirty() {
		return Le(this);
	}
}, ke = 0, Ae, je;
function Me(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = je, je = e;
		return;
	}
	e.next = Ae, Ae = e;
}
function Ne() {
	ke++;
}
function Pe() {
	if (--ke > 0) return;
	if (je) {
		let e = je;
		for (je = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Ae;) {
		let t = Ae;
		for (Ae = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Fe(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ie(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ze(r), Be(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Le(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Re(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Re(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ge) || (e.globalVersion = Ge, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Le(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = M, r = N;
	M = e, N = !0;
	try {
		Fe(e);
		let n = e.fn(e._value);
		(t.version === 0 || D(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		M = n, N = r, Ie(e), e.flags &= -3;
	}
}
function ze(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ze(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Be(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var N = !0, Ve = [];
function He() {
	Ve.push(N), N = !1;
}
function Ue() {
	let e = Ve.pop();
	N = e === void 0 ? !0 : e;
}
function We(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = M;
		M = void 0;
		try {
			t();
		} finally {
			M = e;
		}
	}
}
var Ge = 0, Ke = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, qe = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!M || !N || M === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== M) t = this.activeLink = new Ke(M, this), M.deps ? (t.prevDep = M.depsTail, M.depsTail.nextDep = t, M.depsTail = t) : M.deps = M.depsTail = t, Je(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = M.depsTail, t.nextDep = void 0, M.depsTail.nextDep = t, M.depsTail = t, M.deps === t && (M.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ge++, this.notify(e);
	}
	notify(e) {
		Ne();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			Pe();
		}
	}
};
function Je(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Je(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var Ye = /* @__PURE__ */ new WeakMap(), Xe = /* @__PURE__ */ Symbol(""), Ze = /* @__PURE__ */ Symbol(""), Qe = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (N && M) {
		let t = Ye.get(e);
		t || Ye.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new qe()), r.map = t, r.key = n), r.track();
	}
}
function $e(e, t, n, r, i, a) {
	let o = Ye.get(e);
	if (!o) {
		Ge++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ne(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Qe || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Qe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "delete":
				i || (s(o.get(Xe)), f(e) && s(o.get(Ze)));
				break;
			case "set":
				f(e) && s(o.get(Xe));
				break;
		}
	}
	Pe();
}
function et(e, t) {
	let n = Ye.get(e);
	return n && n.get(t);
}
function tt(e) {
	let t = /* @__PURE__ */ I(e);
	return t === e ? t : (P(t, "iterate", Qe), /* @__PURE__ */ F(e) ? t : t.map(L));
}
function nt(e) {
	return P(e = /* @__PURE__ */ I(e), "iterate", Qe), e;
}
function rt(e, t) {
	return /* @__PURE__ */ zt(e) ? Ht(/* @__PURE__ */ Rt(e) ? L(t) : t) : L(t);
}
var it = {
	__proto__: null,
	[Symbol.iterator]() {
		return at(this, Symbol.iterator, (e) => rt(this, e));
	},
	concat(...e) {
		return tt(this).concat(...e.map((e) => d(e) ? tt(e) : e));
	},
	entries() {
		return at(this, "entries", (e) => (e[1] = rt(this, e[1]), e));
	},
	every(e, t) {
		return st(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return st(this, "filter", e, t, (e) => e.map((e) => rt(this, e)), arguments);
	},
	find(e, t) {
		return st(this, "find", e, t, (e) => rt(this, e), arguments);
	},
	findIndex(e, t) {
		return st(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return st(this, "findLast", e, t, (e) => rt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return st(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return st(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return lt(this, "includes", e);
	},
	indexOf(...e) {
		return lt(this, "indexOf", e);
	},
	join(e) {
		return tt(this).join(e);
	},
	lastIndexOf(...e) {
		return lt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return st(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ut(this, "pop");
	},
	push(...e) {
		return ut(this, "push", e);
	},
	reduce(e, ...t) {
		return ct(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ct(this, "reduceRight", e, t);
	},
	shift() {
		return ut(this, "shift");
	},
	some(e, t) {
		return st(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ut(this, "splice", e);
	},
	toReversed() {
		return tt(this).toReversed();
	},
	toSorted(e) {
		return tt(this).toSorted(e);
	},
	toSpliced(...e) {
		return tt(this).toSpliced(...e);
	},
	unshift(...e) {
		return ut(this, "unshift", e);
	},
	values() {
		return at(this, "values", (e) => rt(this, e));
	}
};
function at(e, t, n) {
	let r = nt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ F(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var ot = Array.prototype;
function st(e, t, n, r, i, a) {
	let o = nt(e), s = o !== e && !/* @__PURE__ */ F(e), c = o[t];
	if (c !== ot[t]) {
		let t = c.apply(e, a);
		return s ? L(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, rt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ct(e, t, n, r) {
	let i = nt(e), a = i !== e && !/* @__PURE__ */ F(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = rt(e, t)), n.call(this, t, rt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? rt(e, c) : c;
}
function lt(e, t, n) {
	let r = /* @__PURE__ */ I(e);
	P(r, "iterate", Qe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Bt(n[0]) ? (n[0] = /* @__PURE__ */ I(n[0]), r[t](...n)) : i;
}
function ut(e, t, n = []) {
	He(), Ne();
	let r = (/* @__PURE__ */ I(e))[t].apply(e, n);
	return Pe(), Ue(), r;
}
var dt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ft = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function pt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ I(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var mt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Mt : jt : i ? At : kt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = it[t])) return e;
			if (t === "hasOwnProperty") return pt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ R(e) ? e : n);
		if ((_(t) ? ft.has(t) : dt(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ R(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ It(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ It(o) : /* @__PURE__ */ Pt(o) : o;
	}
}, ht = class extends mt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ zt(i);
			if (!/* @__PURE__ */ F(n) && !/* @__PURE__ */ zt(n) && (i = /* @__PURE__ */ I(i), n = /* @__PURE__ */ I(n)), !a && /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ R(e) ? e : r);
		return e === /* @__PURE__ */ I(r) && (o ? D(n, i) && $e(e, "set", t, n, i) : $e(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && $e(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!_(t) || !ft.has(t)) && P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", d(e) ? "length" : Xe), Reflect.ownKeys(e);
	}
}, gt = class extends mt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, _t = /* @__PURE__ */ new ht(), vt = /* @__PURE__ */ new gt(), yt = /* @__PURE__ */ new ht(!0), bt = (e) => e, xt = (e) => Reflect.getPrototypeOf(e);
function St(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ I(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? bt : t ? Ht : L;
		return !t && P(a, "iterate", l ? Ze : Xe), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Ct(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function wt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ I(r), a = /* @__PURE__ */ I(n);
			e || (D(n, a) && P(i, "get", n), P(i, "get", a));
			let { has: o } = xt(i), s = t ? bt : e ? Ht : L;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && P(/* @__PURE__ */ I(t), "iterate", Xe), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ I(n), i = /* @__PURE__ */ I(t);
			return e || (D(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ I(a), s = t ? bt : e ? Ht : L;
			return !e && P(o, "iterate", Xe), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: Ct("add"),
		set: Ct("set"),
		delete: Ct("delete"),
		clear: Ct("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ I(this), r = xt(n), i = /* @__PURE__ */ I(e), a = !t && !/* @__PURE__ */ F(e) && !/* @__PURE__ */ zt(e) ? i : e;
			return r.has.call(n, a) || D(e, a) && r.has.call(n, e) || D(i, a) && r.has.call(n, i) || (n.add(a), $e(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ F(n) && !/* @__PURE__ */ zt(n) && (n = /* @__PURE__ */ I(n));
			let r = /* @__PURE__ */ I(this), { has: i, get: a } = xt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ I(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? D(n, s) && $e(r, "set", e, n, s) : $e(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ I(this), { has: n, get: r } = xt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ I(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && $e(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ I(this), t = e.size !== 0, n = e.clear();
			return t && $e(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = St(r, e, t);
	}), n;
}
function Tt(e, t) {
	let n = wt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(u(n, r) && r in t ? n : t, r, i);
}
var Et = { get: /* @__PURE__ */ Tt(!1, !1) }, Dt = { get: /* @__PURE__ */ Tt(!1, !0) }, Ot = { get: /* @__PURE__ */ Tt(!0, !1) }, kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap(), Mt = /* @__PURE__ */ new WeakMap();
function Nt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
	return /* @__PURE__ */ zt(e) ? e : Lt(e, !1, _t, Et, kt);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return Lt(e, !1, yt, Dt, At);
}
// @__NO_SIDE_EFFECTS__
function It(e) {
	return Lt(e, !0, vt, Ot, jt);
}
function Lt(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Nt(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return /* @__PURE__ */ zt(e) ? /* @__PURE__ */ Rt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ I(t) : e;
}
function Vt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && O(e, "__v_skip", !0), e;
}
var L = (e) => v(e) ? /* @__PURE__ */ Pt(e) : e, Ht = (e) => v(e) ? /* @__PURE__ */ It(e) : e;
// @__NO_SIDE_EFFECTS__
function R(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function z(e) {
	return Ut(e, !1);
}
function Ut(e, t) {
	return /* @__PURE__ */ R(e) ? e : new Wt(e, t);
}
var Wt = class {
	constructor(e, t) {
		this.dep = new qe(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ I(e), this._value = t ? e : L(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ F(e) || /* @__PURE__ */ zt(e);
		e = n ? e : /* @__PURE__ */ I(e), D(e, t) && (this._rawValue = e, this._value = n ? e : L(e), this.dep.trigger());
	}
};
function B(e) {
	return /* @__PURE__ */ R(e) ? e.value : e;
}
var Gt = {
	get: (e, t, n) => t === "__v_raw" ? e : B(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ R(i) && !/* @__PURE__ */ R(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Kt(e) {
	return /* @__PURE__ */ Rt(e) ? e : new Proxy(e, Gt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	let t = d(e) ? Array(e.length) : {};
	for (let n in e) t[n] = Zt(e, n);
	return t;
}
var Jt = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = _(t) ? t : String(t), this._raw = /* @__PURE__ */ I(e);
		let r = !0, i = e;
		if (!d(e) || _(this._key) || !w(this._key)) do
			r = !/* @__PURE__ */ Bt(i) || /* @__PURE__ */ F(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = B(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ R(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ R(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return et(this._raw, this._key);
	}
}, Yt = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function Xt(e, t, n) {
	return /* @__PURE__ */ R(e) ? e : h(e) ? new Yt(e) : v(e) && arguments.length > 1 ? Zt(e, t, n) : /* @__PURE__ */ z(e);
}
function Zt(e, t, n) {
	return new Jt(e, t, n);
}
var Qt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new qe(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ge - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && M !== this) return Me(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Re(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function $t(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Qt(r, i, n);
}
var en = {}, tn = /* @__PURE__ */ new WeakMap(), nn = void 0;
function rn(e, t = !1, n = nn) {
	if (n) {
		let t = tn.get(n);
		t || tn.set(n, t = []), t.push(e);
	}
}
function an(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ F(e) || o === !1 || o === 0 ? on(e, 1) : on(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ R(e) ? (g = () => e.value, y = /* @__PURE__ */ F(e)) : /* @__PURE__ */ Rt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Rt(e) || /* @__PURE__ */ F(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ R(e)) return e.value;
		if (/* @__PURE__ */ Rt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			He();
			try {
				_();
			} finally {
				Ue();
			}
		}
		let t = nn;
		nn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			nn = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => on(e(), t);
	}
	let x = Te(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(en) : en, w = (e) => {
		if (!(!(m.flags & 1) || !m.dirty && !e)) if (n) {
			let t = m.run();
			if (e || o || y || (b ? t.some((e, t) => D(e, C[t])) : D(t, C))) {
				_ && _();
				let e = nn;
				nn = m;
				try {
					let e = [
						t,
						C === en ? void 0 : b && C[0] === en ? [] : C,
						v
					];
					C = t, f ? f(n, 3, e) : n(...e);
				} finally {
					nn = e;
				}
			}
		} else m.run();
	};
	return u && u(w), m = new Oe(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => rn(e, !1, m), _ = m.onStop = () => {
		let e = tn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			tn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function on(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ R(e)) on(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) on(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		on(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) on(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && on(e[r], t, n);
	}
	return e;
}
//#endregion
//#region node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function sn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		cn(e, t, n);
	}
}
function V(e, t, n, r) {
	if (h(e)) {
		let i = sn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			cn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(V(e[a], t, n, r));
		return i;
	}
}
function cn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			He(), sn(o, null, 10, [
				e,
				i,
				a
			]), Ue();
			return;
		}
	}
	ln(e, r, a, i, s);
}
function ln(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var H = [], un = -1, dn = [], fn = null, pn = 0, mn = /* @__PURE__ */ Promise.resolve(), hn = null;
function gn(e) {
	let t = hn || mn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function _n(e) {
	let t = un + 1, n = H.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = H[r], a = Cn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function vn(e) {
	if (!(e.flags & 1)) {
		let t = Cn(e), n = H[H.length - 1];
		!n || !(e.flags & 2) && t >= Cn(n) ? H.push(e) : H.splice(_n(t), 0, e), e.flags |= 1, yn();
	}
}
function yn() {
	hn ||= mn.then(wn);
}
function bn(e) {
	d(e) ? dn.push(...e) : fn && e.id === -1 ? fn.splice(pn + 1, 0, e) : e.flags & 1 || (dn.push(e), e.flags |= 1), yn();
}
function xn(e, t, n = un + 1) {
	for (; n < H.length; n++) {
		let t = H[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			H.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function Sn(e) {
	if (dn.length) {
		let e = [...new Set(dn)].sort((e, t) => Cn(e) - Cn(t));
		if (dn.length = 0, fn) {
			fn.push(...e);
			return;
		}
		for (fn = e, pn = 0; pn < fn.length; pn++) {
			let e = fn[pn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		fn = null, pn = 0;
	}
}
var Cn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function wn(e) {
	try {
		for (un = 0; un < H.length; un++) {
			let e = H[un];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), sn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; un < H.length; un++) {
			let e = H[un];
			e && (e.flags &= -2);
		}
		un = -1, H.length = 0, Sn(e), hn = null, (H.length || dn.length) && wn(e);
	}
}
var U = null, Tn = null;
function En(e) {
	let t = U;
	return U = e, Tn = e && e.type.__scopeId || null, t;
}
function Dn(e, t = U, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Ni(-1);
		let i = En(t), a;
		try {
			a = e(...n);
		} finally {
			En(i), r._d && Ni(1);
		}
		return a;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function On(e, n) {
	if (U === null) return e;
	let r = ha(U), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && on(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function kn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (He(), V(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ue());
	}
}
function An(e, t) {
	if (Z) {
		let n = Z.provides, r = Z.parent && Z.parent.provides;
		r === n && (n = Z.provides = Object.create(r)), n[e] = t;
	}
}
function jn(e, t, n = !1) {
	let r = ea();
	if (r || Lr) {
		let i = Lr ? Lr._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
function Mn() {
	return !!(ea() || Lr);
}
var Nn = /* @__PURE__ */ Symbol.for("v-scx"), Pn = () => jn(Nn);
function Fn(e, t, n) {
	return In(e, t, n);
}
function In(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (oa) {
		if (c === "sync") {
			let e = Pn();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = Z;
	u.call = (e, t, n) => V(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		G(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : vn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = an(e, n, u);
	return oa && (f ? f.push(h) : d && h()), h;
}
function Ln(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Rn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = ra(this), s = In(i, a.bind(r), n);
	return o(), s;
}
function Rn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var zn = /* @__PURE__ */ Symbol("_vte"), Bn = (e) => e.__isTeleport, Vn = /* @__PURE__ */ Symbol("_leaveCb");
function Hn(e, t) {
	e.shapeFlag & 6 && e.component ? (e.transition = t, Hn(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Un(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Wn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Gn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Kn = /* @__PURE__ */ new WeakMap();
function qn(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => qn(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (Yn(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && qn(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? ha(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ I(v), b = v === t ? i : (e) => Gn(_, e) ? !1 : u(y, e), x = (e, t) => !(t && Gn(_, t));
	if (m != null && m !== p) {
		if (Jn(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ R(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) sn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ R(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), Kn.delete(e);
				};
				t.id = -1, Kn.set(e, t), G(t, r);
			} else Jn(e), i();
		}
	}
}
function Jn(e) {
	let t = Kn.get(e);
	t && (t.flags |= 8, Kn.delete(e));
}
le().requestIdleCallback, le().cancelIdleCallback;
var Yn = (e) => !!e.type.__asyncLoader, Xn = (e) => e.type.__isKeepAlive;
function Zn(e, t) {
	$n(e, "a", t);
}
function Qn(e, t) {
	$n(e, "da", t);
}
function $n(e, t, n = Z) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (tr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Xn(e.parent.vnode) && er(r, t, n, e), e = e.parent;
	}
}
function er(e, t, n, r) {
	let i = tr(t, e, r, !0);
	cr(() => {
		c(r[t], i);
	}, n);
}
function tr(e, t, n = Z, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			He();
			let i = ra(n), a = V(t, n, e, r);
			return i(), Ue(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var nr = (e) => (t, n = Z) => {
	(!oa || e === "sp") && tr(e, (...e) => t(...e), n);
}, rr = nr("bm"), ir = nr("m"), ar = nr("bu"), or = nr("u"), sr = nr("bum"), cr = nr("um"), lr = nr("sp"), ur = nr("rtg"), dr = nr("rtc");
function fr(e, t = Z) {
	tr("ec", e, t);
}
var pr = /* @__PURE__ */ Symbol.for("v-ndc");
function mr(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Rt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ F(e), s = /* @__PURE__ */ zt(e), e = nt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ht(L(e[n])) : L(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (v(e)) if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
	else {
		let n = Object.keys(e);
		i = Array(n.length);
		for (let r = 0, o = n.length; r < o; r++) {
			let o = n[r];
			i[r] = t(e[o], o, r, a && a[r]);
		}
	}
	else i = [];
	return n && (n[r] = i), i;
}
var hr = (e) => e ? aa(e) ? ha(e) : hr(e.parent) : null, gr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => hr(e.parent),
	$root: (e) => hr(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Tr(e),
	$forceUpdate: (e) => e.f ||= () => {
		vn(e.update);
	},
	$nextTick: (e) => e.n ||= gn.bind(e.proxy),
	$watch: (e) => Ln.bind(e)
}), _r = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), vr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (_r(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else br && (s[n] = 0);
		}
		let d = gr[n], f, p;
		if (d) return n === "$attrs" && P(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return _r(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || _r(n, c) || u(o, c) || u(i, c) || u(gr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function yr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var br = !0;
function xr(e) {
	let t = Tr(e), n = e.proxy, i = e.ctx;
	br = !1, t.beforeCreate && Cr(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: te, renderTriggered: ne, errorCaptured: T, serverPrefetch: re, expose: E, inheritAttrs: ie, components: ae, directives: D, filters: oe } = t;
	if (u && Sr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Pt(t));
	}
	if (br = !0, o) for (let e in o) {
		let t = o[e], a = _a({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) wr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			An(t, e[t]);
		});
	}
	f && Cr(f, e, "c");
	function O(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (O(rr, p), O(ir, m), O(ar, g), O(or, _), O(Zn, y), O(Qn, b), O(fr, T), O(dr, te), O(ur, ne), O(sr, S), O(cr, w), O(lr, re), d(E)) if (E.length) {
		let t = e.exposed ||= {};
		E.forEach((e) => {
			Object.defineProperty(t, e, {
				get: () => n[e],
				set: (t) => n[e] = t,
				enumerable: !0
			});
		});
	} else e.exposed ||= {};
	ee && e.render === r && (e.render = ee), ie != null && (e.inheritAttrs = ie), ae && (e.components = ae), D && (e.directives = D), re && Wn(e);
}
function Sr(e, t, n = r) {
	d(e) && (e = Ar(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? jn(r.from || n, r.default, !0) : jn(r.from || n) : jn(r), /* @__PURE__ */ R(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Cr(e, t, n) {
	V(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function wr(e, t, n, r) {
	let i = r.includes(".") ? Rn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Fn(i, n);
	} else if (h(e)) Fn(i, e.bind(n));
	else if (v(e)) if (d(e)) e.forEach((e) => wr(e, t, n, r));
	else {
		let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
		h(r) && Fn(i, r, e);
	}
}
function Tr(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Er(c, e, o, !0)), Er(c, t, o)), v(t) && a.set(t, c), c;
}
function Er(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Er(e, a, n, !0), i && i.forEach((t) => Er(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Dr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Dr = {
	data: Or,
	props: Mr,
	emits: Mr,
	methods: jr,
	computed: jr,
	beforeCreate: W,
	created: W,
	beforeMount: W,
	mounted: W,
	beforeUpdate: W,
	updated: W,
	beforeDestroy: W,
	beforeUnmount: W,
	destroyed: W,
	unmounted: W,
	activated: W,
	deactivated: W,
	errorCaptured: W,
	serverPrefetch: W,
	components: jr,
	directives: jr,
	watch: Nr,
	provide: Or,
	inject: kr
};
function Or(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function kr(e, t) {
	return jr(Ar(e), Ar(t));
}
function Ar(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function W(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function jr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Mr(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), yr(e), yr(t ?? {})) : t;
}
function Nr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = W(e[r], t[r]);
	return n;
}
function Pr() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Fr = 0;
function Ir(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Pr(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Fr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: va,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Bi(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, ha(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (V(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Lr;
				Lr = l;
				try {
					return e();
				} finally {
					Lr = t;
				}
			}
		};
		return l;
	};
}
var Lr = null, Rr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${T(t)}Modifiers`] || e[`${E(t)}Modifiers`];
function zr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Rr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = r.map(se)));
	let c, l = i[c = ae(n)] || i[c = ae(T(n))];
	!l && o && (l = i[c = ae(E(n))]), l && V(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, V(u, e, 6, a);
	}
}
var Br = /* @__PURE__ */ new WeakMap();
function Vr(e, t, n = !1) {
	let r = n ? Br : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = Vr(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Hr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, E(t)) || u(e, t));
}
function Ur(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = En(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = Ki(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = Ki(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Wr(c);
		}
	} catch (t) {
		Ai.length = 0, cn(t, e, 1), v = Bi(Oi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Gr(y, a)), b = Ui(b, y, !1, !0));
	}
	return n.dirs && (b = Ui(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && Hn(b, n.transition), v = b, En(_), v;
}
var Wr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Gr = (e, t) => {
	let n = {};
	for (let r in e) (!o(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function Kr(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? qr(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (Jr(o, r, n) && !Hr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? o ? qr(r, o, l) : !0 : !!o;
	return !1;
}
function qr(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (Jr(t, e, a) && !Hr(n, a)) return !0;
	}
	return !1;
}
function Jr(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ye(r, i) : r !== i;
}
function Yr({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var Xr = {}, Zr = () => Object.create(Xr), Qr = (e) => Object.getPrototypeOf(e) === Xr;
function $r(e, t, n, r = !1) {
	let i = {}, a = Zr();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ti(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	n ? e.props = r ? i : /* @__PURE__ */ Ft(i) : e.type.props ? e.props = i : e.props = a, e.attrs = a;
}
function ei(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ I(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Hr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
				else {
					let t = T(o);
					i[t] = ni(c, s, t, d, e, !1);
				}
				else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ti(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !u(t, a) && ((r = E(a)) === a || !u(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = ni(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !u(t, e)) && (delete a[e], l = !0);
	}
	l && $e(e.attrs, "set", "");
}
function ti(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (ee(t)) continue;
		let l = n[t], d;
		a && u(a, d = T(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Hr(e.emitsOptions, t) || (!(t in i) || l !== i[t]) && (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ I(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = ni(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function ni(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = ra(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === E(n)) && (r = !0));
	}
	return r;
}
var ri = /* @__PURE__ */ new WeakMap();
function ii(e, r, i = !1) {
	let a = i ? ri : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = ii(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = T(c[e]);
		ai(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = T(e);
		if (ai(t)) {
			let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				} else n === "String" && (o = !1);
			}
			else a = h(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function ai(e) {
	return e[0] !== "$" && !ee(e);
}
var oi = (e) => e === "_" || e === "_ctx" || e === "$stable", si = (e) => d(e) ? e.map(Ki) : [Ki(e)], ci = (e, t, n) => {
	if (t._n) return t;
	let r = Dn((...e) => si(t(...e)), n);
	return r._c = !1, r;
}, li = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (oi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = ci(n, i, r);
		else if (i != null) {
			let e = si(i);
			t[n] = () => e;
		}
	}
}, di = (e, t) => {
	let n = si(t);
	e.slots.default = () => n;
}, fi = (e, t, n) => {
	for (let r in t) (n || !oi(r)) && (e[r] = t[r]);
}, pi = (e, t, n) => {
	let r = e.slots = Zr();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (fi(r, t, n), n && O(r, "_", e, !0)) : li(t, r);
	} else t && di(e, t);
}, mi = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : fi(a, n, r) : (o = !n.$stable, li(n, a)), s = n;
	} else n && (di(e, n), s = { default: 1 });
	if (o) for (let e in a) !oi(e) && s[e] == null && delete a[e];
}, G = Ei;
function hi(e) {
	return gi(e);
}
function gi(e, i) {
	let a = le();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Li(e, t) && (r = ye(e), k(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null);
		let { type: l, ref: u, shapeFlag: d } = t;
		switch (l) {
			case Di:
				y(e, t, n, r);
				break;
			case Oi:
				b(e, t, n, r);
				break;
			case ki:
				e ?? x(t, n, r, o);
				break;
			case K:
				ae(e, t, n, r, i, a, o, s, c);
				break;
			default: d & 1 ? w(e, t, n, r, i, a, o, s, c) : d & 6 ? D(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, xe);
		}
		u != null && i ? qn(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && qn(e.ref, null, a, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), re(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && T(e.children, d, null, r, i, _i(e, a), s, u), _ && kn(e, null, r, "created"), ne(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !ee(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Xi(f, r, e);
		}
		_ && kn(e, null, r, "beforeMount");
		let v = yi(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && G(() => {
			try {
				f && Xi(f, r, e), v && g.enter(d), _ && kn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, ne = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Ti(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, T = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) v(null, e[l] = s ? qi(e[l]) : Ki(e[l]), t, n, r, i, a, o, s);
	}, re = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && vi(r, !1), (g = h.onVnodeBeforeUpdate) && Xi(g, r, n, e), f && kn(n, e, r, "beforeUpdate"), r && vi(r, !0), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? E(e.dynamicChildren, d, l, r, i, _i(n, a), o) : s || de(e, n, l, null, r, i, _i(n, a), o, !1), u > 0) {
			if (u & 16) ie(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ie(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && G(() => {
			g && Xi(g, r, n, e), f && kn(n, e, r, "updated");
		}, i);
	}, E = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s];
			v(c, l, c.el && (c.type === K || !Li(c, l) || c.shapeFlag & 198) ? m(c.el) : n, null, r, i, a, o, !0);
		}
	}, ie = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !ee(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (ee(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, ae = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), T(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (E(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && bi(e, t, !0)) : de(e, t, n, f, i, a, s, c, l);
	}, D = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : O(t, n, r, i, a, o, c) : se(e, t, c);
	}, O = (e, t, n, r, i, a, o) => {
		let s = e.component = $i(e, r, i);
		if (Xn(e) && (s.ctx.renderer = xe), sa(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ce, o), !e.el) {
				let r = s.subTree = Bi(Oi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ce(s, e, t, n, i, a, o);
	}, se = (e, t, n) => {
		let r = t.component = e.component;
		if (Kr(e, t, n)) if (r.asyncDep && !r.asyncResolved) {
			ue(r, t, n);
			return;
		} else r.next = t, r.update();
		else t.el = e.el, r.vnode = t;
	}, ce = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Si(e);
					if (n) {
						t && (t.el = c.el, ue(e, t, o)), n.asyncDep.then(() => {
							G(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				vi(e, !1), t ? (t.el = c.el, ue(e, t, o)) : t = c, n && oe(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Xi(d, s, t, c), vi(e, !0);
				let f = Ur(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), ye(p), e, i, a), t.el = f.el, u === null && Yr(e, f.el), r && G(r, i), (d = t.props && t.props.onVnodeUpdated) && G(() => Xi(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Yn(t);
				if (vi(e, !1), l && oe(l), !m && (o = c && c.onVnodeBeforeMount) && Xi(o, d, t), vi(e, !0), s && j) {
					let t = () => {
						e.subTree = Ur(e), j(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Ur(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && G(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					G(() => Xi(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Yn(d.vnode) && d.vnode.shapeFlag & 256) && e.a && G(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Oe(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => vn(u), vi(e, !0), l();
	}, ue = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ei(e, t.props, r, n), mi(e, t.children, n), He(), xn(e), Ue();
	}, de = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				pe(l, d, n, r, i, a, o, s, c);
				return;
			} else if (f & 256) {
				fe(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && ve(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? pe(l, d, n, r, i, a, o, s, c) : ve(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && T(d, n, r, i, a, o, s, c));
	}, fe = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p;
		for (p = 0; p < f; p++) {
			let n = t[p] = l ? qi(t[p]) : Ki(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? ve(e, a, o, !0, !1, f) : T(t, r, i, a, o, s, c, l, f);
	}, pe = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? qi(t[u]) : Ki(t[u]);
			if (Li(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? qi(t[p]) : Ki(t[p]);
			if (Li(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? qi(t[u]) : Ki(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) k(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? qi(t[u]) : Ki(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					k(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Li(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? k(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? xi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || wi(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? me(n, r, p, 2) : _--);
			}
		}
	}, me = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			me(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, xe);
			return;
		}
		if (c === K) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) me(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === ki) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) if (r === 0) l.persisted && !a[Vn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), G(() => l.enter(a), i));
		else {
			let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
				e.ctx.isUnmounted ? s(a) : o(a, t, n);
			}, d = () => {
				let e = a._isLeaving || !!a[Vn];
				a._isLeaving && a[Vn](!0), l.persisted && !e ? u() : r(a, () => {
					u(), c && c();
				});
			};
			i ? i(a, u, d) : d();
		}
		else o(a, t, n);
	}, k = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if (d === -2 && (i = !1), s != null && (He(), qn(s, null, n, e, !0), Ue()), p != null && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Yn(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Xi(_, t, e), u & 6) _e(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && kn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, xe, r) : l && !l.hasOnce && (a !== K || d > 0 && d & 64) ? ve(l, t, n, !1, !0) : (a === K && d & 384 || !i && u & 16) && ve(c, t, n), r && he(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && G(() => {
			_ && Xi(_, t, e), h && kn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, he = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === K) {
			ge(n, r);
			return;
		}
		if (t === ki) {
			C(e);
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, ge = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, _e = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ci(c), Ci(l), r && oe(r), i.stop(), a && (a.flags |= 8, k(o, e, t, n)), s && G(s, t), G(() => {
			e.isUnmounted = !0;
		}, t);
	}, ve = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) k(e[o], t, n, r, i);
	}, ye = (e) => {
		if (e.shapeFlag & 6) return ye(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[zn];
		return n ? h(n) : t;
	}, be = !1, A = (e, t, n) => {
		let r;
		e == null ? t._vnode && (k(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, be ||= (be = !0, xn(r), Sn(), !1);
	}, xe = {
		p: v,
		um: k,
		m: me,
		r: he,
		mt: O,
		mc: T,
		pc: de,
		pbc: E,
		n: ye,
		o: e
	}, Se, j;
	return i && ([Se, j] = i(xe)), {
		render: A,
		hydrate: Se,
		createApp: Ir(A, Se)
	};
}
function _i({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function vi({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function yi(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function bi(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = qi(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && bi(t, a)), a.type === Di && (a.patchFlag === -1 && (a = i[e] = qi(a)), a.el = t.el), a.type === Oi && !a.el && (a.el = t.el);
	}
}
function xi(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Si(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Si(t);
}
function Ci(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function wi(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? wi(t.subTree) : null;
}
var Ti = (e) => e.__isSuspense;
function Ei(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : bn(e);
}
var K = /* @__PURE__ */ Symbol.for("v-fgt"), Di = /* @__PURE__ */ Symbol.for("v-txt"), Oi = /* @__PURE__ */ Symbol.for("v-cmt"), ki = /* @__PURE__ */ Symbol.for("v-stc"), Ai = [], q = null;
function J(e = !1) {
	Ai.push(q = e ? null : []);
}
function ji() {
	Ai.pop(), q = Ai[Ai.length - 1] || null;
}
var Mi = 1;
function Ni(e, t = !1) {
	Mi += e, e < 0 && q && t && (q.hasOnce = !0);
}
function Pi(e) {
	return e.dynamicChildren = Mi > 0 ? q || n : null, ji(), Mi > 0 && q && q.push(e), e;
}
function Y(e, t, n, r, i, a) {
	return Pi(X(e, t, n, r, i, a, !0));
}
function Fi(e, t, n, r, i) {
	return Pi(Bi(e, t, n, r, i, !0));
}
function Ii(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Li(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ri = ({ key: e }) => e ?? null, zi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ R(e) || h(e) ? {
	i: U,
	r: e,
	k: t,
	f: !!n
} : e);
function X(e, t = null, n = null, r = 0, i = null, a = e === K ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ri(t),
		ref: t && zi(t),
		scopeId: Tn,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: U
	};
	return s ? (Ji(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Mi > 0 && !o && q && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && q.push(c), c;
}
var Bi = Vi;
function Vi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === pr) && (e = Oi), Ii(e)) {
		let r = Ui(e, t, !0);
		return n && Ji(r, n), Mi > 0 && !a && q && (r.shapeFlag & 6 ? q[q.indexOf(e)] = r : q.push(r)), r.patchFlag = -2, r;
	}
	if (ga(e) && (e = e.__vccOpts), t) {
		t = Hi(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = k(e)), v(n) && (/* @__PURE__ */ Bt(n) && !d(n) && (n = s({}, n)), t.style = ue(n));
	}
	let o = g(e) ? 1 : Ti(e) ? 128 : Bn(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return X(e, t, n, r, i, o, a, !0);
}
function Hi(e) {
	return e ? /* @__PURE__ */ Bt(e) || Qr(e) ? s({}, e) : e : null;
}
function Ui(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? Yi(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ri(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(zi(t)) : [a, zi(t)] : zi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== K ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Ui(e.ssContent),
		ssFallback: e.ssFallback && Ui(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce
	};
	return c && r && Hn(u, c.clone(u)), u;
}
function Wi(e = " ", t = 0) {
	return Bi(Di, null, e, t);
}
function Gi(e = "", t = !1) {
	return t ? (J(), Fi(Oi, null, e)) : Bi(Oi, null, e);
}
function Ki(e) {
	return e == null || typeof e == "boolean" ? Bi(Oi) : d(e) ? Bi(K, null, e.slice()) : Ii(e) ? qi(e) : Bi(Di, null, String(e));
}
function qi(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Ui(e);
}
function Ji(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") if (r & 65) {
		let n = t.default;
		n && (n._c && (n._d = !1), Ji(e, n()), n._c && (n._d = !0));
		return;
	} else {
		n = 32;
		let r = t._;
		!r && !Qr(t) ? t._ctx = U : r === 3 && U && (U.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
	}
	else h(t) ? (t = {
		default: t,
		_ctx: U
	}, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [Wi(t)]) : n = 8);
	e.children = t, e.shapeFlag |= n;
}
function Yi(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = k([t.class, r.class]));
		else if (e === "style") t.style = ue([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Xi(e, t, n, r = null) {
	V(e, t, 7, [n, r]);
}
var Zi = Pr(), Qi = 0;
function $i(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Zi, o = {
		uid: Qi++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ce(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: ii(i, a),
		emitsOptions: Vr(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = zr.bind(null, o), e.ce && e.ce(o), o;
}
var Z = null, ea = () => Z || U, ta, na;
{
	let e = le(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ta = t("__VUE_INSTANCE_SETTERS__", (e) => Z = e), na = t("__VUE_SSR_SETTERS__", (e) => oa = e);
}
var ra = (e) => {
	let t = Z;
	return ta(e), e.scope.on(), () => {
		e.scope.off(), ta(t);
	};
}, ia = () => {
	Z && Z.scope.off(), ta(null);
};
function aa(e) {
	return e.vnode.shapeFlag & 4;
}
var oa = !1;
function sa(e, t = !1, n = !1) {
	t && na(t);
	let { props: r, children: i } = e.vnode, a = aa(e);
	$r(e, r, a, t), pi(e, i, n || t);
	let o = a ? ca(e, t) : void 0;
	return t && na(!1), o;
}
function ca(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, vr);
	let { setup: r } = n;
	if (r) {
		He();
		let n = e.setupContext = r.length > 1 ? ma(e) : null, i = ra(e), a = sn(r, e, 0, [e.props, n]), o = y(a);
		if (Ue(), i(), (o || e.sp) && !Yn(e) && Wn(e), o) {
			if (a.then(ia, ia), t) return a.then((n) => {
				la(e, n, t);
			}).catch((t) => {
				cn(t, e, 0);
			});
			e.asyncDep = a;
		} else la(e, a, t);
	} else fa(e, t);
}
function la(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Kt(t)), fa(e, n);
}
var ua, da;
function fa(e, t, n) {
	let i = e.type;
	if (!e.render) {
		if (!t && ua && !i.render) {
			let t = i.template || Tr(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: r } = e.appContext.config, { delimiters: a, compilerOptions: o } = i;
				i.render = ua(t, s(s({
					isCustomElement: n,
					delimiters: a
				}, r), o));
			}
		}
		e.render = i.render || r, da && da(e);
	}
	{
		let t = ra(e);
		He();
		try {
			xr(e);
		} finally {
			Ue(), t();
		}
	}
}
var pa = { get(e, t) {
	return P(e, "get", ""), e[t];
} };
function ma(e) {
	return {
		attrs: new Proxy(e.attrs, pa),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function ha(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Kt(Vt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in gr) return gr[n](e);
		},
		has(e, t) {
			return t in e || t in gr;
		}
	}) : e.proxy;
}
function ga(e) {
	return h(e) && "__vccOpts" in e;
}
var _a = (e, t) => /* @__PURE__ */ $t(e, t, oa), va = "3.5.38", ya = void 0, ba = typeof window < "u" && window.trustedTypes;
if (ba) try {
	ya = /* @__PURE__ */ ba.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var xa = ya ? (e) => ya.createHTML(e) : (e) => e, Sa = "http://www.w3.org/2000/svg", Ca = "http://www.w3.org/1998/Math/MathML", wa = typeof document < "u" ? document : null, Ta = wa && /* @__PURE__ */ wa.createElement("template"), Ea = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? wa.createElementNS(Sa, e) : t === "mathml" ? wa.createElementNS(Ca, e) : n ? wa.createElement(e, { is: n }) : wa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => wa.createTextNode(e),
	createComment: (e) => wa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => wa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), !(i === a || !(i = i.nextSibling)););
		else {
			Ta.innerHTML = xa(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = Ta.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Da = /* @__PURE__ */ Symbol("_vtc");
function Oa(e, t, n) {
	let r = e[Da];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var ka = /* @__PURE__ */ Symbol("_vod"), Aa = /* @__PURE__ */ Symbol("_vsh"), ja = /* @__PURE__ */ Symbol(""), Ma = /(?:^|;)\s*display\s*:/;
function Na(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) if (g(t)) for (let e of t.split(";")) {
			let t = e.slice(0, e.indexOf(":")).trim();
			n[t] ?? Fa(r, t, "");
		}
		else for (let e in t) n[e] ?? Fa(r, e, "");
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Fa(r, i, "") : za(e, i, !g(t) && t ? t[i] : void 0, o) || Fa(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[ja];
			e && (n += ";" + e), r.cssText = n, a = Ma.test(n);
		}
	} else t && e.removeAttribute("style");
	ka in e && (e[ka] = a ? r.display : "", e[Aa] && (r.display = "none"));
}
var Pa = /\s*!important$/;
function Fa(e, t, n) {
	if (d(n)) n.forEach((n) => Fa(e, t, n));
	else if (n ??= "", t.startsWith("--")) e.setProperty(t, n);
	else {
		let r = Ra(e, t);
		Pa.test(n) ? e.setProperty(E(r), n.replace(Pa, ""), "important") : e[r] = n;
	}
}
var Ia = [
	"Webkit",
	"Moz",
	"ms"
], La = {};
function Ra(e, t) {
	let n = La[t];
	if (n) return n;
	let r = T(t);
	if (r !== "filter" && r in e) return La[t] = r;
	r = ie(r);
	for (let n = 0; n < Ia.length; n++) {
		let i = Ia[n] + r;
		if (i in e) return La[t] = i;
	}
	return t;
}
function za(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ba = "http://www.w3.org/1999/xlink";
function Va(e, t, n, r, i, a = ge(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ba, t.slice(6, t.length)) : e.setAttributeNS(Ba, t, n) : n == null || a && !_e(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Ha(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? xa(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = _e(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Ua(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Wa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Ga = /* @__PURE__ */ Symbol("_vei");
function Ka(e, t, n, r, i = null) {
	let a = e[Ga] || (e[Ga] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = Ja(t);
		r ? Ua(e, n, a[t] = Qa(r, i), s) : o && (Wa(e, n, o, s), a[t] = void 0);
	}
}
var qa = /(?:Once|Passive|Capture)$/;
function Ja(e) {
	let t;
	if (qa.test(e)) {
		t = {};
		let n;
		for (; n = e.match(qa);) e = e.slice(0, e.length - n[0].length), t[n[0].toLowerCase()] = !0;
	}
	return [e[2] === ":" ? e.slice(3) : E(e.slice(2)), t];
}
var Ya = 0, Xa = /* @__PURE__ */ Promise.resolve(), Za = () => Ya ||= (Xa.then(() => Ya = 0), Date.now());
function Qa(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && V(e, t, 5, a);
			}
		} else V(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Za(), n;
}
var $a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, eo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Oa(e, r, c) : t === "style" ? Na(e, n, r) : a(t) ? o(t) || Ka(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : to(e, t, r, c)) ? (Ha(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Va(e, t, r, c, s, t !== "value")) : e._isVueCE && (no(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Ha(e, T(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Va(e, t, r, c));
};
function to(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && $a(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return $a(t) && g(n) ? !1 : t in e;
}
function no(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = T(t);
	return Array.isArray(n) ? n.some((e) => T(e) === r) : Object.keys(n).some((e) => T(e) === r);
}
var ro = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => oe(t, e) : t;
};
function io(e) {
	e.target.composing = !0;
}
function ao(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var oo = /* @__PURE__ */ Symbol("_assign");
function so(e, t, n) {
	return t && (e = e.trim()), n && (e = se(e)), e;
}
var co = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e[oo] = ro(i);
		let a = r || i.props && i.props.type === "number";
		Ua(e, t ? "change" : "input", (t) => {
			t.target.composing || e[oo](so(e.value, n, a));
		}), (n || a) && Ua(e, "change", () => {
			e.value = so(e.value, n, a);
		}), t || (Ua(e, "compositionstart", io), Ua(e, "compositionend", ao), Ua(e, "change", ao));
	},
	mounted(e, { value: t }) {
		e.value = t ?? "";
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[oo] = ro(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? se(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, lo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], uo = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => lo.some((n) => e[`${n}Key`] && !t.includes(n))
}, fo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = uo[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, po = /* @__PURE__ */ s({ patchProp: eo }, Ea), mo;
function ho() {
	return mo ||= hi(po);
}
var go = ((...e) => {
	let t = ho().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = vo(e);
		if (!r) return;
		let i = t._component;
		!h(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, _o(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function _o(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function vo(e) {
	return g(e) ? document.querySelector(e) : e;
}
//#endregion
//#region node_modules/pinia/dist/pinia.mjs
var yo = typeof window < "u", bo, xo = (e) => bo = e, So = Symbol();
function Co(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var wo;
(function(e) {
	e.direct = "direct", e.patchObject = "patch object", e.patchFunction = "patch function";
})(wo ||= {});
var To = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Eo(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Do(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Mo(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Oo(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ko(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var Ao = typeof navigator == "object" ? navigator : { userAgent: "" }, jo = /Macintosh/.test(Ao.userAgent) && /AppleWebKit/.test(Ao.userAgent) && !/Safari/.test(Ao.userAgent), Mo = yo ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !jo ? No : "msSaveOrOpenBlob" in Ao ? Po : Fo : () => {};
function No(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ko(r) : Oo(r.href) ? Do(e, t, n) : (r.target = "_blank", ko(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ko(r);
	}, 0));
}
function Po(e, t = "download", n) {
	if (typeof e == "string") if (Oo(e)) Do(e, t, n);
	else {
		let t = document.createElement("a");
		t.href = e, t.target = "_blank", setTimeout(function() {
			ko(t);
		});
	}
	else navigator.msSaveOrOpenBlob(Eo(e, n), t);
}
function Fo(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Do(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(To.HTMLElement)) || "safari" in To, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || jo) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: Io } = Object;
function Lo() {
	let e = we(!0), t = e.run(() => /* @__PURE__ */ z({})), n = [], r = [], i = Vt({
		install(e) {
			xo(i), i._a = e, e.provide(So, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
var Ro = () => {};
function zo(e, t, n, r = Ro) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && Te() && Ee(i), i;
}
function Bo(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var Vo = (e) => e(), Ho = Symbol(), Uo = Symbol();
function Wo(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!t.hasOwnProperty(n)) continue;
		let r = t[n], i = e[n];
		Co(i) && Co(r) && e.hasOwnProperty(n) && !/* @__PURE__ */ R(r) && !/* @__PURE__ */ Rt(r) ? e[n] = Wo(i, r) : e[n] = r;
	}
	return e;
}
var Go = Symbol();
function Ko(e) {
	return !Co(e) || !Object.prototype.hasOwnProperty.call(e, Go);
}
var { assign: qo } = Object;
function Jo(e) {
	return !!(/* @__PURE__ */ R(e) && e.effect);
}
function Yo(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || (n.state.value[e] = i ? i() : {}), qo(/* @__PURE__ */ qt(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Vt(_a(() => {
			xo(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = Xo(e, l, t, n, r, !0), c;
}
function Xo(e, t, n = {}, r, i, a) {
	let o, s = qo({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p = r.state.value[e];
	!a && !p && (r.state.value[e] = {});
	let m;
	function h(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: wo.patchFunction,
			storeId: e,
			events: void 0
		}) : (Wo(r.state.value[e], t), n = {
			type: wo.patchObject,
			payload: t,
			storeId: e,
			events: void 0
		});
		let i = m = Symbol();
		gn().then(() => {
			m === i && (l = !0);
		}), u = !0, Bo(d, n, r.state.value[e]);
	}
	let g = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			qo(e, t);
		});
	} : Ro;
	function _() {
		o.stop(), d.clear(), f.clear(), r._s.delete(e);
	}
	let v = (t, n = "") => {
		if (Ho in t) return t[Uo] = n, t;
		let i = function() {
			xo(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			Bo(f, {
				args: n,
				name: i[Uo],
				store: y,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : y, n);
			} catch (e) {
				throw Bo(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (Bo(a, e), e)).catch((e) => (Bo(o, e), Promise.reject(e))) : (Bo(a, l), l);
		};
		return i[Ho] = !0, i[Uo] = n, i;
	}, y = /* @__PURE__ */ Pt({
		_p: r,
		$id: e,
		$onAction: zo.bind(null, f),
		$patch: h,
		$reset: g,
		$subscribe(t, n = {}) {
			let i = zo(d, t, n.detached, () => a()), a = o.run(() => Fn(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: wo.direct,
					events: void 0
				}, r);
			}, qo({}, c, n)));
			return i;
		},
		$dispose: _
	});
	r._s.set(e, y);
	let b = (r._a && r._a.runWithContext || Vo)(() => r._e.run(() => (o = we()).run(() => t({ action: v }))));
	for (let t in b) {
		let n = b[t];
		/* @__PURE__ */ R(n) && !Jo(n) || /* @__PURE__ */ Rt(n) ? a || (p && Ko(n) && (/* @__PURE__ */ R(n) ? n.value = p[t] : Wo(n, p[t])), r.state.value[e][t] = n) : typeof n == "function" && (b[t] = v(n, t), s.actions[t] = n);
	}
	return qo(y, b), qo(/* @__PURE__ */ I(y), b), Object.defineProperty(y, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			h((t) => {
				qo(t, e);
			});
		}
	}), r._p.forEach((e) => {
		qo(y, o.run(() => e({
			store: y,
			app: r._a,
			pinia: r,
			options: s
		})));
	}), p && a && n.hydrate && n.hydrate(y.$state, p), l = !0, u = !0, y;
}
function Zo(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Mn();
		return n ||= o ? jn(So, null) : null, n && xo(n), n = bo, n._s.has(e) || (i ? Xo(e, t, r, n) : Yo(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
function Qo(e) {
	let t = /* @__PURE__ */ I(e), n = {};
	for (let r in t) {
		let i = t[r];
		i.effect ? n[r] = _a({
			get: () => e[r],
			set(t) {
				e[r] = t;
			}
		}) : (/* @__PURE__ */ R(i) || /* @__PURE__ */ Rt(i)) && (n[r] = /* @__PURE__ */ Xt(e, r));
	}
	return n;
}
//#endregion
//#region src/functions/controls/locations.ts
var $o = "scene-control-groups", es = "sidebar-tabs", ts = "scene-control-tools:", ns = "sidebar-panel-actions:";
function rs(e) {
	return `${ts}${e}`;
}
function is(e) {
	return e.startsWith(ts);
}
function as(e) {
	return e.slice(20);
}
function os(e) {
	return is(e) && as(e).startsWith("button-displacer-group-");
}
function ss(e) {
	return `${ns}${e}`;
}
var cs = ss("settings");
function ls(e) {
	return {
		context: e.id,
		id: rs(e.id),
		label: `${e.label} tools`,
		region: "scene-control-tools"
	};
}
//#endregion
//#region src/functions/controls/catalog.ts
function us() {
	return {
		configuratorLauncher: { locationIds: [cs] },
		controls: [],
		customSceneGroups: [],
		hideHotbar: !1,
		selectActorTokenOnProxyAction: !0,
		version: 1
	};
}
function ds() {
	return {
		controls: [],
		version: 1
	};
}
function fs(e, t) {
	let n = t.trim().toLocaleLowerCase();
	return n ? e.filter((e) => [
		e.label,
		e.kind,
		e.id
	].some((e) => e.toLocaleLowerCase().includes(n))) : e;
}
function ps(e, t) {
	let n = new Set(fs(e.map((e) => e.control), t).map((e) => e.id));
	return e.filter((e) => n.has(e.control.id));
}
function ms(e, t) {
	return t.defaultLocationIds.includes(e.id) ? !0 : e.region === "scene-control-groups" ? t.kind === "scene-control-group" : e.region === "sidebar-tabs" ? t.kind === "sidebar-tab" : !0;
}
function hs(e) {
	return e.toSorted((e, t) => e.label.localeCompare(t.label) || e.id.localeCompare(t.id));
}
//#endregion
//#region src/functions/controls/builtin.ts
var gs = "module-action:open-configurator";
function _s() {
	return {
		defaultLocationIds: [cs],
		icon: "fa-solid fa-shuffle",
		id: gs,
		kind: "module-action",
		label: "Button Displacer",
		resolver: {
			action: "open-configurator",
			type: "module-action"
		}
	};
}
//#endregion
//#region src/functions/controls/configuration.ts
function vs(e, t, n, r) {
	return {
		...e,
		audience: t,
		discovered: r.has(e.control.id),
		editable: n
	};
}
function ys(e, t, n, r, i) {
	let a = /* @__PURE__ */ new Map();
	for (let t of e.controls) a.set(t.control.id, vs(t, "user", !0, i));
	if (n) for (let e of t.controls.filter((e) => e.audience === "gm")) a.set(e.control.id, vs(e, "gm", r, i));
	for (let e of t.controls.filter((e) => e.audience === "all")) a.set(e.control.id, vs(e, "all", r, i));
	return [...a.values()].sort((e, t) => e.control.label.localeCompare(t.control.label));
}
function bs(e, t, n, r) {
	return (r === "user" ? e.controls : t.controls).find((e) => e.control.id === n ? r === "user" || "audience" in e && e.audience === r : !1);
}
function xs(e, t, n, r) {
	if (r === "user") {
		e.controls = e.controls.filter((e) => e.control.id !== n);
		return;
	}
	t.controls = t.controls.filter((e) => e.control.id !== n || e.audience !== r);
}
function Ss(e, t, n, r) {
	if (r === "user") {
		e.controls.push(n);
		return;
	}
	t.controls.push({
		...n,
		audience: r
	});
}
//#endregion
//#region src/functions/controls/custom-groups.ts
var Cs = "fa-solid fa-folder-tree", ws = "button-displacer-group-";
function Ts(e) {
	return e.trim().toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function Es(e, t, n) {
	let r = `${ws}${Ts(e) || "section"}`, i = r, a = 2;
	for (; n.has(i);) i = `${r}-${a}`, a += 1;
	return {
		icon: t.trim() || "fa-solid fa-folder-tree",
		id: i,
		label: e.trim() || "Custom controls"
	};
}
//#endregion
//#region src/state/apps/configurator/custom-groups.ts
function Ds(e, t) {
	let n = new Map(e.map((e) => [e.id, e]));
	for (let e of t) {
		let t = ls(e);
		n.set(t.id, t);
	}
	return [...n.values()].sort((e, t) => e.label.localeCompare(t.label));
}
function Os(e, t, n, r) {
	let i = Es(n, r, new Set(e.customSceneGroups.map((e) => e.id)));
	return e.customSceneGroups.push(i), t.push(ls(i)), i;
}
function ks(e, t, n) {
	let r = rs(n);
	e.customSceneGroups = e.customSceneGroups.filter((e) => e.id !== n), e.configuratorLauncher.locationIds = e.configuratorLauncher.locationIds.filter((e) => e !== r);
	for (let t of e.controls) t.locationIds = t.locationIds.filter((e) => e !== r);
	return t.filter((e) => e.id !== r);
}
function As(e, t, n, r) {
	let i = e.customSceneGroups.find((e) => e.id === n);
	if (!i) return !1;
	i.icon = r.icon.trim() || "fa-solid fa-folder-tree", i.label = r.label.trim() || "Custom controls";
	let a = t.find((e) => e.id === ls(i).id);
	return a && (a.label = `${i.label} tools`), !0;
}
//#endregion
//#region src/state/apps/configurator/store.ts
function js() {
	return {
		configuratorLauncher: { locationIds: [] },
		controls: [],
		customSceneGroups: [],
		hideHotbar: !1,
		selectActorTokenOnProxyAction: !0,
		version: 1
	};
}
var Ms = Zo("control-configurator", () => {
	let e = /* @__PURE__ */ z(js()), t = /* @__PURE__ */ z({
		controls: [],
		version: 1
	}), n = /* @__PURE__ */ z(!1), r = /* @__PURE__ */ z(!1), i = /* @__PURE__ */ z([]), a = /* @__PURE__ */ z([]), o = /* @__PURE__ */ z({
		discover: "",
		registered: ""
	}), s = /* @__PURE__ */ z(""), c = /* @__PURE__ */ z("registered"), l, u, d;
	function f(e) {
		return structuredClone(/* @__PURE__ */ I(e));
	}
	let p = _a(() => new Set(i.value.map((e) => e.id))), m = _a(() => ys(e.value, t.value, r.value, n.value, p.value)), h = _a(() => new Set(m.value.map((e) => e.control.id))), g = _a(() => fs(i.value.filter((e) => !h.value.has(e.id)), o.value.discover)), _ = _a(_s), v = _a(() => a.value.filter((e) => ms(e, _.value)));
	function y(e) {
		let t = new Map(i.value.map((e) => [e.id, e]));
		for (let n of e) n.control = t.get(n.control.id) ?? n.control;
	}
	function b(o) {
		i.value = f(o.controls), e.value = f(o.userConfiguration), t.value = f(o.sharedConfiguration), n.value = o.canConfigureWorld, r.value = o.isGm, a.value = Ds(f(o.locations), e.value.customSceneGroups), y(e.value.controls), y(t.value.controls);
	}
	function x(e) {
		b(e), l = e.generateMacro, u = e.refresh, d = e.save;
	}
	function S(t) {
		let n = i.value.find((e) => e.id === t);
		!n || h.value.has(t) || (e.value.controls.push({
			control: f(n),
			locationIds: [...n.defaultLocationIds]
		}), c.value = "registered", s.value = `${n.label} registered for this user. Save to apply changes.`);
	}
	function C(n, r) {
		return bs(e.value, t.value, n, r);
	}
	function w(r, i) {
		i !== "user" && !n.value || (xs(e.value, t.value, r, i), s.value = "Control registration removed. Save to restore its defaults.");
	}
	function ee(e, t, r, i) {
		let a = C(e, t);
		if (!a || t !== "user" && !n.value) return;
		let o = new Set(a.locationIds);
		i ? o.add(r) : o.delete(r), a.locationIds = [...o], s.value = "Unsaved placement changes.";
	}
	function te(r, i, a) {
		if (i === a || !n.value) return;
		let o = C(r, i);
		if (!o) return;
		let c = f(o);
		a !== "user" && (c.locationIds = c.locationIds.filter((e) => !os(e))), xs(e.value, t.value, r, i), xs(e.value, t.value, r, a), Ss(e.value, t.value, c, a), s.value = "Unsaved control applicability changes.";
	}
	function ne(t, n) {
		e.value[t] = n, s.value = "Unsaved interface changes.";
	}
	function T(t, n) {
		s.value = `${Os(e.value, a.value, t, n).label} section added. Save to add it to Scene Controls.`;
	}
	function re(t) {
		a.value = ks(e.value, a.value, t), s.value = "Scene Controls section removed along with its pending placements.";
	}
	function E(t, n) {
		As(e.value, a.value, t, n) && (s.value = "Unsaved Scene Controls section changes.");
	}
	function ie(t, n) {
		let r = new Set(e.value.configuratorLauncher.locationIds);
		n ? r.add(t) : r.delete(t), e.value.configuratorLauncher.locationIds = [...r], s.value = "Unsaved Configurator launcher changes.";
	}
	function ae(e) {
		return a.value.filter((t) => (e.audience === "user" || !os(t.id)) && ms(t, e.control));
	}
	async function D() {
		if (d) try {
			s.value = "Saving…", await d(f(e.value), f(t.value)), s.value = "Configuration saved and applied.";
		} catch (e) {
			s.value = e instanceof Error ? `Save failed: ${e.message}` : "Save failed.";
		}
	}
	async function oe() {
		if (u) try {
			s.value = "Refreshing discoveries…";
			let n = await u();
			i.value = f(n.controls), a.value = Ds(f(n.locations), e.value.customSceneGroups), y(e.value.controls), y(t.value.controls), s.value = "Control catalog refreshed. Unsaved changes were preserved.";
		} catch (e) {
			s.value = e instanceof Error ? `Refresh failed: ${e.message}` : "Refresh failed.";
		}
	}
	async function O(e) {
		if (l) try {
			await l(e.control.id), s.value = `Macro created for ${e.control.label}.`;
		} catch (e) {
			s.value = e instanceof Error ? `Macro creation failed: ${e.message}` : "Macro creation failed.";
		}
	}
	return {
		activeView: c,
		addCustomSceneGroup: T,
		canConfigureWorld: n,
		configuration: e,
		configuratorLauncherControl: _,
		configuratorLauncherLocations: v,
		discoverableControls: g,
		forgetControl: w,
		generateMacro: O,
		initialize: x,
		locationsFor: ae,
		queries: o,
		refresh: oe,
		registerControl: S,
		registeredControls: m,
		removeCustomSceneGroup: re,
		save: D,
		setAudience: te,
		setBooleanSetting: ne,
		setConfiguratorLauncherLocation: ie,
		setLocation: ee,
		status: s,
		updateCustomSceneGroup: E
	};
}), Ns = { class: "settings-stack" }, Ps = { class: "settings-card" }, Fs = { class: "interface-setting" }, Is = ["checked"], Ls = { class: "interface-setting" }, Rs = ["checked"], zs = { class: "settings-card" }, Bs = { class: "location-grid settings-location-grid" }, Vs = ["checked", "onChange"], Hs = {
	key: 0,
	class: "dui-badge dui-badge-sm"
}, Us = {
	key: 0,
	class: "settings-note"
}, Ws = { class: "settings-card" }, Gs = { class: "custom-group-list" }, Ks = ["value", "onChange"], qs = ["value", "onChange"], Js = ["onClick"], Ys = /* @__PURE__ */ Un({
	__name: "ConfiguratorSettings",
	setup(e) {
		let t = Ms(), { configuration: n, configuratorLauncherControl: r, configuratorLauncherLocations: i } = Qo(t), a = /* @__PURE__ */ z(""), o = /* @__PURE__ */ z(Cs);
		function s() {
			t.addCustomSceneGroup(a.value, o.value), a.value = "", o.value = Cs;
		}
		function c(e, r, i) {
			let a = n.value.customSceneGroups.find((t) => t.id === e);
			a && t.updateCustomSceneGroup(e, {
				icon: r === "icon" ? i : a.icon,
				label: r === "label" ? i : a.label
			});
		}
		return (e, l) => (J(), Y("section", Ns, [
			X("article", Ps, [
				l[6] ||= X("header", null, [X("div", null, [X("p", { class: "settings-card__eyebrow" }, "Interface"), X("h2", null, "Foundry workspace")])], -1),
				X("label", Fs, [X("input", {
					checked: B(n).hideHotbar,
					type: "checkbox",
					onChange: l[0] ||= (e) => B(t).setBooleanSetting("hideHotbar", e.target.checked)
				}, null, 40, Is), l[4] ||= X("span", null, [X("strong", null, "Hide the Macro hotbar"), X("small", null, "Macros remain available through directories and other modules.")], -1)]),
				X("label", Ls, [X("input", {
					checked: B(n).selectActorTokenOnProxyAction,
					type: "checkbox",
					onChange: l[1] ||= (e) => B(t).setBooleanSetting("selectActorTokenOnProxyAction", e.target.checked)
				}, null, 40, Rs), l[5] ||= X("span", null, [X("strong", null, "Select the Actor Sheet token before proxy actions"), X("small", null, " Only Button Displacer controls on Actor windows are affected. Sheets without an active-scene token continue normally. ")], -1)])
			]),
			X("article", zs, [
				X("header", null, [l[7] ||= X("div", null, [
					X("p", { class: "settings-card__eyebrow" }, "Built-in control"),
					X("h2", null, "Configurator launcher"),
					X("p", null, " Place a shortcut to this configurator without registering it as a discovered control. ")
				], -1), X("i", {
					class: k(B(r).icon),
					"aria-hidden": "true"
				}, null, 2)]),
				X("fieldset", Bs, [l[8] ||= X("legend", null, "Show the launcher in", -1), (J(!0), Y(K, null, mr(B(i), (e) => (J(), Y("label", {
					key: e.id,
					class: "location-option"
				}, [
					X("input", {
						checked: B(n).configuratorLauncher.locationIds.includes(e.id),
						type: "checkbox",
						onChange: (n) => B(t).setConfiguratorLauncherLocation(e.id, n.target.checked)
					}, null, 40, Vs),
					X("span", null, A(e.label), 1),
					B(r).defaultLocationIds.includes(e.id) ? (J(), Y("span", Hs, " Default ")) : Gi("", !0)
				]))), 128))]),
				B(n).configuratorLauncher.locationIds.length === 0 ? (J(), Y("p", Us, " No launcher proxy will be shown. The configurator remains available through Game Settings. ")) : Gi("", !0)
			]),
			X("article", Ws, [
				l[15] ||= X("header", null, [X("div", null, [
					X("p", { class: "settings-card__eyebrow" }, "Personal Scene Controls"),
					X("h2", null, "Custom sections"),
					X("p", null, " Create left-side control groups for this user. Shared controls cannot use personal sections. ")
				])], -1),
				X("div", Gs, [(J(!0), Y(K, null, mr(B(n).customSceneGroups, (e) => (J(), Y("div", {
					key: e.id,
					class: "custom-group-row"
				}, [
					X("i", {
						class: k(e.icon),
						"aria-hidden": "true"
					}, null, 2),
					X("label", null, [l[9] ||= X("span", null, "Name", -1), X("input", {
						value: e.label,
						type: "text",
						onChange: (t) => c(e.id, "label", t.target.value)
					}, null, 40, Ks)]),
					X("label", null, [l[10] ||= X("span", null, "Font Awesome classes", -1), X("input", {
						value: e.icon,
						type: "text",
						onChange: (t) => c(e.id, "icon", t.target.value)
					}, null, 40, qs)]),
					X("button", {
						class: "dui-btn dui-btn-ghost dui-btn-sm",
						title: "Remove section",
						onClick: (n) => B(t).removeCustomSceneGroup(e.id)
					}, [...l[11] ||= [X("i", {
						class: "fa-solid fa-trash",
						"aria-hidden": "true"
					}, null, -1)]], 8, Js)
				]))), 128))]),
				X("form", {
					class: "custom-group-form",
					onSubmit: fo(s, ["prevent"])
				}, [
					X("label", null, [l[12] ||= X("span", null, "New section name", -1), On(X("input", {
						"onUpdate:modelValue": l[2] ||= (e) => a.value = e,
						placeholder: "Utilities",
						required: "",
						type: "text"
					}, null, 512), [[co, a.value]])]),
					X("label", null, [l[13] ||= X("span", null, "Font Awesome classes", -1), On(X("input", {
						"onUpdate:modelValue": l[3] ||= (e) => o.value = e,
						type: "text"
					}, null, 512), [[co, o.value]])]),
					l[14] ||= X("button", {
						class: "dui-btn dui-btn-primary",
						type: "submit"
					}, [X("i", {
						class: "fa-solid fa-folder-plus",
						"aria-hidden": "true"
					}), Wi(" Add section ")], -1)
				], 32)
			])
		]));
	}
}), Xs = { class: "control-card control-card--discover" }, Zs = { class: "control-card__identity" }, Qs = { class: "dui-badge dui-badge-outline" }, $s = /* @__PURE__ */ Un({
	__name: "DiscoveryCard",
	props: { control: {} },
	emits: ["register"],
	setup(e) {
		return (t, n) => (J(), Y("article", Xs, [
			X("div", Zs, [X("i", {
				class: k(e.control.icon || "fa-solid fa-arrow-pointer"),
				"aria-hidden": "true"
			}, null, 2), X("div", null, [X("h3", null, A(e.control.label), 1), X("code", null, A(e.control.id), 1)])]),
			X("span", Qs, A(e.control.kind), 1),
			X("button", {
				class: "dui-btn dui-btn-primary dui-btn-sm",
				onClick: n[0] ||= (n) => t.$emit("register", e.control.id)
			}, " Register ")
		]));
	}
}), ec = ["aria-expanded"], tc = { class: "control-card__identity" }, nc = { class: "control-card__summary-status" }, rc = {
	key: 0,
	class: "dui-badge dui-badge-outline"
}, ic = { class: "dui-badge dui-badge-outline" }, ac = {
	key: 0,
	class: "control-card__details"
}, oc = { class: "control-audience" }, sc = ["disabled", "value"], cc = { key: 0 }, lc = { key: 1 }, uc = ["disabled"], dc = ["checked", "onChange"], fc = {
	key: 0,
	class: "dui-badge dui-badge-sm"
}, pc = {
	key: 0,
	class: "control-card__locked-note"
}, mc = {
	key: 1,
	class: "control-card__hidden-note"
}, hc = { class: "control-card__actions" }, gc = ["disabled"], _c = /* @__PURE__ */ Un({
	__name: "RegisteredCard",
	props: {
		canConfigureWorld: { type: Boolean },
		locations: {},
		registration: {}
	},
	emits: [
		"forget",
		"generateMacro",
		"setAudience",
		"setLocation"
	],
	setup(e) {
		let t = /* @__PURE__ */ z(!1);
		function n(e, t) {
			return e.locationIds.includes(t);
		}
		function r(e, t) {
			return e.locationIds.length === 0 ? "Hidden" : e.locationIds.length > 1 ? `${e.locationIds.length} locations` : t.find((t) => t.id === e.locationIds[0])?.label ?? "1 location";
		}
		function i(e) {
			return e === "all" ? "All users · enforced" : e === "gm" ? "GMs only" : "This user only";
		}
		return (a, o) => (J(), Y("article", { class: k(["control-card control-card--registered", { "control-card--locked": !e.registration.editable }]) }, [X("button", {
			class: "control-card__summary",
			type: "button",
			"aria-expanded": t.value,
			onClick: o[0] ||= (e) => t.value = !t.value
		}, [X("div", tc, [X("i", {
			class: k(e.registration.control.icon || "fa-solid fa-arrow-pointer"),
			"aria-hidden": "true"
		}, null, 2), X("div", null, [X("h3", null, A(e.registration.control.label), 1), X("code", null, A(e.registration.control.id), 1)])]), X("span", nc, [
			X("span", { class: k(["dui-badge", { "dui-badge-warning": e.registration.audience === "all" }]) }, A(i(e.registration.audience)), 3),
			e.registration.discovered ? Gi("", !0) : (J(), Y("span", rc, " Not currently discovered ")),
			X("span", ic, A(r(e.registration, e.locations)), 1),
			X("i", {
				class: k(["fa-solid fa-chevron-down control-card__summary-chevron", { "control-card__summary-chevron--expanded": t.value }]),
				"aria-hidden": "true"
			}, null, 2)
		])], 8, ec), t.value ? (J(), Y("div", ac, [
			X("label", oc, [
				o[5] ||= X("span", null, "Applies to", -1),
				X("select", {
					disabled: !e.canConfigureWorld || !e.registration.editable,
					value: e.registration.audience,
					onChange: o[1] ||= (t) => a.$emit("setAudience", e.registration.control.id, e.registration.audience, t.target.value)
				}, [...o[4] ||= [
					X("option", { value: "user" }, "This user only", -1),
					X("option", { value: "gm" }, "GMs only", -1),
					X("option", { value: "all" }, "All users — enforced", -1)
				]], 40, sc),
				e.canConfigureWorld ? e.registration.audience === "user" ? Gi("", !0) : (J(), Y("small", lc, " Shared controls cannot use personal Button Displacer sections. ")) : (J(), Y("small", cc, " Changing applicability requires permission to modify world settings. "))
			]),
			X("fieldset", {
				class: "location-grid",
				disabled: !e.registration.editable
			}, [o[6] ||= X("legend", null, "Show this control in", -1), (J(!0), Y(K, null, mr(e.locations, (t) => (J(), Y("label", {
				key: t.id,
				class: "location-option"
			}, [
				X("input", {
					checked: n(e.registration, t.id),
					type: "checkbox",
					onChange: (n) => a.$emit("setLocation", e.registration.control.id, e.registration.audience, t.id, n.target.checked)
				}, null, 40, dc),
				X("span", null, A(t.label), 1),
				e.registration.control.defaultLocationIds.includes(t.id) ? (J(), Y("span", fc, " Default ")) : Gi("", !0)
			]))), 128))], 8, uc),
			e.registration.editable ? e.registration.locationIds.length === 0 ? (J(), Y("p", mc, " This control is hidden everywhere. Its Macro can still invoke it when its context exists. ")) : Gi("", !0) : (J(), Y("p", pc, " This control is managed by the world configuration. ")),
			X("footer", hc, [X("button", {
				class: "dui-btn dui-btn-sm",
				onClick: o[2] ||= (t) => a.$emit("generateMacro", e.registration)
			}, [...o[7] ||= [X("i", {
				class: "fa-solid fa-code",
				"aria-hidden": "true"
			}, null, -1), Wi(" Generate Macro ", -1)]]), X("button", {
				class: "dui-btn dui-btn-ghost dui-btn-sm",
				disabled: !e.registration.editable,
				onClick: o[3] ||= (t) => a.$emit("forget", e.registration.control.id, e.registration.audience)
			}, " Forget customization ", 8, gc)])
		])) : Gi("", !0)], 2));
	}
}), vc = { class: "configurator-app" }, yc = {
	class: "configurator-tabs",
	"aria-label": "Configurator views"
}, bc = {
	key: 0,
	class: "configurator-content"
}, xc = {
	key: 0,
	class: "empty-state"
}, Sc = { class: "control-search" }, Cc = {
	key: 0,
	class: "empty-state empty-state--compact"
}, wc = {
	key: 1,
	class: "configurator-content configurator-content--discover"
}, Tc = { class: "control-search" }, Ec = {
	key: 0,
	class: "empty-state empty-state--compact"
}, Dc = {
	key: 2,
	class: "configurator-content configurator-content--settings"
}, Oc = { class: "configurator-footer" }, kc = { "aria-live": "polite" }, Ac = /* @__PURE__ */ Un({
	__name: "ConfiguratorApp",
	props: {
		generateMacro: { type: Function },
		refresh: { type: Function },
		save: { type: Function },
		canConfigureWorld: { type: Boolean },
		controls: {},
		isGm: { type: Boolean },
		locations: {},
		sharedConfiguration: {},
		userConfiguration: {}
	},
	setup(e) {
		let t = e, n = Ms();
		n.initialize(t);
		let { activeView: r, canConfigureWorld: i, discoverableControls: a, queries: o, registeredControls: s, status: c } = Qo(n), l = _a(() => ps(s.value, o.value.registered));
		return (e, t) => (J(), Y("main", vc, [
			t[20] ||= X("header", { class: "configurator-hero" }, [X("div", null, [
				X("p", { class: "configurator-hero__eyebrow" }, "Runtime UI control registry"),
				X("h1", null, "Place controls where they earn their space."),
				X("p", null, " Register only the controls you want to customize. Keep their defaults, add proxies in compatible regions, hide them, or generate a Macro backed by the live control. ")
			])], -1),
			X("nav", yc, [
				X("button", {
					class: k({ "configurator-tab--active": B(r) === "registered" }),
					onClick: t[0] ||= (e) => r.value = "registered"
				}, [t[8] ||= Wi(" Registered ", -1), X("span", null, A(B(s).length), 1)], 2),
				X("button", {
					class: k({ "configurator-tab--active": B(r) === "discover" }),
					onClick: t[1] ||= (e) => r.value = "discover"
				}, [t[9] ||= Wi(" Discover controls ", -1), X("span", null, A(B(a).length), 1)], 2),
				X("button", {
					class: k({ "configurator-tab--active": B(r) === "settings" }),
					onClick: t[2] ||= (e) => r.value = "settings"
				}, " Settings ", 2),
				X("button", {
					class: "configurator-tabs__refresh",
					title: "Refresh discoveries",
					onClick: t[3] ||= (...e) => B(n).refresh && B(n).refresh(...e)
				}, [...t[10] ||= [X("i", {
					class: "fa-solid fa-rotate",
					"aria-hidden": "true"
				}, null, -1)]])
			]),
			B(r) === "registered" ? (J(), Y("section", bc, [B(s).length === 0 ? (J(), Y("div", xc, [
				t[11] ||= X("i", {
					class: "fa-regular fa-object-ungroup",
					"aria-hidden": "true"
				}, null, -1),
				t[12] ||= X("h2", null, "No registered controls yet", -1),
				t[13] ||= X("p", null, "Open Discover controls to choose the first crowded button you want to manage.", -1),
				X("button", {
					class: "dui-btn dui-btn-primary",
					onClick: t[4] ||= (e) => r.value = "discover"
				}, " Discover controls ")
			])) : (J(), Y(K, { key: 1 }, [
				X("label", Sc, [t[14] ||= X("i", {
					class: "fa-solid fa-magnifying-glass",
					"aria-hidden": "true"
				}, null, -1), On(X("input", {
					"onUpdate:modelValue": t[5] ||= (e) => B(o).registered = e,
					"aria-label": "Search registered controls",
					placeholder: "Search registered controls",
					type: "search"
				}, null, 512), [[co, B(o).registered]])]),
				(J(!0), Y(K, null, mr(l.value, (e) => (J(), Fi(_c, {
					key: e.control.id,
					"can-configure-world": B(i),
					locations: B(n).locationsFor(e),
					registration: e,
					onForget: B(n).forgetControl,
					onGenerateMacro: B(n).generateMacro,
					onSetAudience: B(n).setAudience,
					onSetLocation: B(n).setLocation
				}, null, 8, [
					"can-configure-world",
					"locations",
					"registration",
					"onForget",
					"onGenerateMacro",
					"onSetAudience",
					"onSetLocation"
				]))), 128)),
				l.value.length === 0 ? (J(), Y("div", Cc, [...t[15] ||= [X("h2", null, "No matching registered controls", -1), X("p", null, "Try another label, control type, or identifier.", -1)]])) : Gi("", !0)
			], 64))])) : B(r) === "discover" ? (J(), Y("section", wc, [
				X("label", Tc, [t[16] ||= X("i", {
					class: "fa-solid fa-magnifying-glass",
					"aria-hidden": "true"
				}, null, -1), On(X("input", {
					"onUpdate:modelValue": t[6] ||= (e) => B(o).discover = e,
					"aria-label": "Search discovered controls",
					placeholder: "Search labels, regions, and control IDs",
					type: "search"
				}, null, 512), [[co, B(o).discover]])]),
				t[18] ||= X("p", { class: "discovery-note" }, " This catalog is live and temporary. Controls appear in Registered only after you choose them. New registrations begin as personal controls. ", -1),
				(J(!0), Y(K, null, mr(B(a), (e) => (J(), Fi($s, {
					key: e.id,
					control: e,
					onRegister: B(n).registerControl
				}, null, 8, ["control", "onRegister"]))), 128)),
				B(a).length === 0 ? (J(), Y("div", Ec, [...t[17] ||= [X("h2", null, "No matching controls", -1), X("p", null, "Try another search or refresh after opening the interface you want to inspect.", -1)]])) : Gi("", !0)
			])) : (J(), Y("section", Dc, [Bi(Ys)])),
			X("footer", Oc, [X("p", kc, A(B(c) || "Changes are applied after saving."), 1), X("button", {
				class: "dui-btn dui-btn-primary",
				onClick: t[7] ||= (...e) => B(n).save && B(n).save(...e)
			}, [...t[19] ||= [X("i", {
				class: "fa-solid fa-floppy-disk",
				"aria-hidden": "true"
			}, null, -1), Wi(" Save and apply ", -1)]])])
		]));
	}
}), Q = "fvtt-button-displacer", jc = "Drowsy's Button Displacer", Mc = /* @__PURE__ */ new Map(), Nc = /* @__PURE__ */ new Map();
function Pc(e, t) {
	return [...new Set([...e, ...t])];
}
function Fc(e) {
	let t = Mc.get(e.id);
	Mc.set(e.id, t ? {
		...t,
		...e,
		defaultLocationIds: Pc(t.defaultLocationIds, e.defaultLocationIds)
	} : structuredClone(e));
}
function Ic(e) {
	Nc.set(e.id, structuredClone(e));
}
function Lc(e) {
	let t = Mc.get(e);
	return t ? structuredClone(t) : void 0;
}
function Rc() {
	return hs([...Mc.values()].map((e) => structuredClone(e)));
}
function zc() {
	return [...Nc.values()].map((e) => structuredClone(e)).toSorted((e, t) => e.label.localeCompare(t.label));
}
//#endregion
//#region src/module/configurator/settings.ts
var Bc = "configuration", Vc = "userConfiguration", Hc = "worldConfiguration", Uc = /* @__PURE__ */ new Set();
function Wc(e) {
	return {
		control: structuredClone(e.control),
		locationIds: Array.isArray(e.locationIds) ? [...e.locationIds] : []
	};
}
function Gc(e) {
	let t = us();
	return {
		configuratorLauncher: { locationIds: Array.isArray(e?.configuratorLauncher?.locationIds) ? [...e.configuratorLauncher.locationIds] : t.configuratorLauncher.locationIds },
		controls: Array.isArray(e?.controls) ? e.controls.map(Wc) : [],
		customSceneGroups: Array.isArray(e?.customSceneGroups) ? e.customSceneGroups.filter((e) => e && typeof e.id == "string" && typeof e.label == "string").map((e) => ({
			icon: typeof e.icon == "string" ? e.icon : "fa-solid fa-folder-tree",
			id: e.id,
			label: e.label
		})) : [],
		hideHotbar: e?.hideHotbar === !0,
		selectActorTokenOnProxyAction: e?.selectActorTokenOnProxyAction !== !1,
		version: 1
	};
}
function Kc(e) {
	let t = Array.isArray(e?.controls) ? e.controls : [], n = /* @__PURE__ */ new Map();
	for (let e of ["gm", "all"]) for (let r of t.filter((t) => t?.audience === e)) {
		let t = Wc(r);
		n.set(r.control.id, {
			...t,
			audience: e,
			locationIds: t.locationIds.filter((e) => !os(e))
		});
	}
	return {
		controls: [...n.values()],
		version: 1
	};
}
function qc() {
	return game?.user.can("SETTINGS_MODIFY") === !0;
}
function Jc() {
	return game?.user.isGM === !0;
}
function Yc() {
	return game ? Gc(game.settings.get(Q, Vc)) : us();
}
function Xc() {
	return game ? Kc(game.settings.get(Q, Hc)) : ds();
}
function Zc(e) {
	return e.controls.filter((e) => e.audience === "all" || Jc());
}
function $() {
	let e = Yc(), t = Xc(), n = new Map(e.controls.map((e) => [e.control.id, e]));
	for (let e of ["gm", "all"]) for (let r of Zc(t).filter((t) => t.audience === e)) n.set(r.control.id, Wc(r));
	return {
		...e,
		controls: [...n.values()]
	};
}
function Qc() {
	let e = $();
	for (let t of Uc) t(e);
}
function $c(e) {
	Uc.add(e);
}
function el() {
	if (!game) throw Error("Foundry game global is unavailable during settings registration.");
	game.settings.register(Q, Bc, {
		config: !1,
		default: us(),
		name: "Legacy Button Displacer client configuration",
		scope: "client",
		type: Object
	}), game.settings.register(Q, Vc, {
		config: !1,
		default: us(),
		name: "Button Displacer user configuration",
		onChange: Qc,
		scope: "user",
		type: Object
	}), game.settings.register(Q, Hc, {
		config: !1,
		default: ds(),
		name: "Button Displacer world control policies",
		onChange: Qc,
		scope: "world",
		type: Object
	});
}
async function tl() {
	if (!game) return;
	let e = game.settings.get(Q, Vc, { document: !0 }), t = window.localStorage.getItem(`${Q}.${Bc}`) !== null;
	if (e._id || !t) return;
	let n = game.settings.get(Q, Bc);
	await game.settings.set(Q, Vc, Gc(n));
}
async function nl(e, t) {
	if (!game) throw Error("Foundry game global is unavailable while saving settings.");
	qc() && await game.settings.set(Q, Hc, Kc(t)), await game.settings.set(Q, Vc, Gc(e));
}
//#endregion
//#region src/module/configurator/snapshot.ts
function rl(e, t) {
	let n = t.find((t) => t.id === e.control.id);
	return n || e.control.resolver.type !== "sidebar-panel-action" ? n : t.find((t) => {
		let n = t.resolver;
		return t.label === e.control.label && n.type === "sidebar-panel-action" && n.tab === e.control.resolver.tab;
	});
}
function il() {
	let e = Yc(), t = Xc(), n = Rc();
	for (let t of e.controls) t.control = rl(t, n) ?? t.control;
	al(t, n);
	let r = new Set(e.customSceneGroups.map((e) => rs(e.id))), i = zc().filter((e) => !e.context?.startsWith("button-displacer-group-") || r.has(e.id));
	return {
		canConfigureWorld: qc(),
		controls: n,
		isGm: Jc(),
		locations: i,
		sharedConfiguration: t,
		userConfiguration: e
	};
}
function al(e, t) {
	for (let n of e.controls) n.control = rl(n, t) ?? n.control;
}
//#endregion
//#region src/module/controls/runtime/macro.ts
async function ol(e) {
	let t = Lc(e) ?? $().controls.find((t) => t.control.id === e)?.control;
	if (!t) throw Error(`Cannot generate a Macro for unknown control ${e}.`);
	let n = [
		`const api = game.modules.get(${JSON.stringify(Q)})?.api;`,
		"if (!api) throw new Error(\"Drowsy's Button Displacer API is unavailable.\");",
		`await api.invoke(${JSON.stringify(e)});`
	].join("\n");
	await Macro.create({
		command: n,
		img: "icons/svg/dice-target.svg",
		name: t.label,
		type: "script"
	}), ui.notifications.info(`Created Macro: ${t.label}`);
}
//#endregion
//#region src/module/apps/FoundryVueApplication.ts
var sl = class extends foundry.applications.api.ApplicationV2 {
	#e;
	getVueProps() {}
	async _renderHTML(e, t) {
		let n = document.createElement("div");
		return n.classList.add("fvtt-button-displacer-root"), n.dataset.theme = "fvtt-button-displacer", n;
	}
	_replaceHTML(e, t, n) {
		this.unmountVue(), t.classList.add("fvtt-button-displacer-app"), t.replaceChildren(e), this.#e = go(this.getVueComponent(), this.getVueProps() ?? {}), this.#e.use(Lo()), this.#e.mount(e);
	}
	async _preClose(e) {
		this.unmountVue(), await super._preClose(e);
	}
	unmountVue() {
		this.#e?.unmount(), this.#e = void 0;
	}
}, cl = class extends sl {
	static DEFAULT_OPTIONS = {
		id: `${Q}-configurator`,
		position: {
			height: 760,
			width: 920
		},
		tag: "section",
		window: {
			icon: "fa-solid fa-shuffle",
			resizable: !0,
			title: `${jc} Configurator`
		}
	};
	getVueComponent() {
		return Ac;
	}
	getVueProps() {
		return {
			...il(),
			generateMacro: ol,
			refresh: async () => il(),
			save: nl
		};
	}
};
//#endregion
//#region src/module/controls/sidebar-elements.ts
function ll(e) {
	return e.getAttribute("aria-label") ?? e.dataset.tooltip ?? e.textContent?.trim() ?? "Unnamed action";
}
function ul(e, t) {
	let n = t === "settings" ? ".settings" : "[data-application-part='header'], .directory-header";
	return e.element.matches(n) ? e.element : e.element.querySelector(n);
}
//#endregion
//#region src/module/controls/identity.ts
function dl(e) {
	if (!game) return e;
	let t = game.i18n.localize(e);
	return t === e && e.includes(".") ? e.split(".").at(-1) || e : t;
}
function fl(e) {
	return e.trim().toLocaleLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function pl(e) {
	let t = 0;
	for (let n of e) t = t * 31 + n.charCodeAt(0) >>> 0;
	return t.toString(36);
}
function ml(e) {
	let t = e.split(/\s+/).filter((e) => /^(?:fa|fas|far|fab|fal|fad|icon-)/.test(e));
	return t.length > 0 ? t.join(" ") : void 0;
}
//#endregion
//#region src/module/controls/runtime/actor-selection.ts
function hl(e) {
	let t = e.document;
	if (t?.documentName !== "Actor") return;
	let n = t.token?.object;
	if (n) return n;
	let r = t.getActiveTokens?.() ?? [];
	return r.find((e) => e.controlled) ?? r[0];
}
function gl(e) {
	!e || !$().selectActorTokenOnProxyAction || hl(e)?.control({ releaseOthers: !0 });
}
//#endregion
//#region src/module/controls/runtime/application-bindings.ts
var _l = /* @__PURE__ */ new Map();
function vl(e) {
	return typeof e.onClick == "function" ? 2 : +!!e.action;
}
function yl(e) {
	let t = document.createElement("button");
	return e && (t.dataset.action = e), t;
}
function bl(e, t) {
	let n = _l.get(e) ?? [];
	if (t) {
		let e = n.find((e) => e.application === t);
		if (e) return e;
	}
	return n.find((e) => e.application.element?.isConnected);
}
function xl(e, t, n) {
	let r = _l.get(e) ?? [], i = r.find((e) => e.application === t);
	if (i && vl(i.control) >= vl(n)) return;
	let a = r.filter((e) => e.application !== t);
	a.push({
		application: t,
		control: n
	}), _l.set(e, a);
}
async function Sl(e, t, n) {
	let r = bl(e, n);
	if (!r) return !1;
	let { application: i, control: a } = r, o = yl(a.action), s = new MouseEvent("click", {
		bubbles: !0,
		cancelable: !0
	});
	if (typeof a.onClick == "function") return await a.onClick.call(i, s, o), !0;
	let c = a.action ?? t.action, l = c ? i.options.actions?.[c] : void 0, u = typeof l == "function" ? l : l?.handler;
	return u ? (await u.call(i, s, o), !0) : c ? (await i._onClickAction(s, o), !0) : !1;
}
//#endregion
//#region src/module/controls/runtime/invoke.ts
function Cl(e) {
	return e === "module-action:open-configurator" ? _s() : Lc(e) || $().controls.find((t) => t.control.id === e)?.control;
}
async function wl(e) {
	if (e !== "open-configurator" || !game) return !1;
	let t = game.modules.get(Q)?.api;
	return t ? (await t.openConfigurator(), !0) : !1;
}
function Tl() {
	return ui.controls;
}
async function El(e) {
	let t = Tl();
	return t?.controls[e] ? (await t.activate({ control: e }), !0) : !1;
}
async function Dl(e, t) {
	let n = Tl();
	if (!n?.controls[e]?.tools[t]) return !1;
	await n.activate({ control: e });
	let r = n.element.querySelector(`[data-tool="${CSS.escape(t)}"]`);
	return r?.click(), r !== null;
}
async function Ol(e) {
	let t = ui.sidebar;
	return !t || !ui[e] ? !1 : (t.changeTab(e, "primary"), t.expand(), !0);
}
async function kl(e, t, n) {
	let r = ui[e];
	if (!r) return !1;
	r.element?.isConnected || await r.render({ force: !0 });
	let i = [...ul(r, e)?.querySelectorAll(t) ?? []], a = i.find((e) => dl(ll(e)) === n) ?? i[0];
	return a?.click(), a != null;
}
async function Al(e, t) {
	let n = Cl(e);
	if (!n) {
		ui.notifications.warn(`Button Displacer could not find ${e}.`);
		return;
	}
	let r = n.resolver, i;
	gl(t), i = r.type === "scene-control-group" ? await El(r.control) : r.type === "scene-control-tool" ? await Dl(r.control, r.tool) : r.type === "sidebar-tab" ? await Ol(r.tab) : r.type === "sidebar-panel-action" ? await kl(r.tab, r.selector, n.label) : r.type === "module-action" ? await wl(r.action) : await Sl(e, r, t), i || ui.notifications.warn(`${n.label} is unavailable in the current interface context.`);
}
//#endregion
//#region src/module/api/create-module-api.ts
function jl() {
	return {
		generateMacro: ol,
		invoke: Al,
		async openConfigurator() {
			await new cl().render({ force: !0 });
		}
	};
}
//#endregion
//#region src/module/api/register-module-api.ts
function Ml() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let e = game.modules.get(Q);
	if (!e) throw Error(`Foundry module registry entry was not found for ${Q}.`);
	e.api = jl();
}
//#endregion
//#region src/module/configurator/menu.ts
function Nl() {
	if (!game) throw Error("Foundry game global is unavailable during menu registration.");
	game.settings.registerMenu(Q, "configurator", {
		hint: "Choose which frequently cluttered controls remain in their original locations and where proxies appear.",
		icon: "fa-solid fa-shuffle",
		label: "Open Configurator",
		name: "Button Displacer Configurator",
		restricted: !1,
		type: cl
	});
}
//#endregion
//#region src/module/controls/runtime-registrations.ts
function Pl() {
	let e = $();
	return [...e.controls, {
		control: _s(),
		locationIds: [...e.configuratorLauncher.locationIds]
	}];
}
//#endregion
//#region src/module/controls/discovery/applications.ts
var Fl = new Set([
	"close",
	"minimize",
	"toggleControls"
]);
function Il(e) {
	return e.document?.documentName ?? e.constructor.name;
}
function Ll(e) {
	return `application-header:${e}`;
}
function Rl(e) {
	return `application-menu:${e}`;
}
function zl(e, t) {
	let n = Il(e), r = dl(t.label);
	return {
		id: `application-control:${n}/${t.action || t.class || fl(r)}`,
		resolver: {
			action: t.action,
			applicationClass: e.constructor.name,
			controlClass: t.class,
			label: r,
			scope: n,
			type: "application-control"
		}
	};
}
function Bl(e) {
	return $().controls.find((t) => t.control.id === e);
}
function Vl(e, t, n) {
	let r = zl(e, t);
	return Fc({
		defaultLocationIds: [n],
		icon: t.icon,
		id: r.id,
		kind: "application-control",
		label: r.resolver.label,
		resolver: r.resolver
	}), xl(r.id, e, t), r.id;
}
function Hl(e, t, n, r) {
	for (let i of Pl()) i.locationIds.includes(n) && (r.has(i.control.id) || t.push({
		action: `buttonDisplacer-${fl(i.control.id)}`,
		icon: i.control.icon ?? "fa-solid fa-arrow-pointer",
		label: i.control.label,
		onClick: () => void Al(i.control.id, e)
	}));
}
function Ul(e, t) {
	if (!e.hasFrame || e.id === "fvtt-button-displacer-configurator") return;
	let n = Il(e), r = Rl(n), i = /* @__PURE__ */ new Set();
	Ic({
		context: n,
		id: r,
		label: `${n} control menu`,
		region: "application-menu"
	}), Ic({
		context: n,
		id: Ll(n),
		label: `${n} window header`,
		region: "application-header"
	});
	for (let n = t.length - 1; n >= 0; --n) {
		let a = t[n];
		if (!a) continue;
		let o = Vl(e, a, r), s = Bl(o);
		i.add(o), s && !s.locationIds.includes(r) && (t.splice(n, 1), i.delete(o));
	}
	Hl(e, t, r, i);
}
function Wl(e) {
	let t = e.getAttribute("aria-label") ?? e.dataset.tooltip ?? e.textContent?.trim() ?? "Unnamed control";
	return {
		action: e.dataset.action,
		class: [...e.classList].filter((e) => !/^(?:header-control|icon|fa-|fas$|far$|fab$)/.test(e)).join(" "),
		icon: ml(e.className),
		label: t
	};
}
function Gl(e, t, n) {
	let r = document.createElement("button"), i = n.control.icon?.split(/\s+/).filter(Boolean) ?? [];
	r.type = "button", r.classList.add("header-control", "icon", "button-displacer-header-proxy", ...i), r.dataset.buttonDisplacerControlId = n.control.id, r.setAttribute("aria-label", n.control.label), r.addEventListener("click", () => void Al(n.control.id, e));
	let a = t.querySelector("[data-action=\"toggleControls\"]");
	t.insertBefore(r, a);
}
function Kl(e) {
	let t = e.element.querySelector(":scope > .window-header");
	if (!t) return;
	let n = Ll(Il(e)), r = /* @__PURE__ */ new Set(), i = t.querySelectorAll(":scope > button, :scope > a, :scope > [role='button']");
	for (let t of i) {
		if (t.dataset.buttonDisplacerControlId || Fl.has(t.dataset.action ?? "")) continue;
		let i = Vl(e, Wl(t), n), a = Bl(i);
		r.add(i), t.hidden = !!(a && !a.locationIds.includes(n));
	}
	for (let i of Pl()) i.locationIds.includes(n) && (r.has(i.control.id) || Gl(e, t, i));
}
//#endregion
//#region src/module/controls/discovery/sidebar.ts
var ql = new Set([
	"create-entry",
	"create-folder",
	"icon",
	"inline-control"
]);
function Jl() {
	return ui.sidebar;
}
function Yl(e) {
	let t = Jl()?.constructor.TABS;
	return t && e.id in t ? e.id : void 0;
}
function Xl(e) {
	let t = e.dataset.action;
	if (t) {
		let n = e.dataset.app, r = n ? `[data-app="${CSS.escape(n)}"]` : "";
		return `[data-action="${CSS.escape(t)}"]${r}`;
	}
	if (e.id) return `#${CSS.escape(e.id)}`;
	let n = [...e.classList].filter((e) => !ql.has(e) && !/^fa[srbdl]?$|^fa-/.test(e));
	if (n.length > 0) return n.map((e) => `.${CSS.escape(e)}`).join("");
}
function Zl(e, t, n) {
	let r = $().controls;
	return r.find((t) => t.control.id === e) ?? r.find((e) => {
		let r = e.control.resolver;
		return e.control.label === t && r.type === "sidebar-panel-action" && r.tab === n;
	});
}
function Ql(e, t) {
	let n = document.createElement("button"), r = document.createElement("i"), i = document.createElement("span");
	n.type = "button", n.classList.add("button-displacer-sidebar-proxy"), n.dataset.buttonDisplacerControlId = t.control.id, r.className = t.control.icon ?? "fa-solid fa-arrow-pointer", i.textContent = t.control.label, n.append(r, i), n.addEventListener("click", () => void Al(t.control.id)), e.append(n);
}
function $l(e) {
	let t = Yl(e);
	if (!t) return;
	let n = ul(e, t);
	if (!n) return;
	let r = ss(t), i = n.querySelector(":scope > .header-actions, :scope > .action-buttons") ?? n, a = /* @__PURE__ */ new Set();
	Ic({
		context: t,
		id: r,
		label: `${e.title || t} panel actions`,
		region: "sidebar-panel-actions"
	});
	for (let e of n.querySelectorAll("button, a, [role='button']")) {
		if (e.closest("search") || e.dataset.buttonDisplacerControlId) continue;
		let n = Xl(e);
		if (!n) continue;
		let i = dl(ll(e)), o = `sidebar-panel-action:${t}/${fl(n || i)}`, s = Zl(o, i, t);
		Fc({
			defaultLocationIds: [r],
			icon: ml(e.className),
			id: o,
			kind: "sidebar-panel-action",
			label: i,
			resolver: {
				selector: n,
				tab: t,
				type: "sidebar-panel-action"
			}
		}), a.add(o), e.hidden = !!(s && !s.locationIds.includes(r));
	}
	for (let e of Pl()) e.locationIds.includes(r) && (a.has(e.control.id) || Ql(i, e));
}
function eu() {
	let e = Jl();
	if (e) {
		Ic({
			id: es,
			label: "Sidebar tabs",
			region: "sidebar-tabs"
		}), Ic({
			context: "settings",
			id: cs,
			label: "Settings panel actions",
			region: "sidebar-panel-actions"
		});
		for (let [t, n] of Object.entries(e.constructor.TABS)) {
			let e = ui[t], r = dl(n.tooltip ?? e?.title ?? t);
			Fc({
				defaultLocationIds: [es],
				icon: n.icon,
				id: `sidebar-tab:${t}`,
				kind: "sidebar-tab",
				label: r,
				resolver: {
					tab: t,
					type: "sidebar-tab"
				}
			});
		}
	}
}
function tu() {
	let e = Jl();
	if (e?.element) {
		for (let t of e.element.querySelectorAll("[data-tab]")) t.closest("li")?.removeAttribute("hidden");
		for (let t of $().controls) {
			let n = t.control.resolver;
			if (n.type !== "sidebar-tab") continue;
			let r = e.element.querySelector(`[data-tab="${CSS.escape(n.tab)}"]`);
			r && r.closest("li")?.toggleAttribute("hidden", !t.locationIds.includes(es));
		}
	}
}
//#endregion
//#region src/module/controls/discovery/scene.ts
function nu(e) {
	for (let [t, n] of Object.entries(e)) {
		if (n._buttonDisplacerContainer) {
			delete e[t];
			continue;
		}
		for (let [e, t] of Object.entries(n.tools)) t._buttonDisplacerProxy && delete n.tools[e];
	}
}
function ru(e) {
	for (let [t, n] of $().customSceneGroups.entries()) e[n.id] = {
		_buttonDisplacerContainer: !0,
		icon: n.icon,
		name: n.id,
		order: 1e4 + t,
		title: n.label,
		tools: {}
	};
}
function iu(e) {
	Ic({
		id: $o,
		label: "Scene control groups",
		region: "scene-control-groups"
	});
	for (let t of Object.values(e)) {
		let e = dl(t.title), n = rs(t.name);
		if (Ic({
			context: t.name,
			id: n,
			label: `${e} tools`,
			region: "scene-control-tools"
		}), !t._buttonDisplacerContainer) {
			Fc({
				defaultLocationIds: [$o],
				icon: t.icon,
				id: `scene-control-group:${t.name}`,
				kind: "scene-control-group",
				label: e,
				resolver: {
					control: t.name,
					type: "scene-control-group"
				}
			});
			for (let e of Object.values(t.tools)) e._buttonDisplacerProxy || Fc({
				defaultLocationIds: [n],
				icon: e.icon,
				id: `scene-control-tool:${t.name}/${e.name}`,
				kind: "scene-control-tool",
				label: dl(e.title),
				resolver: {
					control: t.name,
					tool: e.name,
					type: "scene-control-tool"
				}
			});
		}
	}
}
function au(e, t, n) {
	let r = e[n];
	if (!r) return;
	let i = t.control.resolver;
	if (i.type === "scene-control-tool" && i.control === n) return;
	let a = `button-displacer-${pl(t.control.id)}`;
	r.tools[a] = {
		_buttonDisplacerProxy: !0,
		button: !0,
		icon: t.control.icon ?? "fa-solid fa-arrow-pointer",
		name: a,
		onChange: () => void Al(t.control.id),
		order: 1e4,
		title: t.control.label
	};
}
function ou(e) {
	nu(e), ru(e), iu(e);
	for (let t of Pl()) for (let n of t.locationIds) is(n) && au(e, t, as(n));
}
//#endregion
//#region src/module/controls/runtime/index.ts
var su = "fvtt-button-displacer-hotbar-hidden", cu = !1;
function lu(e) {
	let t = e instanceof Error ? e.message : String(e);
	ui.notifications.error(`Button Displacer could not refresh the interface: ${t}`);
}
function uu(e) {
	document.body.classList.toggle(su, e.hideHotbar);
}
function du(e) {
	if (e.id !== "scene-controls") return;
	let t = $();
	for (let n of t.controls) {
		let t = n.control.resolver, r, i;
		t.type === "scene-control-group" ? (r = `[data-control="${CSS.escape(t.control)}"]`, i = $o) : t.type === "scene-control-tool" && (r = `[data-tool="${CSS.escape(t.tool)}"]`, i = rs(t.control)), !(!r || !i) && e.element.querySelector(r)?.closest("li")?.toggleAttribute("hidden", !n.locationIds.includes(i));
	}
}
function fu(e) {
	e.id !== "sidebar" && e.element.querySelectorAll("[data-button-displacer-control-id]").forEach((e) => e.remove()), Kl(e), $l(e), du(e), e.id === "sidebar" && tu();
}
async function pu(e) {
	uu(e);
	let t = ui.controls;
	t && await t.render({
		force: !0,
		reset: !0
	}), eu(), tu();
	for (let e of foundry.applications.instances.values()) e.element?.isConnected && fu(e);
}
function mu() {
	Hooks.on("getHeaderControlsApplicationV2", (e, t) => {
		Ul(e, t);
	}), Hooks.on("renderApplicationV2", (e) => {
		fu(e);
	}), $c((e) => {
		pu(e).catch(lu);
	});
}
function hu() {
	cu ||= (Hooks.on("getSceneControlButtons", (e) => {
		ou(e);
	}), !0), pu($()).catch(lu);
}
//#endregion
//#region src/module/hooks/register-module-hooks.ts
function gu() {
	Hooks.once("init", () => {
		el(), Nl(), mu(), Ml();
	}), Hooks.once("ready", () => {
		queueMicrotask(() => {
			tl().catch((e) => {
				let t = e instanceof Error ? e.message : String(e);
				ui.notifications.warn(`Button Displacer could not migrate client settings: ${t}`);
			}).finally(hu);
		});
	});
}
//#endregion
//#region src/main.ts
gu();
//#endregion

//# sourceMappingURL=fvtt-button-displacer.mjs.map