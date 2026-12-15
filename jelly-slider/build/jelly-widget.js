const Bn = "0.12.12", P = Symbol(`typegpu:${Bn}:$internal`), B = Symbol(`typegpu:${Bn}:$soul`), On = Symbol(`typegpu:${Bn}:$gpuValueOf`), Dt = Symbol(`typegpu:${Bn}:$getNameForward`), Fn = Symbol(`typegpu:${Bn}:$providing`), Ur = Symbol(`typegpu:${Bn}:$ownSnippet`), _n = Symbol(`typegpu:${Bn}:$comptimeValueOf`), We = Symbol(`typegpu:${Bn}:$resolve`), vc = Symbol(`typegpu:${Bn}:$cast`), _t = Symbol(`typegpu:${Bn}:$gpuCallable`), ms = Symbol(`typegpu:${Bn}:$gpuCallableStrictSignature`), Ls = Symbol(`typegpu:${Bn}:$repr`);
function $e(e) {
  return !!e?.[P];
}
function vn(e) {
  typeof Symbol[e] > "u" && Object.defineProperty(Symbol, e, {
    value: Symbol.for(`Symbol.${e}`),
    writable: !1,
    enumerable: !1,
    configurable: !1
  });
}
function zu(e, t) {
  return typeof e?.[t] == "function";
}
function Rs(e, t, n, r) {
  let s = Ft.deferOperation;
  return zu(e, n) && (s = e[n](e, t)), s === Ft.deferOperation && zu(t, n) && (s = t[n](e, t)), s === Ft.deferOperation ? r(e, t) : s;
}
const bh = (e, t) => e + t;
function xh(e, t) {
  return (typeof e == "number" || typeof e == "string") && (typeof t == "number" || typeof t == "string") ? e + t : Rs(e, t, Ft.plus, bh);
}
const vh = (e, t) => e - t;
function Th(e, t) {
  return typeof e == "number" && typeof t == "number" ? e - t : Rs(e, t, Ft.minus, vh);
}
const Sh = (e, t) => e * t;
function Eh(e, t) {
  return typeof e == "number" && typeof t == "number" ? e * t : Rs(e, t, Ft.star, Sh);
}
const $h = (e, t) => e / t;
function Ph(e, t) {
  return typeof e == "number" && typeof t == "number" ? e / t : Rs(e, t, Ft.slash, $h);
}
const Mh = (e, t) => e ** t;
function Ah(e, t) {
  return typeof e == "number" && typeof t == "number" ? e ** t : Rs(e, t, Ft.starStar, Mh);
}
const Ih = (e, t) => e % t;
function Uh(e, t) {
  return typeof e == "number" && typeof t == "number" ? e % t : Rs(e, t, Ft.percent, Ih);
}
const Ft = (vn("deferOperation"), vn("operatorPlus"), vn("operatorMinus"), vn("operatorStar"), vn("operatorSlash"), vn("operatorStarStar"), vn("operatorPercent"), vn("operatorEqEq"), vn("operatorPrePlusPlus"), vn("operatorPreMinusMinus"), vn("operatorPostPlusPlus"), vn("operatorPostMinusMinus"), vn("operatorPreMinus"), globalThis.__tsover_add = xh, globalThis.__tsover_sub = Th, globalThis.__tsover_mul = Eh, globalThis.__tsover_div = Ph, globalThis.__tsover_pow = Ah, globalThis.__tsover_mod = Uh, {
  deferOperation: Symbol.deferOperation,
  plus: Symbol.operatorPlus,
  minus: Symbol.operatorMinus,
  star: Symbol.operatorStar,
  slash: Symbol.operatorSlash,
  starStar: Symbol.operatorStarStar,
  percent: Symbol.operatorPercent,
  eqEq: Symbol.operatorEqEq,
  prePlusPlus: Symbol.operatorPrePlusPlus,
  preMinusMinus: Symbol.operatorPreMinusMinus,
  postPlusPlus: Symbol.operatorPostPlusPlus,
  postMinusMinus: Symbol.operatorPostMinusMinus,
  preMinus: Symbol.operatorPreMinus
}), St = {
  [P]: {},
  type: "void",
  toString() {
    return "void";
  }
}, kh = [
  "bool",
  "f32",
  "f16",
  "i32",
  "u32",
  "u16",
  "vec2f",
  "vec2h",
  "vec2i",
  "vec2u",
  "vec2<bool>",
  "vec3f",
  "vec3h",
  "vec3i",
  "vec3u",
  "vec3<bool>",
  "vec4f",
  "vec4h",
  "vec4i",
  "vec4u",
  "vec4<bool>",
  "mat2x2f",
  "mat3x3f",
  "mat4x4f",
  "struct",
  "array",
  "ptr",
  "atomic",
  "decorated",
  "abstractInt",
  "abstractFloat",
  "void",
  "texture_1d",
  "texture_storage_1d",
  "texture_2d",
  "texture_storage_2d",
  "texture_multisampled_2d",
  "texture_depth_2d",
  "texture_depth_multisampled_2d",
  "texture_2d_array",
  "texture_storage_2d_array",
  "texture_depth_2d_array",
  "texture_cube",
  "texture_depth_cube",
  "texture_cube_array",
  "texture_depth_cube_array",
  "texture_3d",
  "texture_storage_3d",
  "texture_external",
  "sampler",
  "sampler_comparison"
];
function un(e) {
  const t = e;
  return typeof t?.kind == "string" && t.kind.startsWith("vec") && $e(t);
}
function Oh(e) {
  const t = e;
  return typeof t?.type == "string" && t.type.startsWith("vec2") && $e(t);
}
function zh(e) {
  const t = e;
  return typeof t?.type == "string" && t.type.startsWith("vec3") && $e(t);
}
function Dh(e) {
  const t = e;
  return typeof t?.type == "string" && t.type.startsWith("vec4") && $e(t);
}
function Ke(e) {
  return Oh(e) || zh(e) || Dh(e);
}
function Tc(e) {
  return Ke(e) && e.type.includes("b");
}
function Sn(e) {
  const t = e;
  return typeof t?.kind?.startsWith == "function" && t.kind.startsWith("mat") && $e(t);
}
function Qd(e) {
  return e?.type === "mat2x2f" && $e(e);
}
function ef(e) {
  return e?.type === "mat3x3f" && $e(e);
}
function Gh(e) {
  return e?.type === "mat4x4f" && $e(e);
}
function Wn(e) {
  return Qd(e) || ef(e) || Gh(e);
}
function Sc(e) {
  return ["abstractInt", "i32", "u32"].includes(e?.type) && $e(e);
}
function tf(e) {
  return Ke(e) && Sc(e.primitive);
}
function Du(e) {
  return un(e) && ["vec2f", "vec3f", "vec4f"].includes(e.kind);
}
function So(e) {
  return un(e) && /[iu]$/.test(e.kind);
}
function nf(e) {
  return un(e) && /[u]$/.test(e.kind);
}
function rs(e) {
  return $e(e) && kh.includes(e?.type);
}
function Et(e) {
  return e?.type === "array" && $e(e);
}
function wt(e) {
  return e?.type === "struct" && $e(e);
}
function jt(e) {
  return e?.type === "ptr" && $e(e);
}
function Oa(e) {
  return e?.type === "atomic" && $e(e);
}
function rf(e) {
  return e?.type === "@align" && $e(e);
}
function sf(e) {
  return e?.type === "@size" && $e(e);
}
function of(e) {
  return e?.type === "@location" && $e(e);
}
function Ch(e) {
  return e?.type === "@interpolate" && $e(e);
}
function Bh(e) {
  return e?.type === "@builtin" && $e(e);
}
function zn(e) {
  return e?.type === "decorated" && $e(e);
}
function Nh(e) {
  return e?.type === "abstractFloat" && $e(e);
}
function Lh(e) {
  return e?.type === "abstractInt" && $e(e);
}
function Rh(e) {
  return Nh(e) || Lh(e);
}
function ys(e) {
  return e?.type === "void" && $e(e);
}
function Er(e) {
  return e?.type === "bool" && $e(e);
}
function za(e) {
  const t = e?.type;
  return (t === "abstractInt" || t === "abstractFloat" || t === "f32" || t === "f16" || t === "i32" || t === "u32") && $e(e);
}
function af(e) {
  const t = e?.type;
  return (t === "f16" || t === "vec2h" || t === "vec3h" || t === "vec4h") && $e(e);
}
const Fh = ["abstractInt", "abstractFloat", "f32", "f16", "i32", "u32", "bool"];
function Rn(e) {
  return !$e(e) || Fh.includes(e?.type);
}
function Ec(e) {
  return e.schema;
}
const Yh = [
  "deprecated",
  "suspicious",
  "fallback",
  "precision-loss",
  "implicit-conversion",
  "webgpu-feature-missing",
  "webgpu-limits-exceeded",
  "log-limit-exceeded",
  "external-omitted",
  "uniform-schema-misaligned"
];
class Vh {
  #t;
  #e;
  #n = /* @__PURE__ */ new WeakMap();
  constructor(t) {
    t ? this.#t = [
      "webgpu-feature-missing",
      "webgpu-limits-exceeded",
      "log-limit-exceeded",
      "external-omitted"
    ] : this.#t = Yh, this.#e = new Set(this.#t);
  }
  disable(t) {
    this.#e.delete(t);
  }
  reset() {
    this.#e = new Set(this.#t);
  }
  isEnabled(t) {
    return this.#e.has(t);
  }
  warn(t, ...n) {
    this.#e.has(t) && console.warn(`⚠️ [${t}] `, ...n);
  }
  warnOnce(t, n, r, ...s) {
    if (!this.#e.has(t))
      return;
    let i = this.#n.get(n);
    i || (i = /* @__PURE__ */ new Set(), this.#n.set(n, i));
    const o = `${t}:${r}`;
    i.has(o) || (i.add(o), this.warn(t, ...s));
  }
}
const Wh = new Vh(!0), Zr = Wh;
function hr(e) {
  if (Array.isArray(e))
    return `[${e.map(hr).join(", ")}]`;
  const t = String(e);
  if (t !== "[object Object]")
    return t;
  try {
    return JSON.stringify(e);
  } catch {
    return "<invalid json>";
  }
}
function Da(e) {
  return un(e) || Sn(e) ? e.toString() : Array.isArray(e) ? `[${e.map(Da).join(", ")}]` : e && typeof e == "object" ? `{ ${Object.entries(e).map(([t, n]) => `${t}: ${Da(n)}`).join(", ")} }` : String(e);
}
function jh(e) {
  const t = {};
  for (const [n, r] of Object.entries(e))
    Object.defineProperty(t, n, { get: r, enumerable: !0 });
  return t;
}
function qh(e) {
  if (e.v === 1) {
    const t = e.externals;
    return { ...e, externals: typeof t == "function" ? t : () => t };
  }
  if (e.v === 2) {
    const t = jh(e?.externals);
    return { ...e, externals: () => t };
  }
  throw new Error(`Unrecognized TypeGPU metadata format: ${hr(e)}`);
}
const cf = "0.12.12", Jr = globalThis;
Jr.__TYPEGPU_VERSION__ !== void 0 && console.warn(`Found duplicate TypeGPU version. First was ${Jr.__TYPEGPU_VERSION__}, this one is ${cf}. This may cause unexpected behavior.`);
Jr.__TYPEGPU_VERSION__ = cf;
Jr.__TYPEGPU_AUTONAME__ = (e, t) => Ss(e) && $e(e) && !W(e) ? e.$name(t) : e;
const Eo = /* @__PURE__ */ new WeakMap();
function Ss(e) {
  return !!e?.$name;
}
function uf(e) {
  return !!e?.[Dt];
}
function lf(e) {
  return e?.[B];
}
function W(e) {
  return uf(e) ? W(e[Dt]) : Eo.get(e) ?? // nameMap is runtime-local, soul labels travel with the resource between runtimes
  lf(e)?.label ?? Jr.__TYPEGPU_META__?.get(e)?.name;
}
function _e(e, t) {
  if (uf(e)) {
    _e(e[Dt], t);
    return;
  }
  Eo.set(e, t);
  const n = lf(e);
  n && (n.label = t);
}
const Gu = /* @__PURE__ */ new WeakMap();
function $c(e) {
  const t = Jr.__TYPEGPU_META__?.get(e);
  if (t) {
    Jr.__TYPEGPU_META__?.delete(e);
    const n = qh(t);
    Gu.set(e, n), t.name && Eo.get(e) === void 0 && Eo.set(e, t.name);
  }
  return Gu.get(e);
}
function Es(e) {
  return typeof e == "function" && !!$c(e);
}
const Xh = [
  "uint8",
  "uint8x2",
  "uint8x4",
  "sint8",
  "sint8x2",
  "sint8x4",
  "unorm8",
  "unorm8x2",
  "unorm8x4",
  "snorm8",
  "snorm8x2",
  "snorm8x4",
  "uint16",
  "uint16x2",
  "uint16x4",
  "sint16",
  "sint16x2",
  "sint16x4",
  "unorm16",
  "unorm16x2",
  "unorm16x4",
  "snorm16",
  "snorm16x2",
  "snorm16x4",
  "float16",
  "float16x2",
  "float16x4",
  "float32",
  "float32x2",
  "float32x3",
  "float32x4",
  "uint32",
  "uint32x2",
  "uint32x3",
  "uint32x4",
  "sint32",
  "sint32x2",
  "sint32x3",
  "sint32x4",
  "unorm10-10-10-2",
  "unorm8x4-bgra"
];
function Mn(e) {
  return zn(e) || ir(e) ? e.inner : e;
}
function Vr(e) {
  return jt(e) ? e.inner : e;
}
const Hh = ["unstruct", "disarray", "loose-decorated", ...Xh];
function Qo(e) {
  return $e(e) && Hh.includes(e?.type);
}
function gr(e) {
  return e?.type === "disarray" && $e(e);
}
function qn(e) {
  return e?.type === "unstruct" && $e(e);
}
function ir(e) {
  return e?.type === "loose-decorated" && $e(e);
}
function Ga(e) {
  return e.attribs?.find(rf)?.params[0];
}
function Kh(e) {
  return e.attribs?.find(sf)?.params[0];
}
function nr(e) {
  return e.attribs?.find(of)?.params[0];
}
function Fs(e) {
  return rs(e) || Qo(e);
}
const Ge = Symbol("UNKNOWN");
function Pc(e) {
  return e === "runtime" || // runtime values stay runtime
  e === "constant" ? e : "runtime";
}
function Qn(e) {
  return !(e.origin === "runtime" || e.origin === "constant");
}
const Mc = {
  uniform: { space: "uniform", access: "read" },
  immediate: { space: "immediate", access: "read" },
  readonly: { space: "storage", access: "read" },
  mutable: { space: "storage", access: "read-write" },
  workgroup: { space: "workgroup", access: "read-write" },
  private: { space: "private", access: "read-write" },
  function: { space: "function", access: "read-write" },
  // Local declarations are also in the `function` address space
  "local-def": { space: "function", access: "read-write" }
};
function Ac(e) {
  return e in Mc;
}
function Zh(e) {
  return Ac(e) && Mc[e].access === "read-write";
}
class fi {
  value;
  dataType;
  origin;
  possibleSideEffects;
  constructor(t, n, r, s) {
    this.value = t, this.dataType = n, this.origin = r, this.possibleSideEffects = s;
  }
}
function pi(e) {
  return e instanceof fi;
}
function Jh(e) {
  return za(e.dataType);
}
function R(e, t, n, r = !0) {
  return new fi(
    e,
    // We don't care about attributes in snippet land, so we discard that information.
    Mn(t),
    n,
    r
  );
}
function Ic(e, t) {
  return new fi(t.value, e, t.origin, t.possibleSideEffects);
}
function ea(e, t) {
  return new fi(e, t.dataType, t.origin, t.possibleSideEffects);
}
function Qh(e, t) {
  return new fi(t.value, t.dataType, t.origin, e);
}
function em(e) {
  return Qh(
    /* possibleSideEffects */
    !1,
    e
  );
}
function tm(e) {
  return e?.[On];
}
function Ca(e) {
  return e?.resourceType === "slot";
}
function Ba(e) {
  return e?.resourceType === "lazy";
}
function mo(e) {
  return e?.[Fn] !== void 0;
}
function hi(e) {
  return e?.resourceType === "accessor";
}
function mi(e) {
  return e?.resourceType === "mutable-accessor";
}
class Ys {
  type = "normal";
}
class nm {
  type = "codegen";
}
function df(e) {
  return !!e?.[We];
}
function Uc(e) {
  return e?.[Ur];
}
function $s() {
  return { comptime: !1 };
}
function Qs(e) {
  return !!e?.[_t];
}
function rm(e) {
  return !!e?.[vc];
}
function Je(e) {
  const { value: t } = e;
  if (typeof t == "string" && e.dataType !== Ge)
    return;
  const n = t?.[_n];
  if (!n)
    return e;
  const r = n.call(t);
  return r.comptime ? ea(r.value, e) : void 0;
}
function sm(e) {
  return Je(e) !== void 0 || e.origin === "constant" || e.origin === "constant-immutable-def";
}
function im(e) {
  return typeof e == "number" || typeof e == "boolean" || df(e) || rs(e) || Ca(e) || Ba(e) || mo(e);
}
function mr(e) {
  return !!e && typeof e == "object" && "getMappedRange" in e && "mapAsync" in e;
}
function $o(e) {
  return e.resourceType === "buffer";
}
function ff(e) {
  return !!e.usableAsUniform;
}
function Po(e) {
  return !!e?.usableAsStorage;
}
let yo = !1;
function om(e) {
  if (yo)
    return e();
  try {
    return yo = !0, e();
  } finally {
    yo = !1;
  }
}
function ei() {
  return yo;
}
let jr;
function am(e, t) {
  if (jr === e)
    return t();
  const n = jr;
  jr = e;
  try {
    return t();
  } finally {
    jr = n;
  }
}
function yi() {
  return jr;
}
const pf = new Ys();
function Na() {
  return jr?.mode ?? pf;
}
function ta() {
  return jr?.mode.type === "codegen";
}
function Cu(e, t) {
  return pi(t) ? e.resolveSnippet(t).value : t;
}
function te(e, ...t) {
  const n = yi();
  let r = "";
  for (let s = 0; s < e.length; ++s) {
    r += e[s];
    const i = t[s];
    if (Array.isArray(i)) {
      let o = !0;
      for (const a of i)
        a !== void 0 && (r += (o ? "" : ", ") + Cu(n, a), o = !1);
    } else i && (r += Cu(n, i));
  }
  return r;
}
class hf {
  matrix;
  constructor(t) {
    this.matrix = t;
  }
  [_n]() {
    const t = Je(this.matrix);
    return t ? { comptime: !0, value: t.value.columns } : { comptime: !1 };
  }
}
function Qr(e, t) {
  const n = e;
  return rm(n) ? n[vc](t) : typeof n != "function" ? t : t === void 0 ? n() : n(t);
}
function La(e, t, n) {
  if (!Qs(t))
    return n;
  const r = t;
  return n === void 0 || n.value === void 0 ? r[_t](e, []) : r[_t](e, [n]);
}
const cm = {
  block: 0,
  binaryExpr: 1,
  assignmentExpr: 2,
  logicalExpr: 3,
  unaryExpr: 4,
  numericLiteral: 5,
  call: 6,
  memberAccess: 7,
  indexAccess: 8,
  identifier: 9,
  return: 10,
  if: 11,
  let: 12,
  const: 13,
  for: 14,
  while: 15,
  continue: 16,
  break: 17,
  forOf: 18,
  switch: 19,
  arrayExpr: 100,
  preUpdate: 101,
  postUpdate: 102,
  stringLiteral: 103,
  objectExpr: 104,
  conditionalExpr: 105,
  nullLiteral: 106,
  booleanLiteral: 107
}, qs = {
  identifier: "i",
  destructuredObject: "d"
}, um = -1;
function mf(e) {
  const t = /* @__PURE__ */ new Map();
  function n(r) {
    if (typeof r != "object") return r;
    if (Array.isArray(r) && r[0] === um) {
      const [, s, i, o] = r, a = n(o);
      return Array.isArray(a) && t.set(a, [s, i]), a;
    }
    return Array.isArray(r) ? r.map(n) : r && Object.fromEntries(Object.entries(r).map(([i, o]) => [i, n(o)]));
  }
  return [n(e), t];
}
const yf = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  FuncParameterType: qs,
  NodeTypeCatalog: cm,
  stripSourceMap: mf
}, Symbol.toStringTag, { value: "Module" })), { NodeTypeCatalog: de } = yf;
function Le(e) {
  return wf(e) ? ut(e) : Zn(e, "");
}
function Zn(e, t, n = !1) {
  const r = n ? "" : t;
  if (wf(e))
    return `${r}${ut(e)};`;
  if (e[0] === de.block) {
    const s = e[1].map((i) => Zn(i, t + "  "));
    return `${r}{
${s.join(`
`)}
${t}}`;
  }
  if (e[0] === de.return) {
    const s = e[1] === void 0 ? "" : ` ${ut(e[1])}`;
    return `${r}return${s};`;
  }
  if (e[0] === de.if) {
    const s = ut(e[1]), i = Zn(e[2], t, !0), o = `${r}if (${s}) ${i}`;
    return e[3] !== void 0 ? `${o} else ${Zn(e[3], t, !0)}` : o;
  }
  if (e[0] === de.let) {
    const s = `${r}let ${ut(e[1])}`;
    return e[2] !== void 0 ? `${s} = ${ut(e[2])};` : `${s};`;
  }
  if (e[0] === de.const) {
    const s = `${r}const ${ut(e[1])}`;
    return e[2] !== void 0 ? `${s} = ${ut(e[2])};` : `${s};`;
  }
  if (e[0] === de.for) {
    const s = e[1] !== null ? Zn(e[1], "") : ";", i = e[2] !== null ? ut(e[2]) : "", o = e[3] !== null ? Zn(e[3], "") : "", a = Zn(e[4], t, !0);
    return `${r}for (${s} ${i}; ${o.slice(0, -1)}) ${a}`;
  }
  if (e[0] === de.while) {
    const s = ut(e[1]), i = Zn(e[2], t, !0);
    return `${r}while (${s}) ${i}`;
  }
  if (e[0] === de.continue)
    return `${r}continue;`;
  if (e[0] === de.break)
    return `${r}break;`;
  if (e[0] === de.forOf) {
    const s = e[1][0] === de.const ? "const" : "let", i = ut(e[1][1]), o = ut(e[2]), a = Zn(e[3], t, !0);
    return `${r}for (${s} ${i} of ${o}) ${a}`;
  }
  if (e[0] === de.switch) {
    const s = ut(e[1]), i = e[2].map((o) => {
      const a = o[0] === null ? "default" : `case ${ut(o[0])}`;
      if (o[1].length === 0)
        return `${a}:`;
      const u = o[1].map((f) => Zn(f, t + "    "));
      return `${a}:
${u.join(`
`)}`;
    });
    return `${r}switch (${s}) {
${i.map((o) => `${t + "  "}${o}`).join(`
`)}
${t}}`;
  }
  _f(e);
}
const lm = /^[$_\p{ID_Start}][$_\u{200c}\u{200d}\p{ID_Continue}]*$/u;
function gf(e) {
  return lm.test(e) ? e : JSON.stringify(e);
}
function go([e, t, n]) {
  const r = n ? `[${ut(e)}]` : gf(e), s = ut(t);
  return `${r}: ${s}`;
}
function ut(e) {
  if (typeof e == "string")
    return e;
  if (typeof e == "boolean")
    return `${e}`;
  if (e[0] === de.identifier)
    return e[1];
  if (e[0] === de.booleanLiteral)
    return `${e[1]}`;
  if (e[0] === de.numericLiteral)
    return e[1];
  if (e[0] === de.stringLiteral)
    return JSON.stringify(e[1]);
  if (e[0] === de.arrayExpr)
    return `[${e[1].map((n) => ut(n)).join(", ")}]`;
  if (e[0] === de.binaryExpr)
    return `${Tn(e[1])} ${e[2]} ${Tn(e[3])}`;
  if (e[0] === de.assignmentExpr)
    return `${ut(e[1])} ${e[2]} ${ut(e[3])}`;
  if (e[0] === de.logicalExpr)
    return `${Tn(e[1])} ${e[2]} ${Tn(e[3])}`;
  if (e[0] === de.unaryExpr) {
    const t = e[1].length > 1 ? " " : "";
    return `${e[1]}${t}${Tn(e[2])}`;
  }
  if (e[0] === de.call) {
    const t = Tn(e[1]), n = e[2].map((r) => ut(r)).join(", ");
    return `${t}(${n})`;
  }
  if (e[0] === de.memberAccess)
    return Array.isArray(e[1]) && e[1][0] === de.numericLiteral ? `(${ut(e[1])}).${ut(e[2])}` : `${Tn(e[1])}.${ut(e[2])}`;
  if (e[0] === de.indexAccess)
    return `${Tn(e[1])}[${ut(e[2])}]`;
  if (e[0] === de.preUpdate)
    return `${e[1]}${Tn(e[2])}`;
  if (e[0] === de.postUpdate)
    return `${Tn(e[2])}${e[1]}`;
  if (e[0] === de.objectExpr)
    return Array.isArray(e[1]) ? `{ ${e[1].map(go).join(", ")} }` : `{ ${Object.entries(e[1]).map(([n, r]) => `${gf(n)}: ${ut(r)}`).join(", ")} }`;
  if (e[0] === de.conditionalExpr)
    return `${Tn(e[1])} ? ${Tn(e[2])} : ${Tn(e[3])}`;
  if (e[0] === de.nullLiteral)
    return "null";
  _f(e);
}
function _f(e) {
  throw new Error(`'${JSON.stringify(e)}' was not handled by the stringify function.`);
}
function wf(e) {
  return typeof e == "string" || typeof e == "boolean" || e[0] === de.identifier || e[0] === de.booleanLiteral || e[0] === de.numericLiteral || e[0] === de.stringLiteral || e[0] === de.arrayExpr || e[0] === de.binaryExpr || e[0] === de.assignmentExpr || e[0] === de.logicalExpr || e[0] === de.unaryExpr || e[0] === de.call || e[0] === de.memberAccess || e[0] === de.indexAccess || e[0] === de.preUpdate || e[0] === de.postUpdate || e[0] === de.objectExpr || e[0] === de.conditionalExpr || e[0] === de.nullLiteral;
}
const dm = [
  de.memberAccess,
  // highest precedence
  de.indexAccess,
  // highest precedence
  de.call,
  // highest precedence
  de.arrayExpr,
  // [] make things not ambiguous
  de.stringLiteral,
  de.numericLiteral,
  de.identifier,
  de.booleanLiteral
];
function Tn(e) {
  const t = ut(e);
  return typeof e == "string" || typeof e == "boolean" || dm.includes(e[0]) ? t : `(${t})`;
}
const fm = "Invariant failed";
function ot(e, t) {
  if (!e)
    throw new Error(fm);
}
class pr extends Error {
  cause;
  trace;
  constructor(t, n) {
    let r = n.map((s) => `- ${Es(s) ? `fn*:${W(s)}` : s}`);
    r.length > 20 && (r = [...r.slice(0, 11), "...", ...r.slice(-10)]), super(`Resolution of the following tree failed:
${r.join(`
`)}: ${t && typeof t == "object" && "message" in t ? t.message : t}`), this.cause = t, this.trace = n, Object.setPrototypeOf(this, pr.prototype);
  }
  appendToTrace(t) {
    const n = [t, ...this.trace];
    return new pr(this.cause, n);
  }
}
class ti extends Error {
  cause;
  trace;
  constructor(t, n) {
    let r = n.map((s) => `- ${s}`);
    r.length > 20 && (r = [...r.slice(0, 11), "...", ...r.slice(-10)]), super(`Execution of the following tree failed:
${r.join(`
`)}: ${t && typeof t == "object" && "message" in t ? t.message : t}`), this.cause = t, this.trace = n, Object.setPrototypeOf(this, ti.prototype);
  }
  appendToTrace(t) {
    const n = [t, ...this.trace];
    return new ti(this.cause, n);
  }
}
class kc extends Error {
  slot;
  constructor(t) {
    super(`Missing value for '${t}'`), this.slot = t, Object.setPrototypeOf(this, kc.prototype);
  }
}
class Oc extends Error {
  constructor(t) {
    super(`Buffer '${W(t) ?? "<unnamed>"}' is not bindable as a uniform. Use .$usage('uniform') to allow it.`), Object.setPrototypeOf(this, Oc.prototype);
  }
}
class zc extends Error {
  constructor(t) {
    super(`Missing bind groups for layouts: '${[...t].map((n) => W(n) ?? "<unnamed>").join(", ")}'. Please provide it using pipeline.with(bindGroup).(...)`), Object.setPrototypeOf(this, zc.prototype);
  }
}
class Dc extends Error {
  constructor(t) {
    super(`Missing vertex buffers for layouts: '${[...t].map((n) => W(n) ?? "<unnamed>").join(", ")}'. Please provide it using pipeline.with(layout, buffer).(...)`), Object.setPrototypeOf(this, Dc.prototype);
  }
}
class Gc extends Error {
  constructor(t) {
    super(`Missing value for immediate variable '${t ?? "<unnamed>"}'. Please provide it using pipeline.with(immediate, value), pass.setImmediates(immediate, value), or give the variable a default value`), Object.setPrototypeOf(this, Gc.prototype);
  }
}
class ni extends Error {
  constructor(t) {
    super(t), Object.setPrototypeOf(this, ni.prototype);
  }
}
class Mo extends Error {
  constructor(t) {
    super(t), Object.setPrototypeOf(this, Mo.prototype);
  }
}
class oe extends Error {
  constructor(t) {
    super(t), Object.setPrototypeOf(this, oe.prototype);
  }
}
class Ao extends Error {
  constructor(t) {
    super(`Expression statements like '${Le(t)};' are forbidden in WGSL. Remove the statement, or use the result in code (for example, assign it to a variable).`), Object.setPrototypeOf(this, Ao.prototype);
  }
}
class pn extends Error {
  constructor(t, n) {
    super(`Unsupported data types: ${t.map((r) => r.type).join(", ")}. Supported types are: ${n.map((r) => r.type).join(", ")}.`), Object.setPrototypeOf(this, pn.prototype);
  }
}
class ss extends Error {
  constructor(t, n) {
    super(`Cannot convert value '${t}' to type ${n.type} because of the Finite Math Assumption (see: https://www.w3.org/TR/WGSL/#finite-math-assumption)`), Object.setPrototypeOf(this, ss.prototype);
  }
}
function Io(e, t) {
  throw new Error(`Failed to handle ${e} at ${t}`);
}
function bf(e, t) {
  ot(wt(e.dataType) || qn(e.dataType));
  let n = e.dataType.propTypes[t];
  if (n)
    return n = Mn(n), R(
      te`${e}.${t}`,
      n,
      /* origin */
      e.origin,
      e.possibleSideEffects
    );
}
const Ra = /* @__PURE__ */ new WeakMap();
function Ki(e, t) {
  return Ra.has(e) || Ra.set(e, t), e;
}
function xf(e) {
  return Ra.get(e);
}
function gt(e) {
  const t = xf(e);
  return t !== void 0 ? Le(t) : String(e.value);
}
const Cc = {
  rank: Number.POSITIVE_INFINITY,
  action: "none"
};
function Uo(e, t) {
  const n = Mn(e), r = Mn(t);
  if (n.type === r.type)
    return n.type === "struct" && n !== r ? { rank: 1, action: "cast", targetType: t } : { rank: 0, action: "none" };
  if (n.type === "abstractFloat") {
    if (r.type === "f32")
      return { rank: 1, action: "none" };
    if (r.type === "f16")
      return { rank: 2, action: "none" };
  }
  if (n.type === "abstractInt") {
    if (r.type === "i32")
      return { rank: 3, action: "abstract-cast", targetType: t };
    if (r.type === "u32")
      return { rank: 4, action: "abstract-cast", targetType: t };
    if (r.type === "abstractFloat")
      return { rank: 5, action: "none" };
    if (r.type === "f32")
      return { rank: 6, action: "none" };
    if (r.type === "f16")
      return { rank: 7, action: "none" };
  }
  return Ke(n) && Ke(r) && // Same length vectors
  n.type[3] === r.type[3] ? Uo(n.primitive, r.primitive) : Wn(n) && Wn(r) && // Same dimensions
  n.type[3] === r.type[3] ? { rank: 0, action: "none" } : Cc;
}
function pm(e, t) {
  const n = Mn(e), r = Mn(t);
  if (jt(n) && // Only dereferencing implicit pointers, otherwise we'd have a types mismatch between TS and WGSL
  n.implicit && Uo(n.inner, r).rank < Number.POSITIVE_INFINITY)
    return { rank: 0, action: "deref" };
  if (jt(r) && Uo(n, r.inner).rank < Number.POSITIVE_INFINITY)
    return { rank: 1, action: "ref" };
  const s = {
    f32: 0,
    f16: 1,
    i32: 2,
    u32: 3,
    bool: 4
  };
  if (n.type in s && r.type in s) {
    const i = n.type, o = r.type;
    if (i !== o) {
      const a = s[i];
      return { rank: s[o] < a ? 10 : 20, action: "cast", targetType: r };
    }
  }
  if ((n.type === "u32" || n.type === "i32") && r.type === "abstractFloat")
    return { rank: 1, action: "cast", targetType: r.concretized };
  if (n.type === "abstractFloat") {
    if (r.type === "i32")
      return { rank: 2, action: "cast", targetType: r };
    if (r.type === "u32")
      return { rank: 3, action: "cast", targetType: r };
  }
  return Cc;
}
const hm = /* @__PURE__ */ new WeakMap(), mm = /* @__PURE__ */ new WeakMap();
function ym(e, t, n) {
  const r = n ? mm : hm;
  let s = r.get(e);
  s || (s = /* @__PURE__ */ new WeakMap(), r.set(e, s));
  let i = s.get(t);
  return i || (i = gm(e, t, n), s.set(t, i)), i;
}
function gm(e, t, n) {
  const r = Uo(e, t);
  return r.rank < Number.POSITIVE_INFINITY ? r : n ? pm(e, t) : Cc;
}
function Fa(e, t, n) {
  let r;
  for (const i of t) {
    let o = i;
    const a = [];
    let u = 0;
    for (const f of e) {
      const y = ym(f, i, n);
      if (u += y.rank, y.rank === Number.POSITIVE_INFINITY)
        break;
      a.push(y), (y.action === "cast" || y.action === "abstract-cast") && (o = y.targetType);
    }
    u < (r?.sum ?? Number.POSITIVE_INFINITY) && (r = { type: o, details: a, sum: u });
  }
  if (!r)
    return;
  const s = r.details.map((i, o) => ({
    sourceIndex: o,
    action: i.action,
    ...(i.action === "cast" || i.action === "abstract-cast") && {
      targetType: i.targetType
    }
  }));
  return {
    targetType: r.type,
    actions: s,
    hasImplicitConversions: s.some((i) => i.action === "cast")
  };
}
function Bc(e, t) {
  if (e.length === 0)
    return;
  const n = [...new Set((t || e).map(Mn))], r = Fa(e, n, !1);
  if (r)
    return r;
  const s = Fa(e, n, !0);
  if (s)
    return s;
}
function _m(e, t, n, r, s) {
  if (n.action === "none")
    return r === t.dataType ? t : Ic(r, t);
  switch (n.action) {
    case "ref":
      return R(new $r(t, r), r, t.origin, t.possibleSideEffects);
    case "deref":
      return Fc(t);
    case "abstract-cast":
      return La(e, r, t);
    case "cast": {
      if (wt(t.dataType) && wt(r)) {
        const o = W(t.dataType) ?? "<unnamed>", a = W(r) ?? "<unnamed>";
        if (t.possibleSideEffects)
          throw new Error(`Cannot resolve struct cast from '${o}' to '${a}'. Store the value to a variable first, then cast it.`);
        const u = Object.entries(r.propTypes).map(([y, S]) => {
          const $ = bf(t, y);
          if (!$)
            throw new Error(`Cannot auto-convert struct '${o}' to '${a}' because the property '${y}' is missing.`);
          const C = Mr(e, [$], [S]);
          if (!C || !C[0])
            throw new Error(`Cannot auto-convert struct '${o}' to '${a}' because type '${W($.dataType) ?? "<unnamed>"}' is not convertible to '${W(Mn(S)) ?? "<unnamed>"}'.`);
          return C[0];
        }), f = e.resolve(r).value;
        return R(`${f}(${u.map((y) => y.value).join(", ")})`, r, "runtime", !1);
      }
      return La(e, r, t);
    }
    default:
      Io(n.action, "applyActionToSnippet");
  }
}
function An(e, t) {
  if (e.some((r) => r === Ge))
    return;
  const n = Bc(e, t);
  if (n)
    return e.map((r) => Ke(r) || Wn(r) ? r : n.targetType);
}
function wm(e, t) {
  if (e.some((s) => s === Ge))
    return;
  const n = [...new Set((t || e).map(Mn))], r = Fa(e, n, !1);
  if (r)
    return e.map((s) => Ke(s) || Wn(s) ? s : r.targetType);
}
function Mr(e, t, n, r = !0) {
  const s = t.map((o) => o.dataType);
  if (s.some((o) => o === Ge))
    return;
  ot(!(Array.isArray(n) && n.length === 0));
  const i = Bc(s, n);
  if (i)
    return t.map((o, a) => {
      const u = i.actions[a];
      return ot(u), _m(e, o, u, i.targetType);
    });
}
function Ot(e, t, n, r = !0) {
  const s = Array.isArray(n) ? n : [n], { value: i, dataType: o, origin: a, possibleSideEffects: u } = t;
  if (s.length === 1) {
    const y = s[0];
    if (y === o)
      return R(i, y, a, u);
    if (o === Ge)
      return e.resolveSnippet(R(i, y, a, u));
  }
  const f = Mr(e, [t], s, r);
  if (f)
    return f[0];
  throw new oe(`Cannot convert '${gt(t)}' of type '${String(o)}' to any of the target types: [${s.map((y) => y.type).join(", ")}]`);
}
function Bu(e, t, n) {
  return Object.entries(t.propTypes).map(([r, s]) => {
    const i = n[r];
    if (!i)
      throw new Error(`Missing property ${r}`);
    return Mr(e, [i], [s])?.[0] ?? i;
  });
}
function is(e) {
  const t = ((...n) => e.normalImpl(...n));
  return _e(t, e.name), t.toString = () => e.name, t[_t] = (n, r) => {
    const s = e.argTypes(...r.map((u) => jt(u.dataType) && u.dataType.implicit ? u.dataType.inner : u.dataType)), i = r.map((u, f) => {
      const y = s[f];
      if (!y)
        throw new Error("Function called with invalid arguments");
      return Ot(n, u, y, !1);
    });
    let o;
    const a = i.map((u) => Je(u));
    if (a.every((u) => u !== void 0)) {
      n.pushMode(new Ys());
      try {
        o = R(
          e.normalImpl(...a.map((u) => u.value)),
          e.schema(),
          // Functions give up ownership of their return value
          /* origin */
          "constant"
        );
      } finally {
        n.popMode("normal");
      }
    } else
      o = e.codegenImpl(n, i);
    return r.some((u) => u.possibleSideEffects) ? o : em(o);
  }, t;
}
const bm = is({
  name: "bool",
  schema: () => ke,
  argTypes: (e) => e ? [e] : [],
  normalImpl(e = !1) {
    if (typeof e == "boolean")
      return e;
    if (typeof e == "number") {
      if (!Number.isFinite(e))
        throw new ss(e, ke);
      return !!e;
    }
    throw new Error(`Invalid argument type for 'd.bool'. Got '${typeof e}', expected number or boolean`);
  },
  codegenImpl: (e, [t]) => {
    if (t === void 0)
      return e.gen.typeInstantiation(ke, []);
    if (Er(t.dataType) || Jh(t))
      return e.gen.typeInstantiation(ke, [t]);
    throw t.dataType === Ge ? new oe("Unknown argument type for 'd.bool'.") : new pn([t.dataType], [ke, H, Ce, A, zt]);
  }
}), ke = Object.assign(bm, {
  [P]: {},
  type: "bool"
}), xm = is({
  name: "u32",
  schema: () => H,
  argTypes: (e) => e ? [e] : [],
  normalImpl(e) {
    if (e === void 0)
      return 0;
    if (typeof e == "boolean")
      return e ? 1 : 0;
    if (!Number.isFinite(e))
      throw new ss(e, H);
    if (!Number.isInteger(e)) {
      const t = Math.trunc(e);
      return t < 0 ? 0 : t > 4294967295 ? 4294967295 : t;
    }
    return (e & 4294967295) >>> 0;
  },
  codegenImpl: (e, [t]) => e.gen.typeInstantiation(H, t ? [t] : [])
}), H = Object.assign(xm, {
  [P]: {},
  type: "u32"
}), vm = is({
  name: "i32",
  schema: () => Ce,
  argTypes: (e) => e ? [e] : [],
  normalImpl(e) {
    if (e === void 0)
      return 0;
    if (typeof e == "boolean")
      return e ? 1 : 0;
    if (!Number.isFinite(e))
      throw new ss(e, Ce);
    return e | 0;
  },
  codegenImpl: (e, [t]) => e.gen.typeInstantiation(Ce, t ? [t] : [])
}), Ce = Object.assign(vm, {
  [P]: {},
  type: "i32"
}), Tm = is({
  name: "f32",
  schema: () => A,
  argTypes: (e) => e ? [e] : [],
  normalImpl(e) {
    if (e === void 0)
      return 0;
    if (typeof e == "boolean")
      return e ? 1 : 0;
    if (!Number.isFinite(e))
      throw new ss(e, A);
    return Math.fround(e);
  },
  codegenImpl: (e, [t]) => e.gen.typeInstantiation(A, t ? [t] : [])
}), A = Object.assign(Tm, {
  [P]: {},
  type: "f32"
}), vf = new ArrayBuffer(4), Sm = new Float32Array(vf), Em = new Uint32Array(vf);
function ko(e) {
  Sm[0] = e;
  const t = Em[0], n = t >>> 31 & 1;
  let r = t >>> 23 & 255;
  const s = t & 8388607;
  if (r === 255)
    return n << 15 | 31744 | (s ? 512 : 0);
  if (r = r - 127 + 15, r <= 0) {
    if (r < -10)
      return n << 15;
    const u = s | 8388608, f = 14 - r, y = u >>> f - 1 & 1, S = u & (1 << f - 1) - 1 ? 1 : 0;
    let $ = u >>> f;
    return y & (S | $ & 1) && ($ += 1), n << 15 | $;
  }
  if (r >= 31)
    return n << 15 | 31744;
  const i = s >>> 12 & 1, o = s & 4095 ? 1 : 0;
  let a = s >>> 13;
  return i & (o | a & 1) && (a += 1), a === 1024 && (a = 0, ++r, r >= 31) ? n << 15 | 31744 : n << 15 | r << 10 | a;
}
function Nc(e) {
  const t = e & 32768 ? -1 : 1, n = e >> 10 & 31, r = e & 1023;
  return n === 0 ? r ? t * r * 2 ** -24 : t * 0 : n === 31 ? r ? Number.NaN : t === 1 ? Number.POSITIVE_INFINITY : Number.NEGATIVE_INFINITY : t * (1 + r / 1024) * 2 ** (n - 15);
}
function $m(e) {
  return Nc(ko(e));
}
const Pm = is({
  name: "f16",
  schema: () => zt,
  argTypes: (e) => e ? [e] : [],
  normalImpl(e) {
    if (e === void 0)
      return 0;
    if (typeof e == "boolean")
      return e ? 1 : 0;
    if (!Number.isFinite(e))
      throw new ss(e, zt);
    return $m(e);
  },
  // TODO: make usage of f16() in GPU mode check for feature availability and throw if not available
  codegenImpl: (e, [t]) => e.gen.typeInstantiation(zt, t ? [t] : [])
}), zt = Object.assign(Pm, {
  [P]: {},
  type: "f16"
}), Tf = {
  [P]: {},
  type: "abstractInt",
  toString() {
    return "abstractInt";
  },
  concretized: Ce
}, Oo = {
  [P]: {},
  type: "abstractFloat",
  toString() {
    return "abstractFloat";
  },
  concretized: A
};
function or(e) {
  return e >= 2 ** 63 || e < -9223372036854776e3 ? R(
    e,
    Oo,
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  ) : Number.isInteger(e) ? R(
    e,
    Tf,
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  ) : R(
    e,
    Oo,
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  );
}
function mn(e) {
  return e.type === "abstractFloat" ? A : e.type === "abstractInt" ? Ce : e;
}
function Mm(e) {
  return Ic(mn(e.dataType), e);
}
function Un(e) {
  if (pi(e))
    return e;
  if (Ef(e))
    throw new Error("Cannot use refs (d.ref(...)) from the outer scope.");
  const t = Uc(e);
  return t || (un(e) || Sn(e) ? R(
    e,
    Ec(e),
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  ) : typeof e == "number" ? or(e) : typeof e == "boolean" ? R(
    e,
    ke,
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  ) : R(
    e,
    Ge,
    /* origin */
    "constant",
    /* possibleSideEffects */
    !1
  ));
}
class ri {
  [P] = !0;
  type;
  elements;
  constructor(t, n) {
    this.type = t, this.elements = n;
  }
  toString() {
    return "ArrayExpression";
  }
  [_n]() {
    const t = [];
    for (const n of this.elements) {
      const r = Je(n);
      if (!r)
        return { comptime: !1 };
      t.push(r.value);
    }
    return { comptime: !0, value: t };
  }
  [We](t) {
    for (const n of this.elements)
      if (Qn(n) && !Rn(n.dataType)) {
        const r = gt(n), s = t.resolve(mn(n.dataType)).value;
        throw new oe(`'${r}' reference cannot be used in an array constructor.
-----
Try '${s}(${r})' or 'arrayOf(${s}, count)([...])' to copy the value instead.
-----`);
      }
    return t.gen.typeInstantiation(this.type, this.elements);
  }
}
function Lc(e) {
  return na("function", e, "read-write");
}
function na(e, t, n, r = !1) {
  return {
    [P]: {},
    type: "ptr",
    addressSpace: e,
    inner: t,
    access: n,
    implicit: r,
    toString: () => `ptr<${e}, ${t}, ${n}>`
  };
}
function Rc(e, t) {
  const n = Mc[e];
  if (n)
    return na(n.space, t, n.access);
}
function Sf(e) {
  return na(
    e.addressSpace,
    e.inner,
    e.access,
    /* implicit */
    !0
  );
}
function Am(e) {
  return na(
    e.addressSpace,
    e.inner,
    e.access,
    /* implicit */
    !1
  );
}
const Im = (() => {
  const e = ((t) => Um(t));
  return _e(e, "ref"), e.toString = () => "ref", e[P] = !0, e[_t] = (t, [n]) => {
    if (n.origin === "argument")
      throw new oe(`d.ref(${gt(n)}) is illegal, cannot take a reference of an argument. Copy the value first, and take a reference of the copy.`);
    if (n.origin === "constant-immutable-def" || n.origin === "runtime-immutable-def") {
      const s = t.resolve(n.dataType).value;
      throw new oe(`d.ref(${gt(n)}) is illegal, cannot take a reference to a constant.
-----
- Try 'd.ref(${s}(${gt(n)}));' instead to create a new referencable value.
-----`);
    }
    if (Qn(n) && Rn(n.dataType)) {
      const s = t.resolve(n.dataType).value;
      throw new oe(`d.ref(${gt(n)}) is illegal, cannot take a reference to a scalar value.
-----
- Try 'd.ref(${s}(${gt(n)}));' instead to create a new referencable scalar.
-----`);
    }
    if (jt(n.dataType))
      return Ic(Am(n.dataType), n);
    if (n.dataType === Ge || ys(n.dataType))
      throw new oe(`d.ref(${gt(n)}) is illegal, cannot determine the WGSL type of '${gt(n)}'.`);
    const r = Rc(n.origin, n.dataType) ?? // Values that are not addressable become addressable once stored in a
    // function-scope variable (`const life = d.ref(42)`), so that's the type they get.
    Lc(mn(n.dataType));
    return R(
      new $r(n, r),
      r,
      /* origin */
      "runtime",
      n.possibleSideEffects
    );
  }, e;
})();
function Ef(e) {
  return e?.[P]?.type === "ref";
}
function Um(e) {
  const t = {
    [P]: { type: "ref" },
    get $() {
      return e;
    },
    set $(n) {
      if (n && typeof n == "object")
        for (const r of Object.keys(n))
          e[r] = n[r];
      else
        e = n;
    }
  };
  if (e == null)
    throw new Error("Cannot create a ref from undefined or null");
  return typeof e == "object" ? new Proxy(t, {
    get(n, r) {
      return r in n ? n[r] : e[r];
    },
    set(n, r, s) {
      return r === P ? !1 : Reflect.set(r === "$" ? t : e, r, s);
    }
  }) : t;
}
class $r {
  [P];
  snippet;
  ptrType;
  constructor(t, n) {
    this[P] = !0, this.snippet = t, this.ptrType = n;
  }
  /**
   * Whether `snippet` refers to an existing value in memory. If not (e.g. `d.ref(42)`),
   * the ref has to be stored in a variable (`const life = d.ref(42)`) before it can be used.
   */
  get addressable() {
    return Ac(this.snippet.origin);
  }
  get [Ur]() {
    return R(this, this.ptrType, this.snippet.origin, this.snippet.possibleSideEffects);
  }
  toString() {
    return `d.ref(${gt(this.snippet)})`;
  }
  [_n]() {
    return { comptime: !1 };
  }
  [We]() {
    if (!this.addressable) {
      const t = gt(this.snippet);
      throw new oe(`d.ref(${t}) has to be stored in a variable before use, since '${t}' is not an existing value that can be referenced.
-----
- Try 'const ref = d.ref(${t});', and use 'ref' instead.
-----`);
    }
    return R(te`(&${this.snippet})`, this.ptrType, this.snippet.origin, this.snippet.possibleSideEffects);
  }
}
function Fc(e) {
  if (!jt(e.dataType))
    return e;
  const t = e.dataType.inner;
  if (e.value instanceof $r) {
    const n = e.value.snippet;
    return R(te`${n}`, t, n.origin, e.possibleSideEffects);
  }
  return R(te`(*${e})`, t, e.origin, e.possibleSideEffects);
}
const ur = ["x", "y", "z", "w"], lr = ["r", "g", "b", "a"];
class Yt extends Array {
  static {
    for (let t = 0; t < 4; t++)
      for (let n = 0; n < 4; n++)
        for (let r = 0; r < 4; r++)
          for (let s = 0; s < 4; s++) {
            const i = `${ur[t]}${ur[n]}${ur[r]}${ur[s]}`, o = `${lr[t]}${lr[n]}${lr[r]}${lr[s]}`, a = (/* @__PURE__ */ new Set([t, n, r, s])).size === 4, u = {
              get() {
                return new this._Vec4(this[t], this[n], this[r], this[s]);
              },
              ...a ? {
                set(f) {
                  const [y, S, $, C] = f;
                  this[t] = y, this[n] = S, this[r] = $, this[s] = C;
                }
              } : {}
            };
            Object.defineProperty(Yt.prototype, i, u), Object.defineProperty(Yt.prototype, o, u);
          }
    for (let t = 0; t < 4; t++)
      for (let n = 0; n < 4; n++)
        for (let r = 0; r < 4; r++) {
          const s = `${ur[t]}${ur[n]}${ur[r]}`, i = `${lr[t]}${lr[n]}${lr[r]}`, o = (/* @__PURE__ */ new Set([t, n, r])).size === 3, a = {
            get() {
              return new this._Vec3(this[t], this[n], this[r]);
            },
            ...o ? {
              set(u) {
                const [f, y, S] = u;
                this[t] = f, this[n] = y, this[r] = S;
              }
            } : {}
          };
          Object.defineProperty(Yt.prototype, s, a), Object.defineProperty(Yt.prototype, i, a);
        }
    for (let t = 0; t < 4; t++)
      for (let n = 0; n < 4; n++) {
        const r = `${ur[t]}${ur[n]}`, s = `${lr[t]}${lr[n]}`, i = (/* @__PURE__ */ new Set([t, n])).size === 2, o = {
          get() {
            return new this._Vec2(this[t], this[n]);
          },
          ...i ? {
            set(a) {
              const [u, f] = a;
              this[t] = u, this[n] = f;
            }
          } : {}
        };
        Object.defineProperty(Yt.prototype, r, o), Object.defineProperty(Yt.prototype, s, o);
      }
  }
  castElement() {
    return this[P].elementSchema;
  }
  [We](t) {
    const n = Ec(this);
    return this.every((r) => !r) ? t.gen.typeInstantiation(n, []) : this.every((r) => this[0] === r) ? t.gen.typeInstantiation(n, [or(this[0])]) : t.gen.typeInstantiation(n, this.map((r) => or(r)));
  }
  toString() {
    return `${this.kind}(${this.join(", ")})`;
  }
}
class gi extends Yt {
  e0;
  e1;
  constructor(t, n) {
    super(2), this.e0 = this.castElement()(t), this.e1 = this.castElement()(n ?? t);
  }
  get 0() {
    return this.e0;
  }
  get 1() {
    return this.e1;
  }
  set 0(t) {
    this.e0 = this.castElement()(t);
  }
  set 1(t) {
    this.e1 = this.castElement()(t);
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  set x(t) {
    this[0] = this.castElement()(t);
  }
  set y(t) {
    this[1] = this.castElement()(t);
  }
  get r() {
    return this[0];
  }
  get g() {
    return this[1];
  }
  set r(t) {
    this[0] = this.castElement()(t);
  }
  set g(t) {
    this[1] = this.castElement()(t);
  }
}
class _i extends Yt {
  e0;
  e1;
  e2;
  constructor(t, n, r) {
    super(3), this.e0 = this.castElement()(t), this.e1 = this.castElement()(n ?? t), this.e2 = this.castElement()(r ?? t);
  }
  get 0() {
    return this.e0;
  }
  get 1() {
    return this.e1;
  }
  get 2() {
    return this.e2;
  }
  set 0(t) {
    this.e0 = this.castElement()(t);
  }
  set 1(t) {
    this.e1 = this.castElement()(t);
  }
  set 2(t) {
    this.e2 = this.castElement()(t);
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  get z() {
    return this[2];
  }
  set x(t) {
    this[0] = this.castElement()(t);
  }
  set y(t) {
    this[1] = this.castElement()(t);
  }
  set z(t) {
    this[2] = this.castElement()(t);
  }
  get r() {
    return this[0];
  }
  get g() {
    return this[1];
  }
  get b() {
    return this[2];
  }
  set r(t) {
    this[0] = this.castElement()(t);
  }
  set g(t) {
    this[1] = this.castElement()(t);
  }
  set b(t) {
    this[2] = this.castElement()(t);
  }
}
class wi extends Yt {
  e0;
  e1;
  e2;
  e3;
  constructor(t, n, r, s) {
    super(4), this.e0 = this.castElement()(t), this.e1 = this.castElement()(n ?? t), this.e2 = this.castElement()(r ?? t), this.e3 = this.castElement()(s ?? t);
  }
  get 0() {
    return this.e0;
  }
  get 1() {
    return this.e1;
  }
  get 2() {
    return this.e2;
  }
  get 3() {
    return this.e3;
  }
  set 0(t) {
    this.e0 = this.castElement()(t);
  }
  set 1(t) {
    this.e1 = this.castElement()(t);
  }
  set 2(t) {
    this.e2 = this.castElement()(t);
  }
  set 3(t) {
    this.e3 = this.castElement()(t);
  }
  get x() {
    return this[0];
  }
  get y() {
    return this[1];
  }
  get z() {
    return this[2];
  }
  get w() {
    return this[3];
  }
  set x(t) {
    this[0] = t;
  }
  set y(t) {
    this[1] = t;
  }
  set z(t) {
    this[2] = t;
  }
  set w(t) {
    this[3] = t;
  }
  get r() {
    return this[0];
  }
  get g() {
    return this[1];
  }
  get b() {
    return this[2];
  }
  get a() {
    return this[3];
  }
  set r(t) {
    this[0] = t;
  }
  set g(t) {
    this[1] = t;
  }
  set b(t) {
    this[2] = t;
  }
  set a(t) {
    this[3] = t;
  }
}
class bi extends gi {
  get [P]() {
    return {
      elementSchema: A
    };
  }
  get kind() {
    return "vec2f";
  }
  get _Vec2() {
    return bi;
  }
  get _Vec3() {
    return Ei;
  }
  get _Vec4() {
    return Ii;
  }
}
class xi extends gi {
  get [P]() {
    return {
      elementSchema: zt
    };
  }
  get kind() {
    return "vec2h";
  }
  get _Vec2() {
    return xi;
  }
  get _Vec3() {
    return $i;
  }
  get _Vec4() {
    return Ui;
  }
}
class vi extends gi {
  get [P]() {
    return {
      elementSchema: Ce
    };
  }
  get kind() {
    return "vec2i";
  }
  get _Vec2() {
    return vi;
  }
  get _Vec3() {
    return Pi;
  }
  get _Vec4() {
    return ki;
  }
}
class Ti extends gi {
  get [P]() {
    return {
      elementSchema: H
    };
  }
  get kind() {
    return "vec2u";
  }
  get _Vec2() {
    return Ti;
  }
  get _Vec3() {
    return Mi;
  }
  get _Vec4() {
    return Oi;
  }
}
class Si extends gi {
  get [P]() {
    return {
      elementSchema: ke
    };
  }
  get kind() {
    return "vec2<bool>";
  }
  get _Vec2() {
    return Si;
  }
  get _Vec3() {
    return Ai;
  }
  get _Vec4() {
    return zi;
  }
}
class Ei extends _i {
  get [P]() {
    return {
      elementSchema: A
    };
  }
  get kind() {
    return "vec3f";
  }
  get _Vec2() {
    return bi;
  }
  get _Vec3() {
    return Ei;
  }
  get _Vec4() {
    return Ii;
  }
}
class $i extends _i {
  get [P]() {
    return {
      elementSchema: zt
    };
  }
  get kind() {
    return "vec3h";
  }
  get _Vec2() {
    return xi;
  }
  get _Vec3() {
    return $i;
  }
  get _Vec4() {
    return Ui;
  }
}
class Pi extends _i {
  get [P]() {
    return {
      elementSchema: Ce
    };
  }
  get kind() {
    return "vec3i";
  }
  get _Vec2() {
    return vi;
  }
  get _Vec3() {
    return Pi;
  }
  get _Vec4() {
    return ki;
  }
}
class Mi extends _i {
  get [P]() {
    return {
      elementSchema: H
    };
  }
  get kind() {
    return "vec3u";
  }
  get _Vec2() {
    return Ti;
  }
  get _Vec3() {
    return Mi;
  }
  get _Vec4() {
    return Oi;
  }
}
class Ai extends _i {
  get [P]() {
    return {
      elementSchema: ke
    };
  }
  get kind() {
    return "vec3<bool>";
  }
  get _Vec2() {
    return Si;
  }
  get _Vec3() {
    return Ai;
  }
  get _Vec4() {
    return zi;
  }
}
class Ii extends wi {
  get [P]() {
    return {
      elementSchema: A
    };
  }
  get kind() {
    return "vec4f";
  }
  get _Vec2() {
    return bi;
  }
  get _Vec3() {
    return Ei;
  }
  get _Vec4() {
    return Ii;
  }
}
class Ui extends wi {
  get [P]() {
    return {
      elementSchema: zt
    };
  }
  get kind() {
    return "vec4h";
  }
  get _Vec2() {
    return xi;
  }
  get _Vec3() {
    return $i;
  }
  get _Vec4() {
    return Ui;
  }
}
class ki extends wi {
  get [P]() {
    return {
      elementSchema: Ce
    };
  }
  get kind() {
    return "vec4i";
  }
  get _Vec2() {
    return vi;
  }
  get _Vec3() {
    return Pi;
  }
  get _Vec4() {
    return ki;
  }
}
class Oi extends wi {
  get [P]() {
    return {
      elementSchema: H
    };
  }
  get kind() {
    return "vec4u";
  }
  get _Vec2() {
    return Ti;
  }
  get _Vec3() {
    return Mi;
  }
  get _Vec4() {
    return Oi;
  }
}
class zi extends wi {
  get [P]() {
    return {
      elementSchema: ke
    };
  }
  get kind() {
    return "vec4<bool>";
  }
  get _Vec2() {
    return Si;
  }
  get _Vec3() {
    return Ai;
  }
  get _Vec4() {
    return zi;
  }
}
const Re = hn(bi, A), en = hn(xi, zt), lt = hn(vi, Ce), Xe = hn(Ti, H), En = hn(Si, ke), dt = hn(Ei, A), Dn = hn($i, zt), Tt = hn(Pi, Ce), Be = hn(Mi, H), $n = hn(Ai, ke), Me = hn(Ii, A), tn = hn(Ui, zt), ft = hn(ki, Ce), He = hn(Oi, H), Pn = hn(zi, ke), km = {
  vec2f: Re,
  vec2h: en,
  vec2i: lt,
  vec2u: Xe,
  "vec2<bool>": En,
  vec3f: dt,
  vec3h: Dn,
  vec3i: Tt,
  vec3u: Be,
  "vec3<bool>": $n,
  vec4f: Me,
  vec4h: tn,
  vec4i: ft,
  vec4u: He,
  "vec4<bool>": Pn
};
function hn(e, t) {
  const { kind: n, length: r } = new e(), s = r, o = is({
    name: n,
    schema: () => a,
    argTypes: (...u) => u.map((f) => Ke(f) ? f : t),
    normalImpl: (...u) => {
      const f = Array.from({ length: u.length });
      let y = 0;
      for (const S of u)
        if (typeof S == "number" || typeof S == "boolean")
          f[y++] = S;
        else
          for (let $ = 0; $ < S.length; ++$)
            f[y++] = S[$];
      if (f.length <= 1 || f.length === s)
        return new e(...f);
      throw new Error(`'${n}' constructor called with invalid number of arguments.`);
    },
    codegenImpl: (u, f) => u.gen.typeInstantiation(a, f)
  }), a = Object.assign(o, {
    [P]: {},
    type: n,
    primitive: t,
    componentCount: s,
    [Ls]: void 0
  });
  return e.prototype.schema = a, a;
}
function $t(e) {
  const t = ((...n) => e(...n));
  return Object.setPrototypeOf(t, $f), t[Dt] = e, Object.defineProperty(t, P, {
    value: { isComptime: !0, func: e }
  }), t;
}
const $f = {
  toString() {
    return "comptime";
  },
  $name(e) {
    return _e(this[P].func, e), this;
  },
  [_t](e, t) {
    const n = t.map((r) => Je(r));
    if (!n.every((r) => r !== void 0))
      throw new oe(`Called comptime function with runtime-known values: ${t.filter((r, s) => n[s] === void 0).map((r) => `'${gt(r)}'`).join(", ")}`);
    e.pushMode(new Ys());
    try {
      return Un(this[P].func.apply(void 0, n.map((r) => r.value)));
    } finally {
      e.popMode();
    }
  }
};
Object.setPrototypeOf($f, Function.prototype);
class Pf {
  type;
  static {
    Pf.prototype[P] = {};
  }
  constructor(t) {
    this.type = t;
  }
  [_t](t, [n]) {
    return La(t, _r[this.type], n);
  }
  [vc](t) {
    return Qr(_r[this.type], t);
  }
}
const _r = {
  uint8: H,
  uint8x2: Xe,
  uint8x4: He,
  sint8: Ce,
  sint8x2: lt,
  sint8x4: ft,
  unorm8: A,
  unorm8x2: Re,
  unorm8x4: Me,
  snorm8: A,
  snorm8x2: Re,
  snorm8x4: Me,
  uint16: H,
  uint16x2: Xe,
  uint16x4: He,
  sint16: Ce,
  sint16x2: lt,
  sint16x4: ft,
  unorm16: A,
  unorm16x2: Re,
  unorm16x4: Me,
  snorm16: A,
  snorm16x2: Re,
  snorm16x4: Me,
  float16: A,
  float16x2: Re,
  float16x4: Me,
  float32: A,
  float32x2: Re,
  float32x3: dt,
  float32x4: Me,
  uint32: H,
  uint32x2: Xe,
  uint32x3: Be,
  uint32x4: He,
  sint32: Ce,
  sint32x2: lt,
  sint32x3: Tt,
  sint32x4: ft,
  "unorm10-10-10-2": Me,
  "unorm8x4-bgra": Me
}, Mf = new Set(Object.keys(_r));
function Om(e) {
  return Mf.has(e?.type) && $e(e);
}
const zm = {
  f32: 4,
  f16: 2,
  i32: 4,
  u32: 4,
  bool: 4,
  u16: 2,
  vec2f: 8,
  vec2h: 4,
  vec2i: 8,
  vec2u: 8,
  "vec2<bool>": 8,
  vec3f: 16,
  vec3h: 8,
  vec3i: 16,
  vec3u: 16,
  "vec3<bool>": 16,
  vec4f: 16,
  vec4h: 8,
  vec4i: 16,
  vec4u: 16,
  "vec4<bool>": 16,
  mat2x2f: 8,
  mat3x3f: 16,
  mat4x4f: 16,
  atomic: 4
};
function Dm(e) {
  const t = e?.type, n = zm[t];
  if (n !== void 0)
    return n;
  if (wt(e))
    return Object.values(e.propTypes).map(rr).reduce((r, s) => r > s ? r : s);
  if (Et(e))
    return rr(e.elementType);
  if (qn(e) || gr(e))
    return gs(e);
  if (zn(e) || ir(e))
    return Ga(e) ?? rr(e.inner);
  if (Mf.has(t))
    return 1;
  throw new Error(`Cannot determine alignment of data: ${hr(e)}`);
}
function Gm(e) {
  if (qn(e) || wt(e)) {
    const t = Object.values(e.propTypes)[0];
    return t ? gs(t) : 1;
  }
  return gr(e) ? gs(e.elementType) : ir(e) ? Ga(e) ?? gs(e.inner) : Ga(e) ?? 1;
}
const Nu = /* @__PURE__ */ new WeakMap(), Lu = /* @__PURE__ */ new WeakMap();
function rr(e) {
  let t = Nu.get(e);
  return t === void 0 && (t = Dm(e), Nu.set(e, t)), t;
}
function gs(e) {
  let t = Lu.get(e);
  return t === void 0 && (t = Gm(e), Lu.set(e, t)), t;
}
$t((e) => rr(e));
const Ps = (e, t) => {
  const n = t - 1, r = ~n;
  return (e & n) === 0 ? e : (e & r) + t;
}, Cm = {
  bool: 4,
  f32: 4,
  f16: 2,
  i32: 4,
  u32: 4,
  u16: 2,
  vec2f: 8,
  vec2h: 4,
  vec2i: 8,
  vec2u: 8,
  "vec2<bool>": 8,
  vec3f: 12,
  vec3h: 6,
  vec3i: 12,
  vec3u: 12,
  "vec3<bool>": 12,
  vec4f: 16,
  vec4h: 8,
  vec4i: 16,
  vec4u: 16,
  "vec4<bool>": 16,
  mat2x2f: 16,
  mat3x3f: 48,
  mat4x4f: 64,
  uint8: 1,
  uint8x2: 2,
  uint8x4: 4,
  sint8: 1,
  sint8x2: 2,
  sint8x4: 4,
  unorm8: 1,
  unorm8x2: 2,
  unorm8x4: 4,
  snorm8: 1,
  snorm8x2: 2,
  snorm8x4: 4,
  uint16: 2,
  uint16x2: 4,
  uint16x4: 8,
  sint16: 2,
  sint16x2: 4,
  sint16x4: 8,
  unorm16: 2,
  unorm16x2: 4,
  unorm16x4: 8,
  snorm16: 2,
  snorm16x2: 4,
  snorm16x4: 8,
  float16: 2,
  float16x2: 4,
  float16x4: 8,
  float32: 4,
  float32x2: 8,
  float32x3: 12,
  float32x4: 16,
  uint32: 4,
  uint32x2: 8,
  uint32x3: 12,
  uint32x4: 16,
  sint32: 4,
  sint32x2: 8,
  sint32x3: 12,
  sint32x4: 16,
  "unorm10-10-10-2": 4,
  "unorm8x4-bgra": 4,
  atomic: 4
};
function Bm(e) {
  let t = 0, n = 0, r = !0, s = !1;
  for (const o of Object.values(e.propTypes)) {
    if (Number.isNaN(t))
      throw new Error("Only the last property of a struct can be unbounded");
    const a = t;
    t = Ps(t, rr(o));
    const u = a !== t, f = kr(o);
    if (t += f.size, Number.isNaN(t) && o.type !== "array")
      throw new Error("Cannot nest unbounded struct within another struct");
    s || (!u && f.isContiguous ? n += f.size : (s = !0, r = !1, u || (n += f.longestContiguousPrefix)));
  }
  const i = Ps(t, rr(e));
  return {
    isContiguous: t === i && r,
    size: i,
    longestContiguousPrefix: n
  };
}
function Nm(e) {
  let t = 0, n = 0, r = !0, s = !1;
  for (const i of Object.values(e.propTypes)) {
    const o = gs(i), a = t;
    t = Ps(t, o);
    const u = a !== t;
    u && (r = !1);
    const f = kr(i);
    t += f.size, !s && (!u && f.isContiguous ? n += f.size : (s = !0, r = !1, u || (n += f.longestContiguousPrefix)));
  }
  return {
    isContiguous: r,
    size: t,
    longestContiguousPrefix: n
  };
}
function Lm(e) {
  const t = e.elementType, n = kr(t), r = n.size, s = os(e), o = !(s > r) && n.isContiguous, a = e.elementCount === 0 ? Number.NaN : e.elementCount * s;
  let u;
  return o ? u = a : u = n.longestContiguousPrefix, { size: a, isContiguous: o, longestContiguousPrefix: u };
}
function Rm(e) {
  const t = e.elementType, n = kr(t), r = n.size, s = os(e), o = !(s > r) && n.isContiguous, a = e.elementCount * s;
  let u;
  return o ? u = a : u = n.longestContiguousPrefix, { size: a, isContiguous: o, longestContiguousPrefix: u };
}
function kr(e) {
  let t = Ru.get(e);
  return t === void 0 && (t = Fm(e), Ru.set(e, t)), t;
}
function Fm(e) {
  const t = Cm[e.type];
  if (t !== void 0)
    return {
      isContiguous: e.type !== "mat3x3f",
      size: t,
      longestContiguousPrefix: e.type === "mat3x3f" ? 12 : t
    };
  if (wt(e))
    return Bm(e);
  if (qn(e))
    return Nm(e);
  if (Et(e))
    return Lm(e);
  if (gr(e))
    return Rm(e);
  if (zn(e) || ir(e)) {
    const n = Kh(e), r = kr(Mn(e));
    return n ? {
      isContiguous: n === r.size && r.isContiguous,
      size: n,
      longestContiguousPrefix: r.longestContiguousPrefix
    } : kr(e.inner);
  }
  throw new Error(`Cannot determine memory layout of data: ${e}`);
}
const Ru = /* @__PURE__ */ new WeakMap();
function os(e) {
  return Ps(kr(e.elementType).size, rr(e));
}
function Af(e, t) {
  return kr(e)[t];
}
function Qe(e) {
  return Af(e, "size");
}
$t((e) => Qe(e));
function Fu(e, t) {
  return [
    t,
    ...e.filter((n) => n.type !== t.type)
  ];
}
function Yc(e, t) {
  return zn(e) ? new Yu(e.inner, Fu(e.attribs, t)) : ir(e) ? new Vu(e.inner, Fu(e.attribs, t)) : Qo(e) ? new Vu(e, [t]) : new Yu(e, [t]);
}
function Ya(e, t) {
  return Yc(t, {
    [P]: !0,
    type: "@location",
    params: [e]
    // oxlint-disable-next-line typescript/no-explicit-any -- tired of lying to types
  });
}
function Ym(e, t) {
  return Yc(t, {
    [P]: !0,
    type: "@interpolate",
    params: [e]
    // oxlint-disable-next-line typescript/no-explicit-any -- tired of lying to types
  });
}
function wr(e) {
  return (zn(e) || ir(e)) && e.attribs.find(Bh) !== void 0;
}
function si(e) {
  return !zn(e) && !ir(e) ? "" : e.attribs.map((t) => t.params.length === 0 ? `${t.type} ` : `${t.type}(${t.params.join(", ")}) `).join("");
}
class If {
  [P] = {};
  inner;
  attribs;
  // ---
  constructor(t, n) {
    this.inner = t, this.attribs = n;
    const r = n.find(rf)?.params[0], s = n.find(sf)?.params[0];
    if (r !== void 0) {
      if (r <= 0)
        throw new Error(`Custom data alignment must be a positive number, got: ${r}.`);
      if (Math.log2(r) % 1 !== 0)
        throw new Error(`Alignment has to be a power of 2, got: ${r}.`);
      if (rs(this.inner) && r % rr(this.inner) !== 0)
        throw new Error(`Custom alignment has to be a multiple of the standard data alignment. Got: ${r}, expected multiple of: ${rr(this.inner)}.`);
    }
    if (s !== void 0) {
      if (s < Qe(this.inner))
        throw new Error(`Custom data size cannot be smaller then the standard data size. Got: ${s}, expected at least: ${Qe(this.inner)}.`);
      if (s <= 0)
        throw new Error(`Custom data size must be a positive number. Got: ${s}.`);
    }
  }
}
class Yu extends If {
  [P] = {};
  type = "decorated";
}
class Vu extends If {
  [P] = {};
  type = "loose-decorated";
}
const Va = /* @__PURE__ */ new Set([
  // keywords
  "alias",
  "break",
  "case",
  "const",
  "const_assert",
  "continue",
  "continuing",
  "default",
  "diagnostic",
  "discard",
  "else",
  "enable",
  "false",
  "fn",
  "for",
  "if",
  "let",
  "loop",
  "override",
  "requires",
  "return",
  "struct",
  "switch",
  "true",
  "var",
  "while",
  // reserved words
  "NULL",
  "Self",
  "abstract",
  "active",
  "alignas",
  "alignof",
  "as",
  "asm",
  "asm_fragment",
  "async",
  "attribute",
  "auto",
  "await",
  "become",
  "cast",
  "catch",
  "class",
  "co_await",
  "co_return",
  "co_yield",
  "coherent",
  "column_major",
  "common",
  "compile",
  "compile_fragment",
  "concept",
  "const_cast",
  "consteval",
  "constexpr",
  "constinit",
  "crate",
  "debugger",
  "decltype",
  "delete",
  "demote",
  "demote_to_helper",
  "do",
  "dynamic_cast",
  "enum",
  "explicit",
  "export",
  "extends",
  "extern",
  "external",
  "fallthrough",
  "filter",
  "final",
  "finally",
  "friend",
  "from",
  "fxgroup",
  "get",
  "goto",
  "groupshared",
  "highp",
  "impl",
  "implements",
  "import",
  "inline",
  "instanceof",
  "interface",
  "layout",
  "lowp",
  "macro",
  "macro_rules",
  "match",
  "mediump",
  "meta",
  "mod",
  "module",
  "move",
  "mut",
  "mutable",
  "namespace",
  "new",
  "nil",
  "noexcept",
  "noinline",
  "nointerpolation",
  "non_coherent",
  "noncoherent",
  "noperspective",
  "null",
  "nullptr",
  "of",
  "operator",
  "package",
  "packoffset",
  "partition",
  "pass",
  "patch",
  "pixelfragment",
  "precise",
  "precision",
  "premerge",
  "priv",
  "protected",
  "pub",
  "public",
  "readonly",
  "ref",
  "regardless",
  "register",
  "reinterpret_cast",
  "require",
  "resource",
  "restrict",
  "self",
  "set",
  "shared",
  "sizeof",
  "smooth",
  "snorm",
  "static",
  "static_assert",
  "static_cast",
  "std",
  "subroutine",
  "super",
  "target",
  "template",
  "this",
  "thread_local",
  "throw",
  "trait",
  "try",
  "type",
  "typedef",
  "typeid",
  "typename",
  "typeof",
  "union",
  "unless",
  "unorm",
  "unsafe",
  "unsized",
  "use",
  "using",
  "varying",
  "virtual",
  "volatile",
  "wgsl",
  "where",
  "with",
  "writeonly",
  "yield",
  // Keywords that should be reserved
  "sampler",
  "uniform",
  "storage"
]), Vm = /* @__PURE__ */ new Set([
  // address spaces
  "function",
  "private",
  "workgroup",
  "uniform",
  "storage",
  "immediate",
  // access modes
  "read",
  "write",
  "read_write",
  // texel formats
  "rgba8unorm",
  "rgba8snorm",
  "rgba8uint",
  "rgba8sint",
  "rgba16unorm",
  "rgba16snorm",
  "rgba16uint",
  "rgba16sint",
  "rgba16float",
  "rg8unorm",
  "rg8snorm",
  "rg8uint",
  "rg8sint",
  "rg16unorm",
  "rg16snorm",
  "rg16uint",
  "rg16sint",
  "rg16float",
  "r8unorm",
  "r8snorm",
  "r8uint",
  "r8sint",
  "r16unorm",
  "r16snorm",
  "r16uint",
  "r16sint",
  "r16float",
  "r32uint",
  "r32sint",
  "r32float",
  "rg32uint",
  "rg32sint",
  "rg32float",
  "rgba32uint",
  "rgba32sint",
  "rgba32float",
  "bgra8unorm",
  "rgb10a2unorm",
  "rgb10a2uint",
  "rg11b10ufloat"
]), Wm = /* @__PURE__ */ new Set([
  // constructors
  "array",
  "bool",
  "f16",
  "f32",
  "i32",
  "u32",
  "mat2x2",
  "mat2x3",
  "mat2x4",
  "mat3x2",
  "mat3x3",
  "mat3x4",
  "mat4x2",
  "mat4x3",
  "mat4x4",
  "vec2",
  "vec3",
  "vec4",
  // predeclared type aliases
  "vec2f",
  "vec3f",
  "vec4f",
  "vec2i",
  "vec3i",
  "vec4i",
  "vec2u",
  "vec3u",
  "vec4u",
  "vec2h",
  "vec3h",
  "vec4h",
  "mat2x2f",
  "mat2x3f",
  "mat2x4f",
  "mat3x2f",
  "mat3x3f",
  "mat3x4f",
  "mat4x2f",
  "mat4x3f",
  "mat4x4f",
  "mat2x2h",
  "mat2x3h",
  "mat2x4h",
  "mat3x2h",
  "mat3x3h",
  "mat3x4h",
  "mat4x2h",
  "mat4x3h",
  "mat4x4h",
  // other predeclared types and type-generators
  "atomic",
  "ptr",
  "sampler_comparison",
  "texture_1d",
  "texture_2d",
  "texture_2d_array",
  "texture_3d",
  "texture_cube",
  "texture_cube_array",
  "texture_multisampled_2d",
  "texture_depth_2d",
  "texture_depth_2d_array",
  "texture_depth_cube",
  "texture_depth_cube_array",
  "texture_depth_multisampled_2d",
  "texture_external",
  "texture_storage_1d",
  "texture_storage_2d",
  "texture_storage_2d_array",
  "texture_storage_3d",
  // bitcast
  "bitcast",
  // logical
  "all",
  "any",
  "select",
  // array
  "arrayLength",
  // numeric
  "abs",
  "acos",
  "acosh",
  "asin",
  "asinh",
  "atan",
  "atanh",
  "atan2",
  "ceil",
  "clamp",
  "cos",
  "cosh",
  "countLeadingZeros",
  "countOneBits",
  "countTrailingZeros",
  "cross",
  "degrees",
  "determinant",
  "distance",
  "dot",
  "dot4U8Packed",
  "dot4I8Packed",
  "exp",
  "exp2",
  "extractBits",
  "faceForward",
  "firstLeadingBit",
  "firstTrailingBit",
  "floor",
  "fma",
  "fract",
  "frexp",
  "insertBits",
  "inverseSqrt",
  "ldexp",
  "length",
  "log",
  "log2",
  "max",
  "min",
  "mix",
  "modf",
  "normalize",
  "pow",
  "quantizeToF16",
  "radians",
  "reflect",
  "refract",
  "reverseBits",
  "round",
  "saturate",
  "sign",
  "sin",
  "sinh",
  "smoothstep",
  "sqrt",
  "step",
  "tan",
  "tanh",
  "transpose",
  "trunc",
  // derivative
  "dpdx",
  "dpdxCoarse",
  "dpdxFine",
  "dpdy",
  "dpdyCoarse",
  "dpdyFine",
  "fwidth",
  "fwidthCoarse",
  "fwidthFine",
  // texture
  "textureDimensions",
  "textureGather",
  "textureGatherCompare",
  "textureLoad",
  "textureNumLayers",
  "textureNumLevels",
  "textureNumSamples",
  "textureSample",
  "textureSampleBias",
  "textureSampleCompare",
  "textureSampleCompareLevel",
  "textureSampleGrad",
  "textureSampleLevel",
  "textureSampleBaseClampToEdge",
  "textureStore",
  // atomic
  "atomicLoad",
  "atomicStore",
  "atomicAdd",
  "atomicSub",
  "atomicMax",
  "atomicMin",
  "atomicAnd",
  "atomicOr",
  "atomicXor",
  "atomicExchange",
  "atomicCompareExchangeWeak",
  // data packing
  "pack4x8snorm",
  "pack4x8unorm",
  "pack4xI8",
  "pack4xU8",
  "pack4xI8Clamp",
  "pack4xU8Clamp",
  "pack2x16snorm",
  "pack2x16unorm",
  "pack2x16float",
  // data unpacking
  "unpack4x8snorm",
  "unpack4x8unorm",
  "unpack4xI8",
  "unpack4xU8",
  "unpack2x16snorm",
  "unpack2x16unorm",
  "unpack2x16float",
  // synchronization
  "storageBarrier",
  "textureBarrier",
  "workgroupBarrier",
  "workgroupUniformLoad",
  // subgroup
  "subgroupAdd",
  "subgroupExclusiveAdd",
  "subgroupInclusiveAdd",
  "subgroupAll",
  "subgroupAnd",
  "subgroupAny",
  "subgroupBallot",
  "subgroupBroadcast",
  "subgroupBroadcastFirst",
  "subgroupElect",
  "subgroupMax",
  "subgroupMin",
  "subgroupMul",
  "subgroupExclusiveMul",
  "subgroupInclusiveMul",
  "subgroupOr",
  "subgroupShuffle",
  "subgroupShuffleDown",
  "subgroupShuffleUp",
  "subgroupShuffleXor",
  "subgroupXor",
  // quad operations
  "quadBroadcast",
  "quadSwapDiagonal",
  "quadSwapX",
  "quadSwapY"
]);
// @__NO_SIDE_EFFECTS__
function jm(e) {
  if (e) {
    const t = e.replaceAll(/\s/g, "_").replaceAll(/[^\w]/g, "");
    return (/* @__PURE__ */ ra(t)).success ? t : "item";
  }
  return "item";
}
// @__NO_SIDE_EFFECTS__
function ra(e) {
  return e === "_" || e === "" ? {
    success: !1,
    error: "Identifiers cannot be equal to '' or '_'"
  } : /\s/.test(e) ? {
    success: !1,
    error: "Identifiers cannot contain whitespace."
  } : e.startsWith("__") ? {
    success: !1,
    error: "Identifiers cannot start with double underscores."
  } : /^(([_\p{XID_Start}][\p{XID_Continue}]+)|([\p{XID_Start}]))$/u.test(e) ? {
    success: !0
  } : {
    success: !1,
    error: "Not compliant with WGSL guidelines."
  };
}
// @__NO_SIDE_EFFECTS__
function Uf(e) {
  const t = /* @__PURE__ */ ra(e);
  return t.success ? Va.has(e) ? {
    success: !1,
    error: "Identifiers cannot start with reserved keywords."
  } : {
    success: !0
  } : t;
}
// @__NO_SIDE_EFFECTS__
function vr(e) {
  if (Object.keys(e).length === 0)
    throw new Error("Cannot create struct schema with no properties.");
  return Vc(e, !1);
}
function Vc(e, t) {
  Object.keys(e).forEach((r) => {
    const s = /* @__PURE__ */ Uf(r);
    if (!s.success)
      throw new Error(`Invalid property key '${r}'${s.error ? `: ${s.error}` : ""}`);
  });
  const n = (r) => Object.fromEntries(Object.entries(e).map(([s, i]) => [
    s,
    Qr(i, r?.[s])
  ]));
  return Object.setPrototypeOf(n, kf), n.propTypes = e, Object.defineProperty(n, P, {
    value: {
      isAbstruct: t
    }
  }), n;
}
const kf = {
  type: "struct",
  $name(e) {
    return _e(this, e), this;
  },
  toString() {
    return `struct:${W(this) ?? "<unnamed>"}`;
  },
  get [ms]() {
    return { argTypes: [this], returnType: this };
  },
  [_t](e, t) {
    if (t.length > 1)
      throw new oe("Struct schemas should always be called with at most 1 argument");
    if (!t[0])
      return e.gen.typeInstantiation(this, []);
    const n = Ot(e, t[0], this);
    return R(
      e.resolveSnippet(n).value,
      this,
      // A new struct, so not a reference.
      /* origin */
      Pc(n.origin),
      n.possibleSideEffects
    );
  }
};
Object.setPrototypeOf(kf, Function.prototype);
function Wc(e, t = {}, n = !1) {
  let r = 0;
  const s = /* @__PURE__ */ new Set([
    ...Object.values(t),
    ...Object.values(e ?? {}).map(nr).filter((a) => a !== void 0)
  ]), i = Object.entries(e ?? {}).map(([a, u]) => {
    const f = n ? Xm(u) : u;
    return [a, f];
  }).map(([a, u]) => {
    if (wr(u))
      return [a, u];
    if (nr(u) !== void 0)
      return [a, u];
    if (t[a] !== void 0)
      return [a, Ya(t[a], u)];
    for (; s.has(r); )
      r++;
    return [a, Ya(r++, u)];
  }), o = /* @__PURE__ */ new Map();
  return i.forEach(([a, u]) => {
    const f = nr(u);
    if (f !== void 0) {
      if (o.has(f))
        throw new Error(`Location '${f}' is used by multiple keys: '${o.get(f)}', '${a}'.`);
      o.set(f, a);
    }
  }), Object.fromEntries(i);
}
function Of(e, t = {}) {
  const n = [], r = {};
  for (const [i, o] of Object.entries(e))
    wr(o) ? n.push({ schemaKey: i, type: o }) : r[i] = o;
  return { dataSchema: Object.keys(r).length > 0 ? Vc(
    Wc(r, t),
    /* isAbstruct */
    !1
  ) : void 0, positionalArgs: n };
}
function qm(e) {
  const t = Wc(e);
  return { dataSchema: void 0, positionalArgs: Object.entries(t).map(([r, s]) => ({ schemaKey: r, type: s })) };
}
function Di(e, t = {}, n = !1) {
  return Fs(e) ? ys(e) || wr(e) || nr(e) !== void 0 ? e : Ya(0, e) : Vc(
    Wc(e, t, n),
    /* isAbstruct */
    !1
  );
}
function zf(e) {
  if (wr(e) || zn(e) && e.attribs.some(Ch))
    return !1;
  const t = zn(e) ? e.inner : e;
  return Sc(t) || tf(t);
}
function Xm(e) {
  return zf(e) ? Ym("flat", e) : e;
}
function Df(e, t) {
  if (!(e === void 0 || Fs(e))) {
    for (const [n, r] of Object.entries(e))
      if (zf(r))
        throw new Error(`Integer value "${n}" in ${t} requires flat interpolation. Wrap its schema in d.interpolate('flat', ...) or d.interpolate('flat, either', ...).`);
  }
}
class Gn {
  // ---
  /**
   * js key -> data type
   */
  #t;
  /**
   * js key -> { prop: 'wgsl key', type: ... }
   * @example '$position' -> { prop: 'position', type: ... }
   */
  #e;
  #n;
  #r;
  #s;
  #i;
  #a;
  static {
    Gn.prototype[P] = {}, Gn.prototype.type = "auto-struct";
  }
  constructor(t, n, r, s = !1) {
    this.#t = t, this.#i = n, this.#e = {}, this.#r = r, this.#a = s, this.#n = /* @__PURE__ */ new Set();
  }
  /**
   * Used for accessing builtins, varying and attributes in code.
   */
  accessProp(t) {
    const n = this.#t[t] ?? this.#i;
    if (n)
      return this.provideProp(t, n);
  }
  /**
   * Used for providing new varyings.
   *
   * @privateRemarks
   * Internally used by `accessProp`.
   */
  provideProp(t, n) {
    let r = this.#e[t];
    if (!r) {
      const s = t.replaceAll("$", "");
      if (this.#n.has(s))
        throw new Error(`Property name '${s}' causes naming clashes. Choose a different name.`);
      const i = /* @__PURE__ */ Uf(s);
      if (!i.success)
        throw new Error(`Invalid property key '${t}'${i.error ? `: ${i.error}` : ""}`);
      this.#n.add(s), r = { prop: s, type: n }, this.#e[t] = r;
    }
    return r;
  }
  get completeStruct() {
    if (!this.#s) {
      this.#s = Di(Object.fromEntries(Object.values(this.#e).map((n) => [n.prop, n.type])), this.#r, this.#a);
      const t = W(this);
      t && _e(this.#s, t);
    }
    return this.#s;
  }
  [We](t) {
    return t.resolve(this.completeStruct);
  }
  toString() {
    return `auto-struct:${W(this) ?? "<unnamed>"}`;
  }
}
class Gf {
  [P] = {};
  type = "entry-input-router";
  structArg;
  /** Maps schemaKey → { WGSL arg name, type } */
  positionalArgsMap;
  constructor(t, n) {
    this.structArg = t, this.positionalArgsMap = new Map(n.map((r) => [r.schemaKey, r.arg]));
  }
  toString() {
    return "entry-input-router";
  }
  accessProp(t) {
    const n = this.positionalArgsMap.get(t);
    if (n)
      return n();
    const r = this.structArg?.();
    if (r && wt(r.dataType))
      return { target: r, prop: t };
  }
}
class zo {
  [P] = !0;
  base;
  components;
  dataType;
  /**
   * This origin only applies when swizzle is NOT assigned to.
   * When assigned to, {@link base}'s origin should be checked instead.
   */
  origin;
  constructor(t, n) {
    this.base = t, this.components = Hm(n), this.dataType = Zm(t, this.components.length), this.origin = this.components.length === 1 ? t.origin : t.origin === "constant" || t.origin === "constant-immutable-def" ? "constant" : "runtime";
  }
  toString() {
    return "swizzle";
  }
  [_n]() {
    const t = Je(this.base);
    return t ? {
      comptime: !0,
      value: t.value[this.components]
    } : { comptime: !1 };
  }
  [We](t) {
    const n = this[_n]();
    return n.comptime ? t.resolveSnippet(R(n.value, this.dataType, this.origin, this.base.possibleSideEffects)) : t.resolveSnippet(R(te`${this.base}.${this.components}`, this.dataType, this.origin, this.base.possibleSideEffects));
  }
}
function Hm(e) {
  if (typeof e == "string") {
    if (!Cf(e))
      throw new Error(`The swizzle '${e}' is invalid.`);
    return e;
  } else {
    const t = "xyzw"[e];
    if (!t)
      throw new Error(`Cannot index vector with '${e}'.`);
    return t;
  }
}
const Km = {
  f: {
    1: A,
    2: Re,
    3: dt,
    4: Me
  },
  h: {
    1: zt,
    2: en,
    3: Dn,
    4: tn
  },
  i: {
    1: Ce,
    2: lt,
    3: Tt,
    4: ft
  },
  u: {
    1: H,
    2: Xe,
    3: Be,
    4: He
  },
  b: {
    1: ke,
    2: En,
    3: $n,
    4: Pn
  }
};
function Zm(e, t) {
  const n = e.dataType;
  ot(Ke(n));
  const r = n.type.includes("bool") ? "b" : n.type[4];
  return Km[r][t];
}
function Cf(e) {
  return e.length >= 1 && e.length <= 4 && /^[xyzw]+$|^[rgba]+$/.test(e);
}
class br extends Error {
  constructor(t) {
    super(t), this.name = this.constructor.name;
  }
}
// @__NO_SIDE_EFFECTS__
function ne(e) {
  const t = ((...n) => {
    if (typeof e.normalImpl == "string")
      throw new br(e.normalImpl);
    return e.normalImpl(...n);
  });
  return e.name && _e(t, e.name), t.toString = () => e.name ?? "<unknown>", Object.defineProperty(t, ms, {
    get() {
      return typeof e.signature != "function" ? e.signature : void 0;
    }
  }), t[_t] = (n, r) => {
    const { argTypes: s, returnType: i } = typeof e.signature == "function" ? e.signature(...r.map((f) => jt(f.dataType) && f.dataType.implicit ? f.dataType.inner : f.dataType)) : e.signature, o = r.map((f, y) => {
      const S = s[y];
      if (!S)
        throw new Error("Function called with invalid arguments");
      return Ot(n, f, S, !e.ignoreImplicitCastWarning);
    });
    if (!e.noComptime && typeof e.normalImpl == "function") {
      const f = o.map((y) => Je(y));
      if (f.every((y) => y !== void 0)) {
        n.pushMode(new Ys());
        try {
          return R(
            e.normalImpl(...f.map((y) => y.value)),
            i,
            // Functions give up ownership of their return value
            /* origin */
            "constant",
            e.sideEffects
          );
        } catch (y) {
          if (!(y instanceof br))
            throw y;
        } finally {
          n.popMode("normal");
        }
      }
    }
    const a = e.sideEffects || r.some((f) => f.possibleSideEffects), u = mn(i);
    return R(
      e.codegenImpl(n, o, u),
      u,
      // Functions give up ownership of their return value
      /* origin */
      "runtime",
      a
    );
  }, t;
}
class _s {
}
function jc(e) {
  const t = is({
    name: e.type,
    schema: () => n,
    normalImpl: (...r) => {
      const s = [];
      for (const i of r)
        if (Sn(i))
          for (const o of i.columns)
            for (const a of o)
              s.push(a);
        else if (typeof i == "number")
          s.push(i);
        else
          for (let o = 0; o < i.length; ++o)
            s.push(i[o]);
      if (s.length !== 0 && s.length !== e.columns * e.rows)
        throw new Error(`'${e.type}' constructor called with invalid number of arguments.`);
      for (let i = s.length; i < e.columns * e.rows; ++i)
        s.push(0);
      return new e.MatImpl(...s);
    },
    argTypes: (...r) => r.map((s) => Ke(s) || Wn(s) ? s : A),
    codegenImpl: (r, s) => r.gen.typeInstantiation(n, s)
  }), n = Object.assign(t, {
    [P]: {},
    type: e.type,
    primitive: A,
    identity: a1[e.columns],
    translation: e.columns === 4 ? c1 : void 0,
    scaling: e.columns === 4 ? u1 : void 0,
    rotationX: e.columns === 4 ? l1 : void 0,
    rotationY: e.columns === 4 ? d1 : void 0,
    rotationZ: e.columns === 4 ? f1 : void 0
  });
  return e.MatImpl.prototype.schema = n, n;
}
const Wu = [0, 1, 2, 3];
class Jm extends _s {
  [P] = !0;
  columns;
  length = 4;
  constructor(...t) {
    super(), this.columns = [
      this.makeColumn(t[0], t[1]),
      this.makeColumn(t[2], t[3])
    ];
  }
  get 0() {
    return this.columns[0].x;
  }
  get 1() {
    return this.columns[0].y;
  }
  get 2() {
    return this.columns[1].x;
  }
  get 3() {
    return this.columns[1].y;
  }
  set 0(t) {
    this.columns[0].x = t;
  }
  set 1(t) {
    this.columns[0].y = t;
  }
  set 2(t) {
    this.columns[1].x = t;
  }
  set 3(t) {
    this.columns[1].y = t;
  }
  *[Symbol.iterator]() {
    yield this[0], yield this[1], yield this[2], yield this[3];
  }
  [We](t) {
    return t.gen.typeInstantiation(
      Nr,
      // oxlint-disable-next-line typescript-eslint(no-non-null-assertion)
      Wu.map((n) => or(this[n]))
    );
  }
  toString() {
    return `${this.kind}(${Wu.map((t) => this[t]).join(", ")})`;
  }
}
class Qm extends Jm {
  kind = "mat2x2f";
  makeColumn(t, n) {
    return Re(t, n);
  }
}
const ju = [0, 1, 2, 4, 5, 6, 8, 9, 10];
class e1 extends _s {
  [P] = !0;
  columns;
  length = 12;
  constructor(...t) {
    super(), this.columns = [
      this.makeColumn(t[0], t[1], t[2]),
      this.makeColumn(t[3], t[4], t[5]),
      this.makeColumn(t[6], t[7], t[8])
    ];
  }
  get 0() {
    return this.columns[0].x;
  }
  get 1() {
    return this.columns[0].y;
  }
  get 2() {
    return this.columns[0].z;
  }
  get 3() {
    return 0;
  }
  get 4() {
    return this.columns[1].x;
  }
  get 5() {
    return this.columns[1].y;
  }
  get 6() {
    return this.columns[1].z;
  }
  get 7() {
    return 0;
  }
  get 8() {
    return this.columns[2].x;
  }
  get 9() {
    return this.columns[2].y;
  }
  get 10() {
    return this.columns[2].z;
  }
  get 11() {
    return 0;
  }
  set 0(t) {
    this.columns[0].x = t;
  }
  set 1(t) {
    this.columns[0].y = t;
  }
  set 2(t) {
    this.columns[0].z = t;
  }
  set 3(t) {
  }
  set 4(t) {
    this.columns[1].x = t;
  }
  set 5(t) {
    this.columns[1].y = t;
  }
  set 6(t) {
    this.columns[1].z = t;
  }
  set 7(t) {
  }
  set 8(t) {
    this.columns[2].x = t;
  }
  set 9(t) {
    this.columns[2].y = t;
  }
  set 10(t) {
    this.columns[2].z = t;
  }
  set 11(t) {
  }
  *[Symbol.iterator]() {
    for (let t = 0; t < 12; t++)
      yield this[t];
  }
  [We](t) {
    return t.gen.typeInstantiation(
      Lr,
      // oxlint-disable-next-line typescript-eslint(no-non-null-assertion)
      ju.map((n) => or(this[n]))
    );
  }
  toString() {
    return `${this.kind}(${ju.map((t) => this[t]).join(", ")})`;
  }
}
class t1 extends e1 {
  kind = "mat3x3f";
  makeColumn(t, n, r) {
    return dt(t, n, r);
  }
}
const qu = Array.from({ length: 16 }, (e, t) => t);
class n1 extends _s {
  [P] = !0;
  columns;
  constructor(...t) {
    super(), this.columns = [
      this.makeColumn(t[0], t[1], t[2], t[3]),
      this.makeColumn(t[4], t[5], t[6], t[7]),
      this.makeColumn(t[8], t[9], t[10], t[11]),
      this.makeColumn(t[12], t[13], t[14], t[15])
    ];
  }
  length = 16;
  get 0() {
    return this.columns[0].x;
  }
  get 1() {
    return this.columns[0].y;
  }
  get 2() {
    return this.columns[0].z;
  }
  get 3() {
    return this.columns[0].w;
  }
  get 4() {
    return this.columns[1].x;
  }
  get 5() {
    return this.columns[1].y;
  }
  get 6() {
    return this.columns[1].z;
  }
  get 7() {
    return this.columns[1].w;
  }
  get 8() {
    return this.columns[2].x;
  }
  get 9() {
    return this.columns[2].y;
  }
  get 10() {
    return this.columns[2].z;
  }
  get 11() {
    return this.columns[2].w;
  }
  get 12() {
    return this.columns[3].x;
  }
  get 13() {
    return this.columns[3].y;
  }
  get 14() {
    return this.columns[3].z;
  }
  get 15() {
    return this.columns[3].w;
  }
  set 0(t) {
    this.columns[0].x = t;
  }
  set 1(t) {
    this.columns[0].y = t;
  }
  set 2(t) {
    this.columns[0].z = t;
  }
  set 3(t) {
    this.columns[0].w = t;
  }
  set 4(t) {
    this.columns[1].x = t;
  }
  set 5(t) {
    this.columns[1].y = t;
  }
  set 6(t) {
    this.columns[1].z = t;
  }
  set 7(t) {
    this.columns[1].w = t;
  }
  set 8(t) {
    this.columns[2].x = t;
  }
  set 9(t) {
    this.columns[2].y = t;
  }
  set 10(t) {
    this.columns[2].z = t;
  }
  set 11(t) {
    this.columns[2].w = t;
  }
  set 12(t) {
    this.columns[3].x = t;
  }
  set 13(t) {
    this.columns[3].y = t;
  }
  set 14(t) {
    this.columns[3].z = t;
  }
  set 15(t) {
    this.columns[3].w = t;
  }
  *[Symbol.iterator]() {
    for (let t = 0; t < 16; t++)
      yield this[t];
  }
  [We](t) {
    return t.gen.typeInstantiation(
      Bt,
      // oxlint-disable-next-line typescript-eslint(no-non-null-assertion)
      qu.map((n) => or(this[n]))
    );
  }
  toString() {
    return `${this.kind}(${qu.map((t) => this[t]).join(", ")})`;
  }
}
class r1 extends n1 {
  kind = "mat4x4f";
  makeColumn(t, n, r, s) {
    return Me(t, n, r, s);
  }
}
const s1 = $t(() => Nr(1, 0, 0, 1)).$name("identity2"), i1 = $t(() => Lr(1, 0, 0, 0, 1, 0, 0, 0, 1)).$name("identity3"), o1 = $t(() => Bt(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)).$name("identity4"), a1 = {
  2: s1,
  3: i1,
  4: o1
}, c1 = /* @__PURE__ */ ne({
  name: "translation4",
  normalImpl: (e) => (
    // oxfmt-ignore
    Bt(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, e.x, e.y, e.z, 1)
  ),
  get signature() {
    return { argTypes: [dt], returnType: Bt };
  },
  codegenImpl: (e, [t]) => te`mat4x4f(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ${t}.x, ${t}.y, ${t}.z, 1)`,
  sideEffects: !1
}), u1 = /* @__PURE__ */ ne({
  name: "scaling4",
  normalImpl: (e) => (
    // oxfmt-ignore
    Bt(e.x, 0, 0, 0, 0, e.y, 0, 0, 0, 0, e.z, 0, 0, 0, 0, 1)
  ),
  get signature() {
    return { argTypes: [dt], returnType: Bt };
  },
  codegenImpl: (e, [t]) => te`mat4x4f(${t}.x, 0, 0, 0, 0, ${t}.y, 0, 0, 0, 0, ${t}.z, 0, 0, 0, 0, 1)`,
  sideEffects: !1
}), l1 = /* @__PURE__ */ ne({
  name: "rotationX4",
  normalImpl: (e) => (
    // oxfmt-ignore
    Bt(1, 0, 0, 0, 0, Math.cos(e), Math.sin(e), 0, 0, -Math.sin(e), Math.cos(e), 0, 0, 0, 0, 1)
  ),
  get signature() {
    return { argTypes: [A], returnType: Bt };
  },
  codegenImpl: (e, [t]) => te`mat4x4f(1, 0, 0, 0, 0, cos(${t}), sin(${t}), 0, 0, -sin(${t}), cos(${t}), 0, 0, 0, 0, 1)`,
  sideEffects: !1
}), d1 = /* @__PURE__ */ ne({
  name: "rotationY4",
  normalImpl: (e) => (
    // oxfmt-ignore
    Bt(Math.cos(e), 0, -Math.sin(e), 0, 0, 1, 0, 0, Math.sin(e), 0, Math.cos(e), 0, 0, 0, 0, 1)
  ),
  get signature() {
    return { argTypes: [A], returnType: Bt };
  },
  codegenImpl: (e, [t]) => te`mat4x4f(cos(${t}), 0, -sin(${t}), 0, 0, 1, 0, 0, sin(${t}), 0, cos(${t}), 0, 0, 0, 0, 1)`,
  sideEffects: !1
}), f1 = /* @__PURE__ */ ne({
  name: "rotationZ4",
  normalImpl: (e) => (
    // oxfmt-ignore
    Bt(Math.cos(e), Math.sin(e), 0, 0, -Math.sin(e), Math.cos(e), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
  ),
  get signature() {
    return { argTypes: [A], returnType: Bt };
  },
  codegenImpl: (e, [t]) => te`mat4x4f(cos(${t}), sin(${t}), 0, 0, -sin(${t}), cos(${t}), 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)`,
  sideEffects: !1
}), Nr = jc({
  type: "mat2x2f",
  rows: 2,
  columns: 2,
  MatImpl: Qm
}), Lr = jc({
  type: "mat3x3f",
  rows: 3,
  columns: 3,
  MatImpl: t1
}), Bt = jc({
  type: "mat4x4f",
  rows: 4,
  columns: 4,
  MatImpl: r1
}), p1 = (e, t, n) => {
  if (e === t)
    return 0;
  const r = qc((n - e) / (t - e), 0, 1);
  return r * r * (3 - 2 * r);
}, qc = (e, t, n) => Math.min(Math.max(t, e), n), Xc = new ArrayBuffer(4);
new Float32Array(Xc);
new Uint32Array(Xc);
new Int32Array(Xc);
const Xu = (e) => Math.sqrt(e.x ** 2 + e.y ** 2), Hu = (e) => Math.sqrt(e.x ** 2 + e.y ** 2 + e.z ** 2), Ku = (e) => Math.sqrt(e.x ** 2 + e.y ** 2 + e.z ** 2 + e.w ** 2), Zi = (e, t) => e.x * t.x + e.y * t.y, Ji = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z, Qi = (e, t) => e.x * t.x + e.y * t.y + e.z * t.z + e.w * t.w, Zu = (e) => (t, n) => Xe(e(t.x, n.x), e(t.y, n.y)), Ju = (e) => (t, n) => Be(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z)), Qu = (e) => (t, n) => He(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z), e(t.w, n.w)), el = (e) => (t, n) => lt(e(t.x, n.x), e(t.y, n.y)), tl = (e) => (t, n) => Tt(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z)), nl = (e) => (t, n) => ft(e(t.x, n.x), e(t.y, n.y), e(t.z, n.z), e(t.w, n.w)), jn = {
  all: {
    "vec2<bool>": (e) => e.x && e.y,
    "vec3<bool>": (e) => e.x && e.y && e.z,
    "vec4<bool>": (e) => e.x && e.y && e.z && e.w
  },
  length: {
    vec2f: Xu,
    vec2h: Xu,
    vec3f: Hu,
    vec3h: Hu,
    vec4f: Ku,
    vec4h: Ku
  },
  mulMxM: {
    mat2x2f: (e, t) => {
      const n = e.columns, r = t.columns;
      return Nr(n[0].x * r[0].x + n[1].x * r[0].y, n[0].y * r[0].x + n[1].y * r[0].y, n[0].x * r[1].x + n[1].x * r[1].y, n[0].y * r[1].x + n[1].y * r[1].y);
    },
    mat3x3f: (e, t) => {
      const n = e.columns, r = t.columns;
      return Lr(n[0].x * r[0].x + n[1].x * r[0].y + n[2].x * r[0].z, n[0].y * r[0].x + n[1].y * r[0].y + n[2].y * r[0].z, n[0].z * r[0].x + n[1].z * r[0].y + n[2].z * r[0].z, n[0].x * r[1].x + n[1].x * r[1].y + n[2].x * r[1].z, n[0].y * r[1].x + n[1].y * r[1].y + n[2].y * r[1].z, n[0].z * r[1].x + n[1].z * r[1].y + n[2].z * r[1].z, n[0].x * r[2].x + n[1].x * r[2].y + n[2].x * r[2].z, n[0].y * r[2].x + n[1].y * r[2].y + n[2].y * r[2].z, n[0].z * r[2].x + n[1].z * r[2].y + n[2].z * r[2].z);
    },
    mat4x4f: (e, t) => {
      const n = e.columns, r = t.columns;
      return Bt(n[0].x * r[0].x + n[1].x * r[0].y + n[2].x * r[0].z + n[3].x * r[0].w, n[0].y * r[0].x + n[1].y * r[0].y + n[2].y * r[0].z + n[3].y * r[0].w, n[0].z * r[0].x + n[1].z * r[0].y + n[2].z * r[0].z + n[3].z * r[0].w, n[0].w * r[0].x + n[1].w * r[0].y + n[2].w * r[0].z + n[3].w * r[0].w, n[0].x * r[1].x + n[1].x * r[1].y + n[2].x * r[1].z + n[3].x * r[1].w, n[0].y * r[1].x + n[1].y * r[1].y + n[2].y * r[1].z + n[3].y * r[1].w, n[0].z * r[1].x + n[1].z * r[1].y + n[2].z * r[1].z + n[3].z * r[1].w, n[0].w * r[1].x + n[1].w * r[1].y + n[2].w * r[1].z + n[3].w * r[1].w, n[0].x * r[2].x + n[1].x * r[2].y + n[2].x * r[2].z + n[3].x * r[2].w, n[0].y * r[2].x + n[1].y * r[2].y + n[2].y * r[2].z + n[3].y * r[2].w, n[0].z * r[2].x + n[1].z * r[2].y + n[2].z * r[2].z + n[3].z * r[2].w, n[0].w * r[2].x + n[1].w * r[2].y + n[2].w * r[2].z + n[3].w * r[2].w, n[0].x * r[3].x + n[1].x * r[3].y + n[2].x * r[3].z + n[3].x * r[3].w, n[0].y * r[3].x + n[1].y * r[3].y + n[2].y * r[3].z + n[3].y * r[3].w, n[0].z * r[3].x + n[1].z * r[3].y + n[2].z * r[3].z + n[3].z * r[3].w, n[0].w * r[3].x + n[1].w * r[3].y + n[2].w * r[3].z + n[3].w * r[3].w);
    }
  },
  mulMxV: {
    mat2x2f: (e, t) => {
      const n = e.columns;
      return Re(n[0].x * t.x + n[1].x * t.y, n[0].y * t.x + n[1].y * t.y);
    },
    mat3x3f: (e, t) => {
      const n = e.columns;
      return dt(n[0].x * t.x + n[1].x * t.y + n[2].x * t.z, n[0].y * t.x + n[1].y * t.y + n[2].y * t.z, n[0].z * t.x + n[1].z * t.y + n[2].z * t.z);
    },
    mat4x4f: (e, t) => {
      const n = e.columns;
      return Me(n[0].x * t.x + n[1].x * t.y + n[2].x * t.z + n[3].x * t.w, n[0].y * t.x + n[1].y * t.y + n[2].y * t.z + n[3].y * t.w, n[0].z * t.x + n[1].z * t.y + n[2].z * t.z + n[3].z * t.w, n[0].w * t.x + n[1].w * t.y + n[2].w * t.z + n[3].w * t.w);
    }
  },
  mulVxM: {
    mat2x2f: (e, t) => {
      const n = t.columns;
      return Re(e.x * n[0].x + e.y * n[0].y, e.x * n[1].x + e.y * n[1].y);
    },
    mat3x3f: (e, t) => {
      const n = t.columns;
      return dt(e.x * n[0].x + e.y * n[0].y + e.z * n[0].z, e.x * n[1].x + e.y * n[1].y + e.z * n[1].z, e.x * n[2].x + e.y * n[2].y + e.z * n[2].z);
    },
    mat4x4f: (e, t) => {
      const n = t.columns;
      return Me(e.x * n[0].x + e.y * n[0].y + e.z * n[0].z + e.w * n[0].w, e.x * n[1].x + e.y * n[1].y + e.z * n[1].z + e.w * n[1].w, e.x * n[2].x + e.y * n[2].y + e.z * n[2].z + e.w * n[2].w, e.x * n[3].x + e.y * n[3].y + e.z * n[3].z + e.w * n[3].w);
    }
  },
  dot: {
    vec2f: Zi,
    vec2h: Zi,
    vec2i: Zi,
    vec2u: Zi,
    vec3f: Ji,
    vec3h: Ji,
    vec3i: Ji,
    vec3u: Ji,
    vec4f: Qi,
    vec4h: Qi,
    vec4i: Qi,
    vec4u: Qi
  },
  cross: {
    vec3f: (e, t) => dt(e.y * t.z - e.z * t.y, e.z * t.x - e.x * t.z, e.x * t.y - e.y * t.x),
    vec3h: (e, t) => Dn(e.y * t.z - e.z * t.y, e.z * t.x - e.x * t.z, e.x * t.y - e.y * t.x)
  },
  bitShiftLeft: {
    vec2i: el((e, t) => e << t),
    vec2u: Zu((e, t) => e << t),
    vec3i: tl((e, t) => e << t),
    vec3u: Ju((e, t) => e << t),
    vec4i: nl((e, t) => e << t),
    vec4u: Qu((e, t) => e << t)
  },
  bitShiftRight: {
    vec2i: el((e, t) => e >> t),
    vec2u: Zu((e, t) => e >>> t),
    vec3i: tl((e, t) => e >> t),
    vec3u: Ju((e, t) => e >>> t),
    vec4i: nl((e, t) => e >> t),
    vec4u: Qu((e, t) => e >>> t)
  }
}, h1 = {
  vec2f: En,
  vec2h: En,
  vec2i: En,
  vec2u: En,
  "vec2<bool>": En,
  vec3f: $n,
  vec3h: $n,
  vec3i: $n,
  vec3u: $n,
  "vec3<bool>": $n,
  vec4f: Pn,
  vec4h: Pn,
  vec4i: Pn,
  vec4u: Pn,
  "vec4<bool>": Pn
}, Wa = {
  ...km,
  mat2x2f: Nr,
  mat3x3f: Lr,
  mat4x4f: Bt
};
function m1(e, t) {
  const n = e === "boolean" ? h1 : Wa;
  if (t in n)
    return n[t];
  throw new Error(`No corresponding vector/matrix type for '${t}' kind in '${e}' mode.`);
}
function y1(e) {
  return e.kind.startsWith("vec") ? e : e.columns.flat();
}
function Bf(e, t, n) {
  const r = t.map(In);
  if (r.every((f) => f === "boolean" || f === "number"))
    return e(...t);
  const s = r[0];
  ot(s);
  const i = m1(n, s), o = t.map(y1), a = o[0]?.length;
  ot(a !== void 0);
  const u = Array.from({ length: a }, (f, y) => {
    const S = o.map(($) => $[y]);
    return e(...S);
  });
  return i(...u);
}
function ze(e, t) {
  return Bf(e, t, "first");
}
function sa(e, t) {
  return Bf(e, t, "boolean");
}
function In(e) {
  return typeof e == "number" ? "number" : typeof e == "boolean" ? "boolean" : e.kind;
}
const g1 = /* @__PURE__ */ new Set(["number", "vec2i", "vec3i", "vec4i"]), _1 = /* @__PURE__ */ new Set(["number", "vec2u", "vec3u", "vec4u"]), Nf = /* @__PURE__ */ new Set(["number", "vec2f", "vec3f", "vec4f"]), Lf = /* @__PURE__ */ new Set(["number", "vec2h", "vec3h", "vec4h"]), w1 = /* @__PURE__ */ new Set(["mat2x2f", "mat3x3f", "mat4x4f"]), Gi = /* @__PURE__ */ new Set([
  "boolean",
  "vec2<bool>",
  "vec3<bool>",
  "vec4<bool>"
]), nt = /* @__PURE__ */ new Set([...Nf, ...Lf]), Hc = /* @__PURE__ */ new Set([...g1, ...Nf, ...Lf]), ar = /* @__PURE__ */ new Set([...Hc, ..._1]), Rf = /* @__PURE__ */ new Set([...ar, ...Gi]), Ff = /* @__PURE__ */ new Set([...ar, ...w1]), b1 = /* @__PURE__ */ new Set(["vec3f", "vec3h"]);
function xe(e, t, n = !1) {
  if (!un(e) && Array.isArray(e)) {
    e.forEach((s) => xe(s, t, n));
    return;
  }
  const r = In(e);
  if (!t.has(r))
    throw new oe(`Unsupported signature. Expected one of '${[...t].join(", ")}', got '${r}'.`);
  if (n && (r === "number" || r === "boolean"))
    throw new oe(`Unsupported signature. Expected kind to not be scalar, got '${r}'.`);
}
function bt(...e) {
  const t = new Set(e.map(In));
  if (t.size !== 1)
    throw new oe(`Unsupported signature. Expected the following kinds to be equal: '${[...t].join(", ")}'.`);
}
function ia(e) {
  const [t, n] = e;
  if (typeof t == "number" && un(n)) {
    const r = Wa[n.kind];
    return [r(t), n];
  } else if (un(t) && typeof n == "number") {
    const r = Wa[t.kind];
    return [t, r(n)];
  }
  return [t, n];
}
const ja = (e) => "primitive" in e ? e.primitive : e, Kc = (e) => (t, n) => {
  const { restrict: r } = e ?? {}, s = (y) => {
    throw r ? new pn([t, n], r) : new Error(`Cannot apply operator to ${t.type} and ${n.type}: ${y}`);
  };
  if (e?.noMat && (Wn(t) || Wn(n)))
    return s("matrices not supported");
  const i = Ke(t) || Wn(t), o = Ke(n) || Wn(n);
  if (!i && !o) {
    const y = An([t, n], r);
    return y ? { argTypes: y, returnType: y[0] } : s("incompatible scalar types");
  }
  if (i && o)
    return e?.matVecProduct && Ke(t) !== Ke(n) ? { argTypes: [t, n], returnType: Ke(t) ? t : n } : t.type !== n.type ? s("operands must have the same type") : { argTypes: [t, n], returnType: t };
  const [a, u] = i ? [n, t] : [t, n], f = An([a], [ja(u)]);
  return f ? {
    argTypes: i ? [t, f[0]] : [f[0], n],
    returnType: u
  } : s(`scalar not convertible to ${ja(u).type}`);
}, Yf = Kc(), x1 = Kc({ matVecProduct: !0 }), Vf = Kc({
  noMat: !0,
  restrict: [A, zt, Oo]
});
function Wf(e, t) {
  if (xe([e, t], Ff), Sn(e) !== Sn(t))
    throw new oe("There is no matrix/non-matrix addition or subtraction in WGSL.");
  return typeof e == "number" == (typeof t == "number") && bt(e, t), ze((n, r) => n + r, ia([e, t]));
}
const qa = /* @__PURE__ */ ne({
  name: "add",
  signature: Yf,
  normalImpl: Wf,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "+", n),
  sideEffects: !1
});
function v1(e, t) {
  return Wf(e, jf(-1, t));
}
const Ct = /* @__PURE__ */ ne({
  name: "sub",
  signature: Yf,
  normalImpl: v1,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "-", n),
  sideEffects: !1
});
function jf(e, t) {
  if (xe([e, t], Ff), typeof e == "number" && typeof t == "number")
    return e * t;
  if (typeof e == "number" && (un(t) || Sn(t)))
    return ze((n) => e * n, [t]);
  if ((un(e) || Sn(e)) && typeof t == "number")
    return ze((n) => n * t, [e]);
  if (un(e) && un(t))
    return bt(e, t), ze((n, r) => n * r, [e, t]);
  if (Du(e) && Sn(t)) {
    if (e.length !== t.columns.length)
      throw new oe(`Unsupported signature. Kind '${In(e)}' cannot be multiplied by '${In(t)}'.`);
    return jn.mulVxM[t.kind](e, t);
  }
  if (Sn(e) && Du(t)) {
    if (e.columns.length !== t.length)
      throw new oe(`Unsupported signature. Kind '${In(e)}' cannot be multiplied by '${In(t)}'.`);
    return jn.mulMxV[e.kind](e, t);
  }
  if (Sn(e) && Sn(t))
    return bt(e, t), jn.mulMxM[e.kind](e, t);
  throw new oe(`Unsupported signature. Kind '${In(e)}' cannot be multiplied by '${In(t)}'.`);
}
const Ms = /* @__PURE__ */ ne({
  name: "mul",
  signature: x1,
  normalImpl: jf,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "*", n),
  sideEffects: !1
});
function T1(e, t) {
  xe([e, t], ar);
  const n = ia([e, t]);
  return bt(...n), ze((r, s) => r / s, n);
}
const ii = /* @__PURE__ */ ne({
  name: "div",
  signature: Vf,
  normalImpl: T1,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "/", n),
  ignoreImplicitCastWarning: !0,
  sideEffects: !1
}), S1 = /* @__PURE__ */ ne({
  name: "mod",
  signature: Vf,
  normalImpl: ((e, t) => {
    xe([e, t], ar);
    const n = ia([e, t]);
    return bt(...n), ze((r, s) => r % s, n);
  }),
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "%", n),
  sideEffects: !1
});
function E1(e) {
  return xe(e, Hc), ze((t) => -t, [e]);
}
const Xr = /* @__PURE__ */ ne({
  name: "neg",
  signature: (e) => {
    if (ja(e) === H)
      throw new oe(`Unsupported signature. Unary operator - cannot be applied to argument of kind '${e.type}'.`);
    return {
      argTypes: [e],
      returnType: e
    };
  },
  normalImpl: E1,
  codegenImpl: (e, [t]) => te`-(${t})`,
  sideEffects: !1
}), qf = {
  vec2i: Xe,
  vec2u: Xe,
  vec3i: Be,
  vec3u: Be,
  vec4i: He,
  vec4u: He
}, Xf = (e, t) => {
  const n = An([e], [lt, Tt, ft, Xe, Be, He])?.[0];
  if (!n || !Ke(n))
    throw new pn([e], [lt, Tt, ft, Xe, Be, He]);
  const r = n.componentCount, s = r === 2 ? Xe : r === 3 ? Be : He, i = An([t], [H, s])?.[0];
  if (!i)
    throw new pn([t], [H, s]);
  return {
    argTypes: [n, i],
    returnType: n
  };
};
function $1(e, t) {
  if (So(e) && nf(t) && e.length == t.length)
    return jn.bitShiftLeft[e.kind](e, t);
  if (So(e) && typeof t == "number") {
    const n = qf[e.kind](t);
    return jn.bitShiftLeft[e.kind](e, n);
  }
  throw new Error("'bitShiftLeft' called with invalid arguments, expected: left-hand side to be an integer vector, right-hand side to be a number or unsigned integer vector of the same arity as the left-hand side.");
}
const P1 = /* @__PURE__ */ ne({
  name: "bitShiftLeft",
  signature: Xf,
  normalImpl: $1,
  codegenImpl: (e, [t, n]) => {
    if (Ke(t.dataType) && !Ke(n.dataType)) {
      const r = t.dataType.componentCount, s = r === 2 ? Xe : r === 3 ? Be : He;
      return e.gen.emitBinaryOp(t, "<<", e.gen.typeInstantiation(s, [n]));
    }
    return e.gen.emitBinaryOp(t, "<<", n);
  },
  sideEffects: !1
});
function M1(e, t) {
  if (So(e) && nf(t) && e.length == t.length)
    return jn.bitShiftRight[e.kind](e, t);
  if (So(e) && typeof t == "number") {
    const n = qf[e.kind](t);
    return jn.bitShiftRight[e.kind](e, n);
  }
  throw new Error("'bitShiftRight' called with invalid arguments, expected: left-hand side to be an integer vector, right-hand side to be a number or unsigned integer vector of the same arity as the left-hand side.");
}
const A1 = /* @__PURE__ */ ne({
  name: "bitShiftRight",
  signature: Xf,
  normalImpl: M1,
  codegenImpl: (e, [t, n]) => {
    if (Ke(t.dataType) && !Ke(n.dataType)) {
      const r = t.dataType.componentCount, s = r === 2 ? Xe : r === 3 ? Be : He;
      return e.gen.emitBinaryOp(t, ">>", e.gen.typeInstantiation(s, [n]));
    }
    return e.gen.emitBinaryOp(t, ">>", n);
  },
  sideEffects: !1
}), Xa = {
  add: qa,
  sub: Ct,
  mul: Ms,
  div: ii,
  mod: S1,
  bitShiftLeft: P1,
  bitShiftRight: A1
};
class Zc {
  lhs;
  operator;
  constructor(t, n) {
    this.lhs = t, this.operator = n;
  }
  [_n]() {
    const t = pi(this.lhs) ? Je(this.lhs) : { value: this.lhs };
    if (!t)
      return { comptime: !1 };
    const n = t.value, r = this.operator;
    return { comptime: !0, value: (s) => r(n, s) };
  }
}
function I1(e) {
  return e instanceof Zc;
}
function Xn(e, t, n) {
  const r = Xa[t];
  Object.defineProperty(e.prototype, n, { value: r });
  function s(i) {
    return r(this, i);
  }
  Object.defineProperty(e.prototype, t, {
    get() {
      return ta() ? new Zc(this, r) : s;
    }
  });
}
const U1 = [
  "vec2f",
  "vec3f",
  "vec4f",
  "vec2h",
  "vec3h",
  "vec4h",
  "vec2i",
  "vec3i",
  "vec4i",
  "vec2u",
  "vec3u",
  "vec4u",
  "mat2x2f",
  "mat3x3f",
  "mat4x4f"
];
function As(e, t) {
  if (U1.includes(e.dataType.type) && t in Xa) {
    const r = Xa[t];
    return R(
      new Zc(e, r),
      Ge,
      /* origin */
      e.origin,
      e.possibleSideEffects
    );
  }
  if (Et(e.dataType) && t === "length")
    return e.dataType.elementCount === 0 ? R(
      te`arrayLength(&${e})`,
      H,
      /* origin */
      "runtime",
      e.possibleSideEffects
    ) : or(e.dataType.elementCount);
  if (Wn(e.dataType) && t === "columns")
    return R(
      new hf(e),
      Ge,
      /* origin */
      e.origin,
      e.possibleSideEffects
    );
  if (wt(e.dataType) || qn(e.dataType))
    return bf(e, t);
  if (e.dataType instanceof Gn) {
    const r = e.dataType.accessProp(t);
    return r ? R(te`${e}.${r.prop}`, r.type, "argument", e.possibleSideEffects) : void 0;
  }
  if (e.dataType instanceof Gf) {
    const r = e.dataType.accessProp(t);
    return pi(r) ? r : r ? As(r.target, r.prop) : void 0;
  }
  if (jt(e.dataType)) {
    const r = Fc(e);
    return t === "$" ? r : As(r, t);
  }
  if (Ke(e.dataType) && t === "kind")
    return R(
      e.dataType.type,
      Ge,
      "constant",
      /* possibleSideEffects */
      !1
    );
  if (Ke(e.dataType) && Cf(t)) {
    const r = new zo(e, t);
    return R(r, r.dataType, r.origin, e.possibleSideEffects);
  }
  const n = Je(e);
  if (n) {
    const r = n.value[t];
    return Ss(r) && W(r) === void 0 && _e(r, t), Un(r);
  }
}
const rl = {
  mat2x2f: Re,
  mat3x3f: dt,
  mat4x4f: Me
};
function wa(e, t) {
  return e === "constant-immutable-def" ? t === "constant" || t === "constant-immutable-def" ? "constant-immutable-def" : "runtime-immutable-def" : e === "constant" ? t === "constant" || t === "constant-immutable-def" ? "constant" : "runtime" : e;
}
function oa(e, t) {
  const n = typeof t == "number" ? Un(t) : t, r = Je(n), s = e.possibleSideEffects || n.possibleSideEffects;
  if (Et(e.dataType) || gr(e.dataType)) {
    const o = e.dataType.elementType;
    if (e.value instanceof ri && r)
      return e.value.elements[r.value];
    const a = wa(e.origin, n.origin), u = r && Je(e);
    return R(
      u && r ? (
        // oxlint-disable-next-line typescript/no-explicit-any -- it's fine, it's there
        u.value[r.value]
      ) : te`${e}[${n}]`,
      o,
      /* origin */
      a,
      s
    );
  }
  if (Ke(e.dataType)) {
    const o = r?.value;
    if (typeof o == "number" || typeof o == "string") {
      const a = new zo(e, o);
      return R(a, a.dataType, a.origin, s);
    }
    return R(te`${e}[${n}]`, e.dataType.primitive, wa(e.origin, n.origin), s);
  }
  if (jt(e.dataType))
    return oa(Fc(e), n);
  if (e.value instanceof hf) {
    const o = rl[e.value.matrix.dataType.type];
    return R(te`${e.value.matrix}[${n}]`, o, wa(e.origin, n.origin), s);
  }
  if (e.dataType.type in rl)
    throw new Error("The only way of accessing matrix elements in TypeGPU functions is through the 'columns' property.");
  const i = r && Je(e);
  if (i && r)
    return Un(
      // oxlint-disable-next-line typescript/no-explicit-any -- we're inspecting the value, and it could be any value
      i.value[r.value]
    );
  if (typeof r?.value == "string")
    return As(e, r.value);
}
const Is = {
  get(e, t) {
    if (t in e)
      return Reflect.get(e, t);
    if (t === "toString" || t === Symbol.toStringTag || t === Symbol.toPrimitive)
      return () => e.toString();
    if (typeof t == "symbol")
      return;
    const n = Uc(e), r = Number(t);
    if (!Number.isNaN(r)) {
      const i = oa(n, r);
      return i ? new Proxy({
        [P]: !0,
        [We]: (o) => o.resolveSnippet(i),
        [Ur]: i,
        [_n]: $s,
        toString: () => `${String(e)}[${t}]`
      }, Is) : void 0;
    }
    const s = As(n, String(t));
    if (s)
      return new Proxy({
        [P]: !0,
        [We]: (i) => i.resolveSnippet(s),
        [Ur]: s,
        [_n]: $s,
        toString: () => `${String(e)}.${t}`
      }, Is);
  }
};
function Ha(e) {
  let t = e;
  for (; ; ) {
    const n = tm(t);
    if (!n)
      break;
    t = n;
  }
  return t;
}
function cr(e, t) {
  return Object.defineProperty(e, On, {
    get() {
      if ("get" in t.codegenMode)
        return t.codegenMode.get.apply(this);
      const n = this;
      return new Proxy({
        [P]: !0,
        get [Ur]() {
          if (!("getBaseSnippet" in t.codegenMode))
            throw new Error("Expected 'getBaseSnippet' to be defined.");
          return t.codegenMode.getBaseSnippet.apply(n, [this]);
        },
        [_n]: $s,
        [We]: (r) => r.resolve(n),
        toString: () => `${n.toString()}.$`
      }, Is);
    }
  }), Object.defineProperty(e, "$", {
    get() {
      const n = Na();
      return n.type === "codegen" ? this[On] : n.type === "simulate" ? t.simulateMode?.get ? t.simulateMode.get.apply(this, [n]) : t.normalMode.get.apply(this) : n.type === "normal" ? t.normalMode.get.apply(this) : Io(n, "makeDereferenceable.ts#$ (get)");
    },
    set(n) {
      const r = Na();
      if (r.type === "normal") {
        if (!t.normalMode.set)
          throw new Error(`'${this.toString()}' cannot be set in normal mode`);
        t.normalMode.set.apply(this, [n]);
        return;
      }
      if (r.type === "simulate") {
        if (t.simulateMode?.set)
          t.simulateMode.set.apply(this, [r, n]);
        else if (t.normalMode.set)
          t.normalMode.set.apply(this, [n]);
        else
          throw new Error(`'${this.toString()}' cannot be set in simulate mode`);
        return;
      }
      if (r.type === "codegen")
        throw new Error("Unreachable makeDerefenceable.ts#$ (set)");
      return Io(r, "makeDereferenceable.ts#$ (set)");
    }
  }), e;
}
function Tr(e, t) {
  return $e(e) || Object.defineProperty(e, P, {
    value: !0,
    writable: !0
  }), Object.defineProperty(e, "toString", {
    value() {
      return t.asString.apply(this);
    }
  }), Object.defineProperty(e, We, {
    value(n) {
      return t.resolve.apply(this, [n]);
    }
  }), e;
}
function Hf(e, t) {
  if (!Fs(e)) {
    if (!Array.isArray(t))
      throw new Error(`Expected an array value for a partially-applied array schema, but received: ${typeof t}.`);
    return new ws(e(t.length), t);
  }
  return new ws(e, t);
}
function Kf(e) {
  const t = Reflect.ownKeys(e);
  for (const n of t) {
    const r = e[n];
    (r && typeof r == "object" || typeof r == "function") && Kf(r);
  }
  return Object.freeze(e);
}
class ws {
  [B];
  static {
    ws.prototype[P] = {}, ws.prototype.resourceType = "const", cr(Tr(ws.prototype, {
      asString() {
        return `const:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        const n = t.makeUniqueIdentifier(W(this), "global");
        return t.gen.declareGlobalConst({
          id: n,
          dataType: this.dataType,
          init: R(this[B].value, this.dataType, "constant")
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            this.dataType,
            "constant-immutable-def",
            /* possibleSideEffects */
            !1
          );
        }
      },
      normalMode: {
        get() {
          return this[B].value;
        }
      }
    });
  }
  constructor(t, n) {
    this[B] = {
      type: "const",
      dataType: t,
      value: n && typeof n == "object" ? Kf(n) : n,
      label: void 0
    };
  }
  get dataType() {
    return this[B].dataType;
  }
  $name(t) {
    return _e(this, t), this;
  }
}
function k1(e) {
  if ("multisampled" in e) {
    if (e.multisampled) {
      if (e.dimension === "2d")
        return z1(e.sampleType);
      throw new Error(`Multisampled textures only support '2d' dimension, got '${e.dimension}'`);
    }
    switch (e.dimension) {
      case "1d":
        return O1(e.sampleType);
      case "2d":
        return es(e.sampleType);
      case "2d-array":
        return Jc(e.sampleType);
      case "3d":
        return C1(e.sampleType);
      case "cube":
        return D1(e.sampleType);
      case "cube-array":
        return G1(e.sampleType);
      default:
        throw new Error(
          // @ts-expect-error
          `Unsupported texture dimension: '${e.dimension}'`
        );
    }
  }
  if (!("access" in e))
    throw new Error("Descriptor is neither a sampled nor a storage texture");
  switch (e.dimension) {
    case "1d":
      return B1(e.format, e.access);
    case "2d":
      return Bi(e.format, e.access);
    case "2d-array":
      return N1(e.format, e.access);
    case "3d":
      return L1(e.format, e.access);
    default:
      throw new Error(
        // @ts-expect-error
        `Unsupported storage texture dimension: '${e.dimension}'`
      );
  }
}
function as(e, t) {
  const r = e.startsWith("texture_depth") ? ["depth", "float", "unfilterable-float"] : t.sampleType.type === "i32" ? ["sint"] : t.sampleType.type === "u32" ? ["uint"] : ["float", "unfilterable-float"];
  return {
    [P]: {},
    [Ls]: void 0,
    type: e,
    bindingSampleType: r,
    ...t
  };
}
function aa(e, t) {
  return {
    [P]: {},
    [Ls]: void 0,
    type: e,
    ...t
  };
}
const sl = /* @__PURE__ */ new Map(), Ci = {
  "write-only": "write",
  "read-only": "read",
  "read-write": "read_write"
};
function Nn(e, t) {
  let n = sl.get(e);
  return n || (n = t(), sl.set(e, n)), n;
}
function O1(e) {
  const t = e || A, n = `texture_1d<${t.type}>`;
  return Nn(n, () => as("texture_1d", {
    dimension: "1d",
    sampleType: t,
    multisampled: !1
  }));
}
function es(e) {
  const t = e || A, n = `texture_2d<${t.type}>`;
  return Nn(n, () => as("texture_2d", {
    dimension: "2d",
    sampleType: t,
    multisampled: !1
  }));
}
function z1(e) {
  const t = e || A, n = `texture_multisampled_2d<${t.type}>`;
  return Nn(n, () => as("texture_multisampled_2d", {
    dimension: "2d",
    sampleType: t,
    multisampled: !0
  }));
}
function Jc(e) {
  const t = e || A, n = `texture_2d_array<${t.type}>`;
  return Nn(n, () => as("texture_2d_array", {
    dimension: "2d-array",
    sampleType: t,
    multisampled: !1
  }));
}
function D1(e) {
  const t = e || A, n = `texture_cube<${t.type}>`;
  return Nn(n, () => as("texture_cube", {
    dimension: "cube",
    sampleType: t,
    multisampled: !1
  }));
}
function G1(e) {
  const t = e || A, n = `texture_cube_array<${t.type}>`;
  return Nn(n, () => as("texture_cube_array", {
    dimension: "cube-array",
    sampleType: t,
    multisampled: !1
  }));
}
function C1(e) {
  const t = e || A, n = `texture_3d<${t.type}>`;
  return Nn(n, () => as("texture_3d", {
    dimension: "3d",
    sampleType: t,
    multisampled: !1
  }));
}
function B1(e, t) {
  const n = t || "write-only", r = `texture_storage_1d<${e}, ${Ci[n]}>`;
  return Nn(r, () => aa("texture_storage_1d", {
    dimension: "1d",
    format: e,
    access: n
  }));
}
function Bi(e, t) {
  const n = t || "write-only", r = `texture_storage_2d<${e}, ${Ci[n]}>`;
  return Nn(r, () => aa("texture_storage_2d", {
    dimension: "2d",
    format: e,
    access: n
  }));
}
function N1(e, t) {
  const n = t || "write-only", r = `texture_storage_2d_array<${e}, ${Ci[n]}>`;
  return Nn(r, () => aa("texture_storage_2d_array", {
    dimension: "2d-array",
    format: e,
    access: n
  }));
}
function L1(e, t) {
  const n = t || "write-only", r = `texture_storage_3d<${e}, ${Ci[n]}>`;
  return Nn(r, () => aa("texture_storage_3d", {
    dimension: "3d",
    format: e,
    access: n
  }));
}
function R1() {
  return Nn("texture_external", () => ({
    [P]: {},
    [Ls]: void 0,
    type: "texture_external",
    dimension: "2d"
  }));
}
function oi(e) {
  return !!e[P] && typeof e.multisampled == "boolean";
}
function Hr(e) {
  return !!e[P] && typeof e.format == "string" && typeof e.access == "string";
}
function Zf(e) {
  return !!e[P] && e.type === "texture_external";
}
const il = $t((e, t) => Sr(e, t, !0)).$name("schemasEqualStructurally"), Ka = $t((e, t) => Sr(e, t, !1)).$name("schemasEqualNominally");
function Sr(e, t, n) {
  if (e === t)
    return !0;
  if (e.type !== t.type)
    return !1;
  if (wt(e) && wt(t) || qn(e) && qn(t)) {
    if (!n)
      return !1;
    const r = e.propTypes, s = t.propTypes, i = Object.keys(r), o = Object.keys(s);
    if (i.length !== o.length)
      return !1;
    for (let a = 0; a < i.length; a++) {
      const u = i[a], f = o[a];
      if (u !== f || !u || !f || !Sr(r[u], s[f], n))
        return !1;
    }
    return !0;
  }
  if (Et(e) && Et(t) || gr(e) && gr(t))
    return e.elementCount === t.elementCount && Sr(e.elementType, t.elementType, n);
  if (jt(e) && jt(t))
    return e.addressSpace === t.addressSpace && e.access === t.access && e.implicit === t.implicit && Sr(e.inner, t.inner, n);
  if (Oa(e) && Oa(t))
    return Sr(e.inner, t.inner, n);
  if (oi(e) && oi(t))
    return Sr(e.sampleType, t.sampleType, n);
  if (Hr(e) && Hr(t))
    return e.format === t.format && e.access === t.access;
  if (zn(e) && zn(t) || ir(e) && ir(t)) {
    if (!Sr(e.inner, t.inner, n))
      return !1;
    const r = e.attribs, s = t.attribs;
    if (r.length !== s.length)
      return !1;
    for (const i of r) {
      const o = s.find((f) => f.type === i.type);
      if (!o)
        return !1;
      const a = i.params ?? [], u = o.params ?? [];
      if (a.length !== u.length || a.some((f, y) => f !== u[y]))
        return !1;
    }
    return !0;
  }
  return !0;
}
function F1(e) {
  return im(e) || Qo(e) || Es(e);
}
function ol(e) {
  const t = e.pluginProvided ?? e.userProvided ?? {};
  if (e.args === void 0 && e.out === void 0)
    return t;
  const n = Object.defineProperties({}, Object.getOwnPropertyDescriptors(t));
  for (const r of [e.args, e.out].filter((s) => s !== void 0))
    for (const [s, i] of Object.entries(r)) {
      if (s in n && n[s] !== i)
        throw new Error(`Key '${s}' appears in externals despite already being used for argument/return type. Please rename this external.`);
      n[s] = i;
    }
  return n;
}
function Y1(e, t, n) {
  const r = [...e.matchAll(/:\s*(?<arg>.*?)\s*[,)]/g)].map((i) => i?.[1]), s = Object.fromEntries(t.flatMap((i, o) => {
    const a = r?.[o];
    return wt(i) && a !== void 0 ? [[a, i]] : [];
  }));
  n.setExternals("args", s);
}
function Jf(e, t, n) {
  const r = e.match(/->\s(?<output>[\w\d_]+)\s{/), s = r ? r[1]?.trim() : void 0;
  wt(t) && s && !/\s/g.test(s) && n.setExternals("out", { [s]: t });
}
const al = /([$_\p{XID_Start}][$\p{XID_Continue}]*)/u, V1 = new RegExp(`(${al.source})(\\.${al.source})*`, "ug"), W1 = new RegExp(`(?<![\\p{XID_Continue}\\$.])${V1.source}(?![\\p{XID_Continue}\\$])`, "ug");
function Qf(e, t, n) {
  const r = Object.keys(t);
  if (r.length === 0)
    return n;
  const s = r.find((i) => i.includes("."));
  if (s)
    throw new Error(`External key '${s}' contains invalid character '.'`);
  return n.replaceAll(W1, (i) => {
    const o = i.split(".");
    if (!Object.hasOwn(t, o.at(0)))
      return i;
    let a = t, u = "";
    for (const [f, y] of o.entries()) {
      if (a = a[y], F1(a) || typeof a == "string") {
        u = o.slice(f + 1).map((S) => `.${S}`).join(""), Ss(a) && W(a) === void 0 && _e(a, o.slice(0, f + 1).join("_"));
        break;
      }
      if (typeof a != "object" || a === null || f === o.length - 1)
        return Zr.warn("external-omitted", `During resolution, the external '${o.slice(0, f + 1).join(".")}' has been omitted. Only TGPU resources, 'use gpu' functions, primitives, and plain JS objects can be used as externals.`), i;
    }
    return e.resolve(a).value + u;
  });
}
class j1 {
  [P] = !0;
  #t;
  constructor(t) {
    this.#t = t;
  }
  [We]() {
    return R(this.#t, Ge, "runtime", !0);
  }
}
const Qc = /* @__PURE__ */ new Set([
  `
`,
  // line feed
  "\v",
  // vertical tab
  "\f",
  // form feed
  "\r",
  // carriage return
  "",
  // next line
  "\u2028",
  // line separator
  "\u2029"
  // paragraph separator
]), ep = /* @__PURE__ */ new Set([
  ...Qc,
  " ",
  // space
  "	",
  // horizontal tab
  "‎",
  // left-to-right mark
  "‏"
  // right-to-left mark
]);
function q1(e) {
  const { strippedCode: t, argRange: n } = X1(e), r = new tp(t);
  r.consume("(");
  const s = [];
  for (; !r.isAt(")"); ) {
    const o = [];
    for (; r.isAt("@"); )
      r.parseUntil(cl, ul), r.consume(")"), o.push(r.lastParsed);
    r.parseUntil(H1);
    const a = r.lastParsed;
    let u;
    r.isAt(":") && (r.consume(":"), r.parseUntil(K1, J1), u = r.lastParsed), s.push({
      identifier: a,
      attributes: o,
      type: u
    }), r.isAt(",") && r.consume(",");
  }
  r.consume(")");
  let i;
  if (r.isAt("->")) {
    r.consume("->");
    const o = [];
    for (; r.isAt("@"); )
      r.parseUntil(cl, ul), r.consume(")"), o.push(r.lastParsed);
    i = { type: r.str.slice(r.pos), attributes: o };
  }
  return {
    args: s,
    ret: i,
    range: { begin: n[0], end: n[1] }
  };
}
function X1(e) {
  const t = new tp(e);
  let n = "", r;
  for (; !t.isFinished(); ) {
    if (t.isAt(ep)) {
      t.advanceBy(1);
      continue;
    }
    if (t.isAt("//")) {
      t.consume("//"), t.parseUntil(Qc), t.advanceBy(1);
      continue;
    }
    if (t.isAt("/*")) {
      t.parseUntil(Z1, Q1), t.consume("*/");
      continue;
    }
    if (t.isAt("{"))
      return {
        strippedCode: n,
        argRange: [r, t.pos]
      };
    t.isAt("(") && r === void 0 && (r = t.pos), r !== void 0 && (n += t.str[t.pos]), t.advanceBy(1);
  }
  throw new Error("Invalid wgsl code!");
}
class tp {
  str;
  #t;
  #e;
  constructor(t) {
    this.str = t, this.#e = 0;
  }
  get pos() {
    return this.#e;
  }
  /**
   * This property is equivalent to the substring of `this.str`
   * from the position of the last `parseUntil` call, to the current position.
   */
  get lastParsed() {
    if (this.#t === void 0)
      throw new Error("Parse was not called yet!");
    return this.str.slice(this.#t, this.pos);
  }
  isFinished() {
    return this.#e >= this.str.length;
  }
  isAt(t) {
    if (typeof t == "string") {
      for (let n = 0; n < t.length; n++)
        if (this.str[this.#e + n] !== t[n])
          return !1;
      return !0;
    }
    for (const n of t)
      if (this.isAt(n))
        return !0;
    return !1;
  }
  /**
   * @param toFind a set of strings either of which satisfy the search.
   * @param brackets a pair of brackets that has to be closed for result to be valid. This includes the found character(s).
   * @example
   * // internal state:
   * // '(@attribute(0) identifier: type)'
   * //   ^
   * this.parse(new Set(')'), ['(', ')']);
   * // internal state:
   * // '(@attribute(0) identifier: type)'
   * //               ^
   */
  parseUntil(t, n) {
    this.#t = this.#e;
    let r = 0;
    for (; this.#e < this.str.length; ) {
      if (n && this.isAt(n[0]) && (r += 1), n && this.isAt(n[1]) && (r -= 1), r === 0 && this.isAt(t))
        return this.#e;
      this.#e += 1;
    }
    throw new Error("Reached the end of the string without finding a match!");
  }
  advanceBy(t) {
    this.#e += t;
  }
  consume(t) {
    if (!this.isAt(t))
      throw new Error(`Expected '${t}' at position ${this.#e}, but found '${this.str.slice(this.#e, this.#e + t.length)}'`);
    this.advanceBy(t.length);
  }
}
const cl = /* @__PURE__ */ new Set([")"]), H1 = /* @__PURE__ */ new Set([":", ",", ")"]), K1 = /* @__PURE__ */ new Set([",", ")"]), Z1 = /* @__PURE__ */ new Set(["*/"]), ul = ["(", ")"], J1 = ["<", ">"], Q1 = ["/*", "*/"];
function cs(e, t, n) {
  const r = {};
  return {
    // Making the implementation the holder of the name, as long as it's
    // a function (and not a string implementation)
    [Dt]: typeof e == "function" ? e : void 0,
    setExternals(i, o) {
      if (i === "userProvided" && "userProvided" in r)
        throw new Error("Cannot call '$uses' multiple times. If you wish to override dependencies, use slots or accessors instead.");
      if (r[i] = o, r.userProvided && r.pluginProvided)
        throw new Error("Cannot call '$uses' on functions whose metadata was provided by unplugin-typegpu.");
    },
    resolve(i, o, a, u) {
      let f = "";
      t === "compute" ? f = `@compute @workgroup_size(${n?.join(", ")}) ` : t === "vertex" ? f = "@vertex " : t === "fragment" && (f = "@fragment ");
      const y = i.makeUniqueIdentifier(W(this), "global");
      if (typeof e == "string") {
        if (!a)
          throw new Error("Explicit return type is required for string implementation");
        if (u) {
          for (const J of u.positionalArgs) {
            const ae = /* @__PURE__ */ ra(J.schemaKey);
            if (!ae.success)
              throw new Error(`Invalid argument name "${J.schemaKey}"${ae.error ? `: ${ae.error}` : ""}`);
            if (i.isIdentifierBanned(J.schemaKey))
              throw new Error(`Invalid argument name "${J.schemaKey}", the identifier is a reserved keyword.`);
          }
          this.setExternals("args", {
            in: Object.fromEntries(u.positionalArgs.map((J) => [
              J.schemaKey,
              new j1(J.schemaKey)
            ]))
          });
        }
        const F = Qf(i, ol(r), e);
        let re = "", X = "";
        if (t !== "normal" && u) {
          const { dataSchema: J, positionalArgs: ae } = u, pe = [];
          J && ll("in", F) && pe.push(`in: ${i.resolve(J).value}`);
          for (const et of ae) {
            const Ye = et.schemaKey;
            ll(Ye, F) && pe.push(`${si(et.type)}${Ye}: ${i.resolve(et.type).value}`);
          }
          const ve = `(${pe.join(", ")})`, ce = rs(a) ? si(a) : "", he = a !== St ? wt(a) ? ` -> ${i.resolve(a).value} ` : ` -> ${ce !== "" ? ce : "@location(0)"} ${i.resolve(a).value} ` : " ";
          re = `${ve}${he}`, X = F;
        } else {
          const J = q1(F);
          if (J.args.length !== o.length)
            throw new Error(`WGSL implementation has ${J.args.length} arguments, while the shell has ${o.length} arguments.`);
          const ae = J.args.map((ve, ce) => `${ve.identifier}: ${dl(i, `parameter ${ve.identifier}`, ve.type, o[ce])}`).join(", "), pe = a === St ? " " : ` -> ${dl(i, "return type", J.ret?.type, a)} `;
          re = `(${ae})${pe}`, X = F.slice(J.range.end);
        }
        return i.addDeclaration(`${f}fn ${y}${re}${X}`, y), R(
          y,
          a,
          /* origin */
          "runtime"
        );
      }
      const S = $c(e), $ = S?.externals();
      $ && this.setExternals("pluginProvided", $);
      const C = S?.ast;
      if (!C)
        throw new Error("Missing metadata for tgpu.fn function body (either missing 'use gpu' directive, or misconfigured `unplugin-typegpu`)");
      const [z] = mf(C.body), k = C.params[1];
      k && k.type === "i" && t !== "normal" && this.setExternals("out", {
        // oxlint-disable-next-line typescript/no-non-null-assertion -- entry functions cannot be shellless
        [k.name]: Mn(a)
      });
      const { code: U, returnType: Y } = i.resolveFunction({
        functionType: t,
        name: y,
        workgroupSize: n,
        argTypes: o,
        entryInput: u,
        params: C.params,
        returnType: a,
        body: z,
        externalMap: ol(r)
      });
      return i.addDeclaration(U, y), R(
        y,
        Y,
        /* origin */
        "runtime"
      );
    }
  };
}
function ll(e, t) {
  return new RegExp(`\\b${e}\\b`).test(t);
}
function dl(e, t, n, r) {
  const s = e.resolve(r).value.replace(/\s/g, "");
  if (!n)
    return s;
  const i = n.replace(/\s/g, "");
  if (i !== s)
    throw new Error(`Type mismatch between TGPU shell and WGSL code string: ${t}, JS type "${s}", WGSL type "${i}".`);
  return n;
}
function ca(e, ...t) {
  return ey(e) ? ty(e, ...t) : e;
}
function ey(e) {
  return Array.isArray(e) && "raw" in e && Array.isArray(e.raw) && e.raw.every((t) => typeof t == "string");
}
function ty(e, ...t) {
  return e.slice(1).reduce((n, r, s) => `${n}${t[s]}${r}`, e[0]);
}
class Ni {
  bindings;
  constructor(t) {
    this.bindings = t;
  }
  with(t, n) {
    return new Ni([
      ...this.bindings,
      [hi(t) || mi(t) ? t.slot : t, n]
    ]);
  }
  pipe(t) {
    return t(this);
  }
}
function q(e, t) {
  if (typeof e == "function")
    return Ja(e, []);
  const n = e, r = {
    [P]: !0,
    argTypes: n,
    returnType: t ?? St
  };
  return Object.assign((i, ...o) => ny(r, ca(i, ...o)), r);
}
function Do(e) {
  return e?.resourceType === "function" && $e(e);
}
function Za(e) {
  return e?.resourceType === "generic-function" && $e(e);
}
function np([e, t]) {
  return `${W(e) ?? "<unnamed>"}=${t}`;
}
function eu(e) {
  return e(new Ni([])).bindings;
}
function ny(e, t) {
  if (Do(t)) {
    const u = t.shell;
    if (!Ka(u.returnType, e.returnType) || u.argTypes.length !== e.argTypes.length || !e.argTypes.every((f, y) => Ka(f, u.argTypes[y])))
      throw new Error("Cannot wrap a shelled function with a different signature");
    return t;
  }
  let n = [], r;
  Za(t) ? (n = t[Fn]?.pairs ?? [], r = t[P].inner) : r = t;
  const s = cs(r, "normal"), i = {
    shell: e,
    resourceType: "function",
    [P]: { implementation: r },
    $uses(u) {
      return s.setExternals("userProvided", u), this;
    },
    [Dt]: s,
    $name(u) {
      return _e(this, u), this;
    },
    with: $t((u, f) => {
      const y = hi(u) || mi(u) ? u.slot : u;
      return Ks(a, [[y, f]]);
    }),
    pipe: $t((u) => Ks(a, eu(u))),
    [We](u) {
      return typeof r == "string" && (Y1(r, e.argTypes, s), Jf(r, e.returnType, s)), s.resolve(u, e.argTypes, e.returnType);
    }
  }, o = /* @__PURE__ */ ne({
    name: void 0,
    // the name is forwarded to the core anyway
    noComptime: !0,
    signature: { argTypes: e.argTypes, returnType: e.returnType },
    normalImpl: (...u) => om(() => {
      try {
        if (typeof r == "string")
          throw new Error("Cannot execute on the CPU functions constructed with raw WGSL");
        const f = u.map((S, $) => Qr(e.argTypes[$], S)), y = r(...f);
        return Qr(e.returnType, y);
      } catch (f) {
        throw f instanceof ti ? f.appendToTrace(a) : new ti(f, [a]);
      }
    }),
    codegenImpl: (u, f) => u.withResetIndentLevel(() => te`${u.resolve(a).value}(${f})`),
    sideEffects: !0
  }), a = Object.assign(o, i);
  return Object.defineProperty(a, "toString", {
    value() {
      return `fn:${W(s) ?? "<unnamed>"}`;
    }
  }), n.length > 0 ? Ks(a, n) : a;
}
function Ks(e, t) {
  const n = {
    resourceType: "function",
    shell: e.shell,
    [P]: { implementation: e[P].implementation },
    [Fn]: { inner: e, pairs: t },
    $uses(o) {
      return e.$uses(o), this;
    },
    $name(o) {
      return _e(this, o), this;
    },
    with: $t((o, a) => {
      const u = hi(o) || mi(o) ? o.slot : o;
      return Ks(e, [...t, [u, a]]);
    }),
    pipe: $t((o) => Ks(e, [...t, ...eu(o)]))
  }, r = /* @__PURE__ */ ne({
    name: void 0,
    // setting name here would override autonaming
    noComptime: !0,
    signature: {
      argTypes: e.shell.argTypes,
      returnType: e.shell.returnType
    },
    normalImpl: e,
    codegenImpl: (o, a) => o.withResetIndentLevel(() => te`${o.resolve(s).value}(${a})`),
    sideEffects: !0
  }), s = Object.assign(r, n);
  Object.defineProperty(s, "toString", {
    value() {
      return `fn:${W(this) ?? "<unnamed>"}[${t.map(np).join(", ")}]`;
    }
  });
  const i = W(e);
  return i && _e(s, i), s;
}
function Ja(e, t) {
  const n = {
    [P]: { inner: e },
    resourceType: "generic-function",
    [Fn]: t.length > 0 ? { inner: e, pairs: t } : void 0,
    $name(o) {
      return _e(this, o), W(e) || _e(e, o), this;
    },
    [We](o) {
      return o.resolve(e);
    },
    with: $t((o, a) => {
      const u = hi(o) || mi(o) ? o.slot : o;
      return Ja(e, [...t, [u, a]]);
    }),
    pipe: $t((o) => Ja(e, [...t, ...eu(o)]))
  }, s = Object.assign((...o) => e(...o), n), i = W(e);
  return i && _e(s, i), Object.defineProperty(s, "toString", {
    value() {
      const o = W(s) ?? "<unnamed>";
      return t.length > 0 ? `fn*:${o}[${t.map(np).join(", ")}]` : `fn*:${o}`;
    }
  }), s;
}
const kn = $t(((e, t) => {
  if (zn(e) && !e.attribs.every(of))
    throw new Error("Arrays cannot hold decorated types other than @location. Wrap it in a struct instead, e.g. d.arrayOf(d.struct({ value: d.align(16, d.u32) }), n).");
  return t === void 0 ? $t((n) => fl(e, n)) : fl(e, t);
})).$name("arrayOf");
function fl(e, t) {
  const n = (r) => {
    if (r && r.length !== t)
      throw new Error(`Array schema of ${t} elements of type ${e.type} called with ${r.length} argument(s).`);
    return Array.from({ length: t }, (s, i) => Qr(e, r?.[i]));
  };
  if (Object.setPrototypeOf(n, rp), Number.isNaN(Qe(e)))
    throw new Error("Cannot nest runtime sized arrays.");
  if (n.elementType = e, !Number.isInteger(t) || t < 0)
    throw new Error(`Cannot create array schema with invalid element count: ${t}.`);
  return n.elementCount = t, n;
}
const rp = {
  [P]: {},
  type: "array",
  toString() {
    return `arrayOf(${String(this.elementType)}, ${this.elementCount})`;
  },
  get [ms]() {
    return { argTypes: [this], returnType: this };
  },
  [_t](e, t) {
    if (t.length > 1)
      throw new oe("Array schemas should always be called with at most 1 argument");
    if (!t[0])
      return e.gen.typeInstantiation(this, []);
    const n = Ot(e, t[0], this);
    return n.value instanceof ri ? e.gen.typeInstantiation(this, n.value.elements) : R(
      e.resolveSnippet(n).value,
      this,
      // A new array, so not a reference.
      /* origin */
      Pc(n.origin),
      n.possibleSideEffects
    );
  }
};
Object.setPrototypeOf(rp, Function.prototype);
const ry = (e) => ({
  argTypes: [e],
  returnType: e
}), tu = (...e) => {
  const t = An(e) ?? e;
  return {
    argTypes: t,
    returnType: t[0]
  };
};
// @__NO_SIDE_EFFECTS__
function rt(e) {
  return (...t) => {
    const n = An(t, e);
    if (!n)
      throw new pn(t, e);
    return {
      argTypes: n,
      returnType: n[0]
    };
  };
}
function sp(e) {
  return (t, ...n) => {
    let r = t;
    for (const s of n)
      r = e(r, s);
    return r;
  };
}
function ip(e) {
  return (t, [n, ...r]) => {
    let s = te`${n}`;
    for (const i of r)
      s = te`${e}(${s}, ${i})`;
    return s;
  };
}
const sy = [A, zt, Oo], Go = [Re, dt, Me, en, Dn, tn], je = [...sy, ...Go], iy = [Ce, H], oy = [lt, Tt, ft, Xe, Be, He], ay = [...iy, ...oy];
function cy(e) {
  return xe(e, ar), ze(Math.abs, [e]);
}
const me = /* @__PURE__ */ ne({
  name: "abs",
  signature: ry,
  normalImpl: cy,
  codegenImpl: (e, [t]) => te`abs(${t})`,
  sideEffects: !1
});
function uy(e) {
  return xe(e, nt), ze(Math.acos, [e]);
}
const Qa = /* @__PURE__ */ ne({
  name: "acos",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: uy,
  codegenImpl: (e, [t]) => te`acos(${t})`,
  sideEffects: !1
});
function ly(e) {
  return xe(e, nt), ze(Math.acosh, [e]);
}
const dy = /* @__PURE__ */ ne({
  name: "acosh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: ly,
  codegenImpl: (e, [t]) => te`acosh(${t})`,
  sideEffects: !1
});
function fy(e) {
  return xe(e, nt), ze(Math.asin, [e]);
}
const py = /* @__PURE__ */ ne({
  name: "asin",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: fy,
  codegenImpl: (e, [t]) => te`asin(${t})`,
  sideEffects: !1
});
function hy(e) {
  return xe(e, nt), ze(Math.asinh, [e]);
}
const my = /* @__PURE__ */ ne({
  name: "asinh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: hy,
  codegenImpl: (e, [t]) => te`asinh(${t})`,
  sideEffects: !1
});
function yy(e) {
  return xe(e, nt), ze(Math.atan, [e]);
}
const gy = /* @__PURE__ */ ne({
  name: "atan",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: yy,
  codegenImpl: (e, [t]) => te`atan(${t})`,
  sideEffects: !1
});
function _y(e) {
  return xe(e, nt), ze(Math.atanh, [e]);
}
const wy = /* @__PURE__ */ ne({
  name: "atanh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: _y,
  codegenImpl: (e, [t]) => te`atanh(${t})`,
  sideEffects: !1
});
function by(e, t) {
  return xe([e, t], nt), bt(e, t), ze(Math.atan2, [e, t]);
}
const ec = /* @__PURE__ */ ne({
  name: "atan2",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: by,
  codegenImpl: (e, [t, n]) => te`atan2(${t}, ${n})`,
  sideEffects: !1
});
function xy(e) {
  return xe(e, nt), ze(Math.ceil, [e]);
}
const op = /* @__PURE__ */ ne({
  name: "ceil",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: xy,
  codegenImpl: (e, [t]) => te`ceil(${t})`,
  sideEffects: !1
});
function vy(e, t, n) {
  return xe([e, t, n], ar), bt(e, t, n), ze(qc, [e, t, n]);
}
const ln = /* @__PURE__ */ ne({
  name: "clamp",
  signature: tu,
  normalImpl: vy,
  codegenImpl: (e, [t, n, r]) => te`clamp(${t}, ${n}, ${r})`,
  sideEffects: !1
});
function Ty(e) {
  return xe(e, nt), ze(Math.cos, [e]);
}
const fn = /* @__PURE__ */ ne({
  name: "cos",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Ty,
  codegenImpl: (e, [t]) => te`cos(${t})`,
  sideEffects: !1
});
function Sy(e) {
  return xe(e, nt), ze(Math.cosh, [e]);
}
const Ey = /* @__PURE__ */ ne({
  name: "cosh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Sy,
  codegenImpl: (e, [t]) => te`cosh(${t})`,
  sideEffects: !1
}), $y = /* @__PURE__ */ ne({
  name: "countLeadingZeros",
  signature: /* @__PURE__ */ rt(ay),
  normalImpl: "CPU implementation for countLeadingZeros not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
  codegenImpl: (e, [t]) => te`countLeadingZeros(${t})`,
  sideEffects: !1
}), Ws = /* @__PURE__ */ ne({
  name: "cross",
  signature: /* @__PURE__ */ rt([dt, Dn]),
  normalImpl: (e, t) => (xe([e, t], b1), bt(e, t), jn.cross[e.kind](e, t)),
  codegenImpl: (e, [t, n]) => te`cross(${t}, ${n})`,
  sideEffects: !1
});
function Py(e, t) {
  return xe([e, t], nt), bt(e, t), typeof e == "number" && typeof t == "number" ? Math.abs(e - t) : be(Ct(e, t));
}
const Or = /* @__PURE__ */ ne({
  name: "distance",
  signature: (...e) => {
    const t = An(e, je);
    if (!t)
      throw new pn(e, je);
    return {
      argTypes: t,
      returnType: af(t[0]) ? zt : A
    };
  },
  normalImpl: Py,
  codegenImpl: (e, [t, n]) => te`distance(${t}, ${n})`,
  sideEffects: !1
}), ie = /* @__PURE__ */ ne({
  name: "dot",
  signature: (...e) => ({
    argTypes: e,
    returnType: e[0].primitive
  }),
  normalImpl: (e, t) => (xe([e, t], ar, !0), bt(e, t), jn.dot[e.kind](e, t)),
  codegenImpl: (e, [t, n]) => te`dot(${t}, ${n})`,
  sideEffects: !1
});
function My(e) {
  return xe(e, nt), ze(Math.exp, [e]);
}
const tc = /* @__PURE__ */ ne({
  name: "exp",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: My,
  codegenImpl: (e, [t]) => te`exp(${t})`,
  sideEffects: !1
});
function Ay(e) {
  return xe(e, nt), ze(Math.floor, [e]);
}
const ts = /* @__PURE__ */ ne({
  name: "floor",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Ay,
  codegenImpl: (e, [t]) => te`floor(${t})`,
  sideEffects: !1
});
function Iy(e) {
  return xe(e, nt), ze((t) => t - Math.floor(t), [e]);
}
const Kr = /* @__PURE__ */ ne({
  name: "fract",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Iy,
  codegenImpl: (e, [t]) => te`fract(${t})`,
  sideEffects: !1
});
function Uy(e) {
  return xe(e, nt), typeof e == "number" ? Math.abs(e) : jn.length[e.kind](e);
}
const be = /* @__PURE__ */ ne({
  name: "length",
  signature: (e) => {
    const t = An([e], je);
    if (!t)
      throw new pn([e], je);
    return {
      argTypes: t,
      returnType: af(t[0]) ? zt : A
    };
  },
  normalImpl: Uy,
  codegenImpl: (e, [t]) => te`length(${t})`,
  sideEffects: !1
});
function ky(e) {
  return xe(e, nt), ze(Math.log, [e]);
}
const ai = /* @__PURE__ */ ne({
  name: "log",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: ky,
  codegenImpl: (e, [t]) => te`log(${t})`,
  sideEffects: !1
});
function Oy(e) {
  return xe(e, nt), ze(Math.log2, [e]);
}
const zy = /* @__PURE__ */ ne({
  name: "log2",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Oy,
  codegenImpl: (e, [t]) => te`log2(${t})`,
  sideEffects: !1
});
function Dy(e, t) {
  return xe([e, t], ar), bt(e, t), ze(Math.max, [e, t]);
}
const se = /* @__PURE__ */ ne({
  name: "max",
  signature: tu,
  normalImpl: sp(Dy),
  codegenImpl: ip("max"),
  sideEffects: !1
});
function Gy(e, t) {
  return xe([e, t], ar), bt(e, t), ze(Math.min, [e, t]);
}
const fe = /* @__PURE__ */ ne({
  name: "min",
  signature: tu,
  normalImpl: sp(Gy),
  codegenImpl: ip("min"),
  sideEffects: !1
});
function Cy(e, t, n) {
  return xe([e, t, n], nt), typeof n == "number" ? bt(e, t) : bt(e, t, n), ze((r, s, i) => r * (1 - i) + s * i, [e, ...ia([t, n])]);
}
const mt = /* @__PURE__ */ ne({
  name: "mix",
  signature: (e, t, n) => {
    if (e.type.startsWith("vec") && !n.type.startsWith("vec")) {
      const s = An([n], [e.primitive]);
      if (!s)
        throw new pn([n], [e.primitive]);
      return { argTypes: [e, t, s[0]], returnType: e };
    }
    const r = An([e, t, n], je);
    if (!r)
      throw new pn([e, t, n], je);
    return { argTypes: r, returnType: r[0] };
  },
  normalImpl: Cy,
  codegenImpl: (e, [t, n, r]) => te`mix(${t}, ${n}, ${r})`,
  sideEffects: !1
}), yn = /* @__PURE__ */ ne({
  name: "normalize",
  signature: /* @__PURE__ */ rt(Go),
  normalImpl: (e) => {
    xe(e, nt);
    const t = be(e);
    return ze((n) => n / t, [e]);
  },
  codegenImpl: (e, [t]) => te`normalize(${t})`,
  sideEffects: !1
});
function ap(e, t) {
  return xe([e, t], nt), bt(e, t), ze((n, r) => n ** r, [e, t]);
}
const bs = /* @__PURE__ */ ne({
  name: "pow",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: ap,
  codegenImpl: (e, [t, n]) => te`pow(${t}, ${n})`,
  sideEffects: !1
}), pl = /* @__PURE__ */ ne({
  name: "pow",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: ap,
  codegenImpl: (e, [t, n], r) => {
    const s = (u, ...f) => R(e.gen.emitCall(u, [], f), r, "runtime", f.some((y) => y.possibleSideEffects)), i = Je(n)?.value ?? NaN, o = un(i) && i.every((u) => u === i[0]) ? i[0] : i;
    if (typeof o != "number" || !Number.isInteger(o))
      return e.gen.emitCall("pow", [], [t, n]);
    if (t.possibleSideEffects)
      return e.gen.emitCall("pow", [], [o % 2 === 0 ? s("abs", t) : t, n]);
    if (o === 0)
      return e.resolveSnippet(ea(ze(() => 1, [i]), n)).value;
    if (o === 1)
      return e.resolveSnippet(t).value;
    if (o === 2)
      return e.gen.emitBinaryOp(t, "*", t);
    const a = s("pow", s("abs", t), n);
    return o % 2 === 0 ? a.value : e.gen.emitBinaryOp(s("sign", t), "*", a);
  },
  sideEffects: !1
}), hl = /* @__PURE__ */ ne({
  name: "reflect",
  signature: (...e) => {
    const t = An(e, Go);
    if (!t)
      throw new pn(e, Go);
    return {
      argTypes: t,
      returnType: t[0]
    };
  },
  normalImpl: (e, t) => (xe([e, t], nt, !0), bt(e, t), Ct(e, Ms(2 * ie(t, e), t))),
  codegenImpl: (e, [t, n]) => te`reflect(${t}, ${n})`,
  sideEffects: !1
});
function By(e) {
  return xe(e, nt), ze((t) => qc(t, 0, 1), [e]);
}
const Oe = /* @__PURE__ */ ne({
  name: "saturate",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: By,
  codegenImpl: (e, [t]) => e.gen.emitCall("saturate", [], [t]),
  sideEffects: !1
});
function Ny(e) {
  return xe(e, Hc), ze(Math.sign, [e]);
}
const ht = /* @__PURE__ */ ne({
  name: "sign",
  signature: (e) => {
    const t = [...je, Ce, lt, Tt, ft], n = An([e], t)?.[0];
    if (!n)
      throw new pn([e], t);
    return { argTypes: [n], returnType: n };
  },
  normalImpl: Ny,
  codegenImpl: (e, [t]) => te`sign(${t})`,
  sideEffects: !1
});
function Ly(e) {
  return xe(e, nt), ze(Math.sin, [e]);
}
const gn = /* @__PURE__ */ ne({
  name: "sin",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Ly,
  codegenImpl: (e, [t]) => te`sin(${t})`,
  sideEffects: !1
});
function Ry(e) {
  return xe(e, nt), ze(Math.sinh, [e]);
}
const Fy = /* @__PURE__ */ ne({
  name: "sinh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Ry,
  codegenImpl: (e, [t]) => te`sinh(${t})`,
  sideEffects: !1
});
function Yy(e, t, n) {
  return xe([e, t, n], nt), bt(e, t, n), ze(p1, [e, t, n]);
}
const Yn = /* @__PURE__ */ ne({
  name: "smoothstep",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Yy,
  codegenImpl: (e, [t, n, r]) => te`smoothstep(${t}, ${n}, ${r})`,
  sideEffects: !1
});
function Vy(e) {
  return xe(e, nt), ze(Math.sqrt, [e]);
}
const dn = /* @__PURE__ */ ne({
  name: "sqrt",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Vy,
  codegenImpl: (e, [t]) => te`sqrt(${t})`,
  sideEffects: !1
});
function Wy(e, t) {
  if (xe([e, t], nt), bt(e, t), typeof e == "number")
    return e <= t ? 1 : 0;
  throw new br("CPU implementation for step on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
const ml = /* @__PURE__ */ ne({
  name: "step",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: Wy,
  codegenImpl: (e, [t, n]) => te`step(${t}, ${n})`,
  sideEffects: !1
});
function jy(e) {
  if (xe(e, nt), typeof e == "number")
    return Math.tan(e);
  throw new br("CPU implementation for tan on vectors not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues");
}
const nc = /* @__PURE__ */ ne({
  name: "tan",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: jy,
  codegenImpl: (e, [t]) => te`tan(${t})`,
  sideEffects: !1
});
function qy(e) {
  return xe(e, nt), ze(Math.tanh, [e]);
}
const rc = /* @__PURE__ */ ne({
  name: "tanh",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: qy,
  codegenImpl: (e, [t]) => te`tanh(${t})`,
  sideEffects: !1
}), Xy = /* @__PURE__ */ ne({
  name: "trunc",
  signature: /* @__PURE__ */ rt(je),
  normalImpl: "CPU implementation for trunc not implemented yet. Please submit an issue at https://github.com/software-mansion/TypeGPU/issues",
  codegenImpl: (e, [t]) => te`trunc(${t})`,
  sideEffects: !1
});
function sc(e) {
  return un(e) || Sn(e) ? Ec(e)(e) : Array.isArray(e) ? e.map(sc) : typeof e == "object" && e !== null ? Object.fromEntries(Object.entries(e).map(([t, n]) => [t, sc(n)])) : e;
}
function Vs(e) {
  return e.type.includes("2") ? En : e.type.includes("3") ? $n : Pn;
}
const Hy = /* @__PURE__ */ ne({
  name: "allEq",
  signature: (...e) => ({ argTypes: e, returnType: ke }),
  normalImpl: (e, t) => sg(Li(e, t)),
  codegenImpl: (e, [t, n]) => te`all(${e.gen.emitBinaryOp(t, "==", n)})`,
  sideEffects: !1
}), Li = (e, t) => (xe([e, t], Rf), bt(e, t), sa((n, r) => n === r, [e, t])), Ky = /* @__PURE__ */ ne({
  name: "eq",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: Li,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "==", n),
  sideEffects: !1
}), Zy = /* @__PURE__ */ ne({
  name: "ne",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: (e, t) => Ar(Li(e, t)),
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "!=", n),
  sideEffects: !1
}), ua = (e, t) => (xe([e, t], ar), bt(e, t), sa((n, r) => n < r, [e, t])), Jy = /* @__PURE__ */ ne({
  name: "lt",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: ua,
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "<", n),
  sideEffects: !1
}), Qy = /* @__PURE__ */ ne({
  name: "le",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: (e, t) => cp(ua(e, t), Li(e, t)),
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, "<=", n),
  sideEffects: !1
}), eg = /* @__PURE__ */ ne({
  name: "gt",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: (e, t) => rg(Ar(ua(e, t)), Ar(Li(e, t))),
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, ">", n),
  sideEffects: !1
}), tg = /* @__PURE__ */ ne({
  name: "ge",
  signature: (...e) => ({
    argTypes: e,
    returnType: Vs(e[0])
  }),
  normalImpl: (e, t) => Ar(ua(e, t)),
  codegenImpl: (e, [t, n]) => e.gen.emitBinaryOp(t, ">=", n),
  sideEffects: !1
});
function Ar(e) {
  return xe(e, Gi), sa((t) => !t, [e]);
}
const ng = /* @__PURE__ */ ne({
  name: "not",
  signature: (e) => {
    if (!Er(e) && !Tc(e))
      throw new pn([e], [ke, En, $n, Pn]);
    return {
      argTypes: [e],
      returnType: e
    };
  },
  normalImpl: Ar,
  codegenImpl: (e, [t]) => te`!(${t})`,
  sideEffects: !1
}), cp = (e, t) => (xe([e, t], Gi), bt(e, t), sa((n, r) => n || r, [e, t])), rg = (e, t) => Ar(cp(Ar(e), Ar(t))), sg = (e) => (xe(e, Gi), typeof e == "boolean" ? e : jn.all[e.kind](e));
function ig(e, t, n) {
  if (xe([e, t], Rf), bt(e, t), xe(n, Gi), typeof n == "boolean")
    return sc(n ? t : e);
  if (!un(e) || e.length !== n.length)
    throw new oe(`Select shape '(${In(e)}, ${In(t)}, ${In(n)})' is invalid.`);
  return ze((r, s, i) => i ? s : r, [e, t, n]);
}
const _o = [
  A,
  zt,
  Ce,
  H,
  ke,
  Re,
  dt,
  Me,
  en,
  Dn,
  tn,
  lt,
  Tt,
  ft,
  Xe,
  Be,
  He,
  En,
  $n,
  Pn
], Us = /* @__PURE__ */ ne({
  name: "select",
  signature: (e, t, n) => {
    const [r, s] = An([e, t], _o) ?? [e, t];
    return { argTypes: [r, s, n], returnType: r };
  },
  normalImpl: ig,
  codegenImpl: (e, [t, n, r]) => {
    const s = e.gen.emitCall("select", [], [t, n, r]);
    if (!_o.includes(t.dataType) || !_o.includes(n.dataType))
      throw new Error(`'${s}' is invalid, std.select requires both branches to be either scalars or vectors.`);
    if (t.dataType !== n.dataType) {
      const i = e.resolve(t.dataType), o = e.resolve(n.dataType);
      throw new Error(`'${s}' is invalid, std.select requires both branches to be the same type, got [${i.value}, ${o.value}].`);
    }
    return s;
  },
  sideEffects: !1
});
function up() {
  return {
    [P]: {},
    type: "sampler",
    [Ls]: void 0
  };
}
function lp() {
  return {
    [P]: {},
    type: "sampler_comparison",
    [Ls]: void 0
  };
}
function dp(e) {
  return !!e[P] && e.type === "sampler";
}
function fp(e) {
  return !!e[P] && e.type === "sampler_comparison";
}
function la(e) {
  return typeof e?.format == "string";
}
function og(e, t) {
  const n = [];
  if (Fs(e)) {
    if (!la(t))
      throw new Error("Shader expected a single attribute, not a record of attributes to be passed in.");
    return n.push(t._layout), {
      usedVertexLayouts: n,
      bufferDefinitions: [
        {
          arrayStride: t._layout.stride,
          stepMode: t._layout.stepMode,
          attributes: [
            {
              format: t.format,
              offset: t.offset,
              shaderLocation: nr(e) ?? 0
            }
          ]
        }
      ]
    };
  }
  const r = [], s = /* @__PURE__ */ new WeakMap();
  let i = 0;
  for (const [o, a] of Object.entries(e)) {
    if (wr(a))
      continue;
    const u = t[o];
    if (!u)
      throw new Error(`An attribute by the name of '${o}' was not provided to the shader.`);
    const f = u._layout;
    let y = s.get(f);
    y || (n.push(f), y = [], r.push({
      arrayStride: f.stride,
      stepMode: f.stepMode,
      attributes: y
    }), s.set(f, y)), i = nr(a) ?? i, y.push({
      format: u.format,
      offset: u.offset,
      shaderLocation: i++
    });
  }
  return { usedVertexLayouts: n, bufferDefinitions: r };
}
const ag = [
  "bool",
  "f32",
  "f16",
  "i32",
  "u32",
  "vec2f",
  "vec3f",
  "vec4f",
  "vec2h",
  "vec3h",
  "vec4h",
  "vec2i",
  "vec3i",
  "vec4i",
  "vec2u",
  "vec3u",
  "vec4u",
  "vec2<bool>",
  "vec3<bool>",
  "vec4<bool>",
  "mat2x2f",
  "mat3x3f",
  "mat4x4f",
  "texture_external"
];
function cg(e) {
  return ag.includes(e.type);
}
function ic(e, [t, n]) {
  return `  ${si(n)}${t}: ${e.resolve(n).value},
`;
}
function ug(e, t) {
  if (t[P].isAbstruct)
    throw new Error("Cannot resolve abstract struct types to WGSL.");
  const n = e.makeUniqueIdentifier(W(t), "global");
  return e.addDeclaration(`struct ${n} {
${Object.entries(t.propTypes).map((r) => ic(e, r)).join("")}}`, n), n;
}
function lg(e, t) {
  const n = e.makeUniqueIdentifier(W(t), "global");
  return e.addDeclaration(`struct ${n} {
${Object.entries(t.propTypes).map((r) => la(r[1]) ? ic(e, [r[0], _r[r[1].format]]) : ic(e, r)).join("")}
}`, n), n;
}
function dg(e, t) {
  const n = e.resolve(t.elementType).value;
  return t.elementCount === 0 ? `array<${n}>` : `array<${n}, ${t.elementCount}>`;
}
function fg(e, t) {
  const n = e.resolve(la(t.elementType) ? _r[t.elementType.format] : t.elementType).value;
  return t.elementCount === 0 ? `array<${n}>` : `array<${n}, ${t.elementCount}>`;
}
function pp(e, t) {
  if (Qo(t))
    return t.type === "unstruct" ? lg(e, t) : t.type === "disarray" ? fg(e, t) : t.type === "loose-decorated" ? e.resolve(la(t.inner) ? _r[t.inner.format] : t.inner).value : e.resolve(_r[t.type]).value;
  if (cg(t))
    return t.type;
  if (t.type === "struct")
    return ug(e, t);
  if (t.type === "array")
    return dg(e, t);
  if (t.type === "atomic")
    return `atomic<${pp(e, t.inner)}>`;
  if (t.type === "decorated")
    return e.resolve(t.inner).value;
  if (t.type === "ptr")
    return t.addressSpace === "storage" ? `ptr<storage, ${e.resolve(t.inner).value}, ${t.access === "read-write" ? "read_write" : t.access}>` : `ptr<${t.addressSpace}, ${e.resolve(t.inner).value}>`;
  if (t.type === "abstractInt" || t.type === "abstractFloat" || t.type === "void" || t.type === "u16")
    throw new Error(`${t.type} has no representation in WGSL`);
  if (Hr(t))
    return `${t.type}<${t.format}, ${Ci[t.access]}>`;
  if (oi(t))
    return t.type.startsWith("texture_depth") ? t.type : `${t.type}<${t.sampleType.type}>`;
  if (fp(t) || dp(t))
    return t.type;
  Io(t, "resolveData");
}
class hp {
  [P] = !0;
  snippet;
  constructor(t) {
    this.snippet = t;
  }
  [_n]() {
    const t = Je(this.snippet);
    return t ? { comptime: !0, value: t.value } : { comptime: !1 };
  }
  [We](t) {
    return t.resolveSnippet(this.snippet);
  }
}
const wo = (() => {
  function e(n) {
    return n;
  }
  const t = e;
  return _e(t, "unroll"), t.toString = () => "unroll", t[P] = !0, t[_t] = (n, [r]) => ea(new hp(r), r), t;
})(), yl = /* @__PURE__ */ new Map([
  // -- one to one Math to WGSL correlation --
  [Math.abs, me],
  [Math.acos, Qa],
  [Math.acosh, dy],
  [Math.asin, py],
  [Math.asinh, my],
  [Math.atan, gy],
  [Math.atan2, ec],
  [Math.atanh, wy],
  [Math.ceil, op],
  [Math.cos, fn],
  [Math.cosh, Ey],
  [Math.exp, tc],
  [Math.floor, ts],
  [Math.fround, A],
  [Math.clz32, $y],
  [Math.trunc, Xy],
  [Math.log, ai],
  [Math.log2, zy],
  [Math.pow, bs],
  [Math.sign, ht],
  [Math.sin, gn],
  [Math.sinh, Fy],
  [Math.sqrt, dn],
  [Math.tan, nc],
  [Math.tanh, rc],
  // -- varying in Math and two arg in WGSL, but we support varying in std --
  [Math.max, se],
  [Math.min, fe]
  // -- possible if we extend std --
  // [Math.cbrt, ???],
  // [Math.log10, ???],
  // [Math.log1p, ???],
  // [Math.f16round, ???],
  // [Math.hypot, ???],
  // [Math.expm1, ???],
  // -- skipped --
  // [Math.random, ???],
  // [Math.imul, ???],
  // [Math.round, ???], // round(2.5) is 3 in JS and 2 in WGSL
]), pg = () => [console.log, console.debug, console.info, console.warn, console.error, console.clear], gl = (e) => jt(e) && Et(e.inner) ? e.inner.elementCount : 0, hg = /* @__PURE__ */ ne({
  name: "arrayLength",
  signature: (e) => {
    const t = jt(e) ? e : Lc(e);
    return {
      argTypes: [t],
      returnType: gl(t) > 0 ? Tf : H
    };
  },
  normalImpl: (e) => Ef(e) ? e.$.length : e.length,
  codegenImpl(e, [t]) {
    const n = gl(t.dataType);
    return n > 0 ? `${n}` : e.gen.emitCall("arrayLength", [], [t]);
  },
  sideEffects: !1
});
$t((e, t, n = 1) => {
  if (t === void 0 && (t = e, e = 0), !Number.isInteger(e))
    throw new Error(`'start' must be an integer, got ${e}`);
  if (!Number.isInteger(t))
    throw new Error(`'end' must be an integer, got ${t}`);
  if (!Number.isInteger(n) || n === 0)
    throw new Error(`'step' must be a non-zero integer, got ${n}`);
  const r = [];
  if (r.start = e, r.end = t, r.step = n, Math.sign(n) !== Math.sign(t - e))
    return r;
  if (n > 0)
    for (let s = e; s < t; s += n)
      r.push(s);
  if (n < 0)
    for (let s = e; s > t; s += n)
      r.push(s);
  return r;
});
function oc(e) {
  return Array.isArray(e) && "start" in e && "end" in e && "step" in e;
}
function mg(e) {
  return e.origin === "constant-immutable-def" ? "const" : "let";
}
function _l(e, t) {
  const n = oa(e, t);
  if (!n)
    throw new oe("`for ... of ...` loops only support array or vector iterables");
  return n;
}
function yg(e, t) {
  let n = e.dataType;
  if (n === Ge)
    throw new oe(`The elements in iterable '${gt(t)}' are of unknown type`);
  if (Rn(e.dataType) || !Ac(e.origin))
    return n;
  if (!jt(n)) {
    const r = Rc(e.origin, mn(n));
    ot(r !== void 0, `Creating pointer type from origin ${e.origin}`), n = r;
  }
  return Sf(n);
}
function gg(e, t, n = !1) {
  const { value: r, dataType: s } = t;
  if (oc(r)) {
    const { start: o, end: a, step: u } = r, f = [o, a, u].every((y) => y >= 0) ? H : Ce;
    return {
      start: R(o, f, "constant", !1),
      end: R(a, f, "constant", !1),
      step: R(u, f, "constant", !1),
      comparison: u < 0 ? ">" : "<"
    };
  }
  if (t.possibleSideEffects)
    throw new Error("`for ... of ...` loops do not support iterables with possible side effects. Store the iterable in a variable first.");
  if (!n && !Qn(t))
    throw new Error("`for ... of ...` loops only support std.range or iterables stored in variables.\n-----\nYou can wrap iterable with `tgpu.unroll(...)`. If iterable is known at comptime, the loop will be unrolled.\n-----");
  const i = {
    start: R(0, H, "constant", !1),
    step: R(1, H, "constant", !1),
    comparison: "<"
  };
  if (Et(s))
    return {
      ...i,
      end: s.elementCount > 0 ? R(s.elementCount, H, "constant", !1) : hg[_t](e, [t])
    };
  if (Ke(s))
    return {
      ...i,
      end: R(s.componentCount, H, "constant", !1)
    };
  if (n) {
    if (Array.isArray(r))
      return {
        ...i,
        end: R(r.length, H, "constant", !1)
      };
    if (r instanceof ri)
      return {
        ...i,
        end: R(r.elements.length, H, "constant", !1)
      };
  }
  throw new oe("`for ... of ...` loops only support array or vector iterables");
}
class Co {
  #t;
  #e;
  constructor(t) {
    this.#e = t;
  }
  static {
    Co.prototype[P] = !0, cr(Tr(Co.prototype, {
      asString() {
        return `declare: ${this.#e}`;
      },
      resolve(t) {
        const n = Qf(t, this.#t ?? {}, this.#e);
        return t.addDeclaration(n), R(
          "",
          St,
          /* origin */
          "constant"
        );
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            St,
            /* origin */
            "constant",
            /* possibleSideEffects */
            !1
          );
        }
      },
      normalMode: { get() {
      } }
    });
  }
  $uses(t) {
    if (this.#t !== void 0)
      throw new Error("Cannot call '$uses' multiple times. If you wish to override dependencies, use slots or accessors instead.");
    return this.#t = t, this;
  }
}
const { NodeTypeCatalog: Te } = yf, _g = [
  "==",
  "!=",
  "===",
  "!==",
  "<",
  "<=",
  ">",
  ">=",
  "<<",
  ">>",
  ">>>",
  "+",
  "-",
  "*",
  "/",
  "%",
  "|",
  "^",
  "&"
], wg = ["&&", "||", "==", "!=", "===", "!==", "<", "<=", ">", ">="], bg = {
  "===": Ky.toString(),
  "!==": Zy.toString(),
  "<": Jy.toString(),
  "<=": Qy.toString(),
  ">": eg.toString(),
  ">=": tg.toString()
}, xg = ["<<", ">>", "<<=", ">>=", ">>>", ">>>="], vg = {
  //
  // binary
  //
  "===": "==",
  "!==": "!=",
  ">>>": ">>",
  get in() {
    throw new Error("The `in` operator is unsupported in TypeGPU functions.");
  },
  get instanceof() {
    throw new Error("The `instanceof` operator is unsupported in TypeGPU functions.");
  },
  get "|>"() {
    throw new Error("The `|>` operator is unsupported in TypeGPU functions.");
  },
  //
  // logical
  //
  get "??"() {
    throw new Error("The `??` operator is unsupported in TypeGPU functions.");
  },
  //
  // assignment
  //
  ">>>=": ">>=",
  get "**="() {
    throw new Error("The `**=` operator is unsupported in TypeGPU functions.");
  },
  get "??="() {
    throw new Error("The `??=` operator is unsupported in TypeGPU functions.");
  },
  get "&&="() {
    throw new Error("The `&&=` operator is unsupported in TypeGPU functions.");
  },
  get "||="() {
    throw new Error("The `||=` operator is unsupported in TypeGPU functions.");
  }
};
function wl(e, t, n) {
  return n ? wg.includes(t) ? ke : t === "=" ? n : e : t === "!" ? ke : e;
}
const Tg = {
  "-": Xr[_t].bind(Xr),
  void: () => R(void 0, St, "constant", !1),
  "!": (e, [t]) => {
    if (t === void 0)
      throw new Error("The unary operator `!` expects 1 argument, but 0 were provided.");
    const n = Je(t);
    if (n)
      return R(!n.value, ke, "constant", !1);
    const r = e.resolveSnippet(t).value;
    if (!Er(t.dataType))
      throw new oe(`Unary operator ! requires boolean operand. Got '${gt(t)}' of type ${String(t.dataType)}.${Tc(t.dataType) ? ` For component-wise negation, use 'std.${ng.toString()}'.` : ""}`);
    return R(`!(${r})`, ke, "runtime", t.possibleSideEffects);
  }
}, Sg = {
  "+": qa[_t].bind(qa),
  "-": Ct[_t].bind(Ct),
  "*": Ms[_t].bind(Ms),
  "/": ii[_t].bind(ii),
  "**": pl[_t].bind(pl)
}, bl = {
  private: "private",
  workgroup: "workgroup",
  uniform: "uniform",
  mutable: "storage, read_write",
  readonly: "storage, read",
  immediate: "immediate"
}, xl = 2, dr = R("default", Ge, "constant");
function vl(e, t, n) {
  return n == null || typeof n == "string" ? "" : `
-----
- Try using or defining a schema that matches your desired value the most, and wrap the value with it: '${e} = Schema(${t})'
-----`;
}
function Tl(e) {
  return oi(e) || Hr(e) || Zf(e) || dp(e) || fp(e);
}
class nu {
  #t = void 0;
  // used to detect `continue` and `break` nodes in loop body, as well as label
  // unrolled blocks with comments
  #e = [];
  static {
    nu.prototype.languageKey = "wgsl";
  }
  initGenerator(t) {
    if (this.#t !== void 0)
      throw new Error("Cannot initialize shader generators twice. Create one generator per resolution.");
    this.#t = t;
  }
  get ctx() {
    if (!this.#t)
      throw new Error("WGSL Generator has not yet been initialized. Please call initialize(ctx) before using the generator.");
    return this.#t;
  }
  _block([t, n], r, s) {
    this.ctx.pushBlockScope();
    try {
      if (s) {
        const f = Object.fromEntries(Object.entries(s).map(([y, S]) => [y, Un(S)]));
        this.ctx.setBlockExternals(f);
      }
      let i = "", o = !1, a;
      this.ctx.indent();
      for (const f of n) {
        const y = this._statement(f);
        if (y.code.length > 0 && (i += `${y.code}
`), o ||= y.definesInNearestScope ?? !1, y.endsWithControlFlow !== void 0) {
          a = y.endsWithControlFlow;
          break;
        }
      }
      this.ctx.dedent();
      const u = r && !o;
      return this.ctx.blockDepth === xl && (i = i.replace(/[ ]*return\s*;\s*$/u, "")), i === "" ? { code: "", endsWithControlFlow: a, definesInNearestScope: !1 } : u ? {
        code: this.ctx.getDedented(i.trim()),
        endsWithControlFlow: a,
        definesInNearestScope: o
      } : {
        code: `{
${i}${this.ctx.pre}}`,
        endsWithControlFlow: a,
        // all defines will be scoped to the newly generated block
        definesInNearestScope: !1
      };
    } finally {
      this.ctx.popBlockScope();
    }
  }
  _blockStatement(t, n) {
    const { code: r, ...s } = this._block(
      t,
      /* allowInlining */
      !0,
      n
    );
    return r === "" ? { ...s, code: "" } : { ...s, code: `${this.ctx.pre}${r}` };
  }
  refVariable(t, n) {
    const r = this.ctx.makeUniqueIdentifier(t, "block"), s = Lc(n), i = R(new $r(R(r, n, "function", !1), s), s, "function", !1);
    return this.ctx.defineVariable(t, i), r;
  }
  /**
   * Creates a variable declaration string.
   * `keyword` may be a placeholder filled in later.
   */
  _emitVarDecl(t, n, r, s) {
    return `${this.ctx.pre}${t} ${n} = ${s};`;
  }
  _identifier(t) {
    if (!t)
      throw new Error("Cannot resolve an empty identifier");
    if (t === "undefined")
      return R(void 0, St, "constant", !1);
    const n = this.ctx.getById(t);
    if (!n)
      throw new Error(`Identifier ${t} not found`);
    return n;
  }
  _emitSwitchStatement(t, n) {
    const r = n.map(([a, u]) => {
      const f = u.at(-1);
      f && /^\s*break\s*;\s*$/.test(f.code) && f.endsWithControlFlow === "break" && u.pop();
      const y = u.map((S) => S.code).join(`
`);
      return { tests: a, resolvedConsequent: y };
    });
    r.flatMap(({ tests: a }) => a).every((a) => a !== dr) && r.push({ tests: [dr], resolvedConsequent: "" });
    const s = r.length === 1 ? r.at(0) : void 0;
    if (Je(t) !== void 0 && s && s.tests.length === 1 && s.tests.at(0) === dr) {
      const { resolvedConsequent: a } = s;
      if (!/\bbreak\b/.test(a))
        return `${this.ctx.pre}{
${this.ctx.getDedented(a)}
${this.ctx.pre}}`;
    }
    this.ctx.indent();
    const i = r.map(({ tests: a, resolvedConsequent: u }) => {
      const f = a.map((y) => y.value === "default" ? "default" : this.ctx.resolveSnippet(y).value).join(", ");
      return `${this.ctx.pre}case ${f}: {
${u}
${this.ctx.pre}}`;
    });
    this.ctx.dedent();
    const o = i.join(`
`);
    return te`${this.ctx.pre}switch ${t} {\n${o}\n${this.ctx.pre}}`;
  }
  /**
   * Generates a call to a logging operation, like `console.log`. Generators of
   * languages that can't log can override it.
   */
  _generateLog(t, n) {
    return this.ctx.generateLog(t, n);
  }
  _callShellless(t, n) {
    const r = Za(t), s = r ? t[Fn]?.pairs ?? [] : [], i = r ? t[P].inner : t;
    return this.ctx.withRenamed(i, W(t), () => this.ctx.withSlots(s, () => {
      const a = this.ctx.shelllessRepo.get(i, n);
      if (!a)
        return;
      const u = n.map((f, y) => {
        const S = a.argTypes[y];
        return Ot(
          this.ctx,
          f,
          S,
          /* verbose */
          !1
        );
      });
      return this.ctx.withResetIndentLevel(() => {
        const f = this.ctx.resolve(a);
        return R(
          te`${f.value}(${u})`,
          f.dataType,
          /* origin */
          "runtime"
        );
      });
    }));
  }
  /**
   * A wrapper for `_expression` that updates `ctx.expectedType` while generating.
   * The result is NOT converted to the expected type.
   */
  _expressionWithTypeSuggestion(t, n) {
    const r = this.ctx.expectedType;
    this.ctx.expectedType = n;
    try {
      return this._expression(t);
    } finally {
      this.ctx.expectedType = r;
    }
  }
  /**
   * Like `_expressionWithTypeSuggestion`, but also tries to convert the result
   * when it does not match the expected type.
   */
  _expressionWithTypeConversion(t, n) {
    const r = this._expressionWithTypeSuggestion(t, n);
    return n instanceof Gn ? r : Ki(Ot(this.ctx, r, n), t);
  }
  /**
   * @param calleeSnippet The snippet the callee was produced from, used for more descriptive errors.
   */
  call(t, n, r) {
    const s = yl.get(t) ?? t;
    if (pg().includes(s))
      return this._generateLog(s, n);
    if (s === Hf)
      throw new Error("Constants cannot be defined within TypeGPU function scope. To address this, move the constant definition outside the function scope.");
    if (I1(s)) {
      if (!n[0])
        throw new oe(`An infix operator '${W(s.operator)}' was called without any arguments`);
      const a = Un(s.lhs), u = n[0];
      return s.operator[_t](this.ctx, [a, u]);
    }
    if (Qs(s)) {
      const a = s[ms];
      let u;
      a ? u = n.map((f, y) => {
        const S = a.argTypes[y];
        if (!S)
          return f;
        const $ = Ot(this.ctx, f, S), C = xf(f);
        return C !== void 0 ? Ki($, C) : $;
      }) : u = n;
      try {
        return s[_t](this.ctx, u);
      } catch (f) {
        throw f instanceof pr ? f : new pr(f, [
          {
            toString: () => `fn:${W(s)}`
          }
        ]);
      }
    }
    if (!$e(s) || Za(s)) {
      const a = this._callShellless(s, n);
      if (a)
        return a;
    }
    const i = Object.getOwnPropertyNames(Math).find((a) => Math[a] === s);
    if (i)
      throw new Error(`Unsupported Math functionality 'Math.${i}()'. Use an std alternative, or implement the function manually.`);
    const o = Object.getOwnPropertyNames(console).find((a) => console[a] === s);
    throw o ? new Error(`Unsupported console functionality 'console.${o}()'.`) : new Error(`Function '${W(s) ?? (r ? gt(r) : String(s))}' is not marked with the 'use gpu' directive and cannot be used in a shader`);
  }
  _expression(t) {
    return Ki(this._expressionImpl(t), t);
  }
  _expressionImpl(t) {
    if (bo(t))
      return this._identifier(Fr(t));
    if (El(t))
      return R(
        Ag(t),
        ke,
        /* origin */
        "constant",
        !1
      );
    if (t[0] === Te.logicalExpr) {
      const [n, r, s, i] = t, o = this._expression(r), a = Je(o);
      if (a) {
        const S = Er(this.ctx.expectedType);
        if (!(s === "&&" ? a.value : !a.value))
          return S ? R(s === "||", ke, "constant", !1) : Un(a.value);
        const C = this._expression(i), z = Je(C);
        if (z) {
          const k = Un(z.value);
          return S ? Ot(this.ctx, k, ke, !1) : k;
        }
        if (C.dataType === Ge)
          throw new oe(`Right-hand side '${gt(C)}' of '${s}' is of unknown type.`);
        return S ? Ot(this.ctx, C, ke, !1) : C;
      }
      const u = this._expression(i);
      if (o.dataType === Ge)
        throw new oe(`Left-hand side '${gt(o)}' of '${s}' is of unknown type.`);
      if (!Je(u) && u.dataType === Ge)
        throw new oe(`Right-hand side '${gt(u)}' of '${s}' is of unknown type.`);
      if (!Er(o.dataType) || !Er(u.dataType))
        throw new oe(`Logical expression '${Le(t)}' requires boolean operands. Got '${String(o.dataType)}' and '${String(u.dataType)}'.`);
      const f = this.ctx.resolveSnippet(o).value, y = this.ctx.resolveSnippet(u).value;
      return R(`(${f} ${s} ${y})`, ke, "runtime", o.possibleSideEffects || u.possibleSideEffects);
    }
    if (t[0] === Te.binaryExpr)
      return this._binaryOrAssignmentExpression(t);
    if (t[0] === Te.assignmentExpr)
      throw new Error(`'${Le(t)}' is invalid because assignment is only allowed as a standalone statement.`);
    if (t[0] === Te.postUpdate)
      throw new Error(`'${Le(t)}' is invalid because update is only allowed as a statement.`);
    if (t[0] === Te.unaryExpr) {
      const [n, r, s] = t, i = this._expression(s), o = Tg[r];
      if (o)
        return o(this.ctx, [i]);
      const a = this.ctx.resolveSnippet(i).value, u = wl(i.dataType, r);
      return R(
        `${r}${a}`,
        u,
        /* origin */
        "runtime",
        i.possibleSideEffects
      );
    }
    if (t[0] === Te.memberAccess) {
      const [n, r, s] = t, i = this._expression(r), o = Fr(s), a = As(i, o);
      if (!a)
        throw new Error(`Property '${o}' not found on '${Le(r)}'`);
      return a;
    }
    if (t[0] === Te.indexAccess) {
      const [n, r, s] = t, i = this._expression(r), o = this._expression(s), a = Mr(
        this.ctx,
        [o],
        [H, Ce],
        /* verbose */
        !1
      )?.[0] ?? o, u = oa(i, a);
      if (!u)
        throw new Error(`Index access '${Le(t)}' is invalid. If the value is an array, to address this, consider one of the following approaches: (1) declare the array using 'tgpu.const', (2) store the array in a buffer, or (3) define the array within the GPU function scope.`);
      return u;
    }
    if (t[0] === Te.numericLiteral) {
      const n = typeof t[1] == "string" ? or(Pg(t[1])) : or(t[1]);
      return ot(n), n;
    }
    if (t[0] === Te.call) {
      const [n, r, s] = t, i = this._expression(r), o = yl.get(i.value) ?? i.value;
      (o === Im || o === wo) && s[0] && this.tryMarkModified(s[0]);
      let a;
      if (Qs(o) && o[ms]) {
        const u = o[ms];
        a = s.map((f, y) => {
          const S = u.argTypes[y];
          if (!S) {
            const $ = u.argTypes.length;
            throw new oe(`Call '${Le(t)}' is invalid, the function expected at most ${$} argument${$ === 1 ? "" : "s"}`);
          }
          return this._expressionWithTypeSuggestion(f, S);
        });
      } else
        a = s.map((u) => this._expression(u));
      return this.call(o, a, i);
    }
    if (t[0] === Te.objectExpr) {
      const n = Array.isArray(t[1]) ? t[1] : Object.entries(t[1]).map(([o, a]) => [o, a, !1]), r = /* @__PURE__ */ new Map(), s = (o) => {
        const a = this._resolveObjectPropertyKey(o), u = r.get(a);
        if (u)
          throw new oe(`Duplicate object property key found: '${go(u)}' and '${go(o)}'.`);
        return r.set(a, o), a;
      }, i = this.ctx.expectedType;
      if (i instanceof Gn) {
        const o = n.map((y) => {
          const S = s(y), $ = y[1];
          let C = i.accessProp(S), z;
          if (C)
            z = this._expressionWithTypeConversion($, C.type);
          else {
            if (z = this._expression($), z.dataType === Ge)
              throw new oe(`Value '${gt(z)}' of property '${S}' in object literal is of unknown type.`);
            C = i.provideProp(S, Vr(mn(z.dataType)));
          }
          return [C.prop, z];
        }), a = Object.fromEntries(o), u = i.completeStruct, f = Bu(this.ctx, u, a);
        return R(
          te`${this.ctx.resolve(i).value}(${f})`,
          u,
          /* origin */
          "runtime"
        );
      }
      if (wt(i)) {
        const o = {}, a = [];
        for (const y of n) {
          const S = s(y), $ = y[1], C = i.propTypes[S];
          if (C === void 0) {
            this._expression($);
            continue;
          }
          const z = this._expressionWithTypeConversion($, C);
          o[S] = z, z.possibleSideEffects && a.push(S);
        }
        for (const y of Object.keys(i.propTypes))
          if (o[y] === void 0)
            throw new oe(`Missing property ${y} in object literal for struct ${i}`);
        const u = Object.keys(i.propTypes).filter((y) => o[y].possibleSideEffects);
        a.some((y, S) => y !== u[S]);
        const f = Bu(this.ctx, i, o);
        return R(
          te`${this.ctx.resolve(i).value}(${f})`,
          i,
          /* origin */
          "runtime",
          f.some((y) => y.possibleSideEffects)
        );
      }
      throw new oe(`No target type could be inferred for object '${Le(t)}', please wrap the object in the corresponding schema.`);
    }
    if (t[0] === Te.arrayExpr) {
      const [n, r] = t, s = this.ctx.expectedType;
      let i, o;
      if (Et(s)) {
        if (i = s.elementType, o = r.map((f) => this._expressionWithTypeConversion(f, i)), o.length !== s.elementCount)
          throw new oe(`Cannot create value of type '${s}' from an array of length: ${o.length}`);
      } else {
        const f = r.map((S) => this._expression(S));
        if (f.length === 0)
          throw new oe("Cannot infer the type of an empty array literal.");
        const y = Mr(this.ctx, f);
        if (!y)
          throw new oe(`Values '${Le(t)}' cannot be automatically converted to a common type. Consider wrapping the array in an appropriate schema`);
        o = y, i = mn(o[0]?.dataType);
      }
      const a = kn(i, o.length), u = o.every((f) => f.origin === "constant");
      return R(
        new ri(a, o),
        a,
        /* origin */
        u ? "constant" : "runtime",
        o.some((f) => f.possibleSideEffects)
      );
    }
    if (t[0] === Te.conditionalExpr) {
      const [n, r, s, i] = t, o = this._expression(r), a = Je(o);
      if (a)
        return a.value ? this._expression(s) : this._expression(i);
      {
        const u = Ot(this.ctx, o, ke, !1), f = this._expression(s), y = this._expression(i), [S, $] = Mr(this.ctx, [f, y], _o) ?? [];
        if (!S || !$ || f.possibleSideEffects || y.possibleSideEffects || Qn(f) && !Rn(f.dataType) || Qn(y) && !Rn(y.dataType))
          throw new Error(`Ternary operator '${Le(t)}' is invalid. For more complex branching, please use 'std.select' or if/else statements.`);
        return R(
          te`select(${$}, ${S}, ${u})`,
          S.dataType,
          "runtime",
          // this select has side-effects only if the condition has side-effects
          o.possibleSideEffects
        );
      }
    }
    if (t[0] === Te.stringLiteral)
      return R(
        t[1],
        Ge,
        /* origin */
        "constant",
        !1
      );
    if (t[0] === Te.preUpdate)
      throw new Error("Cannot use pre-updates in TypeGPU functions.");
    if (t[0] === Te.nullLiteral)
      return R(null, Ge, "constant", !1);
    $g(t);
  }
  declareGlobalConst(t) {
    const n = this.ctx.resolve(t.dataType).value, r = this.ctx.resolveSnippet(t.init).value;
    return this.ctx.addDeclaration(`const ${t.id}: ${n} = ${r};`, t.id), R(t.id, t.dataType, "constant-immutable-def");
  }
  declareGlobalVar(t) {
    let n = "";
    return t.group !== void 0 && (n += `@group(${t.group}) `), t.binding !== void 0 && (n += `@binding(${t.binding}) `), t.scope in bl ? n += `var<${bl[t.scope]}> ` : n += "var ", n += `${t.id}: ${this.ctx.resolve(t.dataType).value}`, this.ctx.addDeclaration(t.init ? `${n} = ${this.ctx.resolveSnippet(t.init).value};` : `${n};`, t.id), R(t.id, t.dataType, t.scope);
  }
  functionDefinition(t) {
    ot(this.ctx.blockDepth === xl - 1);
    let n = this._block(
      t.body,
      /* allowInlining */
      !1
    );
    const r = this.ctx.topFunctionScope;
    if (ot(r), r.placeholderForVariable.size > 0) {
      const u = /* @__PURE__ */ new Map();
      for (const [f, y] of r.placeholderForVariable)
        u.set(y, r.modifiedVariables.has(f) ? "var" : "let");
      n.code = n.code.replace(/#VAR_\d+#/g, (f) => u.get(f) ?? "#ERR");
    }
    const s = t.determineReturnType(), i = t.args.filter((u) => u.used || t.functionType === "normal").map((u) => `${si(u.decoratedType)}${u.name}: ${this.ctx.resolve(u.decoratedType).value}`).join(", "), o = s.type !== "void" ? `(${i}) -> ${si(s)}${this.ctx.resolve(s).value} ` : `(${i}) `;
    let a = "";
    if (t.functionType === "compute") {
      if (!t.workgroupSize)
        throw new Error("Compute shaders must have a workgroup size");
      a = `@compute @workgroup_size(${t.workgroupSize.join(", ")}) `;
    } else t.functionType === "vertex" ? a = "@vertex " : t.functionType === "fragment" && (a = "@fragment ");
    return `${a}fn ${t.name}${o}${n.code || "{}"}`;
  }
  /**
   * Generates a WGSL type string for the given data type, and adds necessary
   * definitions to the shader preamble. This shouldn't be called directly, only
   * through `ctx.resolve` to properly cache the result.
   */
  emitTypeAnnotation(t) {
    return pp(this.ctx, t);
  }
  typeInstantiation(t, n) {
    return n.length === 1 && n[0]?.dataType === t ? R(te`${n[0]}`, t, Pc(n[0].origin), n[0].possibleSideEffects) : R(te`${this.ctx.resolve(t).value}(${n})`, t, n.every((r) => r.origin === "constant") ? "constant" : "runtime", n.some((r) => r.possibleSideEffects));
  }
  numericLiteral(t, n) {
    if (!Number.isFinite(t))
      throw new Error(`Value '${t}' (${n.type}) cannot be resolved due to WGSL's Finite Math Assumption (see: https://www.w3.org/TR/WGSL/#finite-math-assumption). This value might be a result of a comptime-evaluated operation.`);
    if (n.type === "abstractInt")
      return R(
        `${t}`,
        n,
        /* origin */
        "constant",
        !1
      );
    if (n.type === "u32")
      return R(
        `${t}u`,
        n,
        /* origin */
        "constant",
        !1
      );
    if (n.type === "i32")
      return R(
        `${t}i`,
        n,
        /* origin */
        "constant",
        !1
      );
    const r = t.toExponential(), s = n.type === "abstractFloat" && Number.isInteger(t) ? `${t}.` : `${t}`, i = r.length < s.length ? r : s;
    return n.type === "f32" ? R(
      `${i}f`,
      n,
      /* origin */
      "constant",
      !1
    ) : n.type === "f16" ? R(
      `${i}h`,
      n,
      /* origin */
      "constant",
      !1
    ) : R(
      i,
      n,
      /* origin */
      "constant",
      !1
    );
  }
  emitCall(t, n, r) {
    const s = n.map((o) => this.ctx.resolveSnippet(o).value).join(", "), i = r.map((o) => this.ctx.resolveSnippet(o).value).join(", ");
    return s.length > 0 ? `${t}<${s}>(${i})` : `${t}(${i})`;
  }
  _binaryOrAssignmentExpression(t) {
    const [n, r, s, i] = t, o = this._expression(r), a = this._expression(i);
    if (a.value instanceof $r)
      throw new oe(`Cannot assign a ref to an existing variable '${Le(r)}', define a new variable instead.`);
    if (s === "==")
      throw new Error("Please use the === operator instead of ==");
    if (s === "!=")
      throw new Error("Please use the !== operator instead of !=");
    const u = bg[s], f = u && Je(o), y = f && Je(a);
    if (u && f && y) {
      const k = f.value, U = y.value;
      switch (s) {
        case "===":
          return R(k === U, ke, "constant", !1);
        case "!==":
          return R(k !== U, ke, "constant", !1);
      }
      if (typeof k != "number" || typeof U != "number") {
        const Y = Ke(o.dataType) && Ke(a.dataType);
        throw new oe(`Comparison '${Le(t)}' requires numeric operands.${Y ? ` For component-wise comparison, use 'std.${u}'.` : ""}`);
      }
      switch (s) {
        case "<":
          return R(k < U, ke, "constant", !1);
        case "<=":
          return R(k <= U, ke, "constant", !1);
        case ">":
          return R(k > U, ke, "constant", !1);
        case ">=":
          return R(k >= U, ke, "constant", !1);
      }
    }
    if (o.dataType === Ge)
      throw new oe(`Left-hand side '${gt(o)}' of '${s}' is of unknown type.`);
    if (a.dataType === Ge)
      throw new oe(`Right-hand side '${gt(a)}' of '${s}' is of unknown type.`);
    const S = Sg[s];
    if (S)
      return S(this.ctx, [o, a]);
    let $, C;
    if (xg.includes(s)) {
      const k = o.dataType;
      if (!Sc(k) && !tf(k))
        throw new oe(`Expression: ${Le(t)}
Left-hand side of '${s}' must be an integer or vector of integers.
Got ${this.ctx.resolve(k).value}.`);
      const U = Ke(k) ? k.primitive : k;
      if ([">>>", ">>>="].includes(s) && U.type !== "u32")
        throw new oe(`Expression: ${Le(t)}
Left-hand side of '${s}' must be an unsigned integer or vector of unsigned integers.
Got ${this.ctx.resolve(k).value}.
Use ${s.slice(1)} instead.`);
      let Y;
      if (Ke(k)) {
        const F = k.componentCount;
        Y = F === 2 ? Xe : F === 3 ? Be : He;
      } else
        Y = H;
      C = Ot(this.ctx, a, Y, !1), $ = o;
    } else {
      const k = n === Te.assignmentExpr ? [o.dataType] : void 0;
      [$, C] = Mr(this.ctx, [o, a], k) ?? [
        o,
        a
      ];
    }
    const z = wl($.dataType, s, C.dataType);
    if (n === Te.assignmentExpr && (this.validateSnippetMutation($, t), this.tryMarkModified(r), s === "=" && Qn(a) && !Rn(a.dataType)))
      throw new oe(`'${Le(t)}' is invalid, because references cannot be assigned.
-----
Try '${Le(r)} = ${this.ctx.resolve(Vr(a.dataType)).value}(${Le(i)})' to copy the value instead.
-----`);
    if (u) {
      const k = ["===", "!=="].includes(s);
      if (!(za($.dataType) && za(C.dataType) || k && Er($.dataType) && Er(C.dataType))) {
        const Y = Ke($.dataType) && Ke(C.dataType);
        throw new oe(`Comparison '${Le(t)}' requires numeric${k ? " or boolean" : ""} operands. Got '${String($.dataType)}' and '${String(C.dataType)}'.${Y ? ` For component-wise comparison, use 'std.${u}'.` : ""}`);
      }
    }
    return R(
      this.emitBinaryOp($, vg[s] ?? s, C),
      z,
      // Result of an operation, so not a reference to anything
      /* origin */
      "runtime",
      n === Te.assignmentExpr || o.possibleSideEffects || a.possibleSideEffects
    );
  }
  emitBinaryOp(t, n, r) {
    const s = this.ctx.resolveSnippet(t).value, i = this.ctx.resolveSnippet(r).value;
    return _g.includes(n) ? `(${s} ${n} ${i})` : `${s} ${n} ${i}`;
  }
  _return(t) {
    const n = t[1];
    if (n !== void 0) {
      const r = this.ctx.topFunctionReturnType;
      let s = r ? this._expressionWithTypeConversion(n, r) : this._expression(n);
      if (s.value === void 0 && ys(s.dataType))
        return this.ctx.reportReturnType(St), `${this.ctx.pre}return;`;
      if (s.value instanceof $r)
        throw new oe(`Cannot return '${Le(n)}' because it is a d.ref`);
      if (s.origin === "argument" && !Rn(s.dataType) && // Only restricting this use in non-entry functions, as the function
      // is giving up ownership of all references anyway.
      this.ctx.topFunctionScope?.functionType === "normal")
        throw new oe(`'${Le(t)}' is invalid, cannot return references to arguments. Copy the argument before returning it.`);
      if (
        // The existence of `expectedReturnType` implies a function shell, which in turn implies that the
        // value will be copied on return anyway
        !r && Qn(s) && !Rn(s.dataType) && s.origin !== "local-def"
      ) {
        const i = Le(n), o = this.ctx.resolve(Vr(s.dataType)).value;
        throw new oe(`'return ${i};' is invalid, cannot return references.
-----
Try 'return ${o}(${i});' instead.
-----`);
      }
      return s = Ot(this.ctx, s, Vr(s.dataType), !1), ot(s.dataType !== Ge), this.ctx.reportReturnType(s.dataType), te`${this.ctx.pre}return ${s};`;
    }
    return this.ctx.reportReturnType(St), `${this.ctx.pre}return;`;
  }
  _letStatement(t) {
    const [n, r, s] = t, i = Fr(r);
    if (s === void 0)
      throw new Error(`'${Le(t)}' is invalid because all variables need initializers.`);
    const o = this._expression(s);
    if (o.value instanceof $r) {
      const z = Le(s);
      throw new oe(`'let ${i} = ${z}' is invalid, cannot initialize 'let' variables with d.ref()
-----
- Try 'const ${i} = ${z}'.
-----`);
    }
    const a = o.dataType;
    if (a === Ge || ys(a)) {
      const z = Le(s), k = `let ${i}`;
      throw new oe(`'${k} = ${z}' is invalid, cannot determine WGSL type of '${z}'${vl(k, z, o.value)}`);
    }
    if (Tl(a)) {
      const z = Le(s);
      throw new oe(`'let ${i} = ${z}' is invalid, because textures and samplers cannot be assigned to 'let' variable declarations.
-----
- Try 'const ${i} = ${z}' instead.
-----`);
    }
    if (Qn(o) && !Rn(o.dataType)) {
      const z = Le(s), k = this.ctx.resolve(Vr(o.dataType)).value;
      throw new oe(`'let ${i} = ${z}' is invalid, because references cannot be assigned to 'let' variable declarations.
-----
- Try 'let ${i} = ${k}(${z})' if you need to reassign '${i}' later
- Try 'const ${i} = ${z}' if you won't reassign '${i}' later.
-----`);
    }
    const u = mn(a), f = R(
      this.ctx.makeUniqueIdentifier(i, "block"),
      u,
      /* origin */
      "local-def",
      !1
    );
    this.ctx.defineVariable(i, f);
    const y = Ot(this.ctx, o, a, !1), S = this.ctx.resolveSnippet(y).value, $ = this.ctx.topFunctionScope;
    ot($);
    const C = `#VAR_${$.placeholderForVariable.size}#`;
    return $.placeholderForVariable.set(f, C), {
      code: this._emitVarDecl(C, f.value, u, S),
      definesInNearestScope: !0
    };
  }
  _constStatement(t) {
    const [n, r, s] = t, i = Fr(r);
    if (s === void 0)
      throw new Error(`'${Le(t)}' is invalid because all variables need initializers.`);
    const o = this._expression(s);
    if (o.value instanceof $r) {
      if (o.value.addressable) {
        const F = Le(s);
        throw new oe(`'const ${i} = ${F}' is invalid, cannot store ${F} in a variable if it references another value. Copy the value passed into d.ref() instead, or inline ${F}.`);
      }
      const U = o.value.snippet, Y = this.refVariable(i, mn(U.dataType));
      return {
        code: te`${this.ctx.pre}var ${Y} = ${Ot(this.ctx, U, U.dataType, !1)};`,
        definesInNearestScope: !0
      };
    }
    const a = Rn(o.dataType);
    let u = "local-def", f = "<deferred>", y = o.dataType;
    if (y === Ge || ys(y)) {
      const U = Le(s), Y = `const ${i}`;
      throw new oe(`'${Y} = ${U}' is invalid, cannot determine WGSL type of '${U}'${vl(Y, U, o.value)}`);
    }
    if (Tl(y))
      return this._aliasHandleStatement(i, o);
    if (o.origin === "argument")
      f = "let", u = a ? "local-def" : "argument";
    else if (o.origin === "constant-immutable-def")
      f = "const", u = "constant-immutable-def";
    else if (o.origin === "runtime-immutable-def")
      f = "let", u = "runtime-immutable-def";
    else if (a)
      f = o.origin === "constant" ? "const" : "let", u = "local-def";
    else if (!Qn(o))
      f = "<deferred>", u = "local-def";
    else
      return this._aliasConstStatement(i, s, o);
    const S = mn(y), $ = R(
      this.ctx.makeUniqueIdentifier(i, "block"),
      S,
      /* origin */
      u,
      !1
    );
    this.ctx.defineVariable(i, $);
    const C = Ot(this.ctx, o, y, !1), z = this.ctx.resolveSnippet(C).value;
    let k;
    if (f === "<deferred>") {
      const U = this.ctx.topFunctionScope;
      ot(U), k = `#VAR_${U.placeholderForVariable.size}#`, U.placeholderForVariable.set($, k);
    } else
      k = f;
    return {
      code: this._emitVarDecl(k, $.value, S, z),
      definesInNearestScope: !0
    };
  }
  /**
   * Handles declarations whose right-hand side is a texture or sampler handle.
   *
   * WGSL forbids handle types in `const` and `var` declarations, and allows them in `let`
   * declarations only with the optional `texture_and_sampler_let` language extension.
   * Instead of emitting a declaration, we treat the variable as a compile-time alias,
   * so every use of it resolves to the original handle expression.
   */
  _aliasHandleStatement(t, n) {
    return this.ctx.defineVariable(t, n), { code: "", definesInNearestScope: !1 };
  }
  /**
   * Handles `const x = <rhs>;` declarations in which the right-hand side aliases memory
   * that outlives the expression (a buffer, a local variable, an array element, ...).
   *
   * In WGSL we store an *implicit* pointer to that memory, so mutations done through `x`
   * affect the original. Languages without pointers (e.g. GLSL) override this.
   */
  _aliasConstStatement(t, n, r) {
    let s = r.dataType;
    if (!jt(s)) {
      const f = Rc(r.origin, mn(s));
      ot(f !== void 0, `Creating pointer type from origin ${r.origin}`), s = f;
    }
    s = Sf(s), this.tryMarkModified(n);
    const i = mn(s), o = R(
      this.ctx.makeUniqueIdentifier(t, "block"),
      i,
      // we pass on the origin
      /* origin */
      r.origin,
      !1
    );
    this.ctx.defineVariable(t, o);
    const a = Ot(this.ctx, r, s, !1), u = this.ctx.resolveSnippet(a).value;
    return {
      code: this._emitVarDecl("let", o.value, i, u),
      definesInNearestScope: !0
    };
  }
  _statement(t) {
    if (bo(t)) {
      const s = this.ctx.getById(Fr(t));
      if (s?.value instanceof Co)
        return this.ctx.resolveSnippet(s), { code: "", definesInNearestScope: !1 };
    }
    if (bo(t) || El(t))
      throw new Ao(t);
    if (t[0] === Te.return)
      return {
        code: this._return(t),
        endsWithControlFlow: "return",
        definesInNearestScope: !1
      };
    if (t[0] === Te.if) {
      const [s, i, o, a] = t, u = this._expressionWithTypeConversion(i, ke), f = Je(u);
      if (typeof f?.value == "boolean") {
        let $ = f.value ? o : a;
        return $ === void 0 ? { code: "", definesInNearestScope: !1 } : (Array.isArray($) || ($ = Rr($)), $[0] === Te.block && $[1].length === 1 && $[1][0][0] === Te.if ? this._statement($[1][0]) : $[0] === Te.if ? this._statement($) : this._blockStatement(Rr($)));
      }
      const y = this._block(
        Rr(o),
        /* allowInlining */
        !1
      ), S = a ? this._block(
        Rr(a),
        /* allowInlining */
        !1
      ).code : void 0;
      return S ? {
        code: te`\
${this.ctx.pre}if (${u}) ${y.code || "{}"}
${this.ctx.pre}else ${S}`,
        definesInNearestScope: !1
      } : {
        code: te`${this.ctx.pre}if (${u}) ${y.code || "{}"}`,
        definesInNearestScope: !1
      };
    }
    if (t[0] === Te.let)
      return this._letStatement(t);
    if (t[0] === Te.const)
      return this._constStatement(t);
    if (t[0] === Te.block)
      return this._blockStatement(t);
    if (t[0] === Te.for) {
      const [s, i, o, a, u] = t, f = this.#e;
      this.#e = [];
      try {
        this.ctx.pushBlockScope();
        const [y, S, $] = this.ctx.withResetIndentLevel(() => [
          i !== null ? this._statement(i).code : void 0,
          o !== null ? this._expressionWithTypeConversion(o, ke) : void 0,
          a !== null ? this._statement(a).code : void 0
        ]), C = y ? y.slice(0, -1) : "", z = $ ? $.slice(0, -1) : "", k = this._block(
          Rr(u),
          /* allowInlining */
          !1
        ).code;
        return {
          code: te`${this.ctx.pre}for (${C}; ${S}; ${z}) ${k || "{}"}`,
          definesInNearestScope: !1
        };
      } finally {
        this.#e = f, this.ctx.popBlockScope();
      }
    }
    if (t[0] === Te.while) {
      const s = this.#e;
      this.#e = [];
      try {
        const [i, o, a] = t, u = this._expressionWithTypeConversion(o, ke), f = this.ctx.resolveSnippet(u).value, y = this._block(
          Rr(a),
          /* allowInlining */
          !1
        ).code;
        return {
          code: `${this.ctx.pre}while (${f}) ${y || "{}"}`,
          definesInNearestScope: !1
        };
      } finally {
        this.#e = s;
      }
    }
    if (t[0] === Te.forOf) {
      const [s, i, o, a] = t;
      if (i[0] !== Te.const)
        throw new oe("Only `for (const ... of ... )` loops are supported");
      this.tryMarkModified(o);
      let u = !1;
      const f = this.#e;
      try {
        this.ctx.pushBlockScope();
        const y = this._expression(o), S = y.value instanceof hp, $ = S ? y.value.snippet : y, C = gg(this.ctx, $, S), z = Fr(i[1]), k = Rr(a);
        if (S) {
          const re = Je(C.end);
          if (!re)
            throw new Error("Cannot unroll loop. Length of iterable is unknown at comptime.");
          const { value: X } = $, J = oc(X) ? X.map((he) => Un(he)) : X instanceof ri ? X.elements : Array.from({ length: re.value }, (he, et) => _l($, R(et, H, "constant", !1)));
          if (J.length === 0)
            return { code: "", definesInNearestScope: !1 };
          const ae = (he) => !Qn(he) && Je(he) === void 0 && !Rn(he.dataType);
          if (J.some(ae))
            throw new oe(`Cannot unroll '${Le(o)}'. The elements of iterable are constructed in place but are not value types.`);
          let pe = "", ve, ce = !1;
          for (let he = 0; he < J.length; he++) {
            const et = J[he];
            this.#e = [...f, he];
            const Ye = this._blockStatement(k, {
              [z]: et
            });
            if (ce ||= Ye.definesInNearestScope, pe += `${this.ctx.pre}// unrolled iteration ${this.#e.map((at) => `#${at}`).join(" / ")}
${Ye.code}
`, Ye.endsWithControlFlow !== void 0) {
              ve = Ye.endsWithControlFlow;
              break;
            }
          }
          return {
            code: `${pe}${this.ctx.pre}// ---`,
            endsWithControlFlow: ve,
            definesInNearestScope: ce
          };
        }
        this.#e = [];
        const U = this.ctx.makeUniqueIdentifier("i", "block"), Y = te`${this.ctx.pre}for (var ${U} = ${C.start}; ${U} ${C.comparison} ${C.end}; ${U} += ${C.step})`;
        let F = "";
        if (oc($.value))
          F = this._block(
            k,
            /* allowInlining */
            !1,
            {
              [z]: R(U, C.start.dataType, "runtime", !1)
              // range.start, .end , .step have the same dataType
            }
          ).code;
        else {
          this.ctx.indent(), u = !0;
          const re = this.ctx.makeUniqueIdentifier(z, "block"), X = _l($, R(U, H, "runtime")), J = mg(X), ae = yg(X, $);
          F = `{
${te`${this.ctx.pre}${J} ${re} = ${Ot(this.ctx, X, ae, !1)};`}
${this._blockStatement(k, {
            [z]: R(re, ae, X.origin, !1)
          }).code}
`, this.ctx.dedent(), F += `${this.ctx.pre}}`, u = !1;
        }
        return {
          code: te`${Y} ${F.trim() || "{}"}`,
          definesInNearestScope: !1
        };
      } finally {
        u && this.ctx.dedent(), this.#e = f, this.ctx.popBlockScope();
      }
    }
    if (t[0] === Te.switch) {
      const [s, i, o] = t;
      let a = this._expression(i), u = o.map(([U, Y]) => [U === null ? dr : this._expression(U), Y]), f = !1;
      const y = Je(a), S = y && u.map(([U]) => Je(U));
      if (y && S?.every((U) => U !== void 0)) {
        let U = S.findIndex((F) => F !== dr && F?.value === y.value);
        if (U === -1 && (U = u.findIndex(([F]) => F === dr)), U === -1)
          return { code: "", definesInNearestScope: !1 };
        const Y = u.slice(U).find(([, F]) => F.length !== 0)?.[1];
        if (Y === void 0)
          return { code: "", definesInNearestScope: !1 };
        Y !== u.at(-1)?.[1] && (f = !0), a = R(0, H, "constant", !1), u = [[dr, Y]];
      }
      a = Ot(this.ctx, a, [Ce, H]);
      const $ = a.dataType;
      ot($ !== Ge), u = u.map(([U, Y]) => {
        if (U !== dr && U.dataType === Ge)
          throw new Error(`Failed to convert one of the switch tests to '${$.type}'`);
        return [U === dr ? U : Ot(this.ctx, U, [$]), Y];
      });
      const C = u.map(([U, Y]) => {
        this.ctx.pushBlockScope(), this.ctx.indent(), this.ctx.indent();
        try {
          const F = Y.map((re) => this._statement(re));
          return [U, F];
        } finally {
          this.ctx.dedent(), this.ctx.dedent(), this.ctx.popBlockScope();
        }
      }), z = [];
      let k = [];
      for (const [U, [Y, F]] of C.entries())
        k.push(Y), (F.length > 0 || U === u.length - 1) && (z.push([k, F]), k = []);
      return u.forEach(([U], Y) => {
        if (!sm(U)) {
          const F = o[Y]?.[0];
          throw ot(F), new Error(`All of switch tests must be constant.
Test '${Le(F)}' is not constant, making the following switch statement invalid.
This error may be caused by an implicit conversion.
${Le(t)}`);
        }
      }), C.slice(0, f ? void 0 : -1).forEach(([U, Y]) => {
        const F = Y.at(-1);
        if (F && !F.endsWithControlFlow)
          throw new Error(`Switch statement cannot have non-trivial fallthrough.
The following switch statement is invalid:
${Le(t)}`);
      }), {
        code: this._emitSwitchStatement(a, z),
        definesInNearestScope: !1
      };
    }
    if (t[0] === Te.assignmentExpr) {
      const s = Ki(this._binaryOrAssignmentExpression(t), t), i = this.ctx.resolveSnippet(s).value;
      return { code: `${this.ctx.pre}${i};`, definesInNearestScope: !1 };
    }
    if (t[0] === Te.postUpdate) {
      const [s, i, o] = t, a = this._expression(o), u = this.ctx.resolveSnippet(a).value;
      return this.validateSnippetMutation(a, t), this.tryMarkModified(o), { code: `${this.ctx.pre}${u}${i};`, definesInNearestScope: !1 };
    }
    if (t[0] === Te.continue) {
      if (this.#e.length > 0)
        throw new oe("Cannot unroll loop containing `continue`");
      return {
        code: `${this.ctx.pre}continue;`,
        endsWithControlFlow: "continue",
        definesInNearestScope: !1
      };
    }
    if (t[0] === Te.break) {
      if (this.#e.length > 0)
        throw new oe("Cannot unroll loop containing `break`");
      return {
        code: `${this.ctx.pre}break;`,
        endsWithControlFlow: "break",
        definesInNearestScope: !1
      };
    }
    if (t[0] === Te.numericLiteral || t[0] === Te.binaryExpr || t[0] === Te.unaryExpr || t[0] === Te.logicalExpr || t[0] === Te.arrayExpr || t[0] === Te.objectExpr || t[0] === Te.nullLiteral)
      throw new Ao(t);
    const n = this._expression(t), r = n.value !== void 0 && n.value !== null ? this.ctx.resolveSnippet(n).value : "";
    return { code: r ? `${this.ctx.pre}${r};` : "", definesInNearestScope: !1 };
  }
  /**
   * Resolves the key of an object property. Handles both computed and non-computed keys.
   */
  _resolveObjectPropertyKey(t) {
    if (!t[2])
      return t[0];
    const r = Je(this._expression(t[0]));
    if (!r)
      throw new oe(`Computed object property key '${go(t)}' must be known at comptime.`);
    if (typeof r.value != "string")
      throw new oe("Object property keys must be strings in TypeGPU functions.");
    return r.value;
  }
  /**
   * Attempts a member access lookup to mark a variable as modified.
   * @example
   * // given `let a; a = 1;`
   * tryMarkModified('a') // `a` is marked in the function scope
   *
   * // given `const obj; obj.prop = 1;`
   * tryMarkModified('obj.prop') // `obj` is marked in the function scope
   *
   * // given `this.buffer.$;`
   * tryMarkModified('this.buffer.$') // `this` is not marked, since there is no placeholder for it
   */
  tryMarkModified(t) {
    if (!t)
      return;
    const n = Mg(t);
    if (n !== void 0) {
      const r = this.ctx.getById(n), s = this.ctx.topFunctionScope;
      r && s && s.placeholderForVariable.has(r) && s.modifiedVariables.add(r);
    }
  }
  validateSnippetMutation(t, n) {
    if (t.value instanceof zo) {
      if (t.value.base.value instanceof zo)
        throw new Error(`'${Le(n)}' is invalid. Nested swizzle mutation is disallowed for JS consistency.`);
      Sl(t.value.base.origin, n, Je(t.value.base) !== void 0);
    } else
      Sl(t.origin, n, Je(t) !== void 0);
  }
}
const Eg = {
  constant: "the left side is a constant",
  "constant-immutable-def": "the left side is a constant",
  "runtime-immutable-def": "the left side is immutable",
  uniform: "uniform buffers cannot be mutated",
  readonly: "readonly buffers cannot be mutated",
  immediate: "immediate variables cannot be mutated",
  argument: "non-pointer arguments cannot be mutated",
  handle: "textures and samplers cannot be mutated"
};
function Sl(e, t, n) {
  if (Zh(e))
    return;
  const r = n ? "the left side is immutable during shader execution. Try using tgpu.privateVar or buffers" : Eg[e] ?? "the left side is not a reference to an existing value";
  throw new oe(`'${Le(t)}' is invalid, because ${r}.`);
}
function $g(e) {
  throw new Error(`'${hr(e)}' was not handled by the WGSL generator.`);
}
function Pg(e) {
  return /^0x[0-9a-f]+$/i.test(e) ? Number.parseInt(e) : /^0b[01]+$/i.test(e) ? Number.parseInt(e.slice(2), 2) : Number.parseFloat(e);
}
function Rr(e) {
  return typeof e != "object" || e[0] !== Te.block ? [Te.block, [e]] : e;
}
function Mg(e) {
  let t = e;
  for (; Array.isArray(t) && (t[0] === Te.memberAccess || t[0] === Te.indexAccess); )
    t = t[1];
  if (bo(t))
    return Fr(t);
}
function bo(e) {
  return typeof e == "string" || Array.isArray(e) && e[0] === Te.identifier;
}
function Fr(e) {
  return typeof e == "string" ? e : e[1];
}
function El(e) {
  return typeof e == "boolean" || Array.isArray(e) && e[0] === Te.booleanLiteral;
}
function Ag(e) {
  return typeof e == "boolean" ? e : e[1];
}
class ru {
  size = 0;
  isUnbounded = !1;
  /**
   * Marks this measurer as unbounded. Mutates the measurer itself (instead of returning
   * a separate one), so that containers that ignore the return value of `.measure()`
   * still end up unbounded.
   */
  get unbounded() {
    return this.size = Number.NaN, this.isUnbounded = !0, this;
  }
  add(t) {
    return this.size += t, this;
  }
  fork() {
    const t = new ru();
    return t.size = this.size, t.isUnbounded = this.isUnbounded, t;
  }
}
// @__NO_SIDE_EFFECTS__
function Ig() {
  const e = new Uint8Array(4), t = new Uint32Array(e.buffer);
  return t[0] = 1, e[0] === 0;
}
// @__NO_SIDE_EFFECTS__
function su() {
  return /* @__PURE__ */ Ig() ? "big" : "little";
}
// @__NO_SIDE_EFFECTS__
function iu(e) {
  let t = 0, n = e;
  return n && "buffer" in n && "byteOffset" in n && (t += n.byteOffset, n = n.buffer), { buffer: n, byteOffset: t, byteLength: e.byteLength };
}
class mp {
  dataView;
  littleEndian;
  needsByteSwap;
  byteOffset = 0;
  endianness;
  /**
   * @param buffer The buffer to read from/write to, or a view over it (e.g. a Node.js `Buffer`).
   */
  constructor(t, n) {
    const { byteOffset: r = 0, endianness: s = "system" } = n ?? {};
    this.byteOffset = r;
    const i = /* @__PURE__ */ su();
    this.endianness = s === "system" ? i : s, this.littleEndian = this.endianness === "little", this.needsByteSwap = this.endianness !== i;
    const o = /* @__PURE__ */ iu(t);
    this.byteOffset += o.byteOffset, this.dataView = new DataView(o.buffer);
  }
  get currentByteOffset() {
    return this.byteOffset;
  }
  seekTo(t) {
    this.byteOffset = t;
  }
  skipBytes(t) {
    this.byteOffset += t;
  }
}
class yp extends mp {
  _cachedTextDecoder;
  get _textDecoder() {
    return this._cachedTextDecoder || (this._cachedTextDecoder = new TextDecoder(void 0, { fatal: !0 })), this._cachedTextDecoder;
  }
  readBool() {
    return this.dataView.getUint8(this.byteOffset++) !== 0;
  }
  readByte() {
    return this.dataView.getUint8(this.byteOffset++);
  }
  readInt8() {
    return this.dataView.getInt8(this.byteOffset++);
  }
  readUint8() {
    return this.dataView.getUint8(this.byteOffset++);
  }
  readInt16() {
    const t = this.dataView.getInt16(this.byteOffset, this.littleEndian);
    return this.byteOffset += 2, t;
  }
  readUint16() {
    const t = this.dataView.getUint16(this.byteOffset, this.littleEndian);
    return this.byteOffset += 2, t;
  }
  readInt32() {
    const t = this.dataView.getInt32(this.byteOffset, this.littleEndian);
    return this.byteOffset += 4, t;
  }
  readUint32() {
    const t = this.dataView.getUint32(this.byteOffset, this.littleEndian);
    return this.byteOffset += 4, t;
  }
  readFloat16() {
    const t = this.dataView.getFloat16(this.byteOffset, this.littleEndian);
    return this.byteOffset += 2, t;
  }
  readFloat32() {
    const t = this.dataView.getFloat32(this.byteOffset, this.littleEndian);
    return this.byteOffset += 4, t;
  }
  readString() {
    let t = 0;
    for (; this.byteOffset + t < this.dataView.byteLength && this.dataView.getUint8(this.byteOffset + t++) !== 0; )
      ;
    const n = this._textDecoder.decode(new Uint8Array(this.dataView.buffer, this.byteOffset, t - 1));
    return this.byteOffset += t, n;
  }
  readSlice(t, n, r) {
    const s = /* @__PURE__ */ iu(t), i = new Uint8Array(s.buffer, s.byteOffset + n), o = t.BYTES_PER_ELEMENT;
    if (this.needsByteSwap && o > 1)
      for (let a = 0; a < r; a += o)
        for (let u = o - 1; u >= 0; u--)
          i[a + u] = this.dataView.getUint8(this.byteOffset++);
    else
      i.set(new Uint8Array(this.dataView.buffer, this.byteOffset, r)), this.byteOffset += r;
  }
}
class ou extends mp {
  _cachedTextEncoder;
  get _textEncoder() {
    return this._cachedTextEncoder || (this._cachedTextEncoder = new TextEncoder()), this._cachedTextEncoder;
  }
  writeBool(t) {
    this.dataView.setUint8(this.byteOffset++, t ? 1 : 0);
  }
  writeByte(t) {
    this.dataView.setUint8(this.byteOffset++, t);
  }
  writeInt8(t) {
    this.dataView.setInt8(this.byteOffset++, t);
  }
  writeUint8(t) {
    this.dataView.setUint8(this.byteOffset++, t);
  }
  writeInt16(t) {
    this.dataView.setInt16(this.byteOffset, t, this.littleEndian), this.byteOffset += 2;
  }
  writeUint16(t) {
    this.dataView.setUint16(this.byteOffset, t, this.littleEndian), this.byteOffset += 2;
  }
  writeInt32(t) {
    this.dataView.setInt32(this.byteOffset, t, this.littleEndian), this.byteOffset += 4;
  }
  writeUint32(t) {
    this.dataView.setUint32(this.byteOffset, t, this.littleEndian), this.byteOffset += 4;
  }
  writeFloat16(t) {
    this.dataView.setFloat16(this.byteOffset, t, this.littleEndian), this.byteOffset += 2;
  }
  writeFloat32(t) {
    this.dataView.setFloat32(this.byteOffset, t, this.littleEndian), this.byteOffset += 4;
  }
  writeString(t) {
    const n = this._textEncoder.encodeInto(t, new Uint8Array(this.dataView.buffer, this.byteOffset));
    this.byteOffset += n.written, this.dataView.setUint8(this.byteOffset++, 0);
  }
  writeSlice(t) {
    const n = /* @__PURE__ */ iu(t), r = new Uint8Array(n.buffer, n.byteOffset, n.byteLength), s = t.BYTES_PER_ELEMENT;
    if (this.needsByteSwap && s > 1)
      for (let i = 0; i < r.length; i += s)
        for (let o = s - 1; o >= 0; o--)
          this.dataView.setUint8(this.byteOffset++, r[i + o]);
    else
      new Uint8Array(this.dataView.buffer, this.byteOffset).set(r), this.byteOffset += r.length;
  }
}
function Ug(e, t) {
  const n = "size" in e ? e.size : e.currentByteOffset, r = t - 1, s = n & r;
  "skipBytes" in e ? e.skipBytes(t - s & r) : e.add(t - s & r);
}
const $l = /* @__PURE__ */ new WeakMap();
function da(e) {
  const t = $l.get(e);
  if (t)
    return t;
  const n = new ru(), r = {};
  let s;
  for (const i in e.propTypes) {
    const o = e.propTypes[i];
    if (o === void 0)
      throw new Error(`Property ${i} is undefined in struct`);
    const a = n.size;
    Ug(n, qn(e) ? gs(o) : rr(o)), s && (s.padding = n.size - a);
    const u = Qe(o);
    r[i] = { offset: n.size, size: u }, s = r[i], n.add(u);
  }
  return s && (s.padding = Qe(e) - n.size), $l.set(e, r), r;
}
function kg(e) {
  return Af(e, "longestContiguousPrefix");
}
function Og(e, t) {
  return {
    offset: 0,
    contiguous: kg(e)
  };
}
const gp = 12, _p = 16, wp = 20;
function bp(e, t, n) {
  return e.flatMap((r, s) => {
    const i = t && s === t[0] ? t[1] : n?.get(r);
    return i ? [[r, i]] : [];
  });
}
function zg(e, t) {
  return e.flatMap((n) => {
    const r = t?.get(n);
    return r ? [[n, r]] : [];
  });
}
function Pl(e, t, n, r) {
  if (t + n > e)
    throw new Error(`Buffer too small for ${r}. Required: ${n} bytes at offset ${t}, but buffer is only ${e} bytes.`);
  if (t % 4 !== 0)
    throw new Error(`Indirect buffer offset must be a multiple of 4. Got: ${t}`);
}
function ks(e, t, n, r) {
  if (mr(e)) {
    const a = typeof t == "number" ? t : t?.offset ?? 0;
    return Pl(e.size, a, n, r), a;
  }
  const s = t ? typeof t == "number" ? { offset: t, contiguous: n } : t : Og(e.dataType), { offset: i, contiguous: o } = s;
  return Pl(Qe(e.dataType), i, n, r), i;
}
let eo;
function Dg() {
  if (eo === void 0)
    try {
      new Function("return true"), eo = !0;
    } catch {
      eo = !1;
    }
  return eo;
}
const Ml = /* @__PURE__ */ new WeakMap(), to = {
  u32: "u32",
  vec2u: "u32",
  vec3u: "u32",
  vec4u: "u32",
  u16: "u16",
  i32: "i32",
  vec2i: "i32",
  vec3i: "i32",
  vec4i: "i32",
  f32: "f32",
  vec2f: "f32",
  vec3f: "f32",
  vec4f: "f32",
  f16: "f16",
  vec2h: "f16",
  vec3h: "f16",
  vec4h: "f16",
  mat2x2f: "f32",
  mat3x3f: "f32",
  mat4x4f: "f32"
}, Gg = {
  uint8: "u8",
  uint8x2: "u8",
  uint8x4: "u8",
  sint8: "i8",
  sint8x2: "i8",
  sint8x4: "i8",
  unorm8: "u8",
  unorm8x2: "u8",
  unorm8x4: "u8",
  snorm8: "i8",
  snorm8x2: "i8",
  snorm8x4: "i8",
  uint16: "u16",
  uint16x2: "u16",
  uint16x4: "u16",
  sint16: "i16",
  sint16x2: "i16",
  sint16x4: "i16",
  unorm16: "u16",
  unorm16x2: "u16",
  unorm16x4: "u16",
  snorm16: "i16",
  snorm16x2: "i16",
  snorm16x4: "i16",
  float16: "f16",
  float16x2: "f16",
  float16x4: "f16",
  float32: "f32",
  float32x2: "f32",
  float32x3: "f32",
  float32x4: "f32",
  uint32: "u32",
  uint32x2: "u32",
  uint32x3: "u32",
  uint32x4: "u32",
  sint32: "i32",
  sint32x2: "i32",
  sint32x3: "i32",
  sint32x4: "i32"
}, no = {
  u32: "setUint32",
  i32: "setInt32",
  f32: "setFloat32",
  u16: "setUint16",
  i16: "setInt16",
  f16: "setFloat16",
  u8: "setUint8",
  i8: "setInt8"
}, Cg = {
  unorm8: (e) => `Math.round(${e} * 255)`,
  unorm8x2: (e) => `Math.round(${e} * 255)`,
  unorm8x4: (e) => `Math.round(${e} * 255)`,
  snorm8: (e) => `Math.round(${e} * 127)`,
  snorm8x2: (e) => `Math.round(${e} * 127)`,
  snorm8x4: (e) => `Math.round(${e} * 127)`,
  unorm16: (e) => `Math.round(${e} * 65535)`,
  unorm16x2: (e) => `Math.round(${e} * 65535)`,
  unorm16x4: (e) => `Math.round(${e} * 65535)`,
  snorm16: (e) => `Math.round(${e} * 32767)`,
  snorm16x2: (e) => `Math.round(${e} * 32767)`,
  snorm16x4: (e) => `Math.round(${e} * 32767)`
}, Al = {
  "unorm10-10-10-2": {
    writeFunction: "setUint32",
    generator: (e, t) => `output.setUint32(${e}, ((Math.round(${t}.x*1023)&0x3FF)<<22)|((Math.round(${t}.y*1023)&0x3FF)<<12)|((Math.round(${t}.z*1023)&0x3FF)<<2)|(Math.round(${t}.w*3)&3), littleEndian);
`
  },
  "unorm8x4-bgra": {
    writeFunction: "setUint8",
    generator: (e, t) => ["z", "y", "x", "w"].map((r, s) => `output.setUint8((${e} + ${s}), Math.round(${t}.${r} * 255), littleEndian);
`).join("")
  }
};
function Il(e, t, n, r = 0, s = !1) {
  const i = (u, f, y) => s ? `if (${f} < endOffset) { output.${u}(${f}, ${y}, littleEndian); }
` : `output.${u}(${f}, ${y}, littleEndian);
`, o = (u, f) => s ? `if (${u} < endOffset) {
${f}}
` : f;
  function a(u, f, y, S) {
    const $ = ["i", "j", "k"][S] || `i${S}`;
    if (Oa(u) || zn(u) || ir(u))
      return a(u.inner, f, y, S);
    if (wt(u) || qn(u))
      return Object.entries(da(u)).map(([z, k]) => {
        const U = u.propTypes[z];
        return U ? a(U, `(${f} + ${k.offset})`, `${y}.${z}`, S) : "";
      }).join("");
    if (Et(u) || gr(u)) {
      if (u.elementCount === 0)
        throw new Error("Cannot write using a runtime-sized schema.");
      const z = os(u), k = u.elementCount * z, U = s ? `Math.min(${y}.byteLength, Math.max(0, endOffset - (${f})))` : `Math.min(${y}.byteLength, ${k})`;
      let Y = `if (ArrayBuffer.isView(${y})) {
`;
      return Y += `  new Uint8Array(output.buffer).set(new Uint8Array(${y}.buffer, ${y}.byteOffset, ${U}), output.byteOffset + (${f}));
`, Y += `} else {
`, Y += `for (let ${$} = 0; ${$} < ${u.elementCount}; ${$}++) {
`, s && (Y += `if ((${f} + ${$} * ${z}) >= endOffset) return;
`), Y += a(u.elementType, `(${f} + ${$} * ${z})`, `${y}[${$}]`, S + 1), Y += `}
`, Y += `}
`, Y;
    }
    if (Ke(u)) {
      if (Tc(u))
        throw new Error("Compiled writers do not support boolean vectors");
      const z = to[u.type], k = Qe(u.primitive), U = no[z];
      return Array.from({ length: u.componentCount }, (Y, F) => i(U, `(${f} + ${F * k})`, `${y}[${F}]`)).join("");
    }
    if (Wn(u)) {
      const z = to[u.type], k = no[z], U = Qd(u) ? 2 : ef(u) ? 3 : 4, Y = ["x", "y", "z", "w"], F = Ps(U, 2);
      return Array.from({ length: U * F }, (re, X) => {
        const J = Math.floor(X / F), ae = X % F, pe = `(${f} + ${X * 4})`;
        if (ae >= U)
          return i(k, pe, "0");
        const ve = J * U + ae;
        return i(k, pe, `ArrayBuffer.isView(${y}) ? ${y}[${X}] : Array.isArray(${y}) ? ${y}[${ve}] : ${y}.columns[${J}].${Y[ae]}`);
      }).join("");
    }
    if (Om(u)) {
      const z = u.type;
      if (z in Al) {
        const ae = Al[z];
        return o(`(${f})`, ae.generator(f, y));
      }
      const k = Gg[z], U = no[k], Y = _r[z], F = Ke(Y) ? Y.componentCount : 1, re = k === "u8" || k === "i8" ? 1 : k === "u16" || k === "i16" || k === "f16" ? 2 : 4, X = ["x", "y", "z", "w"], J = Cg[z];
      return Array.from({ length: F }, (ae, pe) => {
        const ve = F === 1 ? y : `${y}.${X[pe]}`, ce = J ? J(ve) : ve;
        return i(U, `(${f} + ${pe * re})`, ce);
      }).join("");
    }
    if (!Object.hasOwn(to, u.type))
      throw new Error(`Primitive ${u.type} is unsupported by compiled writer`);
    const C = to[u.type];
    return i(no[C], f, y);
  }
  return a(e, t, n, r);
}
function au(e) {
  if (!Dg())
    return;
  const t = Ml.get(e);
  if (t)
    return t;
  try {
    const n = Il(e, "offset", "value", 0, !1), s = `if (offset > 0 || endOffset < output.byteLength) {
${Il(e, "offset", "value", 0, !0)}} else {
${n}}
`, i = new Function("output", "offset", "value", "littleEndian=true", "endOffset=output.byteLength", s);
    return Ml.set(e, i), i;
  } catch {
  }
}
function Rt(e, t) {
  e.writeUint16(ko(t));
}
function kt(e) {
  return Nc(e.readUint16());
}
function Ul(e, t, n) {
  const r = e.currentByteOffset;
  for (const [s, { offset: i }] of Object.entries(da(t))) {
    const o = t.propTypes[s];
    e.seekTo(r + i), fa(e, o, n[s]);
  }
  e.seekTo(r + Qe(t));
}
function kl(e, t, n) {
  if (t.elementCount === 0)
    throw new Error("Cannot write using a runtime-sized schema.");
  const r = e.currentByteOffset, s = os(t);
  for (let i = 0; i < Math.min(t.elementCount, n.length); i++)
    e.seekTo(r + i * s), fa(e, t.elementType, n[i]);
  e.seekTo(r + Qe(t));
}
function Ol(e, t) {
  const n = e.currentByteOffset, r = {};
  for (const [s, { offset: i }] of Object.entries(da(t)))
    e.seekTo(n + i), r[s] = xs(e, t.propTypes[s]);
  return e.seekTo(n + Qe(t)), r;
}
function zl(e, t) {
  if (t.elementCount === 0)
    throw new Error("Cannot read using a runtime-sized schema.");
  const n = e.currentByteOffset, r = os(t), s = [];
  for (let i = 0; i < t.elementCount; i++) {
    e.seekTo(n + i * r);
    const o = xs(e, t.elementType);
    s.push(o);
  }
  return e.seekTo(n + Qe(t)), s;
}
const xo = {
  bool() {
    throw new Error("Booleans are not host-shareable");
  },
  f32(e, t, n) {
    e.writeFloat32(n);
  },
  f16(e, t, n) {
    Rt(e, n);
  },
  i32(e, t, n) {
    e.writeInt32(n);
  },
  u32(e, t, n) {
    e.writeUint32(n);
  },
  u16(e, t, n) {
    e.writeUint16(n);
  },
  vec2f(e, t, n) {
    e.writeFloat32(n[0]), e.writeFloat32(n[1]);
  },
  vec2h(e, t, n) {
    Rt(e, n[0]), Rt(e, n[1]);
  },
  vec2i(e, t, n) {
    e.writeInt32(n[0]), e.writeInt32(n[1]);
  },
  vec2u(e, t, n) {
    e.writeUint32(n[0]), e.writeUint32(n[1]);
  },
  "vec2<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  vec3f(e, t, n) {
    e.writeFloat32(n[0]), e.writeFloat32(n[1]), e.writeFloat32(n[2]);
  },
  vec3h(e, t, n) {
    Rt(e, n[0]), Rt(e, n[1]), Rt(e, n[2]);
  },
  vec3i(e, t, n) {
    e.writeInt32(n[0]), e.writeInt32(n[1]), e.writeInt32(n[2]);
  },
  vec3u(e, t, n) {
    e.writeUint32(n[0]), e.writeUint32(n[1]), e.writeUint32(n[2]);
  },
  "vec3<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  vec4f(e, t, n) {
    e.writeFloat32(n[0]), e.writeFloat32(n[1]), e.writeFloat32(n[2]), e.writeFloat32(n[3]);
  },
  vec4h(e, t, n) {
    Rt(e, n[0]), Rt(e, n[1]), Rt(e, n[2]), Rt(e, n[3]);
  },
  vec4i(e, t, n) {
    e.writeInt32(n[0]), e.writeInt32(n[1]), e.writeInt32(n[2]), e.writeInt32(n[3]);
  },
  vec4u(e, t, n) {
    e.writeUint32(n[0]), e.writeUint32(n[1]), e.writeUint32(n[2]), e.writeUint32(n[3]);
  },
  "vec4<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  mat2x2f(e, t, n) {
    for (let r = 0; r < n.length; ++r)
      e.writeFloat32(n[r]);
  },
  mat3x3f(e, t, n) {
    if (n instanceof Float32Array || Sn(n))
      for (let r = 0; r < n.length; ++r)
        e.writeFloat32(n[r]);
    else
      for (let r = 0; r < 3; ++r) {
        for (let s = 0; s < 3; ++s)
          e.writeFloat32(n[3 * r + s]);
        e.writeFloat32(0);
      }
  },
  mat4x4f(e, t, n) {
    for (let r = 0; r < n.length; ++r)
      e.writeFloat32(n[r]);
  },
  struct: Ul,
  array: kl,
  ptr() {
    throw new Error("Pointers are not host-shareable");
  },
  atomic(e, t, n) {
    xo[t.inner.type]?.(e, t, n);
  },
  decorated(e, t, n) {
    const r = e.currentByteOffset;
    xo[t.inner?.type]?.(e, t.inner, n), e.seekTo(r + Qe(t));
  },
  // Loose Types
  uint8(e, t, n) {
    e.writeUint8(n);
  },
  uint8x2(e, t, n) {
    e.writeUint8(n.x), e.writeUint8(n.y);
  },
  uint8x4(e, t, n) {
    e.writeUint8(n.x), e.writeUint8(n.y), e.writeUint8(n.z), e.writeUint8(n.w);
  },
  sint8(e, t, n) {
    e.writeInt8(n);
  },
  sint8x2(e, t, n) {
    e.writeInt8(n.x), e.writeInt8(n.y);
  },
  sint8x4(e, t, n) {
    e.writeInt8(n.x), e.writeInt8(n.y), e.writeInt8(n.z), e.writeInt8(n.w);
  },
  unorm8(e, t, n) {
    e.writeUint8(Math.round(n * 255));
  },
  unorm8x2(e, t, n) {
    e.writeUint8(Math.round(n.x * 255)), e.writeUint8(Math.round(n.y * 255));
  },
  unorm8x4(e, t, n) {
    e.writeUint8(Math.round(n.x * 255)), e.writeUint8(Math.round(n.y * 255)), e.writeUint8(Math.round(n.z * 255)), e.writeUint8(Math.round(n.w * 255));
  },
  snorm8(e, t, n) {
    e.writeInt8(Math.round(n * 127));
  },
  snorm8x2(e, t, n) {
    e.writeInt8(Math.round(n.x * 127)), e.writeInt8(Math.round(n.y * 127));
  },
  snorm8x4(e, t, n) {
    e.writeInt8(Math.round(n.x * 127)), e.writeInt8(Math.round(n.y * 127)), e.writeInt8(Math.round(n.z * 127)), e.writeInt8(Math.round(n.w * 127));
  },
  uint16(e, t, n) {
    e.writeUint16(n);
  },
  uint16x2(e, t, n) {
    e.writeUint16(n.x), e.writeUint16(n.y);
  },
  uint16x4(e, t, n) {
    e.writeUint16(n.x), e.writeUint16(n.y), e.writeUint16(n.z), e.writeUint16(n.w);
  },
  sint16(e, t, n) {
    e.writeInt16(n);
  },
  sint16x2(e, t, n) {
    e.writeInt16(n.x), e.writeInt16(n.y);
  },
  sint16x4(e, t, n) {
    e.writeInt16(n.x), e.writeInt16(n.y), e.writeInt16(n.z), e.writeInt16(n.w);
  },
  unorm16(e, t, n) {
    e.writeUint16(Math.round(n * 65535));
  },
  unorm16x2(e, t, n) {
    e.writeUint16(Math.round(n.x * 65535)), e.writeUint16(Math.round(n.y * 65535));
  },
  unorm16x4(e, t, n) {
    e.writeUint16(Math.round(n.x * 65535)), e.writeUint16(Math.round(n.y * 65535)), e.writeUint16(Math.round(n.z * 65535)), e.writeUint16(Math.round(n.w * 65535));
  },
  snorm16(e, t, n) {
    e.writeInt16(Math.round(n * 32767));
  },
  snorm16x2(e, t, n) {
    e.writeInt16(Math.round(n.x * 32767)), e.writeInt16(Math.round(n.y * 32767));
  },
  snorm16x4(e, t, n) {
    e.writeInt16(Math.round(n.x * 32767)), e.writeInt16(Math.round(n.y * 32767)), e.writeInt16(Math.round(n.z * 32767)), e.writeInt16(Math.round(n.w * 32767));
  },
  float16(e, t, n) {
    Rt(e, n);
  },
  float16x2(e, t, n) {
    Rt(e, n.x), Rt(e, n.y);
  },
  float16x4(e, t, n) {
    Rt(e, n.x), Rt(e, n.y), Rt(e, n.z), Rt(e, n.w);
  },
  float32(e, t, n) {
    e.writeFloat32(n);
  },
  float32x2(e, t, n) {
    e.writeFloat32(n.x), e.writeFloat32(n.y);
  },
  float32x3(e, t, n) {
    e.writeFloat32(n.x), e.writeFloat32(n.y), e.writeFloat32(n.z);
  },
  float32x4(e, t, n) {
    e.writeFloat32(n.x), e.writeFloat32(n.y), e.writeFloat32(n.z), e.writeFloat32(n.w);
  },
  uint32(e, t, n) {
    e.writeUint32(n);
  },
  uint32x2(e, t, n) {
    e.writeUint32(n.x), e.writeUint32(n.y);
  },
  uint32x3(e, t, n) {
    e.writeUint32(n.x), e.writeUint32(n.y), e.writeUint32(n.z);
  },
  uint32x4(e, t, n) {
    e.writeUint32(n.x), e.writeUint32(n.y), e.writeUint32(n.z), e.writeUint32(n.w);
  },
  sint32(e, t, n) {
    e.writeInt32(n);
  },
  sint32x2(e, t, n) {
    e.writeInt32(n.x), e.writeInt32(n.y);
  },
  sint32x3(e, t, n) {
    e.writeInt32(n.x), e.writeInt32(n.y), e.writeInt32(n.z);
  },
  sint32x4(e, t, n) {
    e.writeInt32(n.x), e.writeInt32(n.y), e.writeInt32(n.z), e.writeInt32(n.w);
  },
  "unorm10-10-10-2"(e, t, n) {
    let r = 0;
    r |= (Math.round(n.x * 1023) & 1023) << 22, r |= (Math.round(n.y * 1023) & 1023) << 12, r |= (Math.round(n.z * 1023) & 1023) << 2, r |= Math.round(n.w * 3) & 3, e.writeUint32(r);
  },
  "unorm8x4-bgra"(e, t, n) {
    e.writeUint8(Math.round(n.z * 255)), e.writeUint8(Math.round(n.y * 255)), e.writeUint8(Math.round(n.x * 255)), e.writeUint8(Math.round(n.w * 255));
  },
  disarray: kl,
  unstruct: Ul,
  "loose-decorated"(e, t, n) {
    const r = e.currentByteOffset, s = xo[t.inner?.type];
    return s?.(e, t.inner, n), e.seekTo(r + Qe(t)), n;
  }
  // TODO: Move texture IO logic here after we expand repr to have in/out variants
};
function fa(e, t, n) {
  if (ArrayBuffer.isView(n)) {
    const s = n, i = Qe(t), o = e.currentByteOffset;
    e.writeSlice(new Uint8Array(s.buffer, s.byteOffset, Math.min(s.byteLength, i))), e.seekTo(o + i);
    return;
  }
  const r = xo[t.type];
  if (!r)
    throw new Error(`Cannot write data of type '${t.type}'.`);
  r(e, t, n);
}
const Bg = {
  bool() {
    throw new Error("Booleans are not host-shareable");
  },
  f32(e) {
    return e.readFloat32();
  },
  f16(e) {
    return kt(e);
  },
  i32(e) {
    return e.readInt32();
  },
  u32(e) {
    return e.readUint32();
  },
  u16(e) {
    return e.readUint16();
  },
  vec2f(e) {
    return Re(e.readFloat32(), e.readFloat32());
  },
  vec3f(e) {
    return dt(e.readFloat32(), e.readFloat32(), e.readFloat32());
  },
  vec4f(e) {
    return Me(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32());
  },
  vec2h(e) {
    return en(kt(e), kt(e));
  },
  vec3h(e) {
    return Dn(kt(e), kt(e), kt(e));
  },
  vec4h(e) {
    return tn(kt(e), kt(e), kt(e), kt(e));
  },
  vec2i(e) {
    return lt(e.readInt32(), e.readInt32());
  },
  vec3i(e) {
    return Tt(e.readInt32(), e.readInt32(), e.readInt32());
  },
  vec4i(e) {
    return ft(e.readInt32(), e.readInt32(), e.readInt32(), e.readInt32());
  },
  vec2u(e) {
    return Xe(e.readUint32(), e.readUint32());
  },
  vec3u(e) {
    return Be(e.readUint32(), e.readUint32(), e.readUint32());
  },
  vec4u(e) {
    return He(e.readUint32(), e.readUint32(), e.readUint32(), e.readUint32());
  },
  "vec2<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  "vec3<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  "vec4<bool>"() {
    throw new Error("Booleans are not host-shareable");
  },
  mat2x2f(e) {
    return Nr(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32());
  },
  mat3x3f(e) {
    const t = () => {
      const n = e.readFloat32();
      return e.readFloat32(), n;
    };
    return Lr(
      e.readFloat32(),
      e.readFloat32(),
      t(),
      //
      e.readFloat32(),
      e.readFloat32(),
      t(),
      //
      e.readFloat32(),
      e.readFloat32(),
      t()
    );
  },
  mat4x4f(e) {
    return Bt(
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      //
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      //
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      //
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32(),
      e.readFloat32()
    );
  },
  struct: Ol,
  array: zl,
  ptr() {
    throw new Error("Pointers are not host-shareable");
  },
  atomic(e, t) {
    return xs(e, t.inner);
  },
  decorated(e, t) {
    const n = e.currentByteOffset, r = xs(e, t.inner);
    return e.seekTo(n + Qe(t)), r;
  },
  // Loose Types
  uint8: (e) => e.readUint8(),
  uint8x2: (e) => Xe(e.readUint8(), e.readUint8()),
  uint8x4: (e) => He(e.readUint8(), e.readUint8(), e.readUint8(), e.readUint8()),
  sint8: (e) => e.readInt8(),
  sint8x2: (e) => lt(e.readInt8(), e.readInt8()),
  sint8x4: (e) => ft(e.readInt8(), e.readInt8(), e.readInt8(), e.readInt8()),
  unorm8: (e) => e.readUint8() / 255,
  unorm8x2: (e) => Re(e.readUint8() / 255, e.readUint8() / 255),
  unorm8x4: (e) => Me(e.readUint8() / 255, e.readUint8() / 255, e.readUint8() / 255, e.readUint8() / 255),
  snorm8: (e) => e.readInt8() / 127,
  snorm8x2: (e) => Re(e.readInt8() / 127, e.readInt8() / 127),
  snorm8x4: (e) => Me(e.readInt8() / 127, e.readInt8() / 127, e.readInt8() / 127, e.readInt8() / 127),
  uint16: (e) => e.readUint16(),
  uint16x2: (e) => Xe(e.readUint16(), e.readUint16()),
  uint16x4: (e) => He(e.readUint16(), e.readUint16(), e.readUint16(), e.readUint16()),
  sint16: (e) => e.readInt16(),
  sint16x2: (e) => lt(e.readInt16(), e.readInt16()),
  sint16x4: (e) => ft(e.readInt16(), e.readInt16(), e.readInt16(), e.readInt16()),
  unorm16: (e) => e.readUint16() / 65535,
  unorm16x2: (e) => Re(e.readUint16() / 65535, e.readUint16() / 65535),
  unorm16x4: (e) => Me(e.readUint16() / 65535, e.readUint16() / 65535, e.readUint16() / 65535, e.readUint16() / 65535),
  snorm16: (e) => e.readInt16() / 32767,
  snorm16x2: (e) => Re(e.readInt16() / 32767, e.readInt16() / 32767),
  snorm16x4: (e) => Me(e.readInt16() / 32767, e.readInt16() / 32767, e.readInt16() / 32767, e.readInt16() / 32767),
  float16(e) {
    return kt(e);
  },
  float16x2: (e) => Re(kt(e), kt(e)),
  float16x4: (e) => Me(kt(e), kt(e), kt(e), kt(e)),
  float32: (e) => e.readFloat32(),
  float32x2: (e) => Re(e.readFloat32(), e.readFloat32()),
  float32x3: (e) => dt(e.readFloat32(), e.readFloat32(), e.readFloat32()),
  float32x4: (e) => Me(e.readFloat32(), e.readFloat32(), e.readFloat32(), e.readFloat32()),
  uint32: (e) => e.readUint32(),
  uint32x2: (e) => Xe(e.readUint32(), e.readUint32()),
  uint32x3: (e) => Be(e.readUint32(), e.readUint32(), e.readUint32()),
  uint32x4: (e) => He(e.readUint32(), e.readUint32(), e.readUint32(), e.readUint32()),
  sint32: (e) => e.readInt32(),
  sint32x2: (e) => lt(e.readInt32(), e.readInt32()),
  sint32x3: (e) => Tt(e.readInt32(), e.readInt32(), e.readInt32()),
  sint32x4: (e) => ft(e.readInt32(), e.readInt32(), e.readInt32(), e.readInt32()),
  "unorm10-10-10-2"(e) {
    const t = e.readUint32(), n = (t >>> 22) / 1023, r = (t >> 12 & 1023) / 1023, s = (t >> 2 & 1023) / 1023, i = (t & 3) / 3;
    return Me(n, r, s, i);
  },
  "unorm8x4-bgra"(e) {
    const t = e.readByte() / 255, n = e.readByte() / 255, r = e.readByte() / 255, s = e.readByte() / 255;
    return Me(r, n, t, s);
  },
  unstruct: Ol,
  disarray: zl,
  "loose-decorated"(e, t) {
    const n = e.currentByteOffset, r = xs(e, t.inner);
    return e.seekTo(n + Qe(t)), r;
  }
  // TODO: Move texture IO logic here after we expand repr to have in/out variants
};
function xs(e, t) {
  const n = Bg[t.type];
  if (!n)
    throw new Error(`Cannot read data of type '${t.type}'.`);
  return n(e, t);
}
const Ng = /* @__PURE__ */ su();
function xp(e, t, n) {
  const r = Qe(t), s = e?.startOffset ?? 0;
  let i;
  Et(t) && Array.isArray(n) ? i = n.length * os(t) : (ArrayBuffer.isView(n) || n instanceof ArrayBuffer) && (i = n.byteLength);
  const o = i !== void 0 ? Math.min(s + i, r) : void 0, a = e?.endOffset ?? o ?? r;
  return { startOffset: s, endOffset: a };
}
function vo(e, t, n, r) {
  const { startOffset: s, endOffset: i } = xp(r, t, n);
  if (n instanceof ArrayBuffer || ArrayBuffer.isView(n)) {
    const y = n instanceof ArrayBuffer ? new Uint8Array(n) : new Uint8Array(n.buffer, n.byteOffset, n.byteLength), S = i - s, $ = Math.min(y.byteLength, S);
    new Uint8Array(e).set(y.subarray(0, $), s);
    return;
  }
  const o = new DataView(e), a = Ng === "little", u = au(t);
  if (u)
    try {
      u(o, s, n, a, i);
      return;
    } catch {
    }
  const f = new ou(e);
  f.seekTo(s), fa(f, t, n);
}
function ba(e, t) {
  return xs(new yp(e), t);
}
function ac(e, t) {
  if (t == null)
    return t;
  if (wt(e) || qn(e)) {
    const n = {}, r = t;
    for (const s of Object.keys(e.propTypes)) {
      const i = e.propTypes[s], o = r[s];
      o !== void 0 && i && (n[s] = ac(i, o));
    }
    return n;
  }
  if (Et(e) || gr(e)) {
    const n = e, r = {};
    for (const { idx: s, value: i } of t)
      r[s] = ac(n.elementType, i);
    return r;
  }
  return t;
}
const Lg = /* @__PURE__ */ su() === "little";
function vp(e, t, n, r) {
  const s = Qe(e);
  if (s === 0 || t === void 0 || t === null)
    return [];
  const i = n ?? new ArrayBuffer(s), o = new ou(i), a = new DataView(i), u = [], f = [];
  function y(z, k, U, Y) {
    if (k == null)
      return;
    if (wt(z) || qn(z)) {
      const X = da(z);
      for (const [J, ae] of Object.entries(X)) {
        const pe = k[J], ve = z.propTypes[J];
        pe !== void 0 && ve && y(ve, pe, U + ae.offset, ae.padding ?? Y);
      }
      return;
    }
    if (Et(z) || gr(z)) {
      const X = z, J = os(X), ae = J - Qe(X.elementType);
      if (ArrayBuffer.isView(k)) {
        const ce = Math.min(k.byteLength, X.elementCount * J);
        f.push(() => {
          new Uint8Array(i, U, ce).set(new Uint8Array(k.buffer, k.byteOffset, ce));
        }), u.push({ start: U, end: U + ce, padding: Y });
        return;
      }
      if (Array.isArray(k)) {
        for (let ce = 0; ce < Math.min(X.elementCount, k.length); ce++)
          y(X.elementType, k[ce], U + ce * J, ae);
        return;
      }
      const pe = Et(z) && X.elementCount === 0 ? Math.max(0, Math.floor((i.byteLength - U - Qe(X.elementType)) / J) + 1) : X.elementCount, ve = k;
      for (const ce of Object.keys(ve)) {
        const he = Number(ce);
        if (Number.isNaN(he) || String(he) !== ce)
          throw new Error(`'${ce}' is not a valid array index.`);
        if (!Number.isInteger(he) || he < 0 || he >= pe)
          throw new Error(`Index ${ce} is out of bounds for an array of ${pe} elements.`);
        y(X.elementType, ve[ce], U + he * J, ae);
      }
      return;
    }
    const F = Qe(z), re = au(z);
    f.push(() => {
      re ? re(a, U, k, Lg, U + F) : (o.seekTo(U), fa(o, z, k));
    }), u.push({ start: U, end: U + F, padding: Y });
  }
  y(e, t, 0);
  const S = [];
  let $ = null;
  for (const z of u)
    $ && z.start === $.end + ($.padding ?? 0) ? $ = { start: $.start, end: z.end, padding: z.padding } : ($ && S.push($), $ = z);
  $ && S.push($);
  const C = S.map(({ start: z, end: k }) => ({
    start: z,
    end: k,
    uploadSize: r?.(z, k) ?? k - z
  }));
  for (const z of f)
    z();
  return C.map(({ start: z, end: k, uploadSize: U }) => ({
    gpuOffset: z,
    data: new Uint8Array(i, z, k - z).slice(),
    uploadSize: U
  }));
}
function Rg(e, t, n) {
  const r = vp(t, n, e), s = new Uint8Array(e);
  for (const { data: i, gpuOffset: o } of r)
    s.set(i, o);
}
class Bo extends Error {
  constructor(t) {
    super(`Resource '${W(t) ?? "<unnamed>"}' cannot be bound as 'storage'. Use .$usage('storage') to allow it.`), Object.setPrototypeOf(this, Bo.prototype);
  }
}
function pa(e) {
  return e instanceof sr;
}
function Fg(e) {
  return pa(e) && e.resourceType === "uniform";
}
function Yg(e) {
  return pa(e) && e.resourceType === "mutable";
}
function Vg(e) {
  return pa(e) && e.resourceType === "readonly";
}
class sr {
  [B];
  [Dt];
  resourceType;
  static {
    sr.prototype[P] = !0, cr(Tr(sr.prototype, {
      asString() {
        return `${this.resourceType}BufferBinding:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        const n = this.buffer.dataType, r = t.makeUniqueIdentifier(W(this), "global"), { group: s, binding: i } = t.allocateFixedEntry(this.resourceType === "uniform" ? { uniform: n } : { storage: n, access: this.resourceType }, this.buffer);
        return t.gen.declareGlobalVar({
          group: s,
          binding: i,
          scope: this.resourceType,
          id: r,
          dataType: n,
          init: void 0
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            this.buffer.dataType,
            /* origin */
            this.resourceType,
            /* possibleSideEffects */
            !1
          );
        }
      },
      simulateMode: {
        get(t) {
          return t.buffers.has(this.buffer) || t.buffers.set(this.buffer, Qr(this.buffer.dataType, this.buffer.initial)), t.buffers.get(this.buffer);
        },
        set(t, n) {
          t.buffers.set(this.buffer, n);
        }
      },
      normalMode: {
        get() {
          throw new Mo(ei() ? `Cannot access ${String(this.buffer)}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : ".$ is inaccessible during normal JS execution. Try `.read()`");
        },
        set() {
          throw new Mo(ei() ? `Cannot access ${String(this.buffer)}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : ".$ is inaccessible during normal JS execution. Try `.write()`");
        }
      }
    });
  }
  constructor(t, n) {
    this.resourceType = t, this[Dt] = n, this[B] = {
      type: t,
      buffer: n,
      label: void 0
    };
  }
  get buffer() {
    return this[B].buffer;
  }
  $name(t) {
    return _e(this, t), this;
  }
  write(t, n) {
    this.buffer.write(t, n);
  }
  /** @deprecated Use {@link patch} instead. */
  writePartial(t) {
    this.buffer.writePartial(t);
  }
  patch(t) {
    this.buffer.patch(t);
  }
  read() {
    return this.buffer.read();
  }
}
const Dl = /* @__PURE__ */ new WeakMap();
function Wg(e) {
  if (!Po(e))
    throw new Error(`Cannot call as('mutable') on ${e}, as it is not allowed to be used as storage. To allow it, call .$usage('storage') when creating the buffer.`);
  let t = Dl.get(e);
  return t || (t = new sr("mutable", e), Dl.set(e, t)), t;
}
const Gl = /* @__PURE__ */ new WeakMap();
function jg(e) {
  if (!Po(e))
    throw new Error(`Cannot call as('readonly') on ${e}, as it is not allowed to be used as storage. To allow it, call .$usage('storage') when creating the buffer.`);
  let t = Gl.get(e);
  return t || (t = new sr("readonly", e), Gl.set(e, t)), t;
}
const Cl = /* @__PURE__ */ new WeakMap();
function qg(e) {
  if (!ff(e))
    throw new Error(`Cannot call as('uniform') on ${e}, as it is not allowed to be used as a uniform. To allow it, call .$usage('uniform') when creating the buffer.`);
  let t = Cl.get(e);
  return t || (t = new sr("uniform", e), Cl.set(e, t)), t;
}
function Xg(e, t) {
  return new ha(up(), e, t);
}
function Hg(e, t) {
  return new ha(lp(), e, t);
}
function Tp(e) {
  const t = e;
  return t?.resourceType === "sampler" && !!t[P];
}
function Sp(e) {
  const t = e;
  return t?.resourceType === "sampler-comparison" && !!t[P];
}
class cu {
  [P] = { materialize: void 0 };
  resourceType;
  schema;
  #t;
  static {
    cr(Tr(cu.prototype, {
      asString() {
        return `${this.resourceType}:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        const n = t.makeUniqueIdentifier(W(this), "global"), r = t.allocateLayoutEntry(this.#t.layout);
        return t.gen.declareGlobalVar({
          group: r,
          binding: this.#t.idx,
          scope: "handle",
          id: n,
          dataType: this.schema,
          init: void 0
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            this.schema,
            /* origin */
            "handle",
            !1
          );
        }
      },
      normalMode: {
        get() {
          throw new Error("Direct access to sampler values is possible only as part of a compute dispatch or draw call.");
        }
      }
    });
  }
  constructor(t, n) {
    this.schema = t, this.#t = n, this.resourceType = t.type === "sampler_comparison" ? "sampler-comparison" : "sampler", _e(this, n.key);
  }
}
class ha {
  [P];
  [B];
  resourceType;
  schema;
  #t;
  static {
    cr(Tr(ha.prototype, {
      asString() {
        return `${this.resourceType}:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        const n = t.makeUniqueIdentifier(W(this), "global"), { group: r, binding: s } = t.allocateFixedEntry(this.schema.type === "sampler_comparison" ? { sampler: "comparison" } : { sampler: this.#t ? "filtering" : "non-filtering" }, this);
        return t.gen.declareGlobalVar({
          group: r,
          binding: s,
          scope: "handle",
          id: n,
          dataType: this.schema,
          init: void 0
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            this.schema,
            /* origin */
            "handle",
            !1
          );
        }
      },
      normalMode: {
        get() {
          throw new Error("Direct access to sampler values is possible only as part of a compute dispatch or draw call.");
        }
      }
    });
  }
  constructor(t, n, r) {
    this.schema = t, this.resourceType = t.type === "sampler_comparison" ? "sampler-comparison" : "sampler", this[B] = {
      type: this.resourceType,
      device: r.device,
      props: n,
      raw: void 0,
      label: void 0
    }, this[P] = {
      root: r,
      materialize: () => {
        const s = this[B];
        return s.raw || (s.raw = s.device.createSampler({
          ...s.props,
          label: W(this) ?? "<unnamed>"
        })), s.raw;
      }
    }, this.#t = n.minFilter === "linear" || n.magFilter === "linear" || n.mipmapFilter === "linear";
  }
  $name(t) {
    return _e(this, t), this;
  }
}
class Kg {
  resourceType = "external-texture";
  [P] = !0;
  schema;
  #t;
  constructor(t, n) {
    this.schema = t, this.#t = n, _e(this, n.key);
  }
  [We](t) {
    const n = t.makeUniqueIdentifier(W(this), "global"), r = t.allocateLayoutEntry(this.#t.layout);
    return t.addDeclaration(`@group(${r}) @binding(${this.#t.idx}) var ${n}: ${t.resolve(this.schema).value};`, n), R(n, R1(), "handle");
  }
  get [On]() {
    const t = this.schema;
    return new Proxy({
      [P]: !0,
      get [Ur]() {
        return R(this, t, "handle", !1);
      },
      [_n]: $s,
      [We]: (n) => n.resolve(this),
      toString: () => `textureExternal:${W(this) ?? "<unnamed>"}.$`
    }, Is);
  }
  get $() {
    if (ta())
      return this[On];
    throw new Error("Direct access to texture views values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
  }
  toString() {
    return `textureExternal:${W(this) ?? "<unnamed>"}`;
  }
}
const Zg = {
  channelType: A,
  vectorType: Me,
  sampleTypes: ["depth", "unfilterable-float"],
  texelBlockSize: "non-copyable"
}, Jg = {
  channelType: A,
  vectorType: Me,
  sampleTypes: ["depth", "unfilterable-float"],
  texelBlockSize: 2
}, Qg = {
  channelType: A,
  vectorType: Me,
  sampleTypes: ["depth", "unfilterable-float"],
  texelBlockSize: 4
}, e_ = {
  channelType: H,
  vectorType: He,
  sampleTypes: ["uint"],
  texelBlockSize: 1
}, Bl = /* @__PURE__ */ new Map();
function Ri(e) {
  let t = Bl.get(e);
  return t === void 0 && (t = t_(e), Bl.set(e, t)), t;
}
function t_(e) {
  const t = s_(e), n = n_(e), r = e.includes("stencil");
  return {
    channelType: t,
    vectorType: t === H ? He : t === Ce ? ft : Me,
    texelBlockSize: i_(e),
    blockDimensions: o_(e),
    sampleTypes: a_(e),
    canRenderAttachment: r_(e),
    ...n && { depthAspect: n },
    ...r && { stencilAspect: e_ }
  };
}
function n_(e) {
  if (e === "depth16unorm")
    return Jg;
  if (e === "depth32float" || e === "depth32float-stencil8")
    return Qg;
  if (e === "depth24plus" || e === "depth24plus-stencil8")
    return Zg;
}
function r_(e) {
  return !(e.startsWith("bc") || e.startsWith("etc2") || e.startsWith("eac") || e.startsWith("astc") || e === "rgb9e5ufloat");
}
function s_(e) {
  return e === "stencil8" || e.includes("uint") ? H : e.includes("sint") ? Ce : A;
}
function i_(e) {
  const [, t, n] = e.match(/^(rgba|bgra|rg|r)(8|16|32)/) ?? [];
  return t && n ? t.length * Number(n) / 8 : e === "stencil8" ? 1 : e === "depth16unorm" ? 2 : e === "depth32float" ? 4 : e === "depth32float-stencil8" ? 5 : e === "depth24plus" || e === "depth24plus-stencil8" ? "non-copyable" : /^(bc[14]-|etc2-rgb8|eac-r11)/.test(e) ? 8 : /^(bc|astc-|etc2-rgba|eac-rg)/.test(e) ? 16 : 4;
}
function o_(e) {
  const t = /^astc-(\d+)x(\d+)-/.exec(e);
  return t ? [Number(t[1]), Number(t[2])] : e.startsWith("bc") || e.startsWith("etc2-") || e.startsWith("eac-") ? [4, 4] : [1, 1];
}
function a_(e) {
  return e === "stencil8" ? ["uint"] : e.includes("uint") ? ["uint"] : e.includes("sint") ? ["sint"] : e.includes("depth") ? ["depth", "unfilterable-float"] : /^(r|rg|rgba)16(u|s)norm$/.test(e) ? ["unfilterable-float"] : ["float", "unfilterable-float"];
}
const c_ = /* @__PURE__ */ new Set(["r32float", "rg32float", "rgba32float"]);
function u_(e, t) {
  return c_.has(t) && !e.features.has("float32-filterable") ? ["unfilterable-float"] : Ri(t).sampleTypes;
}
function xa([e = 0, t = 0, n = 0] = []) {
  return { x: e, y: t, z: n };
}
function Xs({ size: e, dimension: t }, n) {
  const r = (s = 1) => Math.max(1, s >> n);
  return [r(e[0]), r(e[1]), t === "3d" ? r(e[2]) : e[2] ?? 1];
}
function va([e, t, n], { blockDimensions: [r, s], texelBlockSize: i }) {
  const o = Math.ceil(e / r), a = Math.ceil(t / s), u = [
    o * r,
    a * s,
    n
  ];
  if (i === "non-copyable")
    return { extent: u, dataLayout: void 0 };
  const f = o * i;
  return {
    extent: u,
    dataLayout: {
      bytesPerRow: f,
      rowsPerImage: a,
      byteSize: f * a * n
    }
  };
}
function Ep(e, t) {
  const [n, r] = Xs(e, t.mipLevel ?? 0), [s = 0, i = 0] = t.origin ?? [], [o = n - s, a = r - i] = t.size ?? [];
  return [o, a];
}
function l_(e) {
  const { videoWidth: t, videoHeight: n } = e;
  if (t && n)
    return [t, n];
  const { naturalWidth: r, naturalHeight: s } = e;
  if (r && s)
    return [r, s];
  const { codedWidth: i, codedHeight: o } = e;
  if (i && o)
    return [i, o];
  const { width: a, height: u } = e;
  if (a && u)
    return [a, u];
  throw new Error("Cannot determine dimensions of the provided image source.");
}
function $p(e, t) {
  return e[0] === t[0] && e[1] === t[1];
}
function d_(e, t, n, r = n.origin?.[2] ?? 0) {
  const [s = 0, i = 0] = n.origin ?? [], [o = 0, a = 0] = n.sourceOrigin ?? [], [u, f] = l_(t), [y = u - o, S = f - a] = n.sourceSize ?? [];
  let $ = [y, S], C = Ep(e, n);
  if (n.fit === "clip")
    $ = C = [Math.min($[0], C[0]), Math.min($[1], C[1])];
  else if (n.fit !== "stretch" && !$p($, C))
    throw new Error(`Texture write source size ${$.join("x")} does not match target size ${C.join("x")}. Pass fit: 'stretch' to scale the source or fit: 'clip' to copy the overlapping region.`);
  return {
    source: t,
    sourceOrigin: { x: o, y: a },
    sourceSize: $,
    origin: { x: s, y: i, z: r },
    size: C,
    mipLevel: n.mipLevel ?? 0,
    options: n
  };
}
const f_ = `
struct VertexOutput {
  @builtin(position) pos: vec4f,
  @location(0) uv: vec2f,
}

@vertex
fn vs_main(@builtin(vertex_index) i: u32) -> VertexOutput {
  const pos = array(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  const uv = array(vec2f(0, 1), vec2f(2, 1), vec2f(0, -1));
  return VertexOutput(vec4f(pos[i], 0, 1), uv[i]);
}`, p_ = (e) => `
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  return textureSample(src, samp, uv)${e ? `.${e.repeat(4)}` : ""};
}`, h_ = `
@group(0) @binding(0) var src: texture_2d<f32>;
@group(0) @binding(1) var samp: sampler;

@fragment
fn fs_main(@location(0) uv: vec2f) -> @location(0) vec4f {
  let r = textureGather(0, src, samp, uv);
  let g = textureGather(1, src, samp, uv);
  let b = textureGather(2, src, samp, uv);
  let a = textureGather(3, src, samp, uv);
  return vec4f(dot(r, vec4f(0.25)), dot(g, vec4f(0.25)), dot(b, vec4f(0.25)), dot(a, vec4f(0.25)));
}`, m_ = { r: 1, g: 2, b: 4, a: 8 }, cc = /* @__PURE__ */ new WeakMap();
function ls(e, t, n) {
  let r = cc.get(e);
  return r || (r = /* @__PURE__ */ new Map(), cc.set(e, r)), r.has(t) || r.set(t, n()), r.get(t);
}
function y_(e) {
  cc.delete(e);
}
function Pp(e, t, { format: n, filterable: r, filter: s = "linear", channel: i }, o, a, u) {
  const f = r ? "float" : "unfilterable-float", y = ls(e, `layout:${f}`, () => e.createBindGroupLayout({
    entries: [
      { binding: 0, visibility: GPUShaderStage.FRAGMENT, texture: { sampleType: f } },
      {
        binding: 1,
        visibility: GPUShaderStage.FRAGMENT,
        sampler: { type: r ? "filtering" : "non-filtering" }
      }
    ]
  })), S = i ? `${i.from}${i.to}` : "", $ = ls(e, `pipeline:${n}:${f}:${S}`, () => e.createRenderPipeline({
    layout: ls(e, `pipelineLayout:${f}`, () => e.createPipelineLayout({ bindGroupLayouts: [y] })),
    vertex: {
      module: ls(e, "vertex", () => e.createShaderModule({ code: f_ }))
    },
    fragment: {
      module: ls(e, `fragment:${f}:${i?.from ?? ""}`, () => e.createShaderModule({
        code: r ? p_(i?.from) : h_
      })),
      targets: [i ? { format: n, writeMask: m_[i.to] } : { format: n }]
    }
  })), C = ls(e, `sampler:${r && s}`, () => e.createSampler(r ? { magFilter: s, minFilter: s } : {})), z = e.createBindGroup({
    layout: y,
    entries: [
      { binding: 0, resource: o },
      { binding: 1, resource: C }
    ]
  }), k = t.beginRenderPass({ colorAttachments: [a] });
  u && (k.setViewport(...u, 0, 1), k.setScissorRect(...u)), k.setPipeline($), k.setBindGroup(0, z), k.draw(3), k.end();
}
function Mp(e, t, n) {
  const r = e.dimension === "3d";
  return e.createView({
    dimension: r ? "3d" : "2d",
    baseMipLevel: t,
    mipLevelCount: 1,
    baseArrayLayer: r ? 0 : n,
    arrayLayerCount: 1
  });
}
function uu(e, t, n, r) {
  return {
    view: Mp(e, t, n),
    ...e.dimension === "3d" && { depthSlice: n },
    loadOp: r,
    storeOp: "store"
  };
}
function g_(e, t, n = 0, r) {
  if (t.dimension !== "2d")
    throw new Error("Mipmap generation only supports 2D textures.");
  const { format: s } = t, i = u_(e, s), o = i.includes("float");
  if (!o && !i.includes("unfilterable-float"))
    throw new Error(`Cannot generate mipmaps for format '${s}': only float formats are supported.`);
  if (!Ri(s).canRenderAttachment)
    throw new Error(`Cannot generate mipmaps for format '${s}': format does not support render attachments.`);
  const a = r ?? t.mipLevelCount - n, u = e.createCommandEncoder();
  for (let f = 0; f < t.depthOrArrayLayers; f++)
    for (let y = n; y < n + a - 1; y++)
      Pp(e, u, { format: s, filterable: o }, Mp(t, y, f), uu(t, y + 1, f, "clear"));
  e.queue.submit([u.finish()]);
}
function __(e, t, n, r) {
  const s = e.createCommandEncoder();
  for (const i of r) {
    const o = t.dimension === "3d" ? Math.max(1, t.depthOrArrayLayers >> i) : t.depthOrArrayLayers;
    for (let a = 0; a < o; a++)
      s.beginRenderPass({
        colorAttachments: [
          { ...uu(t, i, a, "clear"), clearValue: [...n] }
        ]
      }).end();
  }
  e.queue.submit([s.finish()]);
}
function Ap(e, t, n, r) {
  const { flipY: s = !1, premultipliedAlpha: i = !1, colorSpace: o = "srgb" } = t.options;
  e.queue.copyExternalImageToTexture({ source: t.source, origin: t.sourceOrigin, flipY: s }, { ...n, premultipliedAlpha: i, colorSpace: o }, r);
}
function Nl(e, t, n) {
  const r = e.createTexture({
    size: t.sourceSize,
    format: n,
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_SRC | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT
  });
  return Ap(e, t, { texture: r }, t.sourceSize), r;
}
function w_(e) {
  return e.endsWith("-srgb") ? e : e.endsWith("8unorm") ? "rgba8unorm" : "rgba16float";
}
function b_(e, t, n) {
  const r = (i) => !i.channel && $p(i.sourceSize, i.size), s = /* @__PURE__ */ new Map();
  for (const i of n)
    r(i) && t.dimension === "2d" ? Ap(e, i, { texture: t, mipLevel: i.mipLevel, origin: i.origin }, i.size) : s.set(i.source, [...s.get(i.source) ?? [], i]);
  for (const i of s.values()) {
    const o = e.createCommandEncoder();
    let a;
    for (const u of i)
      r(u) ? (a ??= Nl(e, u, t.format), o.copyTextureToTexture({ texture: a }, { texture: t, mipLevel: u.mipLevel, origin: u.origin }, [...u.size, 1])) : (a ??= Nl(e, u, w_(t.format)), Pp(e, o, {
        format: t.format,
        filterable: !0,
        filter: u.options.filter,
        channel: u.channel
      }, a.createView(), uu(t, u.mipLevel, u.origin.z, "load"), [u.origin.x, u.origin.y, ...u.size]));
    e.queue.submit([o.finish()]), a?.destroy();
  }
}
function x_(e) {
  return {
    dimension: e.dimension ?? "2d",
    sampleType: Ri(e.format).channelType,
    multisampled: (e.sampleCount ?? 1) !== 1
  };
}
function v_(e, t, n) {
  return new S_(e, t, n);
}
function Zs(e) {
  return e?.resourceType === "texture" && !!e[P];
}
function vs(e) {
  return e?.resourceType === "texture-view" && !!e[P];
}
function T_(e, t) {
  const n = e, r = n[B];
  r.flags = t, r.flagsOverridden = !0, n.usableAsSampled = !0, n.usableAsStorage = !0, n.usableAsRender = !0;
}
class S_ {
  [P];
  [B];
  resourceType = "texture";
  usableAsSampled = !1;
  usableAsStorage = !1;
  usableAsRender = !1;
  #t;
  #e = !1;
  #n;
  constructor(t, n, r) {
    this.#n = r === void 0, this[B] = {
      type: "texture",
      device: n.device,
      props: t,
      flags: GPUTextureUsage.COPY_DST | GPUTextureUsage.COPY_SRC,
      flagsOverridden: !1,
      usages: [],
      raw: r,
      label: void 0
    }, this.#t = Ri(t.format), this[P] = {
      root: n,
      materialize: () => {
        if (this.#e)
          throw new Error("This texture has been destroyed");
        const s = this[B];
        if (!s.raw) {
          const i = s.props;
          s.raw = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(s.device.createTexture({
            label: W(this) ?? "<unnamed>",
            format: i.format,
            // The WebGPU types accept only mutable arrays, which is too loosely typed
            size: i.size,
            usage: s.flags,
            dimension: i.dimension ?? "2d",
            viewFormats: i.viewFormats ?? [],
            mipLevelCount: i.mipLevelCount ?? 1,
            sampleCount: i.sampleCount ?? 1
          }), "raw");
        }
        return s.raw;
      }
    };
  }
  get props() {
    return this[B].props;
  }
  $name(t) {
    return _e(this, t), this;
  }
  $usage(...t) {
    const n = this[B];
    if (n.flagsOverridden)
      throw new Error("Cannot call $usage() after $overrideFlags().");
    const r = t.includes("storage"), s = t.includes("sampled"), i = t.includes("render"), o = t.includes("transient"), a = (s ? GPUTextureUsage.TEXTURE_BINDING : 0) | (r ? GPUTextureUsage.STORAGE_BINDING : 0), u = GPUTextureUsage.TRANSIENT_ATTACHMENT | GPUTextureUsage.RENDER_ATTACHMENT, f = n.flags | a | (i ? GPUTextureUsage.RENDER_ATTACHMENT : 0), y = o || !!(n.flags & GPUTextureUsage.TRANSIENT_ATTACHMENT), S = !!(f & (GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.STORAGE_BINDING));
    if (y && S)
      throw new Error("Transient texture usage cannot be combined with 'sampled' or 'storage'.");
    n.flags = o ? u : f, this.usableAsStorage ||= r, this.usableAsSampled ||= s, this.usableAsRender ||= i || o;
    for (const $ of t)
      n.usages.includes($) || n.usages.push($);
    return this;
  }
  $overrideFlags(t) {
    if (!this.#n)
      throw new Error("Cannot override flags of a texture that is not managed by TypeGPU.");
    return T_(this, t), this;
  }
  createView(t, n) {
    const s = { type: "texture-view", texture: this, descriptor: n };
    return t === "render" ? new $_({ ...s, schema: t }) : new E_({
      ...s,
      schema: t ?? k1(x_(this.props))
    });
  }
  #r(t = 0) {
    const { extent: n, dataLayout: r } = va(Xs(this.props, t), this.#t);
    if (!r)
      throw new Error(`Cannot clear texture with format '${this.props.format}': this format has no defined byte layout.`);
    const { bytesPerRow: s, rowsPerImage: i, byteSize: o } = r;
    this[B].device.queue.writeTexture({ texture: this[P].materialize(), mipLevel: t }, new Uint8Array(o), { bytesPerRow: s, rowsPerImage: i }, n);
  }
  clear(t = "all", n = "all") {
    const r = (s) => s === "all" ? [...Array(this.props.mipLevelCount ?? 1).keys()] : [s];
    if (typeof t != "object") {
      for (const s of r(t))
        this.#r(s);
      return;
    }
    if (!this.usableAsRender)
      throw new Error("texture.clear(color) requires 'render' usage. Add it via the $usage('render') method.");
    __(this[B].device, this[P].materialize(), t, r(n));
  }
  generateMipmaps(t = 0, n) {
    if (!this.usableAsRender)
      throw new Error("generateMipmaps called without specifying 'render' usage. Add it via the $usage('render') method.");
    const r = n ?? (this.props.mipLevelCount ?? 1) - t;
    if (!(r <= 1)) {
      if (t >= (this.props.mipLevelCount ?? 1))
        throw new Error(`Base mip level ${t} is out of range. Texture has ${this.props.mipLevelCount ?? 1} mip levels.`);
      g_(this[B].device, this[P].materialize(), t, r);
    }
  }
  write(t, n = {}) {
    if (t instanceof ArrayBuffer || ArrayBuffer.isView(t)) {
      this.#s(t, typeof n == "number" ? { mipLevel: n } : n);
      return;
    }
    if (!this.usableAsRender)
      throw new Error("texture.write(...) with image sources requires 'render' usage. Add it via the $usage('render') method.");
    const r = n, s = Array.isArray(t) ? t : [t], i = r.origin?.[2] ?? 0, o = Xs(this.props, r.mipLevel ?? 0)[2];
    b_(this[B].device, this[P].materialize(), s.slice(0, o - i).map((a, u) => d_(this.props, a, r, i + u)));
  }
  async writeAsync(t, n = {}) {
    const [r, s] = Ep(this.props, n), i = await createImageBitmap(t, n.fit === "stretch" ? {
      resizeWidth: r,
      resizeHeight: s,
      resizeQuality: n.filter === "nearest" ? "pixelated" : "high"
    } : void 0);
    try {
      this.write(i, n);
    } finally {
      i.close();
    }
  }
  #s(t, n) {
    const r = n.mipLevel ?? 0, [s, i, o] = Xs(this.props, r), a = xa(n.origin), u = n.size?.[0] ?? s - a.x, f = n.size?.[1] ?? i - a.y, y = n.size?.[2] ?? o - a.z, { extent: S, dataLayout: $ } = va([u, f, y], this.#t);
    if (!$)
      throw new Error(`Cannot write raw data to texture with format '${this.props.format}': this format has no defined byte layout.`);
    const [C, z] = this.#t.blockDimensions;
    if (n.size?.[0] !== void 0 && u % C !== 0 || n.size?.[1] !== void 0 && f % z !== 0)
      throw new Error(`Write size ${u}x${f} is not a multiple of the ${C}x${z} block size of format '${this.props.format}'.`);
    const { bytesPerRow: k, rowsPerImage: U, byteSize: Y } = $;
    if (t.byteLength !== Y)
      throw new Error(`Buffer size mismatch. Expected ${Y} bytes for mip level ${r}, got ${t.byteLength} bytes.`);
    this[B].device.queue.writeTexture({
      texture: this[P].materialize(),
      mipLevel: r,
      origin: a
    }, t, {
      bytesPerRow: k,
      rowsPerImage: U
    }, [n.size?.[0] ?? S[0], n.size?.[1] ?? S[1], y]);
  }
  copyFrom(t, n) {
    if (t.props.format !== this.props.format)
      throw new Error(`Texture format mismatch. Source texture has format ${t.props.format}, target texture has format ${this.props.format}`);
    if (!n && (t.props.size[0] !== this.props.size[0] || (t.props.size[1] ?? 1) !== (this.props.size[1] ?? 1) || (t.props.size[2] ?? 1) !== (this.props.size[2] ?? 1)))
      throw new Error(`Texture size mismatch. Source texture has size ${t.props.size.join("x")}, target texture has size ${this.props.size.join("x")}. Pass copy options to copy a region.`);
    const r = n?.sourceMipLevel ?? 0, s = xa(n?.sourceOrigin), { extent: i } = va(Xs(t.props, r), this.#t), o = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((a) => a))(this[B].device.createCommandEncoder(), "commandEncoder");
    o.copyTextureToTexture({ texture: t[P].materialize(), mipLevel: r, origin: s }, {
      texture: this[P].materialize(),
      mipLevel: n?.mipLevel ?? 0,
      origin: xa(n?.origin)
    }, [
      n?.size?.[0] ?? i[0] - s.x,
      n?.size?.[1] ?? i[1] - s.y,
      n?.size?.[2] ?? i[2] - s.z
    ]), this[B].device.queue.submit([o.finish()]);
  }
  toString() {
    return `${this.resourceType}:${W(this) ?? "<unnamed>"}`;
  }
  get destroyed() {
    return this.#e;
  }
  destroy() {
    this.#e || (this.#e = !0, this.#n && this[B].raw?.destroy());
  }
}
class E_ {
  [P];
  [B];
  resourceType = "texture-view";
  constructor(t) {
    this[B] = { ...t };
    const { texture: n, schema: r, descriptor: s } = t;
    this[P] = {
      unwrap: () => {
        const i = this[B];
        if (!i.raw) {
          const o = i.schema, a = Hr(o) ? o.format : i.texture.props.format;
          i.raw = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((u) => u))(i.texture[P].materialize().createView({
            ...i.descriptor,
            label: W(this) ?? "<unnamed>",
            format: i.descriptor?.format ?? a,
            dimension: o.dimension
          }), "raw");
        }
        return i.raw;
      },
      format: s?.format ?? (Hr(r) ? r.format : n.props.format),
      aspect: s?.aspect
    };
  }
  get schema() {
    return this[B].schema;
  }
  $name(t) {
    return _e(this, t), this[B].raw && (this[B].raw.label = t), this;
  }
  // Created once, since shader code can access a view many times
  #t;
  get [On]() {
    if (this.#t)
      return this.#t;
    const t = this.schema;
    return this.#t = new Proxy({
      [P]: !0,
      get [Ur]() {
        return R(
          this,
          t,
          /* origin */
          "handle",
          !1
        );
      },
      [_n]: $s,
      [We]: (n) => n.resolve(this),
      toString: () => `${this.toString()}.$`
    }, Is), this.#t;
  }
  get $() {
    if (ta())
      return this[On];
    throw new Error("Direct access to texture view values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
  }
  get size() {
    return this[B].texture.props.size;
  }
  toString() {
    return `textureView:${W(this) ?? "<unnamed>"}`;
  }
  [We](t) {
    const n = t.makeUniqueIdentifier(W(this), "global"), { group: r, binding: s } = t.allocateFixedEntry(Hr(this.schema) ? {
      storageTexture: this.schema
    } : {
      texture: this.schema,
      sampleType: this[B].descriptor?.sampleType ?? this.schema.bindingSampleType[0]
    }, this);
    return t.gen.declareGlobalVar({
      group: r,
      binding: s,
      id: n,
      dataType: this.schema,
      scope: "handle",
      init: void 0
    });
  }
}
class Ll {
  [P] = { unwrap: void 0 };
  resourceType = "texture-view";
  #t;
  schema;
  constructor(t, n) {
    this.schema = t, this.#t = n, _e(this, n.key);
  }
  toString() {
    return `textureView:${W(this) ?? "<unnamed>"}`;
  }
  [We](t) {
    const n = t.makeUniqueIdentifier(W(this), "global"), r = t.allocateLayoutEntry(this.#t.layout);
    return t.gen.declareGlobalVar({
      group: r,
      binding: this.#t.idx,
      id: n,
      dataType: this.schema,
      scope: "handle",
      init: void 0
    });
  }
  // Created once, since shader code can access a view many times
  #e;
  get [On]() {
    if (this.#e)
      return this.#e;
    const t = this.schema;
    return this.#e = new Proxy({
      [P]: !0,
      get [Ur]() {
        return R(
          this,
          t,
          /* origin */
          "handle",
          !1
        );
      },
      [_n]: $s,
      [We]: (n) => n.resolve(this),
      toString: () => `${this.toString()}.$`
    }, Is), this.#e;
  }
  get $() {
    if (ta())
      return this[On];
    throw new Error(`Accessed view '${W(this) ?? "<unnamed>"}' outside of codegen mode. Direct access to texture views values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead`);
  }
  $name(t) {
    return _e(this, t), this;
  }
}
class $_ {
  [P];
  [B];
  resourceType = "texture-view";
  constructor(t) {
    this[B] = { ...t };
    const { texture: n, descriptor: r } = t;
    this[P] = {
      unwrap: () => {
        const s = this[B];
        return s.raw || (s.raw = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(s.texture[P].materialize().createView({
          label: W(this) ?? "<unnamed>",
          ...s.descriptor
        }), "raw")), s.raw;
      },
      format: r?.format ?? n.props.format,
      aspect: r?.aspect
    };
  }
  get descriptor() {
    return this[B].descriptor ?? {};
  }
}
function Rl(e) {
  return !!e?.usableAsSampled;
}
class No extends Error {
  constructor(t) {
    super(`Resource '${W(t) ?? "<unnamed>"}' cannot be bound as 'sampled'. Use .$usage('sampled') to allow it.`), Object.setPrototypeOf(this, No.prototype);
  }
}
class ci {
  [P];
  usage;
  dataType;
  #t;
  static {
    ci.prototype.resourceType = "laid-out-buffer", cr(Tr(ci.prototype, {
      asString() {
        return `${this.usage}:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        const n = t.makeUniqueIdentifier(W(this), "global"), r = t.allocateLayoutEntry(this.#t.layout);
        return t.gen.declareGlobalVar({
          group: r,
          binding: this.#t.idx,
          scope: this.usage,
          id: n,
          dataType: this.dataType,
          init: void 0
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(t) {
          return R(
            t,
            this.dataType,
            this.usage,
            /* possibleSideEffects */
            !1
          );
        }
      },
      normalMode: {
        get() {
          throw new Error("Direct access to buffer values is possible only as part of a compute dispatch or draw call. Try .read() or .write() instead");
        }
      }
    });
  }
  constructor(t, n, r) {
    this[P] = { dataType: n }, this.usage = t, this.dataType = n, this.#t = r, _e(this, r.key);
  }
}
function Fi(e) {
  return new A_({ ...e });
}
function lu(e) {
  return !!e && e.resourceType === "bind-group-layout";
}
function zr(e) {
  return !!e && e.resourceType === "bind-group";
}
class du extends Error {
  constructor(t, n) {
    super(`Bind group '${t ?? "<unnamed>"}' is missing a required binding '${n}'`), Object.setPrototypeOf(this, du.prototype);
  }
}
const P_ = ["compute", "fragment"], M_ = ["compute", "vertex", "fragment"];
function Ip(e) {
  return e.visibility ? e.visibility : "storage" in e && e.access === "mutable" || "storageTexture" in e && e.storageTexture.access !== "read-only" ? P_ : M_;
}
class A_ {
  [P];
  [B];
  resourceType = "bind-group-layout";
  $ = {};
  entries;
  get [On]() {
    return this.$;
  }
  constructor(t) {
    this.entries = t, this[P] = [];
    const n = {};
    this[B] = {
      type: "bind-group-layout",
      entries: n,
      index: void 0,
      label: void 0
    };
    let r = 0;
    for (const [s, i] of Object.entries(t)) {
      if (i === null) {
        n[s] = null, r++;
        continue;
      }
      const o = { layout: this, key: s, idx: r };
      let a;
      if (n[s] = i, "uniform" in i && (a = new ci("uniform", i.uniform, o)), "storage" in i) {
        const u = "type" in i.storage ? i.storage : i.storage(0);
        a = new ci(i.access ?? "readonly", u, o), n[s] = { ...i, storage: u };
      }
      "texture" in i && (a = new Ll(i.texture, o)), "storageTexture" in i && (a = new Ll(i.storageTexture, o)), "externalTexture" in i && (a = new Kg(i.externalTexture, o)), "sampler" in i && (a = new cu(i.sampler === "comparison" ? lp() : up(), o)), ot(a !== void 0), Object.defineProperty(this.$, s, {
        get: () => a.$
      }), this[P].push(a), r++;
    }
  }
  toString() {
    return `bindGroupLayout:${W(this) ?? "<unnamed>"}`;
  }
  get index() {
    return this[B].index;
  }
  $name(t) {
    return _e(this, t), this;
  }
  $idx(t) {
    return this[B].index = t, this;
  }
  unwrap(t) {
    return t.device.createBindGroupLayout({
      label: W(this) ?? "<unnamed>",
      entries: Object.values(this.entries).map((r, s) => {
        if (r === null)
          return null;
        const i = Ip(r), o = {
          binding: s,
          visibility: 0
        };
        if ("uniform" in r)
          o.buffer = {
            type: "uniform"
          };
        else if ("storage" in r)
          o.buffer = {
            type: r.access === "mutable" ? "storage" : "read-only-storage"
          };
        else if ("sampler" in r)
          o.sampler = {
            type: r.sampler
          };
        else if ("texture" in r) {
          const { multisampled: a, dimension: u, bindingSampleType: f } = r.texture;
          o.texture = {
            sampleType: r.sampleType ?? f[0],
            viewDimension: u,
            multisampled: a
          };
        } else if ("storageTexture" in r) {
          const { dimension: a, access: u, format: f } = r.storageTexture;
          o.storageTexture = {
            access: u,
            format: f,
            viewDimension: a
          };
        } else "externalTexture" in r && (o.externalTexture = {});
        return i.includes("compute") && (o.visibility |= GPUShaderStage.COMPUTE), i.includes("vertex") && (o.visibility |= GPUShaderStage.VERTEX), i.includes("fragment") && (o.visibility |= GPUShaderStage.FRAGMENT), o;
      }).filter((r) => r !== null)
    });
  }
}
class Up {
  [P];
  [B];
  resourceType = "bind-group";
  #t;
  constructor(t, n, r, s) {
    if (this.#t = r, this[B] = {
      type: "bind-group",
      // Undefined only in rootless `tgpu.resolve()`, where the group is never unwrapped
      device: t?.device,
      layout: n,
      raw: s,
      label: void 0
    }, this[P] = {
      materialize: () => {
        const i = this[B];
        return i.raw || (ot(t), i.raw = t.unwrap(this)), i.raw;
      }
    }, !s) {
      for (const i of Object.keys(n.entries))
        if (n.entries[i] !== null && !(i in r))
          throw new du(W(n), i);
    }
  }
  get layout() {
    return this[B].layout;
  }
  get entries() {
    return this.#t;
  }
  unwrap(t) {
    const n = this[B].raw;
    return n || t.device.createBindGroup({
      label: W(this.layout) ?? "<unnamed>",
      layout: t.unwrap(this.layout),
      entries: Object.entries(this.layout.entries).map(([s, i], o) => {
        if (i === null)
          return null;
        const a = this.entries[s];
        if (a === void 0)
          throw new Error(`'${s}' is a resource required to populate bind group layout '${W(this.layout) ?? "<unnamed>"}'.`);
        if ("uniform" in i) {
          let u;
          if ($o(a)) {
            if (!ff(a))
              throw new Oc(a);
            u = { buffer: t.unwrap(a) };
          } else Fg(a) ? u = { buffer: t.unwrap(a) } : u = { buffer: a };
          return {
            binding: o,
            resource: u
          };
        }
        if ("storage" in i) {
          let u;
          if ($o(a)) {
            if (!Po(a))
              throw new Bo(a);
            u = { buffer: t.unwrap(a) };
          } else Yg(a) || Vg(a) ? (ot(i.access === "mutable" == (a.resourceType === "mutable")), u = { buffer: t.unwrap(a) }) : u = { buffer: a };
          return {
            binding: o,
            resource: u
          };
        }
        if ("texture" in i) {
          let u;
          if (Zs(a)) {
            if (!Rl(a))
              throw new No(a);
            u = t.unwrap(a.createView(i.texture));
          } else vs(a) ? u = t.unwrap(a) : u = a;
          return {
            binding: o,
            resource: u
          };
        }
        if ("storageTexture" in i) {
          let u;
          if (Zs(a)) {
            if (!Po(a))
              throw new Bo(a);
            u = t.unwrap(a.createView(i.storageTexture));
          } else vs(a) ? u = t.unwrap(a) : u = a;
          return {
            binding: o,
            resource: u
          };
        }
        if ("sampler" in i)
          return Sp(a) || Tp(a) ? {
            binding: o,
            resource: t.unwrap(a)
          } : {
            binding: o,
            resource: a
          };
        if ("externalTexture" in i) {
          let u;
          if (Zs(a)) {
            if (!Rl(a))
              throw new No(a);
            u = t.unwrap(a.createView(es(), { mipLevelCount: 1 }));
          } else vs(a) ? u = t.unwrap(a) : u = a;
          return {
            binding: o,
            resource: u
          };
        }
        throw new Error(`Malformed bind group entry: ${hr(a)}`);
      }).filter((s) => s !== null)
    });
  }
}
const kp = ["compute", "vertex", "fragment"];
function Op(e, t) {
  const n = Object.values(e).flatMap((o) => Object.values(o.entries)).filter((o) => o !== null), r = (o) => kp.map((a) => ({
    stage: a,
    count: n.filter((u) => o in u && Ip(u).includes(a)).length
  })).reduce((a, u) => u.count > a.count ? u : a), s = r("uniform"), i = r("storage");
  s.count > t.maxUniformBuffersPerShaderStage && Zr.warn("webgpu-limits-exceeded", `Number of uniform buffers visible to the ${s.stage} stage (${s.count}) exceeds maxUniformBuffersPerShaderStage (${t.maxUniformBuffersPerShaderStage}). Consider:
1. Grouping some of the uniforms into one using 'd.struct',
2. Increasing the limit when requesting a device or creating a root.`), i.count > t.maxStorageBuffersPerShaderStage && Zr.warn("webgpu-limits-exceeded", `Number of storage buffers visible to the ${i.stage} stage (${i.count}) exceeds maxStorageBuffersPerShaderStage (${t.maxStorageBuffersPerShaderStage}).`);
}
const I_ = { uniform: qg, mutable: Wg, readonly: jg };
function js(e) {
  return Ps(Qe(e), 4);
}
function ro(e, t, n) {
  return rs(t) ? new Fl(e, t, n) : new Fl(e, t, n, ["storage", "uniform"]);
}
class Fl {
  [P];
  [B];
  resourceType = "buffer";
  #t;
  #e = !1;
  #n;
  get #r() {
    return this.#n ??= new ArrayBuffer(js(this.dataType));
  }
  #s;
  #i;
  #a;
  initial;
  usableAsUniform = !1;
  usableAsStorage = !1;
  usableAsVertex = !1;
  usableAsIndex = !1;
  usableAsIndirect = !1;
  constructor(t, n, r, s) {
    this[B] = {
      type: "buffer",
      device: t.device,
      dataType: n,
      flags: GPUBufferUsage.COPY_DST | GPUBufferUsage.COPY_SRC,
      usages: [],
      raw: void 0,
      label: void 0
    }, this.#a = s, mr(r) ? (this.#t = !1, this[B].raw = r) : (this.#t = !0, typeof r == "function" ? this.#i = r : this.initial = r), this[P] = {
      root: t,
      materialize: () => {
        if (this.#e)
          throw new Error("This buffer has been destroyed");
        const i = this[B];
        return i.raw || (i.raw = i.device.createBuffer({
          size: js(i.dataType),
          usage: i.flags,
          mappedAtCreation: !!this.initial || !!this.#i,
          label: W(this) ?? "<unnamed>"
        }), (this.initial || this.#i) && (this.#i ? this.#i(this) : this.initial && vo(this.#o(), this.dataType, this.initial), this.#c())), i.raw;
      }
    };
  }
  get dataType() {
    return this[B].dataType;
  }
  get flags() {
    return this[B].flags;
  }
  set flags(t) {
    this[B].flags = t;
  }
  get buffer() {
    return this[P].materialize();
  }
  get destroyed() {
    return this.#e;
  }
  get arrayBuffer() {
    return this.buffer.mapState === "mapped" ? this.#o() : this.#r;
  }
  #o() {
    const t = this[B].raw;
    if (!t || t.mapState !== "mapped")
      throw new Error("Buffer is not mapped.");
    return this.#s ??= t.getMappedRange(), this.#s;
  }
  #c() {
    const t = this[B].raw;
    !t || t.mapState !== "mapped" || (this.#s = void 0, t.unmap());
  }
  $name(t) {
    _e(this, t);
    const n = this[B].raw;
    return n && (n.label = t), this;
  }
  $usage(...t) {
    for (const n of t) {
      if (this.#a?.includes(n))
        throw new Error(`Buffer of type ${this.dataType.type} cannot be used as ${n}`);
      n === "uniform" && (this.dataType, void 0), this.flags |= n === "uniform" ? GPUBufferUsage.UNIFORM : 0, this.flags |= n === "storage" ? GPUBufferUsage.STORAGE : 0, this.flags |= n === "vertex" ? GPUBufferUsage.VERTEX : 0, this.flags |= n === "index" ? GPUBufferUsage.INDEX : 0, this.flags |= n === "indirect" ? GPUBufferUsage.INDIRECT : 0, this.usableAsUniform = this.usableAsUniform || n === "uniform", this.usableAsStorage = this.usableAsStorage || n === "storage", this.usableAsVertex = this.usableAsVertex || n === "vertex", this.usableAsIndex = this.usableAsIndex || n === "index", this.usableAsIndirect = this.usableAsIndirect || n === "indirect", this[B].usages.includes(n) || this[B].usages.push(n);
    }
    return this;
  }
  $addFlags(t) {
    if (!this.#t)
      throw new Error("Cannot add flags to a buffer that is not managed by TypeGPU.");
    return t & GPUBufferUsage.MAP_READ ? (this.flags = GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ, this) : t & GPUBufferUsage.MAP_WRITE ? (this.flags = GPUBufferUsage.COPY_SRC | GPUBufferUsage.MAP_WRITE, this) : (this.flags |= t, this);
  }
  compileWriter() {
    au(this.dataType);
  }
  write(t, n) {
    const r = this.buffer;
    if (r.mapState === "mapped") {
      const a = this.#o();
      if (t instanceof ArrayBuffer && t === a)
        return;
      vo(a, this.dataType, t, n);
      return;
    }
    const { startOffset: s, endOffset: i } = xp(n, this.dataType, t), o = this.#u(s, i);
    t instanceof ArrayBuffer && t === this.#r || vo(this.#r, this.dataType, t, n), this[B].device.queue.writeBuffer(r, s, this.#r, s, o);
  }
  /**
   * Returns the number of bytes to upload when writing to `[startOffset, endOffset)`.
   * Writes that reach the end of the schema also cover the trailing padding (see {@link physicalSizeOf}).
   * Other writes have to be 4-byte aligned already, since filling in the neighboring bytes
   * from the host could overwrite data that was changed on the GPU.
   */
  #u(t, n) {
    const s = (n === Qe(this.dataType) ? js(this.dataType) : n) - t;
    if (t % 4 !== 0 || s % 4 !== 0)
      throw new Error(`Cannot write to bytes ${t}-${n} of buffer '${W(this) ?? "<unnamed>"}'. WebGPU requires writes to start and end at a multiple of 4 bytes. Align the range to 4 bytes, write the whole buffer, or use 4-byte elements (e.g. d.u32 instead of d.u16).`);
    return s;
  }
  /** @deprecated Use {@link patch} instead. */
  writePartial(t) {
    this.patch(ac(this.dataType, t));
  }
  patch(t) {
    const n = this.buffer;
    if (n.mapState === "mapped")
      Rg(this.#o(), this.dataType, t);
    else {
      const r = vp(this.dataType, t, this.#r, (s, i) => this.#u(s, i));
      for (const { data: s, gpuOffset: i, uploadSize: o } of r)
        if (o === s.byteLength)
          this[B].device.queue.writeBuffer(n, i, s);
        else {
          const a = new Uint8Array(o);
          a.set(s), this[B].device.queue.writeBuffer(n, i, a);
        }
    }
  }
  clear(t) {
    const n = this.buffer;
    if (t) {
      t[P].rawEncoder.clearBuffer(n);
      return;
    }
    if (n.mapState === "mapped") {
      new Uint8Array(this.#o()).fill(0);
      return;
    }
    const r = this[B].device.createCommandEncoder();
    r.clearBuffer(n), this[B].device.queue.submit([r.finish()]);
  }
  copyFrom(t, n) {
    if (this.buffer.mapState === "mapped")
      throw new Error("Cannot copy to a mapped buffer.");
    const r = js(this.dataType);
    if (n) {
      n[P].rawEncoder.copyBufferToBuffer(t.buffer, 0, this.buffer, 0, r);
      return;
    }
    const s = this[B].device.createCommandEncoder();
    s.copyBufferToBuffer(t.buffer, 0, this.buffer, 0, r), this[B].device.queue.submit([s.finish()]);
  }
  async read() {
    const t = this.buffer;
    if (t.mapState === "mapped")
      return ba(this.#o(), this.dataType);
    if (t.usage & GPUBufferUsage.MAP_READ) {
      await t.mapAsync(GPUMapMode.READ);
      const o = ba(this.#o(), this.dataType);
      return this.#c(), o;
    }
    const n = js(this.dataType), r = this[B].device.createBuffer({
      size: n,
      usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
    }), s = this[B].device.createCommandEncoder();
    s.copyBufferToBuffer(t, 0, r, 0, n), this[B].device.queue.submit([s.finish()]), await r.mapAsync(GPUMapMode.READ, 0, n);
    const i = ba(r.getMappedRange(), this.dataType);
    return r.unmap(), r.destroy(), i;
  }
  as(t) {
    return I_[t](this);
  }
  destroy() {
    this.#e || (this.#e = !0, this.#s = void 0, this.#t && this[B].raw?.destroy());
  }
  toString() {
    return `buffer:${W(this) ?? "<unnamed>"}`;
  }
}
function zp(e) {
  return e?.resourceType === "immediate-var" && $e(e);
}
function Dp(e, t) {
  if (!t.enabledWgslLanguageFeatures.has("immediate_address_space"))
    throw new Error(`Immediate variable '${W(e) ?? "<unnamed>"}' cannot be used, because the 'immediate_address_space' WGSL language extension is not supported in this environment. Check support with root.enabledWgslLanguageFeatures and fall back to a uniform buffer (e.g. via tgpu.accessor) when unavailable.`);
  return Qe(e.dataType);
}
const Gp = /* @__PURE__ */ new WeakMap();
function ma(e, t) {
  const n = new Uint8Array(Qe(e.dataType));
  return vo(n.buffer, e.dataType, t), n;
}
class Cp {
  #t = /* @__PURE__ */ new Map();
  #e;
  set(t, n) {
    this.#t.set(t, ma(t, n));
  }
  invalidate() {
    this.#e = void 0;
  }
  /** Pass overrides take precedence over pipeline values and the variable's default. */
  write(t, n, r, s) {
    const i = this.#t.get(n) ?? r?.get(n) ?? Gp.get(n);
    if (i === void 0)
      throw new Gc(W(n));
    s && this.#e === i || (t.setImmediates(0, i.buffer), this.#e = i);
  }
}
class Bp {
  [B];
  static {
    const t = Bp.prototype;
    t.resourceType = "immediate-var", cr(Tr(t, {
      asString() {
        return `immediateVar:${W(this) ?? "<unnamed>"}`;
      },
      resolve(n) {
        n.registerImmediate(this);
        const r = n.makeUniqueIdentifier(W(this), "global");
        return n.gen.declareGlobalVar({
          scope: "immediate",
          id: r,
          dataType: this[B].dataType,
          init: void 0
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(n) {
          return R(
            n,
            this[B].dataType,
            "immediate",
            /* possibleSideEffects */
            !1
          );
        }
      },
      normalMode: {
        get() {
          throw new ni(ei() ? `Cannot access immediate variable '${W(this) ?? "<unnamed>"}'. TypeGPU functions that depend on GPU resources need to be part of a compute dispatch or draw call` : "Immediate variables are inaccessible during normal JS execution");
        }
      }
    });
  }
  constructor(t, n) {
    this[B] = {
      type: "immediate-var",
      dataType: t,
      defaultValue: n,
      label: void 0
    }, n !== void 0 && Gp.set(this, ma(this, n));
  }
  get dataType() {
    return this[B].dataType;
  }
  get defaultValue() {
    return this[B].defaultValue;
  }
  $name(t) {
    return _e(this, t), this;
  }
}
class U_ {
}
const k_ = /* @__PURE__ */ new Set();
class Yl {
  #t = /* @__PURE__ */ new Map();
  #e = /* @__PURE__ */ new Map();
  get(t) {
    return this.#t.get(t) ?? k_;
  }
  entries() {
    return this.#t.entries();
  }
  get isEmpty() {
    return this.#t.size === 0;
  }
  report(t, n) {
    const s = (this.#e.get(t) ?? []).reduceRight((o, a) => a(o), n), i = this.#t.get(t) ?? /* @__PURE__ */ new Set();
    this.#t.set(t, i.add(s));
  }
  withTransform(t, n, r) {
    const s = this.#e.get(t) ?? [];
    this.#e.set(t, [...s, n]);
    try {
      return r();
    } finally {
      this.#e.set(t, s);
    }
  }
}
const uc = new U_();
function O_(e, t) {
  const n = t.filter((r) => r.binding === e).map((r) => r.entryStage);
  return n.length === 0 || n.includes("none") ? e.layoutEntry : {
    ...e.layoutEntry,
    visibility: kp.filter((r) => n.includes(r))
  };
}
function us(e) {
  return new z_(e);
}
class z_ {
  [P] = !0;
  [B];
  resourceType = "slot";
  constructor(t = void 0) {
    this[B] = {
      type: "slot",
      defaultValue: t,
      label: void 0
    };
  }
  get defaultValue() {
    return this[B].defaultValue;
  }
  $name(t) {
    return _e(this, t), this;
  }
  areEqual(t, n) {
    return Object.is(t, n);
  }
  toString() {
    return `slot:${W(this) ?? "<unnamed>"}`;
  }
  get [On]() {
    const t = yi();
    if (!t)
      throw new Error("Cannot access tgpu.slot's value outside of resolution.");
    return Ha(t.unwrap(this));
  }
  get $() {
    return this[On];
  }
}
const fu = us(null);
function* D_(e) {
  let t = 0;
  for (; ; )
    e.has(t) || (yield t), t++;
}
function G_(e) {
  return new C_(e);
}
class C_ {
  [P] = {};
  type = "atomic";
  inner;
  // ---
  constructor(t) {
    this.inner = t;
  }
}
function ui(e, t) {
  return new pu("private", e, t);
}
class pu {
  [B];
  static {
    const t = pu.prototype;
    t.resourceType = "var", t[P] = {}, cr(Tr(t, {
      asString() {
        return `var:${W(this) ?? "<unnamed>"}`;
      },
      resolve(n) {
        const r = n.makeUniqueIdentifier(W(this), "global"), s = this[B].initialValue ? R(this[B].initialValue, this[B].dataType, "constant") : void 0;
        return n.gen.declareGlobalVar({
          scope: this[B].scope,
          id: r,
          dataType: this[B].dataType,
          init: s
        });
      }
    }), {
      codegenMode: {
        getBaseSnippet(n) {
          return R(
            n,
            this[B].dataType,
            this[B].scope,
            /* possibleSideEffects */
            !1
          );
        }
      },
      simulateMode: {
        get(n) {
          return n.vars[this[B].scope].has(this) || n.vars[this[B].scope].set(this, this[B].initialValue), n.vars[this[B].scope].get(this);
        },
        set(n, r) {
          n.vars[this[B].scope].set(this, r);
        }
      },
      normalMode: {
        get() {
          throw new ni(ei() ? `Cannot access variable '${W(this) ?? "<unnamed>"}'. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : "TypeGPU variables are inaccessible during normal JS execution. If you wanted to simulate GPU behavior, try `tgpu.simulate()`");
        },
        set(n) {
          throw new ni(ei() ? `Cannot access variable ${W(this) ?? "<unnamed>"}. TypeGPU functions that depends on GPU resources need to be part of a compute dispatch, draw call or simulation` : "TypeGPU variables are inaccessible during normal JS execution. If you wanted to simulate GPU behavior, try `tgpu.simulate()`");
        }
      }
    });
  }
  constructor(t, n, r) {
    this[B] = {
      type: "var",
      scope: t,
      dataType: n,
      initialValue: r,
      label: void 0
    };
  }
  $name(t) {
    return _e(this, t), this;
  }
}
function B_() {
  const e = ui(H, 0).$name("dataBlockIndex"), t = ui(H, 0).$name("dataByteIndex"), n = us().$name("dataBuffer"), r = q([], H)`() {
  let i = dataByteIndex;
  dataByteIndex = dataByteIndex + 1u;
  return i;
}`.$uses({ dataByteIndex: t }).$name("nextByteIndex"), s = "dataBuffer[dataBlockIndex].serializedData[nextByteIndex()]", i = {
    f32: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([A])`(n) {
  ${s} = bitcast<u32>(n);
}`, "f32"),
    f16: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([zt])`(n) {
  ${s} = pack2x16float(vec2f(f32(n), 0.0));
}`, "f16"),
    i32: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Ce])`(n) {
  ${s} = bitcast<u32>(n);
}`, "i32"),
    u32: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([H])`(n) {
  ${s} = n;
}`, "u32"),
    bool: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([ke])`(b) {
  ${s} = u32(b);
}`, "bool"),
    vec2f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Re])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
}`, "vec2f"),
    vec3f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([dt])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
  ${s} = bitcast<u32>(v.z);
}`, "vec3f"),
    vec4f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Me])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
  ${s} = bitcast<u32>(v.z);
  ${s} = bitcast<u32>(v.w);
}`, "vec4f"),
    vec2h: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([en])`(v) {
  ${s} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
}`, "vec2h"),
    vec3h: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Dn])`(v) {
  ${s} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
  ${s} = pack2x16float(vec2f(f32(v.z), 0.0));
}`, "vec3h"),
    vec4h: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([tn])`(v) {
  ${s} = pack2x16float(vec2f(f32(v.x), f32(v.y)));
  ${s} = pack2x16float(vec2f(f32(v.z), f32(v.w)));
}`, "vec4h"),
    vec2i: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([lt])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
}`, "vec2i"),
    vec3i: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Tt])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
  ${s} = bitcast<u32>(v.z);
}`, "vec3i"),
    vec4i: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([ft])`(v) {
  ${s} = bitcast<u32>(v.x);
  ${s} = bitcast<u32>(v.y);
  ${s} = bitcast<u32>(v.z);
  ${s} = bitcast<u32>(v.w);
}`, "vec4i"),
    vec2u: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Xe])`(v) {
  ${s} = v.x;
  ${s} = v.y;
}`, "vec2u"),
    vec3u: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Be])`(v) {
  ${s} = v.x;
  ${s} = v.y;
  ${s} = v.z;
}`, "vec3u"),
    vec4u: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([He])`(v) {
  ${s} = v.x;
  ${s} = v.y;
  ${s} = v.z;
  ${s} = v.w;
}`, "vec4u"),
    "vec2<bool>": q([En])`(v) {
  ${s} = u32(v.x);
  ${s} = u32(v.y);
}`,
    "vec3<bool>": q([$n])`(v) {
  ${s} = u32(v.x);
  ${s} = u32(v.y);
  ${s} = u32(v.z);
}`,
    "vec4<bool>": q([Pn])`(v) {
  ${s} = u32(v.x);
  ${s} = u32(v.y);
  ${s} = u32(v.z);
  ${s} = u32(v.w);
}`,
    mat2x2f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Nr])`(m) {
  ${s} = bitcast<u32>(m[0][0]);
  ${s} = bitcast<u32>(m[0][1]);
  ${s} = bitcast<u32>(m[1][0]);
  ${s} = bitcast<u32>(m[1][1]);
}`, "mat2x2f"),
    mat3x3f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Lr])`(m) {
  ${s} = bitcast<u32>(m[0][0]);
  ${s} = bitcast<u32>(m[0][1]);
  ${s} = bitcast<u32>(m[0][2]);
  ${s} = 0u;
  ${s} = bitcast<u32>(m[1][0]);
  ${s} = bitcast<u32>(m[1][1]);
  ${s} = bitcast<u32>(m[1][2]);
  ${s} = 0u;
  ${s} = bitcast<u32>(m[2][0]);
  ${s} = bitcast<u32>(m[2][1]);
  ${s} = bitcast<u32>(m[2][2]);
  ${s} = 0u;
}`, "mat3x3f"),
    mat4x4f: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q([Bt])`(m) {
  ${s} = bitcast<u32>(m[0][0]);
  ${s} = bitcast<u32>(m[0][1]);
  ${s} = bitcast<u32>(m[0][2]);
  ${s} = bitcast<u32>(m[0][3]);
  ${s} = bitcast<u32>(m[1][0]);
  ${s} = bitcast<u32>(m[1][1]);
  ${s} = bitcast<u32>(m[1][2]);
  ${s} = bitcast<u32>(m[1][3]);
  ${s} = bitcast<u32>(m[2][0]);
  ${s} = bitcast<u32>(m[2][1]);
  ${s} = bitcast<u32>(m[2][2]);
  ${s} = bitcast<u32>(m[2][3]);
  ${s} = bitcast<u32>(m[3][0]);
  ${s} = bitcast<u32>(m[3][1]);
  ${s} = bitcast<u32>(m[3][2]);
  ${s} = bitcast<u32>(m[3][3]);
}`, "mat4x4f")
  };
  for (const [o, a] of Object.entries(i))
    a.$name(`serialize${o[0].toLocaleUpperCase()}${o.slice(1)}`).$uses({ dataBlockIndex: e, nextByteIndex: r, dataBuffer: n });
  return { dataBlockIndex: e, dataByteIndex: t, dataBufferSlot: n, serializerMap: i };
}
let Ta;
function Np() {
  return Ta || (Ta = B_()), Ta;
}
function Lp(e) {
  return `(${e.map((t, n) => `_arg_${n}`).join(", ")})`;
}
function Rp(e, t) {
  const { serializerMap: n, dataBufferSlot: r } = Np(), s = n[e.type];
  if (s)
    return s.with(r, t);
  if (wt(e)) {
    const i = Object.keys(e.propTypes), o = Object.values(e.propTypes), a = Fp(o, t);
    return q([e])`(arg) {\n  propsSerializer(${i.map((u) => `arg.${u}`).join(", ")});\n}`.$uses({ propsSerializer: a }).$name(`${W(e) ?? "struct"}Serializer`);
  }
  if (Et(e)) {
    const i = e.elementType, o = e.elementCount, a = Rp(i, t);
    return q([e])`(arg) {\n${Array.from({ length: o }, (u, f) => `  elementSerializer(arg[${f}]);`).join(`
`)}\n}`.$uses({ elementSerializer: a }).$name("arraySerializer");
  }
  throw new Error(`Cannot serialize data of type ${e.type}`);
}
function Fp(e, t) {
  const n = {}, r = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((o) => o))(q(e), "shell"), s = Lp(e), i = e.map((o, a) => (n[`serializer${a}`] = Rp(o, t), `  serializer${a}(_arg_${a});`)).join(`
`);
  return r`${s} {\n${i}\n}`.$uses(n).$name("compoundSerializer");
}
function N_(e, t, n, r, s) {
  const i = t.map(Qe).reduce((y, S) => y + S, 0);
  if (i > s.logSizeLimit)
    throw new Error(`Logged data needs to fit in ${s.logSizeLimit} bytes (one of the logs requires ${i} bytes). Consider increasing the limit by passing appropriate options to tgpu.init().`);
  const { dataBlockIndex: o, dataByteIndex: a } = Np(), u = Fp(t, n).$name(`log${e}serializer`), f = Lp(t);
  return q(t)`${f} {
  dataBlockIndex = atomicAdd(&indexBuffer, 1);
  if (dataBlockIndex >= ${s.logCountLimit}) {
    return;
  }
  dataBuffer[dataBlockIndex].id = ${e};
  dataByteIndex = 0;

  compoundSerializer${f};
}`.$uses({
    indexBuffer: r,
    dataBuffer: n,
    dataBlockIndex: o,
    dataByteIndex: a,
    compoundSerializer: u
  }).$name(`log${e}`);
}
const L_ = {
  logCountLimit: 64,
  logSizeLimit: 252,
  messagePrefix: " GPU "
}, Yp = R(
  "/* console.log() */",
  St,
  /* origin */
  "runtime"
);
class R_ {
  get logResources() {
  }
  generateLog() {
    return Yp;
  }
}
class F_ {
  #t;
  #e;
  #n = 1;
  #r;
  #s;
  constructor(t) {
    this.#r = t, this.#t = { ...L_, ...t[P].logOptions }, this.#e = /* @__PURE__ */ new Map();
  }
  /**
   * Created on first use, so that resolving code without any logs doesn't allocate
   * buffers (and works where WebGPU globals aren't available, e.g. in @typegpu/gl).
   */
  #i() {
    if (!this.#s) {
      const t = (/* @__PURE__ */ vr({
        id: H,
        serializedData: kn(H, Math.ceil(this.#t.logSizeLimit / 4))
      })).$name("SerializedLogData");
      this.#s = {
        dataBuffer: this.#r.createMutable(kn(t, this.#t.logCountLimit)).$name("dataBuffer"),
        indexBuffer: this.#r.createMutable(G_(H)).$name("indexBuffer")
      };
    }
    return this.#s;
  }
  /**
   * Generates all necessary resources for serializing arguments for logging purposes.
   *
   * @param ctx Resolution context.
   * @param args Argument snippets. Snippets of UnknownType will be treated as string literals.
   * @returns A snippet containing the call to the logging function.
   */
  generateLog(t, n, r) {
    if (fu.$ === "vertex")
      return Yp;
    const s = this.#n++, i = r.map((S) => {
      if (S.dataType === Ge)
        return S;
      const $ = Mr(t, [S], [Vr(S.dataType)])?.[0];
      return ot($, `Internal error. Expected type ${S.dataType} to be convertible to ${Vr(S.dataType)}`), $;
    }).map(Mm), o = i.filter((S) => S.dataType !== Ge), { dataBuffer: a, indexBuffer: u } = this.#i(), f = N_(s, o.map((S) => S.dataType), a, u, this.#t), y = R(
      te`${t.resolve(f).value}(${o})`,
      St,
      /* origin */
      "runtime"
    );
    return this.#e.set(s, {
      op: n,
      argTypes: i.map((S) => S?.dataType === Ge ? S?.value : S?.dataType)
    }), y;
  }
  get logResources() {
    return this.#n === 1 ? void 0 : {
      ...this.#i(),
      options: this.#t,
      logIdToMeta: this.#e
    };
  }
}
function Y_(e) {
  return e?.resourceType === "shellless-impl";
}
function V_(e, t) {
  const n = cs(t, "normal");
  return {
    [P]: !0,
    [Dt]: n,
    resourceType: "shellless-impl",
    argTypes: e,
    [We](r) {
      return n.resolve(r, e, void 0);
    },
    toString() {
      return `fn*:${W(n) ?? "<unnamed>"}(${e.map((r) => r.toString()).join(", ")})`;
    }
  };
}
const W_ = new RegExp(`[${[...ep].join("")}]+`, "ug"), Vl = /[.\p{XID_Continue}]/u;
function Wl(e) {
  const n = q_(e).split(W_).filter((s) => s !== "");
  let r = "";
  for (let s = 0; s < n.length; s++) {
    const i = n[s], o = n[s + 1];
    ot(i), r += i, j_(i, o) && (r += " ");
  }
  return r;
}
function j_(e, t) {
  if (t === void 0)
    return !1;
  const n = e.at(-1), r = t.at(0);
  return ot(n?.length === 1 && r?.length === 1), !!(Vl.test(n) && Vl.test(r) || ["//", "/*", "*/"].includes(`${n}${r}`));
}
function q_(e) {
  let t = "", n = 0, r = 0;
  for (; r < e.length; ) {
    if (e.startsWith("//", r)) {
      for (t += `${e.slice(n, r)} `, r += 2; r < e.length && !Qc.has(e.charAt(r)); )
        r += 1;
      n = r;
      continue;
    }
    if (e.startsWith("/*", r)) {
      t += `${e.slice(n, r)} `;
      let s = 1;
      for (r += 2; r < e.length && s > 0; )
        e.startsWith("/*", r) ? (s += 1, r += 2) : e.startsWith("*/", r) ? (s -= 1, r += 2) : r += 1;
      if (s > 0)
        throw new SyntaxError("Block comment opening without corresponding closing found during minification.");
      n = r;
      continue;
    }
    if (e.startsWith("*/", r))
      throw new SyntaxError("Block comment closing without corresponding opening found during minification.");
    r += 1;
  }
  return t + e.slice(n);
}
const lc = "#CATCHALL#";
class X_ {
  _stack = [];
  _itemDepth = 0;
  get itemDepth() {
    return this._itemDepth;
  }
  get topItem() {
    const t = this._stack[this._stack.length - 1];
    if (!t || t.type !== "item")
      throw new Error("Internal error, expected item layer to be on top.");
    return t;
  }
  get topFunctionScope() {
    return this._stack.findLast((t) => t.type === "functionScope");
  }
  get topBlockScope() {
    return this._stack.findLast((t) => t.type === "blockScope");
  }
  get blockDepth() {
    let t = 0;
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "functionScope")
        break;
      r?.type === "blockScope" && t++;
    }
    return t;
  }
  pushItem() {
    this._itemDepth++, this._stack.push({
      type: "item",
      usedSlots: /* @__PURE__ */ new Set()
    });
  }
  pushSlotBindings(t) {
    this._stack.push({
      type: "slotBinding",
      bindingMap: new WeakMap(t)
    });
  }
  pushFunctionScope(t, n, r, s) {
    const i = {
      type: "functionScope",
      functionType: t,
      argAccess: n,
      returnType: r,
      externalMap: s,
      externalSnippets: /* @__PURE__ */ new Map(),
      reportedReturnTypes: /* @__PURE__ */ new Set(),
      placeholderForVariable: /* @__PURE__ */ new Map(),
      modifiedVariables: /* @__PURE__ */ new Set()
    };
    return this._stack.push(i), i;
  }
  pushBlockScope() {
    this._stack.push({
      type: "blockScope",
      takenLocalIdentifiers: /* @__PURE__ */ new Set(),
      declarations: /* @__PURE__ */ new Map(),
      externals: /* @__PURE__ */ new Map()
    });
  }
  pop(t) {
    const n = this._stack[this._stack.length - 1];
    if (!n || t && n.type !== t)
      throw new Error(`Internal error, expected a ${t} layer to be on top.`);
    const r = this._stack.pop();
    return t === "item" && this._itemDepth--, r;
  }
  readSlot(t) {
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "item")
        r.usedSlots.add(t);
      else if (r?.type === "slotBinding") {
        const s = r.bindingMap.get(t);
        if (s !== void 0)
          return s;
      } else if (!(r?.type === "functionScope" || r?.type === "blockScope")) throw new Error("Unknown layer type.");
    }
    return t.defaultValue;
  }
  getSnippetById(t) {
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "functionScope") {
        const s = r.argAccess[t];
        if (s)
          return s();
        const i = r.externalSnippets.get(t);
        if (i)
          return i;
        if (Object.hasOwn(r.externalMap, t)) {
          const o = r.externalMap[t];
          Ss(o) && W(o) === void 0 && _e(o, t.replaceAll(".", "_"));
          const a = Un(o);
          return r.externalSnippets.set(t, a), a;
        }
        return;
      }
      if (r?.type === "blockScope") {
        const s = r.declarations.get(t) ?? r.externals.get(t);
        if (s !== void 0)
          return s;
      }
    }
  }
  /**
   * Returns whether the given identifier is taken in any block scope up to the nearest function scope.
   */
  isIdentifierTakenLocally(t) {
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "functionScope")
        return !1;
      if (r?.type === "blockScope" && r.takenLocalIdentifiers.has(t))
        return !0;
    }
    return !1;
  }
  /**
   * Returns whether the given identifier is taken in any block scope on the stack.
   *
   * This is useful when resolving a global identifier for the first time within a nested function.
   */
  isIdentifierTakenInCallStack(t) {
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "blockScope" && r.takenLocalIdentifiers.has(t))
        return !0;
    }
    return !1;
  }
  defineBlockVariable(t, n) {
    if (n.dataType === Ge)
      throw Error(`Tried to define variable '${t}' of unknown type`);
    for (let r = this._stack.length - 1; r >= 0; --r) {
      const s = this._stack[r];
      if (s?.type === "blockScope") {
        s.declarations.set(t, n);
        return;
      }
    }
    throw new Error("No block scope found to define a variable in.");
  }
  setBlockExternals(t) {
    for (let n = this._stack.length - 1; n >= 0; --n) {
      const r = this._stack[n];
      if (r?.type === "blockScope") {
        Object.entries(t).forEach(([s, i]) => {
          r.externals.set(s, i);
        });
        return;
      }
    }
    throw new Error("No block scope found to set externals in.");
  }
  clearBlockExternals() {
    for (let t = this._stack.length - 1; t >= 0; --t) {
      const n = this._stack[t];
      if (n?.type === "blockScope") {
        n.externals.clear();
        return;
      }
    }
    throw new Error("No block scope found to clear externals in.");
  }
}
const Ts = [
  "",
  // 0
  "  ",
  // 1
  "    ",
  // 2
  "      ",
  // 3
  "        ",
  // 4
  "          ",
  // 5
  "            ",
  // 6
  "              ",
  // 7
  "                "
  // 8
], Sa = Ts.length - 1;
class H_ {
  identLevel = 0;
  get pre() {
    return Ts[this.identLevel] ?? Ts[Sa].repeat(this.identLevel / Sa) + Ts[this.identLevel % Sa];
  }
  indent() {
    const t = this.pre;
    return this.identLevel++, t;
  }
  dedent() {
    return this.identLevel--, this.pre;
  }
  withResetLevel(t) {
    const n = this.identLevel;
    this.identLevel = 0;
    try {
      return t();
    } finally {
      this.identLevel = n;
    }
  }
}
function ds(e, t, n = "argument") {
  let r = !1;
  return {
    name: e,
    access: () => (r = !0, R(
      e,
      t,
      n,
      /* possibleSideEffects */
      !1
    )),
    decoratedType: t,
    get used() {
      return r;
    }
  };
}
function jl(e, t) {
  return () => {
    const n = e();
    if (n)
      return As(n, t);
  };
}
class K_ {
  #t;
  _indentController = new H_();
  _itemStateStack = new X_();
  #e = [];
  _declarations = [];
  _varyingLocations;
  /**
   * Holds a set of base (slot-less) functions that have started their resolution process.
   * Used for recursion detection check - a function is recursive if:
   * - it was passed to ctx.resolve while already present in this set,
   * - it never finished resolution (<=> it does not appear in `memoizedResolves`).
   * The set is NOT cleared after the resolution finishes.
   */
  #n = /* @__PURE__ */ new WeakSet();
  #r;
  gen;
  get varyingLocations() {
    return this._varyingLocations;
  }
  [P] = {
    itemStateStack: this._itemStateStack
  };
  // -- Bindings
  /**
   * A map from registered bind group layouts to random strings put in
   * place of their group index. The whole tree has to be traversed to
   * collect every use of a typed bind group layout, since they can be
   * explicitly imposed group indices, and they cannot collide.
   */
  bindGroupLayoutsToPlaceholderMap = /* @__PURE__ */ new Map();
  _nextFreeLayoutPlaceholderIdx = 0;
  fixedBindings = [];
  // --
  #s = new Yl();
  enableExtensions;
  expectedType;
  #i;
  /**
   * A counter used to generate unique identifiers for globally-scoped definitions in the 'random' strategy.
   */
  #a = 0;
  constructor(t) {
    this.enableExtensions = t.enableExtensions, this.#r = t.root ? new F_(t.root) : new R_(), this.#t = t.namespace[P], this.gen = t.shaderGenerator ?? new nu(), this.gen.initGenerator(this);
  }
  registerImmediate(t) {
    if (this.#i !== void 0 && this.#i !== t)
      throw new Error(`Cannot use both immediate variables '${W(this.#i) ?? "<unnamed>"}' and '${W(t) ?? "<unnamed>"}' in a single shader. At most one immediate variable is allowed per resolution.`);
    this.#i = t;
  }
  get usedImmediate() {
    return this.#i;
  }
  isIdentifierBanned(t) {
    return Va.has(t);
  }
  isIdentifierTaken(t, n) {
    return Va.has(t) || Wm.has(t) || Vm.has(t) || this.#t.takenGlobalIdentifiers.has(t) || (n === "block" ? this._itemStateStack.isIdentifierTakenLocally(t) : this._itemStateStack.isIdentifierTakenInCallStack(t));
  }
  makeUniqueIdentifier(t = "item", n) {
    if (n === "block" && (/* @__PURE__ */ ra(t)).success && !this.isIdentifierTaken(t, n))
      return this.reserveIdentifier(t, "block"), t;
    const r = /* @__PURE__ */ jm(t);
    let s = 0;
    const i = this.#t.strategy === "random";
    let o = i ? `${r}_${this.#a++}` : r;
    for (; this.isIdentifierTaken(o, n); )
      o = i ? `${r}_${this.#a++}` : `${r}_${++s}`;
    return this.reserveIdentifier(o, n), o;
  }
  reserveIdentifier(t, n) {
    if (n === "block") {
      const r = this._itemStateStack.topBlockScope;
      if (r) {
        r.takenLocalIdentifiers.add(t);
        return;
      }
    }
    this.#t.takenGlobalIdentifiers.add(t);
  }
  get pre() {
    return this._indentController.pre;
  }
  get topFunctionScope() {
    return this._itemStateStack.topFunctionScope;
  }
  get topFunctionReturnType() {
    const t = this._itemStateStack.topFunctionScope;
    return ot(t), t.returnType;
  }
  get shelllessRepo() {
    return this.#t.shelllessRepo;
  }
  get blockDepth() {
    return this._itemStateStack.blockDepth;
  }
  indent() {
    return this._indentController.indent();
  }
  dedent() {
    return this._indentController.dedent();
  }
  getDedented(t) {
    return t.replaceAll(`
${Ts[1]}`, `
`).replaceAll(new RegExp(`^${Ts[1]}`, "g"), "");
  }
  withResetIndentLevel(t) {
    return this._indentController.withResetLevel(t);
  }
  getById(t) {
    const n = this._itemStateStack.getSnippetById(t);
    return n === void 0 ? null : n;
  }
  defineVariable(t, n) {
    this._itemStateStack.defineBlockVariable(t, n);
  }
  reportReturnType(t) {
    const n = this._itemStateStack.topFunctionScope;
    ot(n), n.reportedReturnTypes.add(t);
  }
  pushBlockScope() {
    this._itemStateStack.pushBlockScope();
  }
  popBlockScope() {
    this._itemStateStack.pop("blockScope");
  }
  setBlockExternals(t) {
    this._itemStateStack.setBlockExternals(t);
  }
  clearBlockExternals() {
    this._itemStateStack.clearBlockExternals();
  }
  generateLog(t, n) {
    return this.#r.generateLog(this, t, n);
  }
  get logResources() {
    return this.#r.logResources;
  }
  resolveFunction(t) {
    try {
      const n = this._itemStateStack.pushFunctionScope(t.functionType, {}, t.returnType, t.externalMap);
      this._itemStateStack.pushBlockScope();
      const r = [];
      if (t.entryInput) {
        const { dataSchema: o, positionalArgs: a } = t.entryInput, u = t.params[0], f = o ? ds(this.makeUniqueIdentifier("_arg_0", "block"), o) : void 0;
        if (f && r.push(f), u?.type === qs.destructuredObject)
          for (const { name: y, alias: S } of u.props) {
            const $ = a.find((C) => C.schemaKey === y);
            if ($) {
              const C = ds(this.makeUniqueIdentifier(S, "block"), $.type);
              r.push(C), n.argAccess[S] = C.access;
            } else f && (n.argAccess[S] = jl(f.access, y));
          }
        else if (u?.type === qs.identifier) {
          const y = [];
          for (const $ of a) {
            const C = this.makeUniqueIdentifier($.schemaKey, "block"), z = ds(C, $.type);
            r.push(z), y.push({ schemaKey: $.schemaKey, arg: z.access });
          }
          const S = new Gf(f?.access, y);
          n.argAccess[u.name] = () => R("N/A", S, "argument");
        } else
          for (const y of a) {
            const S = this.makeUniqueIdentifier(`_arg_${y.schemaKey}`, "block"), $ = ds(S, y.type);
            r.push($), n.argAccess[S] = $.access;
          }
      } else
        for (const [o, a] of t.argTypes.entries()) {
          const u = t.params[o], f = jt(a) ? a.addressSpace === "storage" ? a.access === "read" ? "readonly" : "mutable" : a.addressSpace : "argument";
          switch (u?.type) {
            case qs.identifier: {
              const y = ds(this.makeUniqueIdentifier(u.name, "block"), a, f);
              r.push(y), n.argAccess[u.name] = y.access;
              break;
            }
            case qs.destructuredObject: {
              const y = ds(this.makeUniqueIdentifier(`_arg_${o}`, "block"), a, f);
              r.push(y);
              for (const { name: S, alias: $ } of u.props)
                n.argAccess[$] = jl(y.access, S);
              break;
            }
            case void 0:
              a instanceof Gn || r.push({
                name: this.makeUniqueIdentifier(`_arg_${o}`, "block"),
                access: () => {
                  throw new Error("Unreachable: Accessing an argument that wasn't named in the function signature");
                },
                decoratedType: a,
                used: !1
              });
          }
        }
      let s;
      const i = this.gen.functionDefinition({
        functionType: t.functionType,
        name: t.name,
        workgroupSize: t.workgroupSize,
        args: r,
        body: t.body,
        determineReturnType: () => {
          if (s)
            return s;
          if (s = t.returnType, s instanceof Gn && (wt(n.reportedReturnTypes.values().next().value) ? s = s.completeStruct : s = void 0), !s) {
            const o = [...n.reportedReturnTypes];
            if (o.length === 0)
              s = St;
            else {
              const a = Bc(o);
              a && !a.hasImplicitConversions && (s = a.targetType);
            }
            if (!s)
              throw new Error(`Expected function to have a single return type, got [${o.join(", ")}]. Cast explicitly to the desired type.`);
            s = mn(s), (t.functionType === "vertex" || t.functionType === "fragment") && (s = Di(s));
          }
          return s;
        }
      });
      if (!s)
        throw new Error("Failed to determine return type");
      return {
        code: i,
        returnType: s
      };
    } finally {
      this._itemStateStack.pop("blockScope"), this._itemStateStack.pop("functionScope");
    }
  }
  addDeclaration(t, n) {
    this._declarations.push({ name: n, code: t });
  }
  get declarations() {
    return this._declarations;
  }
  allocateLayoutEntry(t) {
    const n = this.bindGroupLayoutsToPlaceholderMap;
    let r = n.get(t);
    return r || (r = `#BIND_GROUP_LAYOUT_${this._nextFreeLayoutPlaceholderIdx++}#`, n.set(t, r)), r;
  }
  allocateFixedEntry(t, n) {
    const r = this.fixedBindings.length, s = { layoutEntry: t, resource: n };
    return this.fixedBindings.push(s), this.report(uc, { binding: s, entryStage: "none" }), {
      group: lc,
      binding: r
    };
  }
  /**
   * Gives users of the resolution context access to the probes reached during resolution. Only carries
   * the correct values once resolution is done, not to be used internally.
   */
  get rootProbes() {
    return this.#s;
  }
  report(t, n) {
    this.#s.report(t, n);
  }
  withProbeTransform(t, n, r) {
    return this.#s.withTransform(t, n, r);
  }
  withShaderStage(t, n) {
    const r = (s) => s.entryStage === "none" ? { ...s, entryStage: t } : s;
    return this.withSlots([[fu, t]], () => this.withProbeTransform(uc, r, n));
  }
  #o(t) {
    for (const [n, r] of t.entries())
      for (const s of r)
        this.report(n, s);
  }
  readSlot(t) {
    const n = this._itemStateStack.readSlot(t);
    if (n === void 0)
      throw new kc(t);
    return n;
  }
  withSlots(t, n) {
    if (t.length === 0)
      return n();
    this._itemStateStack.pushSlotBindings(t);
    try {
      return n();
    } finally {
      this._itemStateStack.pop("slotBinding");
    }
  }
  withVaryingLocations(t, n) {
    this._varyingLocations = t;
    try {
      return n();
    } finally {
      this._varyingLocations = void 0;
    }
  }
  withRenamed(t, n, r) {
    if (!n)
      return r();
    const s = W(t);
    try {
      return _e(t, n), r();
    } finally {
      s && _e(t, s);
    }
  }
  unwrap(t) {
    if (mo(t))
      return this.withRenamed(t[Fn].inner, W(t), () => this.withSlots(t[Fn].pairs, () => this.unwrap(t[Fn].inner)));
    let n = t;
    for (; ; )
      if (Ca(n))
        n = this.readSlot(n);
      else if (Ba(n))
        n = this._getOrCompute(n);
      else
        break;
    return n;
  }
  /**
   * Whether every slot in the map currently has a value equal to the one recorded in it.
   */
  #c(t) {
    for (const [n, r] of t)
      if (!n.areEqual(this._itemStateStack.readSlot(n), r))
        return !1;
    return !0;
  }
  _getOrCompute(t) {
    const n = this.#t.memoizedLazy.get(t) ?? [];
    this._itemStateStack.pushItem();
    try {
      for (const i of n)
        if (this.#c(i.slotToValueMap))
          return i.result;
      this.pushMode(new Ys());
      let r;
      try {
        r = t[P].compute();
      } finally {
        this.popMode("normal");
      }
      const s = /* @__PURE__ */ new Map();
      for (const i of this._itemStateStack.topItem.usedSlots)
        s.set(i, this._itemStateStack.readSlot(i));
      return n.push({ slotToValueMap: s, result: r }), this.#t.memoizedLazy.set(t, n), r;
    } catch (r) {
      throw r instanceof pr ? r.appendToTrace(t) : new pr(r, [t]);
    } finally {
      this._itemStateStack.pop("item");
    }
  }
  /**
   * @param item The item whose resolution should be either retrieved from the cache (if there is a cache hit), or resolved.
   */
  _getOrInstantiate(t) {
    const n = this.#t.memoizedResolves.get(t) ?? [];
    this._itemStateStack.pushItem();
    try {
      for (const a of n)
        if (this.#c(a.slotToValueMap))
          return a.probes && this.#o(a.probes), a.result;
      const r = new Yl(), s = this.#s;
      this.#s = r;
      let i;
      try {
        if (Fs(t))
          i = R(
            this.gen.emitTypeAnnotation(t),
            St,
            /* origin */
            "runtime"
          );
        else if (Ba(t) || Ca(t))
          i = this.resolve(this.unwrap(t));
        else if (df(t))
          i = t[We](this);
        else if (Es(t)) {
          const a = this.#t.shelllessRepo.get(
            t,
            /* no arguments */
            void 0
          );
          if (!a)
            throw new Error(`Couldn't resolve ${t.name}. Make sure it's a function that accepts no arguments, or call it from another TypeGPU function.`);
          return this.withResetIndentLevel(() => this.resolve(a));
        } else
          throw new TypeError(`Unresolvable internal value: ${hr(t)}`);
      } finally {
        this.#s = s, this.#o(r);
      }
      const o = /* @__PURE__ */ new Map();
      for (const a of this._itemStateStack.topItem.usedSlots)
        o.set(a, this._itemStateStack.readSlot(a));
      return n.push({ slotToValueMap: o, result: i, probes: r.isEmpty ? void 0 : r }), this.#t.memoizedResolves.set(t, n), i;
    } catch (r) {
      throw r instanceof pr ? r.appendToTrace(t) : new pr(r, [t]);
    } finally {
      this._itemStateStack.pop("item");
    }
  }
  resolve(t, n) {
    if (typeof t == "string") {
      if (!n || n === Ge)
        throw new Error(`Strings cannot be injected into WGSL directly (tried to inject '${t}'). Look for TypeGPU APIs that cover your use-case, or resort to using tgpu['~unstable'].rawCodeSnippet for raw code injection.`);
      return R(
        t,
        n,
        /* origin */
        "runtime"
      );
    }
    if ((Do(t) || Y_(t)) && !mo(t)) {
      if (this.#n.has(t) && !this.#t.memoizedResolves.has(t))
        throw new Error(`Recursive function ${t} detected. Recursion is not allowed on the GPU.`);
      this.#n.add(t);
    }
    if (mo(t))
      return this.withRenamed(t[Fn].inner, W(t), () => this.withSlots(t[Fn].pairs, () => this.resolve(t[Fn].inner, n)));
    if ($e(t) || Es(t)) {
      if (this._itemStateStack.itemDepth === 0)
        try {
          this.pushMode(new nm());
          const r = am(this, () => this._getOrInstantiate(t));
          return R(
            `${this._declarations.map((s) => s.code).join(`

`)}${r.value}`,
            St,
            /* origin */
            "runtime"
          );
        } finally {
          this.popMode("codegen");
        }
      return this._getOrInstantiate(t);
    }
    if (typeof t == "number") {
      const r = n ?? or(t).dataType;
      return ot(r !== Ge), this.gen.numericLiteral(t, r);
    }
    if (typeof t == "boolean")
      return R(
        t ? "true" : "false",
        ke,
        /* origin */
        "constant",
        !1
      );
    if (n && Et(n)) {
      if (!Array.isArray(t))
        throw new oe(`Cannot coerce ${t} into value of type '${n}'`);
      if (n.elementCount !== t.length)
        throw new oe(`Cannot create value of type '${n}' from an array of length: ${t.length}`);
      return this.gen.typeInstantiation(n, t.map((r) => R(
        r,
        n.elementType,
        /* origin */
        "runtime"
      )));
    }
    if (n && wt(n))
      return this.gen.typeInstantiation(n, Object.entries(n.propTypes).map(([r, s]) => R(
        t[r],
        s,
        /* origin */
        "runtime"
      )));
    throw t === null ? new oe("'null' is not resolvable. 'null' is only allowed in comptime checks.") : new oe(`Value ${hr(t)} is not resolvable${n && n !== Ge ? ` to type ${hr(n)}` : ""}`);
  }
  resolveSnippet(t) {
    return ea(this.resolve(t.value, t.dataType).value, t);
  }
  pushMode(t) {
    this.#e.push(t);
  }
  popMode(t) {
    const n = this.#e.pop();
    t !== void 0 && ot(n?.type === t);
  }
  get mode() {
    return this.#e[this.#e.length - 1] ?? pf;
  }
}
function Vp(e, t) {
  const n = new K_(t);
  let s = (t.config ? n.withSlots(t.config(new Ni([])).bindings, () => n.resolve(e)) : n.resolve(e)).value;
  const i = n.bindGroupLayoutsToPlaceholderMap, o = [], a = new Set([...i.keys()].map((k) => k.index).filter((k) => k !== void 0)), u = D_(a), f = [...n.rootProbes.get(uc)], y = n.fixedBindings.map((k, U) => [String(U), O_(k, f)]), S = [], $ = () => {
    const k = u.next().value, U = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((Y) => Y))(Fi(Object.fromEntries(y)), "catchallLayout");
    return o[k] = U, s = s.replaceAll(lc, String(k)), S.push([lc, String(k)]), [
      k,
      new Up(
        // Undefined only in rootless `tgpu.resolve()`, where the group is never unwrapped
        t.root,
        U,
        Object.fromEntries(
          // oxlint-disable-next-line typescript/no-explicit-any -- it's fine
          n.fixedBindings.map((Y, F) => [String(F), Y.resource])
        )
      )
    ];
  }, C = y.length > 0 ? $() : void 0;
  for (const [k, U] of i.entries()) {
    const Y = k.index ?? u.next().value;
    o[Y] = k, s = s.replaceAll(U, String(Y)), S.push([U, String(Y)]);
  }
  t.enableExtensions && t.enableExtensions.length > 0 && (s = `${t.enableExtensions.map((U) => `enable ${U};`).join(`
`)}

${s}`);
  let z = n.declarations.map(({ name: k, code: U }) => ({
    name: k,
    code: S.reduce((Y, [F, re]) => Y.replaceAll(F, re), U)
  }));
  return t.minify && (s = Wl(s), z = z.map((k) => ({ ...k, code: Wl(k.code) }))), {
    code: s,
    declarations: z,
    usedBindGroupLayouts: o,
    catchall: C,
    logResources: n.logResources,
    usedImmediate: n.usedImmediate
  };
}
const so = new ArrayBuffer(16), io = {
  f32: new Float32Array(so),
  u32: new Uint32Array(so),
  i32: new Int32Array(so),
  u16: new Uint16Array(so)
};
function Z_(e, t) {
  if (typeof e == "number")
    t[0] = e;
  else
    for (let n = 0; n < e.length; n++)
      t[n] = e[n];
}
function J_(e, t) {
  if (typeof e == "number")
    t[0] = ko(e);
  else
    for (let n = 0; n < e.length; n++)
      t[n] = ko(e[n]);
}
function Q_(e, t) {
  const n = "componentCount" in t ? t.componentCount : 1, r = [];
  for (let s = 0; s < n; s++)
    r.push(e[s]);
  return t(...r);
}
function e0(e, t) {
  const n = "componentCount" in t ? t.componentCount : 1, r = [];
  for (let s = 0; s < n; s++)
    r.push(Nc(e[s]));
  return t(...r);
}
const t0 = (e, t) => {
  const n = "primitive" in e ? e.primitive : e, r = "primitive" in t ? t.primitive : t;
  return (s) => (n.type === "f16" ? J_(s, io.u16) : Z_(s, io[n.type]), r.type === "f16" ? e0(io.u16, t) : Q_(io[r.type], t));
};
function ge(e, t) {
  return /* @__PURE__ */ ne({
    name: "bitcast",
    normalImpl: t0(e, t),
    codegenImpl: (n, [r]) => n.gen.emitCall("bitcast", [Un(t)], [r]),
    signature: (n) => {
      const r = wm([n], [e]);
      if (!r)
        throw new pn([n], [e]);
      return {
        argTypes: r,
        returnType: t
      };
    },
    sideEffects: !1
  });
}
const ql = {
  /* 2 bytes */
  f16: {
    f16: ge(zt, zt)
  },
  /* 4 bytes */
  f32: {
    f32: ge(A, A),
    i32: ge(A, Ce),
    u32: ge(A, H),
    vec2h: ge(A, en)
  },
  i32: {
    f32: ge(Ce, A),
    i32: ge(Ce, Ce),
    u32: ge(Ce, H),
    vec2h: ge(Ce, en)
  },
  u32: {
    f32: ge(H, A),
    i32: ge(H, Ce),
    u32: ge(H, H),
    vec2h: ge(H, en)
  },
  vec2h: {
    f32: ge(en, A),
    i32: ge(en, Ce),
    u32: ge(en, H),
    vec2h: ge(en, en)
  },
  /* 6 bytes */
  vec3h: {
    vec3h: ge(Dn, Dn)
  },
  /* 8 bytes */
  vec2f: {
    vec2f: ge(Re, Re),
    vec2i: ge(Re, lt),
    vec2u: ge(Re, Xe),
    vec4h: ge(Re, tn)
  },
  vec2i: {
    vec2f: ge(lt, Re),
    vec2i: ge(lt, lt),
    vec2u: ge(lt, Xe),
    vec4h: ge(lt, tn)
  },
  vec2u: {
    vec2f: ge(Xe, Re),
    vec2i: ge(Xe, lt),
    vec2u: ge(Xe, Xe),
    vec4h: ge(Xe, tn)
  },
  vec4h: {
    vec2f: ge(tn, Re),
    vec2i: ge(tn, lt),
    vec2u: ge(tn, Xe),
    vec4h: ge(tn, tn)
  },
  /* 12 bytes */
  vec3f: {
    vec3f: ge(dt, dt),
    vec3i: ge(dt, Tt),
    vec3u: ge(dt, Be)
  },
  vec3i: {
    vec3f: ge(Tt, dt),
    vec3i: ge(Tt, Tt),
    vec3u: ge(Tt, Be)
  },
  vec3u: {
    vec3f: ge(Be, dt),
    vec3i: ge(Be, Tt),
    vec3u: ge(Be, Be)
  },
  /* 16 bytes */
  vec4f: {
    vec4f: ge(Me, Me),
    vec4i: ge(Me, ft),
    vec4u: ge(Me, He)
  },
  vec4i: {
    vec4f: ge(ft, Me),
    vec4i: ge(ft, ft),
    vec4u: ge(ft, He)
  },
  vec4u: {
    vec4f: ge(He, Me),
    vec4i: ge(He, ft),
    vec4u: ge(He, He)
  }
};
function n0(e, t) {
  if ("type" in e && e.type in ql) {
    const n = ql[e.type];
    if ("type" in t && t.type in n)
      return n[t.type];
  }
  throw new Error(`Incorrect bitcast from ${W(e)} to ${W(t)}.`);
}
const Cn = $t(n0), Wp = { endianness: "little" }, jp = new ArrayBuffer(4), Xl = new ou(jp, Wp), Hl = new yp(jp, Wp);
function r0(e) {
  return Xl.seekTo(0), Xl.writeUint32(e), Hl.seekTo(0), Hl;
}
const s0 = /* @__PURE__ */ ne({
  name: "unpack2x16float",
  normalImpl: (e) => {
    const t = r0(e);
    return Re(kt(t), kt(t));
  },
  signature: { argTypes: [H], returnType: Re },
  codegenImpl: (e, [t]) => te`unpack2x16float(${t})`,
  sideEffects: !1
}), Ue = (e) => Cn(H, A)(e ?? 0), Hn = (e) => Cn(H, Ce)(e ?? 0), fs = (e) => s0(e ?? 0), i0 = {
  f32: (e) => Ue(e[0]),
  f16: (e) => fs(e[0]).x,
  i32: (e) => Hn(e[0]),
  u32: (e) => e[0] ?? 0,
  bool: (e) => !!e[0],
  vec2f: (e) => Re(Ue(e[0]), Ue(e[1])),
  vec3f: (e) => dt(Ue(e[0]), Ue(e[1]), Ue(e[2])),
  vec4f: (e) => Me(Ue(e[0]), Ue(e[1]), Ue(e[2]), Ue(e[3])),
  vec2h(e) {
    const t = fs(e[0]);
    return en(t.x, t.y);
  },
  vec3h(e) {
    const t = fs(e[0]), n = fs(e[1]);
    return Dn(t.x, t.y, n.x);
  },
  vec4h(e) {
    const t = fs(e[0]), n = fs(e[1]);
    return tn(t.x, t.y, n.x, n.y);
  },
  vec2i: (e) => lt(Hn(e[0]), Hn(e[1])),
  vec3i: (e) => Tt(Hn(e[0]), Hn(e[1]), Hn(e[2])),
  vec4i: (e) => ft(Hn(e[0]), Hn(e[1]), Hn(e[2]), Hn(e[3])),
  vec2u: (e) => Xe(e[0] ?? 0, e[1] ?? 0),
  vec3u: (e) => Be(e[0] ?? 0, e[1] ?? 0, e[2] ?? 0),
  vec4u: (e) => He(e[0] ?? 0, e[1] ?? 0, e[2] ?? 0, e[3] ?? 0),
  "vec2<bool>": (e) => En(!!e[0], !!e[1]),
  "vec3<bool>": (e) => $n(!!e[0], !!e[1], !!e[2]),
  "vec4<bool>": (e) => Pn(!!e[0], !!e[1], !!e[2], !!e[3]),
  mat2x2f: (e) => Nr(Ue(e[0]), Ue(e[1]), Ue(e[2]), Ue(e[3])),
  mat3x3f: (e) => (
    // oxfmt-ignore
    Lr(Ue(e[0]), Ue(e[1]), Ue(e[2]), Ue(e[4]), Ue(e[5]), Ue(e[6]), Ue(e[8]), Ue(e[9]), Ue(e[10]))
  ),
  mat4x4f: (e) => (
    // oxfmt-ignore
    Bt(Ue(e[0]), Ue(e[1]), Ue(e[2]), Ue(e[3]), Ue(e[4]), Ue(e[5]), Ue(e[6]), Ue(e[7]), Ue(e[8]), Ue(e[9]), Ue(e[10]), Ue(e[11]), Ue(e[12]), Ue(e[13]), Ue(e[14]), Ue(e[15]))
  )
};
function o0(e, t) {
  const n = i0[t.type];
  if (n)
    return n(e);
  if (wt(t)) {
    const r = Object.keys(t.propTypes), s = Object.values(t.propTypes), i = dc(e, s);
    return Object.fromEntries(r.map((o, a) => [o, i[a]]));
  }
  if (Et(t)) {
    const r = t.elementType, s = t.elementCount;
    return dc(e, Array.from({ length: s }, () => r));
  }
  throw new Error(`Cannot deserialize data of type ${t.type}`);
}
function dc(e, t) {
  let n = 0;
  return t.map((r) => {
    if (!rs(r))
      return r;
    const s = Math.ceil(Qe(r) / 4), i = o0(e.subarray(n, n + s), r);
    return n += s, i;
  });
}
function a0(e, t) {
  return dc(e, t).map(Da);
}
function c0(e) {
  const { indexBuffer: t, dataBuffer: n, logIdToMeta: r, options: s } = e;
  n.read().then((i) => {
    i.filter((o) => o.id).forEach(({ id: o, serializedData: a }) => {
      const { argTypes: u, op: f } = r.get(o), y = a0(new Uint32Array(a), u);
      y.length === 0 && y.push(""), f.bind(console)(`%c${s.messagePrefix}%c ${y[0]}`, "background: #936ff5; color: white;", "color: inherit; background: none", ...y.slice(1));
    });
  }), t.read().then((i) => {
    i > s.logCountLimit && Zr.warn("log-limit-exceeded", `Log count limit per dispatch (${s.logCountLimit}) exceeded by ${i - s.logCountLimit} calls. Consider increasing the limit by passing appropriate options to tgpu.init().`);
  }), n.buffer.clear(), t.buffer.clear();
}
function u0(e, t, n, r) {
  return new l0(e, t, n, r);
}
function hu(e) {
  const t = e;
  return t?.resourceType === "query-set" && !!t[P];
}
class l0 {
  resourceType = "query-set";
  #t;
  #e = !1;
  #n = !0;
  #r = void 0;
  #s = void 0;
  [B];
  [P];
  constructor(t, n, r, s) {
    this.#t = !s, this[B] = {
      type: "query-set",
      device: t.device,
      queryType: n,
      count: r,
      raw: s,
      label: void 0
    };
    const i = this;
    this[P] = {
      get readBuffer() {
        return i.#r || (i.#r = i[B].device.createBuffer({
          size: i.count * BigUint64Array.BYTES_PER_ELEMENT,
          usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ
        })), i.#r;
      },
      get resolveBuffer() {
        return i.#s || (i.#s = i[B].device.createBuffer({
          size: i.count * BigUint64Array.BYTES_PER_ELEMENT,
          usage: GPUBufferUsage.QUERY_RESOLVE | GPUBufferUsage.COPY_SRC
        })), i.#s;
      },
      materialize: () => {
        if (this.#e)
          throw new Error("This QuerySet has been destroyed.");
        const o = this[B];
        return o.raw || (o.raw = o.device.createQuerySet({
          type: o.queryType,
          count: o.count
        })), o.raw;
      }
    };
  }
  get type() {
    return this[B].queryType;
  }
  get count() {
    return this[B].count;
  }
  get querySet() {
    return this[P].materialize();
  }
  get destroyed() {
    return this.#e;
  }
  get available() {
    return this.#n;
  }
  $name(t) {
    _e(this, t);
    const n = this[B].raw;
    return n && (n.label = t), this;
  }
  resolve() {
    if (this.#e)
      throw new Error("This QuerySet has been destroyed.");
    if (!this.#n)
      throw new Error("This QuerySet is busy resolving or reading.");
    const t = this[B].device.createCommandEncoder();
    t.resolveQuerySet(this.querySet, 0, this.count, this[P].resolveBuffer, 0), this[B].device.queue.submit([t.finish()]);
  }
  async read() {
    if (!this.#s)
      throw new Error("QuerySet must be resolved before reading.");
    this.#n = !1;
    try {
      const t = this[B].device.createCommandEncoder();
      t.copyBufferToBuffer(this[P].resolveBuffer, 0, this[P].readBuffer, 0, this.count * BigUint64Array.BYTES_PER_ELEMENT), this[B].device.queue.submit([t.finish()]);
      const n = this[P].readBuffer;
      await n.mapAsync(GPUMapMode.READ);
      const r = new BigUint64Array(n.getMappedRange().slice());
      return n.unmap(), Array.from(r);
    } finally {
      this.#n = !0;
    }
  }
  destroy() {
    this.#e || (this.#e = !0, this[B].raw && this.#t && this[B].raw.destroy(), this.#r?.destroy(), this.#s?.destroy(), this.#r = this.#s = void 0);
  }
}
function qp(e, t, n) {
  return e.timestampWrites ? {
    ...e,
    performanceCallback: t
  } : {
    ...e,
    performanceCallback: t,
    timestampWrites: {
      querySet: n,
      beginningOfPassWriteIndex: 0,
      endOfPassWriteIndex: 1
    }
  };
}
function Xp(e, t, n) {
  if (!n.enabledFeatures.has("timestamp-query"))
    throw new Error('Timestamp writes require the "timestamp-query" feature to be enabled on GPU device.');
  const r = {
    querySet: t.querySet
  };
  return t.beginningOfPassWriteIndex !== void 0 && (r.beginningOfPassWriteIndex = t.beginningOfPassWriteIndex), t.endOfPassWriteIndex !== void 0 && (r.endOfPassWriteIndex = t.endOfPassWriteIndex), {
    ...e,
    timestampWrites: r
  };
}
const Kl = /* @__PURE__ */ new WeakMap();
async function d0(e, t) {
  if (!e.available)
    return;
  let n;
  try {
    n = await e.read();
  } catch {
    return;
  }
  for (const { priors: r, callback: s } of t) {
    const i = n[r.timestampWrites?.beginningOfPassWriteIndex ?? 0], o = n[r.timestampWrites?.endOfPassWriteIndex ?? 1];
    if (i === void 0 || o === void 0)
      throw new Error("QuerySet did not return valid timestamps.");
    try {
      await s(i, o);
    } catch (a) {
      console.error("An error was thrown from a performance callback (withPerformanceCallback). Errors thrown here cannot be caught by the caller, so handle them within the callback itself.", a);
    }
  }
}
function f0(e, t) {
  const n = t.timestampWrites?.querySet, r = t.performanceCallback;
  if (!n)
    throw new Error("Cannot dispatch workgroups with performance callback without a query set.");
  if (!hu(n))
    throw new Error("Performance callback with raw GPUQuerySet is not supported. Use TgpuQuerySet instead.");
  const s = e[P];
  if (s.adopted)
    return !1;
  const { root: i } = s;
  s.beforeFinish.set(n, (u) => {
    u.resolveQuerySet(i.unwrap(n), 0, n.count, n[P].resolveBuffer, 0);
  });
  let o = Kl.get(e);
  o || (o = /* @__PURE__ */ new Map(), Kl.set(e, o));
  let a = o.get(n);
  if (!a) {
    const u = [];
    a = u, o.set(n, u), s.afterSubmit.set(n, () => {
      o.delete(n), d0(n, u);
    });
  }
  return a.some((u) => u.priors === t) || a.push({ priors: t, callback: r }), !0;
}
class p0 {
  bindGroups = /* @__PURE__ */ new Map();
  vertexBuffers = /* @__PURE__ */ new Map();
  immediates = new Cp();
  currentPipeline;
  indexBuffer;
  stencilReference;
  /** What the raw pass holds, starting at the WebGPU default; survives executeBundles */
  appliedStencilReference = 0;
  version = 0;
  /** Raw access via `root.unwrap(pass)` can mutate state invisibly, disabling deduplication */
  rawAccessed = !1;
}
class h0 {
  bindGroups = /* @__PURE__ */ new Map();
  immediates = new Cp();
  currentPipeline;
  version = 0;
  rawAccessed = !1;
}
function Hp(e, t, n) {
  zr(t) ? e.bindGroups.set(t.layout, t) : e.bindGroups.set(t, n), e.version++;
}
function ya(e, t) {
  e.currentPipeline !== t && (e.currentPipeline = t, e.version++);
}
function m0(e, t, n) {
  const { buffer: r, indexFormat: s, offsetBytes: i, sizeBytes: o } = n;
  $o(r) ? e.setIndexBuffer(t.unwrap(r), s, i, o) : e.setIndexBuffer(r, s, i, o);
}
function Kp(e, t, n, r, s) {
  const i = new Set(n);
  if (n.forEach((o, a) => {
    if (r && a === r[0])
      e.setBindGroup(a, t.unwrap(r[1])), i.delete(o);
    else {
      const u = s(o);
      u !== void 0 && (i.delete(o), zr(u) ? e.setBindGroup(a, t.unwrap(u)) : e.setBindGroup(a, u));
    }
  }), i.size > 0)
    throw new zc(i);
}
function y0(e, t, n, r) {
  const s = /* @__PURE__ */ new Set();
  if (n.forEach((i, o) => {
    const a = r(i);
    !a || !a.buffer ? s.add(i) : $o(a.buffer) ? e.setVertexBuffer(o, t.unwrap(a.buffer), a.offset, a.size) : e.setVertexBuffer(o, a.buffer, a.offset, a.size);
  }), s.size > 0)
    throw new Dc(s);
}
function g0(e, t, n, r) {
  const { core: s, priors: i } = n[P], o = s.unwrap();
  e.setPipeline(o.pipeline), Kp(e, t, o.usedBindGroupLayouts, o.catchall, (u) => r.bindGroups.get(u) ?? i.bindGroupLayoutMap?.get(u)), y0(e, t, o.usedVertexLayouts, (u) => {
    const f = r.vertexBuffers.get(u);
    if (f !== void 0)
      return f;
    const y = i.vertexLayoutMap?.get(u);
    return y !== void 0 ? { buffer: y } : void 0;
  });
  const a = r.indexBuffer ?? i.indexBuffer;
  if (a !== void 0 && m0(e, t, a), typeof e.setStencilReference == "function") {
    const u = r.stencilReference ?? i.stencilReference ?? 0;
    (r.rawAccessed || u !== r.appliedStencilReference) && (e.setStencilReference(u), r.appliedStencilReference = u);
  }
}
function _0(e, t, n, r) {
  const { core: s, priors: i } = n[P], o = s.unwrap();
  e.setPipeline(o.pipeline), Kp(e, t, o.usedBindGroupLayouts, o.catchall, (a) => r.bindGroups.get(a) ?? i.bindGroupLayoutMap?.get(a));
}
function Zp(e) {
  if (!e)
    throw new Error("No index buffer is set. Call pipeline.withIndexBuffer or pass.setIndexBuffer before drawing indexed geometry.");
}
function Jp(e, t) {
  return !e || e[P].adopted ? !1 : (e[P].afterSubmit.set(t, () => c0(t)), !0);
}
function Qp(e, t, n, r) {
  n && Jp(e, n), r.performanceCallback && f0(e, r), r.encoder === void 0 && e.submit();
}
function eh(e, t, n, r, s, i = !1) {
  r && Jp(t, r);
}
function fc(e, t, n, r, s, i = !1) {
  const { state: o, rawPass: a } = t, { core: u, priors: f } = n[P];
  ya(o, n), r && Zp(o.indexBuffer ?? f.indexBuffer);
  const y = u.unwrap();
  i || eh(u, t.owner, !!f.timestampWrites, y.logResources, "render", !!f.colorAttachment || !!f.depthStencilAttachment), (o.rawAccessed || t.appliedVersion !== o.version) && (g0(a, e, n, o), t.appliedVersion = o.version), y.usedImmediate !== void 0 && o.immediates.write(a, y.usedImmediate, f.immediatesMap, !o.rawAccessed), s(a);
}
function pc(e, t, n, r, s = !1) {
  const { state: i, rawPass: o } = t, { core: a, priors: u } = n[P];
  ya(i, n);
  const f = a.unwrap();
  s || eh(a, t.owner, !!u.timestampWrites, f.logResources), (i.rawAccessed || t.appliedVersion !== i.version) && (_0(o, e, n, i), t.appliedVersion = i.version), f.usedImmediate !== void 0 && i.immediates.write(o, f.usedImmediate, u.immediatesMap, !i.rawAccessed), r(o);
}
class hc {
  #t = /* @__PURE__ */ new WeakMap();
  #e;
  constructor(t) {
    this.#e = t;
  }
  getOrMake(t, ...n) {
    if (this.#t.has(t))
      return this.#t.get(t);
    const r = this.#e(t, ...n);
    return this.#t.set(t, r), r;
  }
}
function mu(e) {
  const t = e;
  return t?.resourceType === "command-encoder" && $e(t);
}
function th(e) {
  const t = e;
  return (t?.resourceType === "render-pass" || t?.resourceType === "render-bundle-encoder") && $e(t);
}
function nh(e) {
  const t = e;
  return t?.resourceType === "compute-pass" && $e(t);
}
function w0(e) {
  return typeof e?.getCurrentTexture == "function";
}
function yu(e) {
  const t = e;
  return !$e(t) && typeof t?.beginRenderPass == "function" && typeof t?.beginComputePass == "function";
}
function b0(e) {
  const t = e;
  return !$e(t) && typeof t?.dispatchWorkgroups == "function" && t?.beginRenderPass === void 0;
}
function x0(e) {
  const t = e;
  return !$e(t) && typeof t?.executeBundles == "function" && typeof t?.draw == "function";
}
function v0(e) {
  const t = e;
  return !$e(t) && typeof t?.draw == "function" && typeof t?.finish == "function" && t?.executeBundles === void 0 && t?.beginRenderPass === void 0 && t?.dispatchWorkgroups === void 0;
}
const Zl = new hc((e) => e.createView());
function Ea(e, t) {
  return Zs(t) ? Zl.getOrMake(e.unwrap(t)) : vs(t) ? e.unwrap(t) : w0(t) ? Zl.getOrMake(t.getCurrentTexture()) : t;
}
function rh(e, t) {
  const { querySet: n, beginningOfPassWriteIndex: r, endOfPassWriteIndex: s } = t, i = {
    querySet: hu(n) ? e.unwrap(n) : n
  };
  return r !== void 0 && (i.beginningOfPassWriteIndex = r), s !== void 0 && (i.endOfPassWriteIndex = s), i;
}
function T0(e, t) {
  const { rawEncoder: n, root: r } = e[P], s = {};
  return t?.label !== void 0 && (s.label = t.label), t?.timestampWrites !== void 0 && (s.timestampWrites = rh(r, t.timestampWrites)), new sh(r, n.beginComputePass(s), e);
}
function S0(e, t) {
  const n = new sh(e, t, void 0);
  return n[P].state.rawAccessed = !0, n;
}
class sh {
  [P];
  resourceType = "compute-pass";
  #t;
  constructor(t, n, r) {
    this.#t = t, this[P] = {
      rawPass: n,
      state: new h0(),
      owner: r,
      appliedVersion: void 0
    };
  }
  #e(t) {
    const n = this[P], r = n.state.currentPipeline;
    if (!r)
      throw new Error("Cannot dispatch without a call to pass.setPipeline");
    pc(this.#t, n, r, t);
  }
  setPipeline(t) {
    ya(this[P].state, t);
  }
  setBindGroup(t, n) {
    Hp(this[P].state, t, n);
  }
  setImmediates(t, n) {
    this[P].state.immediates.set(t, n);
  }
  dispatchWorkgroups(t, n, r) {
    this.#e((s) => s.dispatchWorkgroups(t, n, r));
  }
  dispatchWorkgroupsIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, gp, "dispatchWorkgroupsIndirect");
    this.#e((i) => i.dispatchWorkgroupsIndirect(r, s));
  }
  end() {
    this[P].rawPass.end();
  }
  $name(t) {
    return _e(this, t), this[P].rawPass.label = t, this;
  }
}
function E0(e) {
  let t, n = "all";
  if (Zs(e) ? t = e.props.format : vs(e) && (t = e[P].format, n = e[P].aspect ?? "all"), t !== void 0)
    return {
      hasDepth: t.includes("depth") && n !== "stencil-only",
      hasStencil: t.includes("stencil") && n !== "depth-only"
    };
}
function $0(e, t) {
  const n = { ...e, view: t }, r = E0(e.view);
  if (r === void 0 && (e.depthLoadOp !== void 0 || e.depthStoreOp !== void 0 || e.stencilLoadOp !== void 0 || e.stencilStoreOp !== void 0))
    return n;
  const { hasDepth: s, hasStencil: i } = r ?? { hasDepth: !0, hasStencil: !1 };
  return s && !e.depthReadOnly && (n.depthLoadOp ??= "clear", n.depthStoreOp ??= "store", n.depthClearValue ??= 1), i && !e.stencilReadOnly && (n.stencilLoadOp ??= "clear", n.stencilStoreOp ??= "store"), n;
}
function P0(e, t) {
  const { rawEncoder: n, root: r } = e[P], i = {
    colorAttachments: (t.colorAttachments === void 0 ? [] : Array.isArray(t.colorAttachments) ? t.colorAttachments : [t.colorAttachments]).map((o) => {
      if (o === null)
        return null;
      const a = {
        ...o,
        loadOp: o.loadOp ?? "clear",
        storeOp: o.storeOp ?? "store",
        view: Ea(r, o.view)
      };
      return o.resolveTarget !== void 0 && (a.resolveTarget = Ea(r, o.resolveTarget)), a;
    })
  };
  return t.label !== void 0 && (i.label = t.label), t.depthStencilAttachment !== void 0 && (i.depthStencilAttachment = $0(t.depthStencilAttachment, Ea(r, t.depthStencilAttachment.view))), t.occlusionQuerySet !== void 0 && (i.occlusionQuerySet = hu(t.occlusionQuerySet) ? r.unwrap(t.occlusionQuerySet) : t.occlusionQuerySet), t.timestampWrites !== void 0 && (i.timestampWrites = rh(r, t.timestampWrites)), t.maxDrawCount !== void 0 && (i.maxDrawCount = t.maxDrawCount), new ih(r, n.beginRenderPass(i), e);
}
function M0(e, t) {
  return new I0(e, e.device.createRenderBundleEncoder(t), void 0);
}
function A0(e, t) {
  const n = typeof t.executeBundles == "function" ? new ih(e, t, void 0) : new gu(e, t, void 0);
  return n[P].state.rawAccessed = !0, n;
}
class gu {
  [P];
  resourceType = "render-bundle-encoder";
  #t;
  constructor(t, n, r) {
    this.#t = t, this[P] = {
      rawPass: n,
      state: new p0(),
      owner: r,
      appliedVersion: void 0
    };
  }
  #e(t, n) {
    const r = this[P], s = r.state.currentPipeline;
    if (!s)
      throw new Error("Cannot draw without a call to pass.setPipeline");
    fc(this.#t, r, s, t, n);
  }
  setPipeline(t) {
    ya(this[P].state, t);
  }
  setBindGroup(t, n) {
    Hp(this[P].state, t, n);
  }
  setVertexBuffer(t, n, r, s) {
    const { state: i } = this[P];
    i.vertexBuffers.set(t, { buffer: n, offset: r, size: s }), i.version++;
  }
  setIndexBuffer(t, n, r, s) {
    const { state: i } = this[P];
    i.indexBuffer = { buffer: t, indexFormat: n, offsetBytes: r, sizeBytes: s }, i.version++;
  }
  setImmediates(t, n) {
    this[P].state.immediates.set(t, n);
  }
  draw(t, n, r, s) {
    this.#e(!1, (i) => i.draw(t, n, r, s));
  }
  drawIndexed(t, n, r, s, i) {
    this.#e(!0, (o) => o.drawIndexed(t, n, r, s, i));
  }
  drawIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, _p, "drawIndirect");
    this.#e(!1, (i) => i.drawIndirect(r, s));
  }
  drawIndexedIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, wp, "drawIndexedIndirect");
    this.#e(!0, (i) => i.drawIndexedIndirect(r, s));
  }
  $name(t) {
    return _e(this, t), this[P].rawPass.label = t, this;
  }
}
class I0 extends gu {
  resourceType = "render-bundle-encoder";
  finish(t) {
    return this[P].rawPass.finish(t);
  }
}
class ih extends gu {
  resourceType = "render-pass";
  setViewport(t, n, r, s, i, o) {
    this[P].rawPass.setViewport(t, n, r, s, i, o);
  }
  setScissorRect(t, n, r, s) {
    this[P].rawPass.setScissorRect(t, n, r, s);
  }
  setBlendConstant(t) {
    this[P].rawPass.setBlendConstant(t);
  }
  setStencilReference(t) {
    const { state: n } = this[P];
    n.stencilReference = t, n.version++;
  }
  beginOcclusionQuery(t) {
    this[P].rawPass.beginOcclusionQuery(t);
  }
  endOcclusionQuery() {
    this[P].rawPass.endOcclusionQuery();
  }
  executeBundles(t) {
    const n = this[P];
    n.rawPass.executeBundles(t), n.appliedVersion = void 0, n.state.immediates.invalidate();
  }
  end() {
    this[P].rawPass.end();
  }
}
function _u(e, t) {
  return new oh(e, e.device.createCommandEncoder(t), !1);
}
function wu(e, t) {
  return new oh(e, t, !0);
}
class oh {
  [P];
  resourceType = "command-encoder";
  constructor(t, n, r) {
    this[P] = {
      rawEncoder: n,
      root: t,
      adopted: r,
      beforeFinish: /* @__PURE__ */ new Map(),
      afterSubmit: /* @__PURE__ */ new Map()
    };
  }
  beginRenderPass(t) {
    return P0(this, t);
  }
  beginComputePass(t) {
    return T0(this, t);
  }
  #t() {
    const { rawEncoder: t, beforeFinish: n } = this[P];
    for (const r of n.values())
      r(t);
    n.clear();
  }
  submit() {
    const { rawEncoder: t, root: n, afterSubmit: r } = this[P];
    this.#t(), n.device.queue.submit([t.finish()]);
    for (const s of r.values())
      s();
    r.clear();
  }
  finish(t) {
    const { rawEncoder: n, root: r, afterSubmit: s } = this[P];
    return this.#t(), n.finish(t);
  }
  $name(t) {
    return _e(this, t), this[P].rawEncoder.label = t, this;
  }
}
const ah = [
  "f16",
  "clip_distances",
  "dual_source_blending",
  "subgroups",
  "primitive_index"
], ch = {
  f16: "shader-f16",
  clip_distances: "clip-distances",
  dual_source_blending: "dual-source-blending",
  subgroups: "subgroups",
  primitive_index: "primitive-index"
};
class U0 {
  cache = /* @__PURE__ */ new Map();
  get(t, n) {
    const r = $c(t);
    if (!r)
      return;
    if (!n && r.ast.params.length > 0)
      throw new Error(`Cannot resolve '${W(t)}' directly, because it expects arguments. Either call it from another function, or wrap it in a shell`);
    const s = (n ?? []).map((a, u) => {
      if (a.dataType === Ge) {
        const y = gt(a), S = String(a.value), $ = y === S ? `'${y}'` : `'${y}' (${S})`;
        throw new Error(`Passed illegal value ${$} as the #${u} argument to ${W(t) ?? "<unnamed>"}(...)
Shellless functions can only accept arguments representing WGSL resources: constructible WGSL types, d.refs, samplers or texture views.
Remember, that arguments such as samplers, texture views, accessors, slots etc. should be dereferenced via '.$' first.`);
      }
      let f = mn(a.dataType);
      return jt(f) && f.implicit && (f = f.inner), f;
    });
    let i = this.cache.get(t);
    if (i) {
      const a = i.find((u) => u.argTypes.length === s.length && u.argTypes.every((f, y) => Ka(f, s[y])));
      if (a)
        return a;
    } else
      i = [], this.cache.set(t, i);
    const o = V_(s, t);
    return i.push(o), o;
  }
}
class k0 {
  [P];
  constructor(t) {
    this[P] = {
      strategy: t,
      takenGlobalIdentifiers: /* @__PURE__ */ new Set(),
      shelllessRepo: new U0(),
      memoizedResolves: /* @__PURE__ */ new WeakMap(),
      memoizedLazy: /* @__PURE__ */ new WeakMap()
    };
  }
}
function uh(e) {
  const { names: t = "strict" } = e ?? {};
  return new k0(t);
}
const O0 = /* @__PURE__ */ new Set([
  "bindGroupLayoutMap",
  "immediatesMap",
  "vertexLayoutMap",
  "indexBuffer",
  "stencilReference",
  "timestampWrites",
  "performanceCallback"
]);
function lh(e) {
  return Object.keys(e).filter((t) => !O0.has(t) && e[t] !== void 0);
}
class dh {
  measureResolve(t) {
    return t();
  }
  measureCompile() {
  }
}
function z0(e, t, n) {
  return new bu(new xu(e, t, n), {});
}
class bu {
  [P];
  #t;
  [B];
  resourceType = "compute-pipeline";
  [Dt];
  constructor(t, n) {
    this[B] = {
      type: "compute-pipeline",
      device: t.root.device,
      raw: void 0,
      label: void 0
    }, this[P] = {
      core: t,
      priors: n,
      root: t.root,
      materialize: () => {
        const r = this[B];
        if (!r.raw) {
          const s = t.unwrap();
          r.raw = s.pipeline, r.usedBindGroupLayouts = s.usedBindGroupLayouts, r.bindGroups = bp(s.usedBindGroupLayouts, s.catchall, n.bindGroupLayoutMap), r.usedImmediate = s.usedImmediate, r.immediates = [...n.immediatesMap ?? []], r.timestampWrites = n.timestampWrites, r.performanceCallback = n.performanceCallback, r.nonTransferablePriors = lh(n);
        }
        return r.raw;
      }
    }, this[Dt] = t;
  }
  [We](t) {
    return t.resolve(this[P].core);
  }
  toString() {
    return `computePipeline:${W(this) ?? "<unnamed>"}`;
  }
  #e(t) {
    const { core: n, priors: r } = this[P];
    return new bu(n, { ...r, ...t });
  }
  with(t, n) {
    const r = this[P];
    if (nh(t)) {
      const s = this.#e({ pass: t, encoder: void 0 });
      return s.#t = this.#t ?? this, s;
    }
    if (mu(t))
      return this.#e({ pass: void 0, encoder: t });
    if (b0(t))
      return this.#e({
        pass: S0(r.root, t),
        encoder: void 0
      });
    if (yu(t))
      return this.#e({
        pass: void 0,
        encoder: wu(r.root, t)
      });
    if (zp(t))
      return this.#e({
        immediatesMap: new Map(r.priors.immediatesMap).set(t, ma(t, n))
      });
    if (zr(t) || lu(t)) {
      const [s, i] = zr(t) ? [t.layout, t] : [t, n];
      return this.#e({
        bindGroupLayoutMap: new Map([
          ...r.priors.bindGroupLayoutMap ?? [],
          [s, i]
        ])
      });
    }
    throw new Error("Unsupported value passed into .with()");
  }
  pipe(t) {
    return t(this);
  }
  withPerformanceCallback(t) {
    const n = this[P];
    if (n.priors.timestampWrites)
      return this.#e({ performanceCallback: t });
    const r = n.core.performanceCallbackQuerySet;
    return r ? this.#e(qp(n.priors, t, r)) : (Zr.warn("webgpu-feature-missing", "Performance callback cannot be used because the timestamp-query feature is not enabled on the root."), this);
  }
  withTimestampWrites(t) {
    const n = this[P];
    return this.#e(Xp(n.priors, t, n.root));
  }
  dispatchWorkgroups(t, n, r) {
    this.#n((s) => s.dispatchWorkgroups(t, n, r));
  }
  dispatchWorkgroupsIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, gp, "dispatchWorkgroupsIndirect");
    this.#n((i) => i.dispatchWorkgroupsIndirect(r, s));
  }
  initAsync() {
    return this[P].core.initAsync();
  }
  initSync() {
    this[P].core.initSync();
  }
  #n(t) {
    const { core: n, priors: r, root: s } = this[P];
    if (r.pass) {
      pc(s, r.pass[P], this.#t ?? this, t);
      return;
    }
    const i = r.encoder ?? _u(s), o = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((a) => a))(i.beginComputePass({
      label: W(n) ?? "<unnamed>",
      timestampWrites: r.timestampWrites
    }), "pass");
    pc(
      s,
      o[P],
      this,
      t,
      /* ownsPass */
      !0
    ), o.end(), Qp(i, n, n.unwrap().logResources, r);
  }
  $name(t) {
    return _e(this, t), this;
  }
}
class xu {
  [P] = !0;
  root;
  #t;
  #e;
  #n;
  #r;
  #s;
  #i;
  constructor(t, n, r) {
    this.root = t, this.#r = n, this.#s = r, this.#t = new dh();
  }
  static precompiled(t, n) {
    const r = new xu(t, [], void 0);
    return r.#n = n, r;
  }
  [We](t) {
    const n = this.#s;
    return n ? t.withSlots(this.#r, () => (t.resolve(n.compute), R(
      "",
      St,
      /* origin */
      "runtime"
    ))) : R(
      "",
      St,
      /* origin */
      "runtime"
    );
  }
  toString() {
    return "computePipelineCore";
  }
  get performanceCallbackQuerySet() {
    if (this.root.enabledFeatures.has("timestamp-query"))
      return this.#i ??= /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(this.root.createQuerySet("timestamp", 2), "performanceCallbackQuerySet");
  }
  /**
   * @privateRemarks
   * This function cannot be a regular async function
   * because when called multiple times before the promise finishes,
   * we want it to return the same promise each time.
   */
  initAsync() {
    if (this.#n !== void 0)
      return Promise.resolve();
    if (this.#e === void 0) {
      const t = this.root.device, { resolutionResult: n, module: r, immediateSize: s } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: i, catchall: o, logResources: a, usedImmediate: u } = n;
      this.#e = t.createComputePipelineAsync({
        label: W(this) ?? "<unnamed>",
        layout: t.createPipelineLayout({
          label: `${W(this) ?? "<unnamed>"} - Pipeline Layout`,
          bindGroupLayouts: i.map((f) => this.root.unwrap(f)),
          immediateSize: s
        }),
        compute: { module: r }
      }).then((f) => {
        this.#n = { pipeline: f, usedBindGroupLayouts: i, catchall: o, logResources: a, usedImmediate: u }, this.#t.measureCompile(t);
      }).finally(() => {
        this.#e = void 0;
      });
    }
    return this.#e;
  }
  initSync() {
    if (this.#n !== void 0)
      return;
    if (this.#e !== void 0)
      throw new Error("'pipeline.initAsync()' was called and is not yet resolved.");
    const t = this.root.device, { resolutionResult: n, module: r, immediateSize: s } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: i, catchall: o, logResources: a, usedImmediate: u } = n;
    this.#n = {
      pipeline: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((f) => f))(t.createComputePipeline({
        label: W(this) ?? "<unnamed>",
        layout: t.createPipelineLayout({
          label: `${W(this) ?? "<unnamed>"} - Pipeline Layout`,
          bindGroupLayouts: i.map((f) => this.root.unwrap(f)),
          immediateSize: s
        }),
        compute: { module: r }
      }), "pipeline"),
      usedBindGroupLayouts: i,
      catchall: o,
      logResources: a,
      usedImmediate: u
    }, this.#t.measureCompile(t);
  }
  unwrap() {
    return this.initSync(), this.#n;
  }
  resolveAndCreateShaderModule() {
    const t = this.root.device, n = ah.filter((S) => this.root.enabledFeatures.has(ch[S])), r = uh({ names: this.root.nameRegistrySetting }), s = this.#t.measureResolve(() => Vp(this, {
      namespace: r,
      minify: this.root.minify,
      enableExtensions: n,
      shaderGenerator: this.root.shaderGeneratorClass ? new this.root.shaderGeneratorClass() : void 0,
      root: this.root
    })), { code: i, usedBindGroupLayouts: o, catchall: a, usedImmediate: u } = s;
    a !== void 0 && o[a[0]]?.$name(`${W(this) ?? "<unnamed>"} - Automatic Bind Group & Layout`), Op(o, t.limits);
    const f = u ? Dp(u, this.root) : 0, y = t.createShaderModule({
      label: `${W(this) ?? "<unnamed>"} - Shader`,
      code: i
    });
    return { resolutionResult: s, module: y, immediateSize: f };
  }
}
function vt(e, t) {
  return Yc(e, {
    [P]: !0,
    type: "@builtin",
    // oxlint-disable-next-line typescript/no-explicit-any -- it's fine
    params: [t]
  });
}
const Vt = {
  vertexIndex: vt(H, "vertex_index"),
  instanceIndex: vt(H, "instance_index"),
  clipDistances: vt(kn(A, 8), "clip_distances"),
  position: vt(Me, "position"),
  frontFacing: vt(ke, "front_facing"),
  fragDepth: vt(A, "frag_depth"),
  primitiveIndex: vt(H, "primitive_index"),
  sampleIndex: vt(H, "sample_index"),
  sampleMask: vt(H, "sample_mask"),
  localInvocationId: vt(Be, "local_invocation_id"),
  localInvocationIndex: vt(H, "local_invocation_index"),
  globalInvocationId: vt(Be, "global_invocation_id"),
  globalInvocationIndex: vt(H, "global_invocation_index"),
  workgroupId: vt(Be, "workgroup_id"),
  workgroupIndex: vt(H, "workgroup_index"),
  numWorkgroups: vt(Be, "num_workgroups"),
  subgroupInvocationId: vt(H, "subgroup_invocation_id"),
  subgroupSize: vt(H, "subgroup_size"),
  subgroupId: vt(H, "subgroup_id"),
  numSubgroups: vt(H, "num_subgroups")
}, D0 = {
  $vertexIndex: Vt.vertexIndex,
  $instanceIndex: Vt.instanceIndex
}, G0 = {
  $clipDistances: Vt.clipDistances,
  $position: Vt.position
}, C0 = {
  $position: Vt.position,
  $frontFacing: Vt.frontFacing,
  $primitiveIndex: Vt.primitiveIndex,
  $sampleIndex: Vt.sampleIndex,
  $sampleMask: Vt.sampleMask,
  $subgroupInvocationId: Vt.subgroupInvocationId,
  $subgroupSize: Vt.subgroupSize
}, B0 = {
  $fragDepth: Vt.fragDepth,
  $sampleMask: Vt.sampleMask
};
class vu {
  #t;
  autoIn;
  autoOut;
  constructor(t, n, r) {
    W(t) || _e(t, "fragmentFn"), this.#t = cs(t, "fragment"), this.autoIn = new Gn(
      { ...C0, ...n },
      void 0,
      r,
      /* autoInterpolateIntegers */
      !0
    ), _e(this.autoIn, "FragmentIn"), this.autoOut = new Gn(B0, Me), _e(this.autoOut, "FragmentOut");
  }
  toString() {
    return "autoFragmentFn";
  }
  [We](t) {
    return t.withShaderStage("fragment", () => this.#t.resolve(t, [this.autoIn], this.autoOut));
  }
}
vu.prototype[P] = !0;
vu.prototype.resourceType = "auto-fragment-fn";
class Tu {
  #t;
  autoIn;
  autoOut;
  constructor(t, n, r) {
    W(t) || _e(t, "vertexFn"), this.#t = cs(t, "vertex"), this.autoIn = new Gn({ ...D0, ...n }, void 0), _e(this.autoIn, "VertexIn"), this.autoOut = new Gn(
      G0,
      void 0,
      r,
      /* autoInterpolateIntegers */
      !0
    ), _e(this.autoOut, "VertexOut");
  }
  toString() {
    return "autoVertexFn";
  }
  [We](t) {
    return t.withShaderStage("vertex", () => this.#t.resolve(t, [this.autoIn], this.autoOut));
  }
}
Tu.prototype[P] = !0;
Tu.prototype.resourceType = "auto-vertex-fn";
function fh(e) {
  return e?.resourceType === "vertex-layout";
}
function N0(e) {
  return !!e?.view;
}
function L0(e, t) {
  return e ? e.map((n) => {
    if (!n)
      return null;
    if (n.key === void 0) {
      if (!N0(t))
        throw new Error("Expected a single color attachment, not a record.");
      return t;
    }
    const r = t[n.key];
    if (!r)
      throw new Error(`A color attachment by the name of '${n.key}' was not provided to the shader.`);
    return r;
  }) : [];
}
function R0(e, t) {
  if (ys(e) || wr(e))
    return [];
  const n = [];
  function r(s, i, o) {
    for (; s > n.length; )
      n.push(null);
    n[s] = { key: i, target: o };
  }
  if (wt(e)) {
    const s = Object.entries(e.propTypes).filter(([, i]) => !wr(i));
    for (const [i, o] of s) {
      const a = t?.[i], u = nr(o);
      ot(u !== void 0), r(u, i, {
        ...a,
        format: a?.format ?? navigator.gpu.getPreferredCanvasFormat()
      });
    }
  } else {
    const s = t;
    r(nr(e) ?? 0, void 0, {
      ...s,
      format: s?.format ?? navigator.gpu.getPreferredCanvasFormat()
    });
  }
  return n;
}
function F0(e) {
  return new Su(new Eu(e), {});
}
class Su {
  [P];
  #t;
  [B];
  resourceType = "render-pipeline";
  [Dt];
  constructor(t, n) {
    this[B] = {
      type: "render-pipeline",
      device: t.options.root.device,
      raw: void 0,
      label: void 0
    }, this[P] = {
      core: t,
      priors: n,
      root: t.options.root,
      materialize: () => {
        const r = this[B];
        if (!r.raw) {
          const s = t.unwrap();
          r.raw = s.pipeline, r.usedBindGroupLayouts = s.usedBindGroupLayouts, r.usedVertexLayouts = s.usedVertexLayouts, r.connectedTargets = s.connectedTargets, r.bindGroups = bp(s.usedBindGroupLayouts, s.catchall, n.bindGroupLayoutMap), r.usedImmediate = s.usedImmediate, r.immediates = [...n.immediatesMap ?? []], r.vertexBuffers = zg(s.usedVertexLayouts, n.vertexLayoutMap), r.indexBuffer = n.indexBuffer, r.stencilReference = n.stencilReference, r.timestampWrites = n.timestampWrites, r.performanceCallback = n.performanceCallback, r.nonTransferablePriors = lh(n);
        }
        return r.raw;
      }
    }, this[Dt] = t;
  }
  [We](t) {
    return t.resolve(this[P].core);
  }
  toString() {
    return `renderPipeline:${W(this) ?? "<unnamed>"}`;
  }
  $name(t) {
    return _e(this, t), this;
  }
  #e(t) {
    const { core: n, priors: r } = this[P];
    return new Su(n, { ...r, ...t });
  }
  with(t, n) {
    const r = this[P];
    if (th(t)) {
      const s = this.#e({ pass: t, encoder: void 0 });
      return s.#t = this.#t ?? this, s;
    }
    if (mu(t))
      return this.#e({ pass: void 0, encoder: t });
    if (x0(t) || v0(t))
      return this.#e({
        pass: A0(r.root, t),
        encoder: void 0
      });
    if (yu(t))
      return this.#e({
        pass: void 0,
        encoder: wu(r.root, t)
      });
    if (zr(t) || lu(t)) {
      const [s, i] = zr(t) ? [t.layout, t] : [t, n];
      return this.#e({
        bindGroupLayoutMap: new Map([
          ...r.priors.bindGroupLayoutMap ?? [],
          [s, i]
        ])
      });
    }
    if (fh(t))
      return this.#e({
        vertexLayoutMap: new Map([
          ...r.priors.vertexLayoutMap ?? [],
          [t, n]
        ])
      });
    if (zp(t))
      return this.#e({
        immediatesMap: new Map(r.priors.immediatesMap).set(t, ma(t, n))
      });
    throw new Error("Unsupported value passed into .with()");
  }
  pipe(t) {
    return t(this);
  }
  withPerformanceCallback(t) {
    const n = this[P];
    if (n.priors.timestampWrites)
      return this.#e({ performanceCallback: t });
    const r = n.core.performanceCallbackQuerySet;
    return r ? this.#e(qp(n.priors, t, r)) : (Zr.warn("webgpu-feature-missing", "Performance callback cannot be used because the timestamp-query feature is not enabled on the root."), this);
  }
  withTimestampWrites(t) {
    const n = this[P];
    return this.#e(Xp(n.priors, t, n.root));
  }
  withColorAttachment(t) {
    return this.#e({ colorAttachment: t });
  }
  withDepthStencilAttachment(t) {
    return this.#e({ depthStencilAttachment: t });
  }
  withStencilReference(t) {
    return this.#e({ stencilReference: t });
  }
  withIndexBuffer(t, n, r, s) {
    if (mr(t)) {
      if (typeof n != "string")
        throw new Error("If a GPUBuffer is passed, indexFormat must be provided.");
      return this.#e({
        indexBuffer: {
          buffer: t,
          indexFormat: n,
          offsetBytes: r,
          sizeBytes: s
        }
      });
    }
    const i = {
      u32: "uint32",
      u16: "uint16"
    }, o = t.dataType.elementType;
    return this.#e({
      indexBuffer: {
        buffer: t,
        indexFormat: i[o.type],
        offsetBytes: n !== void 0 ? n * Qe(o) : void 0,
        sizeBytes: r !== void 0 ? r * Qe(o) : void 0
      }
    });
  }
  initAsync() {
    return this[P].core.initAsync();
  }
  initSync() {
    this[P].core.initSync();
  }
  get hasIndexBuffer() {
    return this[P].priors.indexBuffer !== void 0;
  }
  #n() {
    const { core: t, priors: n } = this[P], { connectedTargets: r } = t.unwrap();
    return {
      label: W(t) ?? "<unnamed>",
      colorAttachments: L0(r, n.colorAttachment ?? {}),
      depthStencilAttachment: n.depthStencilAttachment,
      timestampWrites: n.timestampWrites
    };
  }
  #r(t, n) {
    const { core: r, priors: s, root: i } = this[P];
    if (s.pass) {
      fc(i, s.pass[P], this.#t ?? this, t, n);
      return;
    }
    t && Zp(s.indexBuffer);
    const o = s.encoder ?? _u(i), a = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((u) => u))(o.beginRenderPass(this.#n()), "pass");
    fc(
      i,
      a[P],
      this,
      t,
      n,
      /* ownsPass */
      !0
    ), a.end(), Qp(o, r, r.unwrap().logResources, s);
  }
  draw(t, n, r, s) {
    this.#r(!1, (i) => i.draw(t, n, r, s));
  }
  drawIndexed(t, n, r, s, i) {
    this.#r(!0, (o) => o.drawIndexed(t, n, r, s, i));
  }
  drawIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, _p, "drawIndirect");
    this.#r(!1, (i) => i.drawIndirect(r, s));
  }
  drawIndexedIndirect(t, n) {
    const r = mr(t) ? t : t.buffer, s = ks(t, n, wp, "drawIndexedIndirect");
    this.#r(!0, (i) => i.drawIndexedIndirect(r, s));
  }
}
class Eu {
  [P] = !0;
  options;
  #t;
  #e;
  #n;
  #r;
  #s;
  #i;
  constructor(t) {
    this.options = t, this.#t = new dh();
  }
  static precompiled(t, n) {
    const r = new Eu({
      root: t,
      slotBindings: [],
      descriptor: void 0
    });
    return r.#n = n, r;
  }
  [We](t) {
    const { slotBindings: n } = this.options, { vertex: r, fragment: s, attribs: i = {} } = this.options.descriptor ?? {};
    if (!r)
      return R(
        "",
        St,
        /* origin */
        "runtime"
      );
    this.#r = void 0, this.#s = void 0;
    const o = Y0(r?.shell?.out, s?.shell?.in, W(r) ?? "<unnamed>", W(s) ?? "<unnamed>");
    return t.withVaryingLocations(o, () => t.withSlots(n, () => {
      let a;
      if (typeof r == "function") {
        const u = Object.fromEntries(Object.entries(i).map(([y, S]) => [
          y,
          _r[S.format]
        ])), f = new Tu(r, u, o);
        t.resolve(f), this.#r = f.autoIn.completeStruct.propTypes, a = f.autoOut.completeStruct;
      } else
        a = t.resolve(r).dataType;
      if (s)
        if (typeof s == "function") {
          const u = Object.fromEntries(Object.entries(a.propTypes).filter(([, y]) => !wr(y))), f = t.resolve(new vu(s, u, o));
          this.#s = f.dataType;
        } else
          t.resolve(s);
      return R(
        "",
        St,
        /* origin */
        "runtime"
      );
    }));
  }
  toString() {
    return "renderPipelineCore";
  }
  get performanceCallbackQuerySet() {
    if (this.options.root.enabledFeatures.has("timestamp-query"))
      return this.#i ??= /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(this.options.root.createQuerySet("timestamp", 2), "performanceCallbackQuerySet");
  }
  initAsync() {
    if (this.#n !== void 0)
      return Promise.resolve();
    if (this.#e === void 0) {
      const t = this.options.root.device, { resolutionResult: n, descriptor: r, connectedTargets: s, connectedAttribs: i } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: o, catchall: a, logResources: u } = n;
      this.#e = t.createRenderPipelineAsync(r).then((f) => {
        this.#n = {
          pipeline: f,
          usedBindGroupLayouts: o,
          catchall: a,
          logResources: u,
          usedVertexLayouts: i.usedVertexLayouts,
          connectedTargets: s,
          usedImmediate: n.usedImmediate
        }, this.#t.measureCompile(t);
      }).finally(() => {
        this.#e = void 0;
      });
    }
    return this.#e;
  }
  initSync() {
    if (this.#n !== void 0)
      return;
    if (this.#e !== void 0)
      throw new Error("'pipeline.initAsync()' was called and is not yet resolved.");
    const t = this.options.root.device, { resolutionResult: n, descriptor: r, connectedTargets: s, connectedAttribs: i } = this.resolveAndCreateShaderModule(), { usedBindGroupLayouts: o, catchall: a, logResources: u } = n;
    this.#n = {
      pipeline: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((f) => f))(t.createRenderPipeline(r), "pipeline"),
      usedBindGroupLayouts: o,
      catchall: a,
      logResources: u,
      usedVertexLayouts: i.usedVertexLayouts,
      connectedTargets: s,
      usedImmediate: n.usedImmediate
    }, this.#t.measureCompile(t);
  }
  unwrap() {
    return this.initSync(), this.#n;
  }
  resolveAndCreateShaderModule() {
    const { root: t, descriptor: n } = this.options;
    if (!n)
      throw new Error("Precompiled pipelines are never resolved again.");
    const r = t.device, s = ah.filter((ae) => t.enabledFeatures.has(ch[ae])), i = uh({ names: t.nameRegistrySetting }), o = this.#t.measureResolve(() => Vp(this, {
      namespace: i,
      minify: t.minify,
      enableExtensions: s,
      shaderGenerator: t.shaderGeneratorClass ? new t.shaderGeneratorClass() : void 0,
      root: t
    })), { code: a, usedBindGroupLayouts: u, catchall: f, usedImmediate: y } = o;
    f !== void 0 && u[f[0]]?.$name(`${W(this) ?? "<unnamed>"} - Automatic Bind Group & Layout`), Op(u, r.limits);
    const S = y ? Dp(y, t) : 0, $ = r.createShaderModule({
      label: `${W(this) ?? "<unnamed>"} - Shader`,
      code: a
    }), { vertex: C, fragment: z, attribs: k = {}, targets: U } = n, Y = og(C?.shell?.in ?? this.#r ?? {}, k), F = z?.shell?.returnType ?? this.#s, re = F ? R0(F, U) : [], X = {
      layout: r.createPipelineLayout({
        label: `${W(this) ?? "<unnamed>"} - Pipeline Layout`,
        bindGroupLayouts: u.map((ae) => t.unwrap(ae)),
        immediateSize: S
      }),
      vertex: {
        module: $,
        buffers: Y.bufferDefinitions
      }
    }, J = W(this);
    return J !== void 0 && (X.label = J), n.fragment && (X.fragment = {
      module: $,
      targets: re.map((ae) => ae ? ae.target : null)
    }), n.primitive && (rs(n.primitive.stripIndexFormat) ? X.primitive = {
      ...n.primitive,
      stripIndexFormat: {
        u32: "uint32",
        u16: "uint16"
      }[n.primitive.stripIndexFormat.type]
    } : X.primitive = n.primitive), n.depthStencil && (X.depthStencil = n.depthStencil), n.multisample && (X.multisample = n.multisample), { resolutionResult: o, descriptor: X, connectedTargets: re, connectedAttribs: Y };
  }
}
function Y0(e = {}, t = {}, n, r) {
  const s = {}, i = /* @__PURE__ */ new Set();
  function o(u, f) {
    s[u] = f, i.add(f);
  }
  for (const [u, f] of Object.entries(e)) {
    const y = nr(f);
    y !== void 0 && o(u, y);
  }
  for (const [u, f] of Object.entries(t)) {
    const y = nr(f);
    if (y !== void 0) {
      if (s[u] === void 0)
        o(u, y);
      else if (s[u] !== y)
        throw new Error(`Mismatched location between vertexFn (${n}) output (${s[u]}) and fragmentFn (${r}) input (${y}) for the key "${u}".`);
    }
  }
  let a = 0;
  for (const [u, f] of [...Object.entries(e), ...Object.entries(t)])
    if (!(wr(f) || s[u] !== void 0)) {
      for (; i.has(a); )
        a++;
      o(u, a);
    }
  return s;
}
function ph(e) {
  const t = {
    argTypes: Object.values(e.in ?? {}),
    returnType: St,
    workgroupSize: e.workgroupSize,
    entryPoint: "compute"
  }, n = Of(e.in ?? {});
  return Object.assign((s, ...i) => V0(t, e.workgroupSize, ca(s, ...i), n), t);
}
function V0(e, t, n, r) {
  const s = cs(n, "compute", t);
  return {
    shell: e,
    $uses(o) {
      return s.setExternals("userProvided", o), this;
    },
    [P]: !0,
    [Dt]: s,
    $name(o) {
      return _e(this, o), this;
    },
    [We](o) {
      return o.withShaderStage("compute", () => s.resolve(o, [], e.returnType, r));
    },
    toString() {
      return `computeFn:${W(s) ?? "<unnamed>"}`;
    }
  };
}
function W0(e) {
  if (e.includes(0))
    throw new Error("Size and workgroupSize cannot contain zeroes.");
  return Be(e[0] ?? 1, e[1] ?? 1, e[2] ?? 1);
}
const j0 = [
  Be(1, 1, 1),
  Be(256, 1, 1),
  Be(16, 16, 1),
  Be(8, 8, 4)
];
class Js {
  resourceType = "guarded-compute-pipeline";
  [B];
  #t;
  constructor(t, n, r, s) {
    this.#t = t, this[B] = {
      type: "guarded-compute-pipeline",
      device: t.device,
      pipeline: n,
      size: r,
      workgroupSize: s,
      label: void 0
    };
  }
  with(t) {
    if (!zr(t))
      throw new Error("Guarded pipelines only accept bind groups in .with(). To record into passes or encoders, use a regular compute pipeline.");
    return new Js(this.#t, this[B].pipeline.with(t), this[B].size, this[B].workgroupSize);
  }
  withPerformanceCallback(t) {
    return new Js(this.#t, this[B].pipeline.withPerformanceCallback(t), this[B].size, this[B].workgroupSize);
  }
  withTimestampWrites(t) {
    return new Js(this.#t, this[B].pipeline.withTimestampWrites(t), this[B].size, this[B].workgroupSize);
  }
  dispatchThreads(...t) {
    const n = W0(t), r = op(dt(n).div(dt(this[B].workgroupSize))), { size: s } = this[B];
    Hy(n, s.lastValue) || (s.lastValue = n, s.uniform.write(n)), this[B].pipeline.dispatchWorkgroups(r.x, r.y, r.z);
  }
  initAsync() {
    return this[B].pipeline.initAsync();
  }
  initSync() {
    this[B].pipeline.initSync();
  }
  get pipeline() {
    return this[B].pipeline;
  }
  get sizeUniform() {
    return this[B].size.uniform;
  }
  [P] = !0;
  get [Dt]() {
    return this[B].pipeline;
  }
  $name(t) {
    return _e(this, t), this;
  }
}
class Lo {
  #t;
  #e;
  constructor(t, n) {
    this.#t = t, this.#e = n;
  }
  with(t, n) {
    return new Lo(this.#t, [
      ...this.#e,
      [hi(t) || mi(t) ? t.slot : t, n]
    ]);
  }
  createComputePipeline(t) {
    return z0(this.#t(), this.#e, t);
  }
  createRenderPipeline(t) {
    return F0({
      root: this.#t(),
      slotBindings: this.#e,
      descriptor: t
    });
  }
  createGuardedComputePipeline(t) {
    const n = this.#t();
    if (t.length >= 4)
      throw new Error("Guarded compute callback only supports up to three dimensions.");
    const r = j0[t.length], s = q([H, H, H])(t);
    W(s) === void 0 && s.$name("wrappedCallback");
    const i = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((u) => u))(n.createUniform(Be), "sizeUniform"), o = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((u) => u))(ph({
      workgroupSize: r,
      in: { id: Vt.globalInvocationId }
    })`{
  if (any(in.id >= sizeUniform)) {
    return;
  }
  wrappedCallback(in.id.x, in.id.y, in.id.z);
}`.$uses({ sizeUniform: i, wrappedCallback: s }), "mainCompute"), a = this.createComputePipeline({ compute: o });
    return new Js(n, a, { uniform: i, lastValue: Be() }, r);
  }
  pipe(t) {
    const n = t(new Ni([]));
    return new Lo(this.#t, [...this.#e, ...n.bindings]);
  }
}
class q0 extends Lo {
  "~unstable";
  resourceType = "root";
  [B];
  device;
  nameRegistrySetting;
  shaderGeneratorClass;
  #t = new hc((t) => t.unwrap(this));
  #e = new hc((t) => t.unwrap(this));
  #n;
  [P];
  constructor(t, n, r, s, i, o) {
    super(() => this, []), this.device = t, this.nameRegistrySetting = n, this.#n = s, this.shaderGeneratorClass = o, this["~unstable"] = this, this[B] = {
      type: "root",
      device: t,
      nameRegistrySetting: n,
      logOptions: i,
      minify: r,
      nonTransferablePriors: o ? ["shaderGeneratorClass"] : void 0,
      label: void 0
    }, this[P] = {
      logOptions: i
    };
  }
  configureContext(t) {
    const n = t.canvas.getContext("webgpu");
    if (!n)
      throw new Error("Unable to initialize 'webgpu' context on the provided canvas.");
    return n.configure({
      ...t,
      device: this.device,
      format: t.format ?? navigator.gpu.getPreferredCanvasFormat()
    }), n;
  }
  get enabledFeatures() {
    return new Set(this.device.features);
  }
  get minify() {
    return this[B].minify;
  }
  get enabledWgslLanguageFeatures() {
    return navigator.gpu?.wgslLanguageFeatures ?? /* @__PURE__ */ new Set();
  }
  createBuffer(t, n) {
    return ro(this, t, n);
  }
  createUniform(t, n) {
    const r = ro(this, t, n).$usage("uniform");
    return new sr("uniform", r);
  }
  createMutable(t, n) {
    const r = ro(this, t, n).$usage("storage");
    return new sr("mutable", r);
  }
  createReadonly(t, n) {
    const r = ro(this, t, n).$usage("storage");
    return new sr("readonly", r);
  }
  createQuerySet(t, n, r) {
    return u0(this, t, n, r);
  }
  createBindGroup(t, n) {
    return new Up(this, t, n);
  }
  destroy() {
    y_(this.device), this.#n && this.device.destroy();
  }
  createTexture(t, n) {
    return v_(t, this, n);
  }
  createSampler(t) {
    return Xg(t, this);
  }
  createComparisonSampler(t) {
    return Hg(t, this);
  }
  unwrap(t) {
    if (mu(t))
      return t[P].rawEncoder;
    if (th(t) || nh(t))
      return t[P].state.rawAccessed = !0, t[P].rawPass;
    if (lu(t))
      return this.#t.getOrMake(t);
    if (zr(t))
      return this.#e.getOrMake(t);
    if (pa(t))
      return t.buffer.buffer;
    if (vs(t)) {
      if (!t[P].unwrap)
        throw new Error("Cannot unwrap laid-out texture view as it has no underlying resource.");
      return t[P].unwrap();
    }
    if (fh(t))
      return t.vertexLayout;
    const n = t[P];
    if (n?.materialize)
      return n.materialize();
    throw Tp(t) || Sp(t) ? new Error("Cannot unwrap laid-out sampler.") : new Error(`Unknown resource type: ${hr(t)}`);
  }
  createCommandEncoder(t) {
    return yu(t) ? wu(this, t) : _u(this, t);
  }
  createRenderBundleEncoder(t) {
    return M0(this, t);
  }
}
async function X0(e) {
  const { adapter: t, device: n, unstable_names: r = "strict", unstable_minify: s = !1, unstable_logOptions: i, unstable_shaderGeneratorClass: o } = {}, { optionalFeatures: a, ...u } = n ?? {};
  if (!navigator.gpu)
    throw new Error("WebGPU is not supported by this browser.");
  const f = await navigator.gpu.requestAdapter(t);
  if (!f)
    throw new Error("Could not find a compatible GPU");
  const y = [];
  for (const $ of u.requiredFeatures ?? []) {
    if (!f.features.has($))
      throw new Error(`Requested feature "${$}" is not supported by the adapter.`);
    y.push($);
  }
  for (const $ of a ?? [])
    f.features.has($) ? y.push($) : Zr.warn("webgpu-feature-missing", `Optional feature "${$}" is not supported by the adapter.`);
  const S = await f.requestDevice({
    ...u,
    requiredFeatures: y
  });
  return new q0(S, r, s, !0, i ?? {}, o);
}
function hh(e, t) {
  return new Ro(e, t);
}
function H0(e, t) {
  if (Et(e) && e.elementCount === 0 && Array.isArray(t)) {
    if (t.length === 0)
      throw new Error("Cannot use empty array as an accessor value. Empty arrays aren't representable in shader code.");
    return kn(e.elementType, t.length);
  }
  return e;
}
const K0 = /* @__PURE__ */ new Set(["mutable", "workgroup", "private", "handle"]);
function Z0(e, t) {
  if (t === Ge)
    return !1;
  const n = Mn(e), r = Mn(t);
  return Et(n) && n.elementCount === 0 && Et(r) ? il(n.elementType, r.elementType) : il(n, r);
}
function J0(e, t) {
  const n = e.resourceType === "mutable-accessor", r = `${n ? "mutable accessor" : "accessor"} '${W(e) ?? "<unnamed>"}'`;
  if (n && !K0.has(t.origin))
    throw new Error(`Values provided to ${r} must be mutable (e.g. mutable buffers, private or workgroup variables), got a value with origin '${t.origin}'. Use tgpu.accessor for read-only access.`);
  if (!Z0(e.schema, t.dataType))
    throw new Error(`Value of type '${String(t.dataType)}' does not match the schema of ${r}: '${String(e.schema)}'.`);
}
function $u(e) {
  const t = Q0(e);
  return J0(e, t), t;
}
function Q0(e) {
  const t = yi();
  let n = Ha(t.unwrap(e.slot));
  for (; typeof n == "function" && !Do(n) && !Qs(n) && !Es(n); )
    n = n(), pi(n) && (n = n.value), n = Ha(n);
  const r = Uc(n);
  if (r)
    return r;
  if (Qs(n)) {
    const s = n[_t](t, []);
    if (s.dataType !== Ge && !Rh(s.dataType))
      return s;
    n = s.value;
  }
  if (Do(n) || Es(n)) {
    const s = t.resolve(n);
    return t.withResetIndentLevel(() => R(
      `${s.value}()`,
      s.dataType,
      /* origin */
      "runtime",
      s.possibleSideEffects
    ));
  }
  t.pushMode(new Ys());
  try {
    const s = H0(e.schema, n), i = Qr(s, n);
    return R(
      i,
      s,
      "constant",
      /* possibleSideEffects */
      !1
    );
  } finally {
    t.popMode("normal");
  }
}
class li {
  [Dt];
  [B];
  slot;
  static {
    li.prototype[P] = !0, Tr(li.prototype, {
      asString() {
        return `${this.resourceType}:${W(this) ?? "<unnamed>"}`;
      },
      resolve(t) {
        return t.resolveSnippet($u(this));
      }
    });
  }
  constructor(t, n, r = void 0) {
    this[B] = {
      type: t,
      schema: Fs(n) ? n : n(0),
      defaultValue: r,
      label: void 0
    }, this.slot = us(r), this[Dt] = this.slot;
  }
  get schema() {
    return this[B].schema;
  }
  get defaultValue() {
    return this[B].defaultValue;
  }
  $name(t) {
    return _e(this, t), this.defaultValue && typeof this.defaultValue == "function" && !W(this.defaultValue) && _e(this.defaultValue, t), this;
  }
}
class Ro extends li {
  static {
    Ro.prototype.resourceType = "accessor", cr(Ro.prototype, {
      codegenMode: {
        get() {
          return $u(this);
        }
      },
      normalMode: {
        get() {
          throw new Error("`tgpu.accessor` relies on GPU resources and cannot be accessed outside of a compute dispatch or draw call. Use `tgpu.slot` for non-WGSL values instead.");
        }
      }
    });
  }
  constructor(t, n = void 0) {
    super("accessor", t, n);
  }
}
class mc extends li {
  static {
    mc.prototype.resourceType = "mutable-accessor", cr(mc.prototype, {
      codegenMode: {
        get() {
          return $u(this);
        }
      },
      normalMode: {
        get() {
          throw new Error("`tgpu.mutableAccessor` relies on GPU resources and cannot be accessed outside of a compute dispatch or draw call. Use `tgpu.slot` for non-WGSL values instead.");
        }
      }
    });
  }
  constructor(t, n = void 0) {
    super("mutable-accessor", t, n);
  }
}
let Jl = !1;
function Nt() {
  Jl || (Jl = !0, Xn(Yt, "add", Ft.plus), Xn(_s, "add", Ft.plus), Xn(Yt, "sub", Ft.minus), Xn(_s, "sub", Ft.minus), Xn(Yt, "mul", Ft.star), Xn(_s, "mul", Ft.star), Xn(Yt, "div", Ft.slash), Xn(Yt, "mod", Ft.percent), Xn(Yt, "bitShiftLeft", Symbol()), Xn(Yt, "bitShiftRight", Symbol()));
}
Nt(), En;
const O = (Nt(), Re);
Nt(), en;
const Wt = (Nt(), lt), yt = (Nt(), Xe);
Nt(), $n;
const N = (Nt(), dt);
Nt(), Dn;
const yc = (Nt(), Tt), oo = (Nt(), Be);
Nt(), Pn;
const Fe = (Nt(), Me);
Nt(), tn;
Nt(), ft;
const ao = (Nt(), He), Ql = (Nt(), Nr);
Nt(), Lr;
const cn = (Nt(), Bt);
function e2(e) {
  const t = {
    in: e.in,
    out: e.out,
    returnType: Di(e.out),
    entryPoint: "fragment"
  };
  return Object.assign((r, ...s) => t2(t, ca(r, ...s)), t);
}
function t2(e, t) {
  const n = cs(t, "fragment"), r = e.returnType;
  return typeof t == "string" && Jf(t, r, n), {
    shell: e,
    outputType: r,
    $uses(i) {
      return n.setExternals("userProvided", i), this;
    },
    [P]: !0,
    [Dt]: n,
    $name(i) {
      return _e(this, i), Ss(r) && r.$name(`${i}_Output`), this;
    },
    [We](i) {
      Df(e.in, `fragmentFn (${W(this) ?? "<unnamed>"}) input`);
      const o = Of(e.in ?? {}, i.varyingLocations ?? {});
      return o.dataSchema && Ss(o.dataSchema) && o.dataSchema.$name(`${W(this) ?? ""}_Input`), typeof t == "string" && n.setExternals("out", { Out: r }), i.withShaderStage("fragment", () => n.resolve(i, [], e.returnType, o));
    },
    toString() {
      return `fragmentFn:${W(n) ?? "<unnamed>"}`;
    }
  };
}
function n2(e) {
  if (Object.keys(e.out).length === 0)
    throw new Error("A vertexFn output cannot be empty since it must include the 'position' builtin.");
  const t = {
    in: e.in,
    out: e.out,
    argTypes: e.in && Object.keys(e.in).length !== 0 ? [Di(e.in)] : [],
    entryPoint: "vertex"
  };
  return Object.assign((r, ...s) => r2(t, ca(r, ...s)), t);
}
function r2(e, t) {
  const n = cs(t, "vertex"), r = qm(e.in ?? {});
  return {
    shell: e,
    $uses(i) {
      return n.setExternals("userProvided", i), this;
    },
    [P]: !0,
    [Dt]: n,
    $name(i) {
      return _e(this, i), this;
    },
    [We](i) {
      Df(e.out, `vertexFn (${W(this) ?? "<unnamed>"}) output`);
      const o = Di(e.out, i.varyingLocations).$name(`${W(this) ?? ""}_Output`);
      return typeof t == "string" && n.setExternals("out", { Out: o }), i.withShaderStage("vertex", () => n.resolve(i, [], o, r));
    },
    toString() {
      return `vertexFn:${W(n) ?? "<unnamed>"}`;
    }
  };
}
function ga(e) {
  return e.filter((t) => t !== void 0);
}
function s2(e, t, n, r, s) {
  throw new br("Texture sampling relies on GPU resources and cannot be executed outside of a draw call");
}
const ed = /* @__PURE__ */ ne({
  name: "textureSample",
  normalImpl: s2,
  codegenImpl: (e, t) => e.gen.emitCall("textureSample", [], ga(t)),
  signature: (...e) => {
    const t = e[0].type.startsWith("texture_depth");
    return {
      argTypes: e,
      returnType: t ? A : Me
    };
  },
  sideEffects: !1
});
function i2(e, t, n, r, s, i) {
  throw new br("Texture sampling relies on GPU resources and cannot be executed outside of a draw call");
}
const Dr = /* @__PURE__ */ ne({
  name: "textureSampleLevel",
  normalImpl: i2,
  codegenImpl: (e, t) => e.gen.emitCall("textureSampleLevel", [], ga(t)),
  signature: (...e) => {
    const t = e[0].type.startsWith("texture_depth");
    return {
      argTypes: e,
      returnType: t ? A : Me
    };
  },
  sideEffects: !1
});
function o2(e, t, n) {
  throw new br("`textureLoad` relies on GPU resources and cannot be executed outside of a draw call");
}
const co = /* @__PURE__ */ ne({
  name: "textureLoad",
  normalImpl: o2,
  codegenImpl: (e, t) => e.gen.emitCall("textureLoad", [], ga(t)),
  signature: (...e) => {
    const t = e[0];
    if (oi(t)) {
      const s = t.type.startsWith("texture_depth"), i = t.sampleType;
      return {
        argTypes: e,
        returnType: s ? A : i.type === "f32" ? Me : i.type === "u32" ? He : ft
      };
    }
    if (Zf(t))
      return {
        argTypes: e,
        returnType: Me
      };
    const n = t.format, r = Ri(n).vectorType;
    return {
      argTypes: e,
      returnType: r
    };
  },
  sideEffects: !1
});
function a2(e, t, n, r) {
  throw new br("`textureStore` relies on GPU resources and cannot be executed outside of a draw call");
}
const Fo = /* @__PURE__ */ ne({
  name: "textureStore",
  normalImpl: a2,
  codegenImpl: (e, t) => te`textureStore(${t})`,
  signature: (...e) => ({ argTypes: e, returnType: St }),
  sideEffects: !0
});
function c2(e, t) {
  throw new br("`textureDimensions` relies on GPU resources and cannot be executed outside of a draw call");
}
const Yo = /* @__PURE__ */ ne({
  name: "textureDimensions",
  normalImpl: c2,
  codegenImpl: (e, t) => e.gen.emitCall("textureDimensions", [], ga(t)),
  signature: (...e) => {
    const t = e[0].dimension;
    return t === "1d" ? {
      argTypes: e,
      returnType: H
    } : t === "3d" ? {
      argTypes: e,
      returnType: Be
    } : {
      argTypes: e,
      returnType: Xe
    };
  },
  sideEffects: !1
}), Pu = (() => !1);
Pu.toString = () => "isBeingTranspiled";
Pu[_t] = (e, t) => Un(!0);
const nn = Pu;
$t((() => {
  const e = yi();
  if (e)
    return Na().type !== "simulate" ? e.gen.languageKey : void 0;
}));
$t(() => {
  if (yi())
    return fu.$ ?? void 0;
});
const td = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(n2({
  in: { vertexIndex: Vt.vertexIndex },
  out: { pos: Vt.position, uv: Re }
})`{
  const pos = array<vec2f, 3>(vec2f(-1, -1), vec2f(3, -1), vec2f(-1, 3));
  const uv = array<vec2f, 3>(vec2f(0, 1), vec2f(2, 1), vec2f(0, -1));

  return Out(vec4f(pos[in.vertexIndex], 0, 1), uv[in.vertexIndex]);
}`, "fullScreenTriangle");
q([O, A], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => be(t) - n), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "radius"
    }],
    body: [0, [[10, [
      1,
      [
        6,
        "length",
        ["point"]
      ],
      "-",
      "radius"
    ]]]]
  },
  externals: { length: () => be }
}) && e.f)({}));
q([O, O], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = __tsover_sub(me(t), n);
  return __tsover_add(be(se(r, O(0))), fe(se(r.x, r.y), 0));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "size"
    }],
    body: [0, [[
      13,
      "d",
      [
        1,
        [
          6,
          "abs",
          ["point"]
        ],
        "-",
        "size"
      ]
    ], [10, [
      1,
      [
        6,
        "length",
        [[
          6,
          "max",
          ["d", [
            6,
            "vec2f",
            [[5, "0"]]
          ]]
        ]]
      ],
      "+",
      [
        6,
        "min",
        [[
          6,
          "max",
          [[
            7,
            "d",
            "x"
          ], [
            7,
            "d",
            "y"
          ]]
        ], [5, "0"]]
      ]
    ]]]]
  },
  externals: {
    abs: () => me,
    length: () => be,
    max: () => se,
    vec2f: () => O,
    min: () => fe
  }
}) && e.f)({}));
const nd = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  O,
  O,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_add(__tsover_sub(me(t), n), O(r));
  return __tsover_sub(__tsover_add(be(se(s, O(0))), fe(se(s.x, s.y), 0)), r);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "size"
      },
      {
        type: "i",
        name: "cornerRadius"
      }
    ],
    body: [0, [[
      13,
      "d",
      [
        1,
        [
          1,
          [
            6,
            "abs",
            ["point"]
          ],
          "-",
          "size"
        ],
        "+",
        [
          6,
          "vec2f",
          ["cornerRadius"]
        ]
      ]
    ], [10, [
      1,
      [
        1,
        [
          6,
          "length",
          [[
            6,
            "max",
            ["d", [
              6,
              "vec2f",
              [[5, "0"]]
            ]]
          ]]
        ],
        "+",
        [
          6,
          "min",
          [[
            6,
            "max",
            [[
              7,
              "d",
              "x"
            ], [
              7,
              "d",
              "y"
            ]]
          ], [5, "0"]]
        ]
      ],
      "-",
      "cornerRadius"
    ]]]]
  },
  externals: {
    abs: () => me,
    vec2f: () => O,
    length: () => be,
    max: () => se,
    min: () => fe
  }
}) && e.f)({})), "sdRoundedBox2d");
q([
  O,
  O,
  O
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_sub(t, n), i = __tsover_sub(r, n), o = se(0, fe(1, __tsover_div(ie(s, i), ie(i, i))));
  return Or(s, __tsover_mul(i, o));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "A"
      },
      {
        type: "i",
        name: "B"
      }
    ],
    body: [0, [
      [
        13,
        "pa",
        [
          1,
          "point",
          "-",
          "A"
        ]
      ],
      [
        13,
        "ba",
        [
          1,
          "B",
          "-",
          "A"
        ]
      ],
      [
        13,
        "h",
        [
          6,
          "max",
          [[5, "0"], [
            6,
            "min",
            [[5, "1"], [
              1,
              [
                6,
                "dot",
                ["pa", "ba"]
              ],
              "/",
              [
                6,
                "dot",
                ["ba", "ba"]
              ]
            ]]
          ]]
        ]
      ],
      [10, [
        6,
        "distance",
        ["pa", [
          1,
          "ba",
          "*",
          "h"
        ]]
      ]]
    ]]
  },
  externals: {
    max: () => se,
    min: () => fe,
    dot: () => ie,
    distance: () => Or
  }
}) && e.f)({}));
const hs = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  return ie(t, t);
}), {
  v: 2,
  name: "dot2",
  ast: {
    params: [{
      type: "i",
      name: "v"
    }],
    body: [0, [[10, [
      6,
      "dot",
      ["v", "v"]
    ]]]]
  },
  externals: { dot: () => ie }
}) && e.f)({}), ps = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  O,
  O,
  O,
  O
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = __tsover_sub(r, n), o = __tsover_add(__tsover_sub(n, __tsover_mul(r, 2)), s), a = __tsover_mul(i, 2), u = __tsover_sub(n, t), f = se(ie(o, o), 1e-4), y = __tsover_div(1, f), S = __tsover_mul(y, ie(i, o)), $ = __tsover_div(__tsover_mul(y, __tsover_add(__tsover_mul(A(2), ie(i, i)), ie(u, o))), 3), C = __tsover_mul(y, ie(u, i));
  let z = A(0);
  const k = __tsover_sub($, __tsover_mul(S, S)), U = __tsover_mul(__tsover_mul(k, k), k), Y = __tsover_add(__tsover_mul(S, __tsover_sub(__tsover_mul(__tsover_mul(2, S), S), __tsover_mul(3, $))), C);
  let F = __tsover_add(__tsover_mul(Y, Y), __tsover_mul(4, U));
  if (F >= 0) {
    F = dn(F);
    const re = __tsover_mul(__tsover_sub(O(F, -F), Y), 0.5), X = __tsover_mul(ht(re), bs(me(re), O(__tsover_div(1, 3)))), J = Oe(__tsover_sub(__tsover_add(X.x, X.y), S));
    z = hs(__tsover_add(u, __tsover_mul(__tsover_add(a, __tsover_mul(o, J)), J)));
  } else {
    const re = dn(-k), X = __tsover_div(Qa(__tsover_div(Y, __tsover_mul(__tsover_mul(k, re), 2))), 3), J = fn(X), ae = __tsover_mul(gn(X), 1.732050808), pe = Oe(__tsover_sub(__tsover_mul(N(__tsover_add(J, J), __tsover_sub(-ae, J), __tsover_sub(ae, J)), re), S));
    z = fe(hs(__tsover_add(u, __tsover_mul(__tsover_add(a, __tsover_mul(o, pe.x)), pe.x))), hs(__tsover_add(u, __tsover_mul(__tsover_add(a, __tsover_mul(o, pe.y)), pe.y))));
  }
  return dn(z);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "A"
      },
      {
        type: "i",
        name: "B"
      },
      {
        type: "i",
        name: "C"
      }
    ],
    body: [0, [
      [
        13,
        "a",
        [
          1,
          "B",
          "-",
          "A"
        ]
      ],
      [
        13,
        "b",
        [
          1,
          [
            1,
            "A",
            "-",
            [
              1,
              "B",
              "*",
              [5, "2"]
            ]
          ],
          "+",
          "C"
        ]
      ],
      [
        13,
        "c",
        [
          1,
          "a",
          "*",
          [5, "2"]
        ]
      ],
      [
        13,
        "d",
        [
          1,
          "A",
          "-",
          "point"
        ]
      ],
      [
        13,
        "dotB",
        [
          6,
          "max",
          [[
            6,
            "dot",
            ["b", "b"]
          ], [5, "0.0001"]]
        ]
      ],
      [
        13,
        "kk",
        [
          1,
          [5, "1"],
          "/",
          "dotB"
        ]
      ],
      [
        13,
        "kx",
        [
          1,
          "kk",
          "*",
          [
            6,
            "dot",
            ["a", "b"]
          ]
        ]
      ],
      [
        13,
        "ky",
        [
          1,
          [
            1,
            "kk",
            "*",
            [
              1,
              [
                1,
                [
                  6,
                  "f32",
                  [[5, "2"]]
                ],
                "*",
                [
                  6,
                  "dot",
                  ["a", "a"]
                ]
              ],
              "+",
              [
                6,
                "dot",
                ["d", "b"]
              ]
            ]
          ],
          "/",
          [5, "3"]
        ]
      ],
      [
        13,
        "kz",
        [
          1,
          "kk",
          "*",
          [
            6,
            "dot",
            ["d", "a"]
          ]
        ]
      ],
      [
        12,
        "res",
        [
          6,
          "f32",
          [[5, "0"]]
        ]
      ],
      [
        13,
        "p",
        [
          1,
          "ky",
          "-",
          [
            1,
            "kx",
            "*",
            "kx"
          ]
        ]
      ],
      [
        13,
        "p3",
        [
          1,
          [
            1,
            "p",
            "*",
            "p"
          ],
          "*",
          "p"
        ]
      ],
      [
        13,
        "q",
        [
          1,
          [
            1,
            "kx",
            "*",
            [
              1,
              [
                1,
                [
                  1,
                  [5, "2"],
                  "*",
                  "kx"
                ],
                "*",
                "kx"
              ],
              "-",
              [
                1,
                [5, "3"],
                "*",
                "ky"
              ]
            ]
          ],
          "+",
          "kz"
        ]
      ],
      [
        12,
        "h",
        [
          1,
          [
            1,
            "q",
            "*",
            "q"
          ],
          "+",
          [
            1,
            [5, "4"],
            "*",
            "p3"
          ]
        ]
      ],
      [
        11,
        [
          1,
          "h",
          ">=",
          [5, "0"]
        ],
        [0, [
          [
            2,
            "h",
            "=",
            [
              6,
              "sqrt",
              ["h"]
            ]
          ],
          [
            13,
            "x",
            [
              1,
              [
                1,
                [
                  6,
                  "vec2f",
                  ["h", [
                    4,
                    "-",
                    "h"
                  ]]
                ],
                "-",
                "q"
              ],
              "*",
              [5, "0.5"]
            ]
          ],
          [
            13,
            "uv",
            [
              1,
              [
                6,
                "sign",
                ["x"]
              ],
              "*",
              [
                6,
                "pow",
                [[
                  6,
                  "abs",
                  ["x"]
                ], [
                  6,
                  "vec2f",
                  [[
                    1,
                    [5, "1"],
                    "/",
                    [5, "3"]
                  ]]
                ]]
              ]
            ]
          ],
          [
            13,
            "t",
            [
              6,
              "saturate",
              [[
                1,
                [
                  1,
                  [
                    7,
                    "uv",
                    "x"
                  ],
                  "+",
                  [
                    7,
                    "uv",
                    "y"
                  ]
                ],
                "-",
                "kx"
              ]]
            ]
          ],
          [
            2,
            "res",
            "=",
            [
              6,
              "dot2",
              [[
                1,
                "d",
                "+",
                [
                  1,
                  [
                    1,
                    "c",
                    "+",
                    [
                      1,
                      "b",
                      "*",
                      "t"
                    ]
                  ],
                  "*",
                  "t"
                ]
              ]]
            ]
          ]
        ]],
        [0, [
          [
            13,
            "z",
            [
              6,
              "sqrt",
              [[
                4,
                "-",
                "p"
              ]]
            ]
          ],
          [
            13,
            "v",
            [
              1,
              [
                6,
                "acos",
                [[
                  1,
                  "q",
                  "/",
                  [
                    1,
                    [
                      1,
                      "p",
                      "*",
                      "z"
                    ],
                    "*",
                    [5, "2"]
                  ]
                ]]
              ],
              "/",
              [5, "3"]
            ]
          ],
          [
            13,
            "m",
            [
              6,
              "cos",
              ["v"]
            ]
          ],
          [
            13,
            "n",
            [
              1,
              [
                6,
                "sin",
                ["v"]
              ],
              "*",
              [5, "1.732050808"]
            ]
          ],
          [
            13,
            "t",
            [
              6,
              "saturate",
              [[
                1,
                [
                  1,
                  [
                    6,
                    "vec3f",
                    [
                      [
                        1,
                        "m",
                        "+",
                        "m"
                      ],
                      [
                        1,
                        [
                          4,
                          "-",
                          "n"
                        ],
                        "-",
                        "m"
                      ],
                      [
                        1,
                        "n",
                        "-",
                        "m"
                      ]
                    ]
                  ],
                  "*",
                  "z"
                ],
                "-",
                "kx"
              ]]
            ]
          ],
          [
            2,
            "res",
            "=",
            [
              6,
              "min",
              [[
                6,
                "dot2",
                [[
                  1,
                  "d",
                  "+",
                  [
                    1,
                    [
                      1,
                      "c",
                      "+",
                      [
                        1,
                        "b",
                        "*",
                        [
                          7,
                          "t",
                          "x"
                        ]
                      ]
                    ],
                    "*",
                    [
                      7,
                      "t",
                      "x"
                    ]
                  ]
                ]]
              ], [
                6,
                "dot2",
                [[
                  1,
                  "d",
                  "+",
                  [
                    1,
                    [
                      1,
                      "c",
                      "+",
                      [
                        1,
                        "b",
                        "*",
                        [
                          7,
                          "t",
                          "y"
                        ]
                      ]
                    ],
                    "*",
                    [
                      7,
                      "t",
                      "y"
                    ]
                  ]
                ]]
              ]]
            ]
          ]
        ]]
      ],
      [10, [
        6,
        "sqrt",
        ["res"]
      ]]
    ]]
  },
  externals: {
    max: () => se,
    dot: () => ie,
    f32: () => A,
    sqrt: () => dn,
    vec2f: () => O,
    sign: () => ht,
    pow: () => bs,
    abs: () => me,
    saturate: () => Oe,
    dot2: () => hs,
    acos: () => Qa,
    cos: () => fn,
    sin: () => gn,
    vec3f: () => N,
    min: () => fe
  }
}) && e.f)({})), "sdBezier"), uo = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  return __tsover_sub(__tsover_mul(t.x, n.y), __tsover_mul(t.y, n.x));
}), {
  v: 2,
  name: "cross",
  ast: {
    params: [{
      type: "i",
      name: "a"
    }, {
      type: "i",
      name: "b"
    }],
    body: [0, [[10, [
      1,
      [
        1,
        [
          7,
          "a",
          "x"
        ],
        "*",
        [
          7,
          "b",
          "y"
        ]
      ],
      "-",
      [
        1,
        [
          7,
          "a",
          "y"
        ],
        "*",
        [
          7,
          "b",
          "x"
        ]
      ]
    ]]]]
  },
  externals: {}
}) && e.f)({});
q([
  O,
  O,
  O,
  O
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = __tsover_sub(n, s), o = __tsover_sub(s, r), a = __tsover_sub(r, n), u = __tsover_sub(o, a), f = __tsover_sub(n, t), y = __tsover_sub(r, t), S = __tsover_sub(s, t), $ = uo(f, S), C = uo(y, f), z = uo(S, y), k = __tsover_sub(__tsover_mul(__tsover_add(__tsover_mul(o, C), __tsover_mul(a, z)), 2), __tsover_mul(i, $)), U = __tsover_div(__tsover_sub(__tsover_mul(C, z), __tsover_mul(__tsover_mul($, $), 0.25)), hs(k)), Y = Oe(__tsover_div(__tsover_add(__tsover_add(__tsover_mul(0.5, $), C), __tsover_mul(U, ie(k, u))), __tsover_add(__tsover_add($, C), z)));
  return be(__tsover_add(f, __tsover_mul(__tsover_add(__tsover_mul(2, a), __tsover_mul(u, Y)), Y)));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "A"
      },
      {
        type: "i",
        name: "B"
      },
      {
        type: "i",
        name: "C"
      }
    ],
    body: [0, [
      [
        13,
        "i",
        [
          1,
          "A",
          "-",
          "C"
        ]
      ],
      [
        13,
        "j",
        [
          1,
          "C",
          "-",
          "B"
        ]
      ],
      [
        13,
        "k",
        [
          1,
          "B",
          "-",
          "A"
        ]
      ],
      [
        13,
        "w",
        [
          1,
          "j",
          "-",
          "k"
        ]
      ],
      [
        13,
        "v0",
        [
          1,
          "A",
          "-",
          "point"
        ]
      ],
      [
        13,
        "v1",
        [
          1,
          "B",
          "-",
          "point"
        ]
      ],
      [
        13,
        "v2",
        [
          1,
          "C",
          "-",
          "point"
        ]
      ],
      [
        13,
        "x",
        [
          6,
          "cross",
          ["v0", "v2"]
        ]
      ],
      [
        13,
        "y",
        [
          6,
          "cross",
          ["v1", "v0"]
        ]
      ],
      [
        13,
        "z",
        [
          6,
          "cross",
          ["v2", "v1"]
        ]
      ],
      [
        13,
        "s",
        [
          1,
          [
            1,
            [
              1,
              [
                1,
                "j",
                "*",
                "y"
              ],
              "+",
              [
                1,
                "k",
                "*",
                "z"
              ]
            ],
            "*",
            [5, "2"]
          ],
          "-",
          [
            1,
            "i",
            "*",
            "x"
          ]
        ]
      ],
      [
        13,
        "r",
        [
          1,
          [
            1,
            [
              1,
              "y",
              "*",
              "z"
            ],
            "-",
            [
              1,
              [
                1,
                "x",
                "*",
                "x"
              ],
              "*",
              [5, "0.25"]
            ]
          ],
          "/",
          [
            6,
            "dot2",
            ["s"]
          ]
        ]
      ],
      [
        13,
        "t",
        [
          6,
          "saturate",
          [[
            1,
            [
              1,
              [
                1,
                [
                  1,
                  [5, "0.5"],
                  "*",
                  "x"
                ],
                "+",
                "y"
              ],
              "+",
              [
                1,
                "r",
                "*",
                [
                  6,
                  "dot",
                  ["s", "w"]
                ]
              ]
            ],
            "/",
            [
              1,
              [
                1,
                "x",
                "+",
                "y"
              ],
              "+",
              "z"
            ]
          ]]
        ]
      ],
      [
        13,
        "d",
        [
          1,
          "v0",
          "+",
          [
            1,
            [
              1,
              [
                1,
                [5, "2"],
                "*",
                "k"
              ],
              "+",
              [
                1,
                "w",
                "*",
                "t"
              ]
            ],
            "*",
            "t"
          ]
        ]
      ],
      [10, [
        6,
        "length",
        ["d"]
      ]]
    ]]
  },
  externals: {
    cross: () => uo,
    dot2: () => hs,
    saturate: () => Oe,
    dot: () => ie,
    length: () => be
  }
}) && e.f)({}));
const rd = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  O,
  O,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = O(t);
  s.x = me(t.x);
  const i = __tsover_sub(be(s), r), o = Or(s, __tsover_mul(n, ln(ie(s, n), 0, r)));
  return se(i, __tsover_mul(o, ht(__tsover_sub(__tsover_mul(n.y, s.x), __tsover_mul(n.x, s.y)))));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "sc"
      },
      {
        type: "i",
        name: "radius"
      }
    ],
    body: [0, [
      [
        13,
        "p_w",
        [
          6,
          "vec2f",
          ["point"]
        ]
      ],
      [
        2,
        [
          7,
          "p_w",
          "x"
        ],
        "=",
        [
          6,
          "abs",
          [[
            7,
            "point",
            "x"
          ]]
        ]
      ],
      [
        13,
        "l",
        [
          1,
          [
            6,
            "length",
            ["p_w"]
          ],
          "-",
          "radius"
        ]
      ],
      [
        13,
        "m",
        [
          6,
          "distance",
          ["p_w", [
            1,
            "sc",
            "*",
            [
              6,
              "clamp",
              [
                [
                  6,
                  "dot",
                  ["p_w", "sc"]
                ],
                [5, "0"],
                "radius"
              ]
            ]
          ]]
        ]
      ],
      [10, [
        6,
        "max",
        ["l", [
          1,
          "m",
          "*",
          [
            6,
            "sign",
            [[
              1,
              [
                1,
                [
                  7,
                  "sc",
                  "y"
                ],
                "*",
                [
                  7,
                  "p_w",
                  "x"
                ]
              ],
              "-",
              [
                1,
                [
                  7,
                  "sc",
                  "x"
                ],
                "*",
                [
                  7,
                  "p_w",
                  "y"
                ]
              ]
            ]]
          ]
        ]]
      ]]
    ]]
  },
  externals: {
    vec2f: () => O,
    abs: () => me,
    length: () => be,
    distance: () => Or,
    clamp: () => ln,
    dot: () => ie,
    max: () => se,
    sign: () => ht
  }
}) && e.f)({})), "sdPie");
q([
  O,
  O,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = O(me(t.x), t.y);
  return __tsover_mul(n.y, s.x) > __tsover_mul(n.x, s.y) ? be(__tsover_sub(s, __tsover_mul(n, r))) : me(__tsover_sub(be(s), r));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "position"
      },
      {
        type: "i",
        name: "sc"
      },
      {
        type: "i",
        name: "radius"
      }
    ],
    body: [0, [
      [
        13,
        "pos",
        [
          6,
          "vec2f",
          [[
            6,
            "abs",
            [[
              7,
              "position",
              "x"
            ]]
          ], [
            7,
            "position",
            "y"
          ]]
        ]
      ],
      [
        11,
        [
          1,
          [
            1,
            [
              7,
              "sc",
              "y"
            ],
            "*",
            [
              7,
              "pos",
              "x"
            ]
          ],
          ">",
          [
            1,
            [
              7,
              "sc",
              "x"
            ],
            "*",
            [
              7,
              "pos",
              "y"
            ]
          ]
        ],
        [0, [[10, [
          6,
          "length",
          [[
            1,
            "pos",
            "-",
            [
              1,
              "sc",
              "*",
              "radius"
            ]
          ]]
        ]]]]
      ],
      [10, [
        6,
        "abs",
        [[
          1,
          [
            6,
            "length",
            ["pos"]
          ],
          "-",
          "radius"
        ]]
      ]]
    ]]
  },
  externals: {
    vec2f: () => O,
    abs: () => me,
    length: () => be
  }
}) && e.f)({}));
q([O, A], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = N(-0.866025404, 0.5, 0.577350269);
  let s = me(t);
  return s = __tsover_sub(s, __tsover_mul(r.xy, __tsover_mul(2, fe(ie(r.xy, s), 0)))), s = __tsover_sub(s, O(ln(s.x, __tsover_mul(-r.z, n), __tsover_mul(r.z, n)), n)), __tsover_mul(be(s), ht(s.y));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "radius"
    }],
    body: [0, [
      [
        13,
        "k",
        [
          6,
          "vec3f",
          [
            [
              4,
              "-",
              [5, "0.866025404"]
            ],
            [5, "0.5"],
            [5, "0.577350269"]
          ]
        ]
      ],
      [
        12,
        "p",
        [
          6,
          "abs",
          ["point"]
        ]
      ],
      [
        2,
        "p",
        "-=",
        [
          1,
          [
            7,
            "k",
            "xy"
          ],
          "*",
          [
            1,
            [5, "2"],
            "*",
            [
              6,
              "min",
              [[
                6,
                "dot",
                [[
                  7,
                  "k",
                  "xy"
                ], "p"]
              ], [5, "0"]]
            ]
          ]
        ]
      ],
      [
        2,
        "p",
        "-=",
        [
          6,
          "vec2f",
          [[
            6,
            "clamp",
            [
              [
                7,
                "p",
                "x"
              ],
              [
                1,
                [
                  4,
                  "-",
                  [
                    7,
                    "k",
                    "z"
                  ]
                ],
                "*",
                "radius"
              ],
              [
                1,
                [
                  7,
                  "k",
                  "z"
                ],
                "*",
                "radius"
              ]
            ]
          ], "radius"]
        ]
      ],
      [10, [
        1,
        [
          6,
          "length",
          ["p"]
        ],
        "*",
        [
          6,
          "sign",
          [[
            7,
            "p",
            "y"
          ]]
        ]
      ]]
    ]]
  },
  externals: {
    vec3f: () => N,
    abs: () => me,
    min: () => fe,
    dot: () => ie,
    vec2f: () => O,
    clamp: () => ln,
    length: () => be,
    sign: () => ht
  }
}) && e.f)({}));
q([O, A], N)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = N(-0.866025404, 0.5, 0.577350269), s = ht(t);
  let i = me(t);
  const o = ie(r.xy, i);
  i = __tsover_sub(i, __tsover_mul(r.xy, __tsover_mul(2, fe(o, 0)))), i = __tsover_sub(i, O(ln(i.x, __tsover_mul(-r.z, n), __tsover_mul(r.z, n)), n));
  const a = __tsover_mul(be(i), ht(i.y)), u = o < 0 ? O(__tsover_sub(__tsover_mul(-r.y, i.x), __tsover_mul(r.x, i.y)), __tsover_add(__tsover_mul(-r.x, i.x), __tsover_mul(r.y, i.y))) : O(i);
  return N(a, __tsover_div(__tsover_mul(s, u), a));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "radius"
    }],
    body: [0, [
      [
        13,
        "k",
        [
          6,
          "vec3f",
          [
            [
              4,
              "-",
              [5, "0.866025404"]
            ],
            [5, "0.5"],
            [5, "0.577350269"]
          ]
        ]
      ],
      [
        13,
        "s",
        [
          6,
          "sign",
          ["point"]
        ]
      ],
      [
        12,
        "p",
        [
          6,
          "abs",
          ["point"]
        ]
      ],
      [
        13,
        "w",
        [
          6,
          "dot",
          [[
            7,
            "k",
            "xy"
          ], "p"]
        ]
      ],
      [
        2,
        "p",
        "-=",
        [
          1,
          [
            7,
            "k",
            "xy"
          ],
          "*",
          [
            1,
            [5, "2"],
            "*",
            [
              6,
              "min",
              ["w", [5, "0"]]
            ]
          ]
        ]
      ],
      [
        2,
        "p",
        "-=",
        [
          6,
          "vec2f",
          [[
            6,
            "clamp",
            [
              [
                7,
                "p",
                "x"
              ],
              [
                1,
                [
                  4,
                  "-",
                  [
                    7,
                    "k",
                    "z"
                  ]
                ],
                "*",
                "radius"
              ],
              [
                1,
                [
                  7,
                  "k",
                  "z"
                ],
                "*",
                "radius"
              ]
            ]
          ], "radius"]
        ]
      ],
      [
        13,
        "d",
        [
          1,
          [
            6,
            "length",
            ["p"]
          ],
          "*",
          [
            6,
            "sign",
            [[
              7,
              "p",
              "y"
            ]]
          ]
        ]
      ],
      [
        13,
        "g",
        [
          105,
          [
            1,
            "w",
            "<",
            [5, "0"]
          ],
          [
            6,
            "vec2f",
            [[
              1,
              [
                1,
                [
                  4,
                  "-",
                  [
                    7,
                    "k",
                    "y"
                  ]
                ],
                "*",
                [
                  7,
                  "p",
                  "x"
                ]
              ],
              "-",
              [
                1,
                [
                  7,
                  "k",
                  "x"
                ],
                "*",
                [
                  7,
                  "p",
                  "y"
                ]
              ]
            ], [
              1,
              [
                1,
                [
                  4,
                  "-",
                  [
                    7,
                    "k",
                    "x"
                  ]
                ],
                "*",
                [
                  7,
                  "p",
                  "x"
                ]
              ],
              "+",
              [
                1,
                [
                  7,
                  "k",
                  "y"
                ],
                "*",
                [
                  7,
                  "p",
                  "y"
                ]
              ]
            ]]
          ],
          [
            6,
            "vec2f",
            ["p"]
          ]
        ]
      ],
      [10, [
        6,
        "vec3f",
        ["d", [
          1,
          [
            1,
            "s",
            "*",
            "g"
          ],
          "/",
          "d"
        ]]
      ]]
    ]]
  },
  externals: {
    vec3f: () => N,
    sign: () => ht,
    abs: () => me,
    dot: () => ie,
    min: () => fe,
    vec2f: () => O,
    clamp: () => ln,
    length: () => be
  }
}) && e.f)({}));
let sd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  return __tsover_sub(__tsover_mul(n.x, r.x), __tsover_mul(n.y, r.y));
}), {
  v: 2,
  name: "ndot",
  ast: {
    params: [{
      type: "i",
      name: "a"
    }, {
      type: "i",
      name: "b"
    }],
    body: [0, [[10, [
      1,
      [
        1,
        [
          7,
          "a",
          "x"
        ],
        "*",
        [
          7,
          "b",
          "x"
        ]
      ],
      "-",
      [
        1,
        [
          7,
          "a",
          "y"
        ],
        "*",
        [
          7,
          "b",
          "y"
        ]
      ]
    ]]]]
  },
  externals: {}
}) && e.f)({});
q([N, A], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => be(t) - n), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "radius"
    }],
    body: [0, [[10, [
      1,
      [
        6,
        "length",
        ["point"]
      ],
      "-",
      "radius"
    ]]]]
  },
  externals: { length: () => be }
}) && e.f)({}));
q([N, N], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = __tsover_sub(me(t), n);
  return __tsover_add(be(se(r, N(0))), fe(se(se(r.x, r.y), r.z), 0));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "point"
    }, {
      type: "i",
      name: "size"
    }],
    body: [0, [[
      13,
      "d",
      [
        1,
        [
          6,
          "abs",
          ["point"]
        ],
        "-",
        "size"
      ]
    ], [10, [
      1,
      [
        6,
        "length",
        [[
          6,
          "max",
          ["d", [
            6,
            "vec3f",
            [[5, "0"]]
          ]]
        ]]
      ],
      "+",
      [
        6,
        "min",
        [[
          6,
          "max",
          [[
            6,
            "max",
            [[
              7,
              "d",
              "x"
            ], [
              7,
              "d",
              "y"
            ]]
          ], [
            7,
            "d",
            "z"
          ]]
        ], [5, "0"]]
      ]
    ]]]]
  },
  externals: {
    abs: () => me,
    length: () => be,
    max: () => se,
    vec3f: () => N,
    min: () => fe
  }
}) && e.f)({}));
q([
  N,
  N,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_add(__tsover_sub(me(t), n), N(r));
  return __tsover_sub(__tsover_add(be(se(s, N(0))), fe(se(se(s.x, s.y), s.z), 0)), r);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "size"
      },
      {
        type: "i",
        name: "cornerRadius"
      }
    ],
    body: [0, [[
      13,
      "d",
      [
        1,
        [
          1,
          [
            6,
            "abs",
            ["point"]
          ],
          "-",
          "size"
        ],
        "+",
        [
          6,
          "vec3f",
          ["cornerRadius"]
        ]
      ]
    ], [10, [
      1,
      [
        1,
        [
          6,
          "length",
          [[
            6,
            "max",
            ["d", [
              6,
              "vec3f",
              [[5, "0"]]
            ]]
          ]]
        ],
        "+",
        [
          6,
          "min",
          [[
            6,
            "max",
            [[
              6,
              "max",
              [[
                7,
                "d",
                "x"
              ], [
                7,
                "d",
                "y"
              ]]
            ], [
              7,
              "d",
              "z"
            ]]
          ], [5, "0"]]
        ]
      ],
      "-",
      "cornerRadius"
    ]]]]
  },
  externals: {
    abs: () => me,
    vec3f: () => N,
    length: () => be,
    max: () => se,
    min: () => fe
  }
}) && e.f)({}));
q([
  N,
  N,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_sub(me(t), n), i = __tsover_sub(me(__tsover_add(s, r)), N(r)), o = __tsover_add(be(se(N(s.x, i.y, i.z), N(0))), fe(se(s.x, se(i.y, i.z)), 0)), a = __tsover_add(be(se(N(i.x, s.y, i.z), N(0))), fe(se(i.x, se(s.y, i.z)), 0)), u = __tsover_add(be(se(N(i.x, i.y, s.z), N(0))), fe(se(i.x, se(i.y, s.z)), 0));
  return fe(fe(o, a), u);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "size"
      },
      {
        type: "i",
        name: "thickness"
      }
    ],
    body: [0, [
      [
        13,
        "p1",
        [
          1,
          [
            6,
            "abs",
            ["point"]
          ],
          "-",
          "size"
        ]
      ],
      [
        13,
        "q",
        [
          1,
          [
            6,
            "abs",
            [[
              1,
              "p1",
              "+",
              "thickness"
            ]]
          ],
          "-",
          [
            6,
            "vec3f",
            ["thickness"]
          ]
        ]
      ],
      [
        13,
        "d1",
        [
          1,
          [
            6,
            "length",
            [[
              6,
              "max",
              [[
                6,
                "vec3f",
                [
                  [
                    7,
                    "p1",
                    "x"
                  ],
                  [
                    7,
                    "q",
                    "y"
                  ],
                  [
                    7,
                    "q",
                    "z"
                  ]
                ]
              ], [
                6,
                "vec3f",
                [[5, "0"]]
              ]]
            ]]
          ],
          "+",
          [
            6,
            "min",
            [[
              6,
              "max",
              [[
                7,
                "p1",
                "x"
              ], [
                6,
                "max",
                [[
                  7,
                  "q",
                  "y"
                ], [
                  7,
                  "q",
                  "z"
                ]]
              ]]
            ], [5, "0"]]
          ]
        ]
      ],
      [
        13,
        "d2",
        [
          1,
          [
            6,
            "length",
            [[
              6,
              "max",
              [[
                6,
                "vec3f",
                [
                  [
                    7,
                    "q",
                    "x"
                  ],
                  [
                    7,
                    "p1",
                    "y"
                  ],
                  [
                    7,
                    "q",
                    "z"
                  ]
                ]
              ], [
                6,
                "vec3f",
                [[5, "0"]]
              ]]
            ]]
          ],
          "+",
          [
            6,
            "min",
            [[
              6,
              "max",
              [[
                7,
                "q",
                "x"
              ], [
                6,
                "max",
                [[
                  7,
                  "p1",
                  "y"
                ], [
                  7,
                  "q",
                  "z"
                ]]
              ]]
            ], [5, "0"]]
          ]
        ]
      ],
      [
        13,
        "d3",
        [
          1,
          [
            6,
            "length",
            [[
              6,
              "max",
              [[
                6,
                "vec3f",
                [
                  [
                    7,
                    "q",
                    "x"
                  ],
                  [
                    7,
                    "q",
                    "y"
                  ],
                  [
                    7,
                    "p1",
                    "z"
                  ]
                ]
              ], [
                6,
                "vec3f",
                [[5, "0"]]
              ]]
            ]]
          ],
          "+",
          [
            6,
            "min",
            [[
              6,
              "max",
              [[
                7,
                "q",
                "x"
              ], [
                6,
                "max",
                [[
                  7,
                  "q",
                  "y"
                ], [
                  7,
                  "p1",
                  "z"
                ]]
              ]]
            ], [5, "0"]]
          ]
        ]
      ],
      [10, [
        6,
        "min",
        [[
          6,
          "min",
          ["d1", "d2"]
        ], "d3"]
      ]]
    ]]
  },
  externals: {
    abs: () => me,
    vec3f: () => N,
    length: () => be,
    max: () => se,
    min: () => fe
  }
}) && e.f)({}));
q([
  N,
  N,
  N
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_sub(t, n), i = __tsover_sub(r, n), o = se(0, fe(1, __tsover_div(ie(s, i), ie(i, i))));
  return Or(s, __tsover_mul(i, o));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "A"
      },
      {
        type: "i",
        name: "B"
      }
    ],
    body: [0, [
      [
        13,
        "pa",
        [
          1,
          "point",
          "-",
          "A"
        ]
      ],
      [
        13,
        "ba",
        [
          1,
          "B",
          "-",
          "A"
        ]
      ],
      [
        13,
        "h",
        [
          6,
          "max",
          [[5, "0"], [
            6,
            "min",
            [[5, "1"], [
              1,
              [
                6,
                "dot",
                ["pa", "ba"]
              ],
              "/",
              [
                6,
                "dot",
                ["ba", "ba"]
              ]
            ]]
          ]]
        ]
      ],
      [10, [
        6,
        "distance",
        ["pa", [
          1,
          "ba",
          "*",
          "h"
        ]]
      ]]
    ]]
  },
  externals: {
    max: () => se,
    min: () => fe,
    dot: () => ie,
    distance: () => Or
  }
}) && e.f)({}));
const id = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  N,
  N,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => ie(t, n) + r), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "normal"
      },
      {
        type: "i",
        name: "height"
      }
    ],
    body: [0, [[10, [
      1,
      [
        6,
        "dot",
        ["point", "normal"]
      ],
      "+",
      "height"
    ]]]]
  },
  externals: { dot: () => ie }
}) && e.f)({})), "sdPlane");
q([
  N,
  N,
  N,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = __tsover_sub(t, n), o = __tsover_sub(r, n), a = Oe(__tsover_div(ie(i, o), ie(o, o)));
  return __tsover_sub(Or(i, __tsover_mul(o, a)), s);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "A"
      },
      {
        type: "i",
        name: "B"
      },
      {
        type: "i",
        name: "radius"
      }
    ],
    body: [0, [
      [
        13,
        "pa",
        [
          1,
          "point",
          "-",
          "A"
        ]
      ],
      [
        13,
        "ba",
        [
          1,
          "B",
          "-",
          "A"
        ]
      ],
      [
        13,
        "h",
        [
          6,
          "saturate",
          [[
            1,
            [
              6,
              "dot",
              ["pa", "ba"]
            ],
            "/",
            [
              6,
              "dot",
              ["ba", "ba"]
            ]
          ]]
        ]
      ],
      [10, [
        1,
        [
          6,
          "distance",
          ["pa", [
            1,
            "ba",
            "*",
            "h"
          ]]
        ],
        "-",
        "radius"
      ]]
    ]]
  },
  externals: {
    saturate: () => Oe,
    dot: () => ie,
    distance: () => Or
  }
}) && e.f)({}));
const Jn = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  return ie(t, t);
}), {
  v: 2,
  name: "dot2",
  ast: {
    params: [{
      type: "i",
      name: "a"
    }],
    body: [0, [[10, [
      6,
      "dot",
      ["a", "a"]
    ]]]]
  },
  externals: { dot: () => ie }
}) && e.f)({});
q([
  N,
  N,
  N,
  N
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = __tsover_sub(r, n), o = __tsover_sub(t, n), a = __tsover_sub(s, r), u = __tsover_sub(t, r), f = __tsover_sub(n, s), y = __tsover_sub(t, s), S = Ws(i, f), $ = __tsover_add(__tsover_add(ht(ie(Ws(i, S), o)), ht(ie(Ws(a, S), u))), ht(ie(Ws(f, S), y))) < 2;
  return dn(Us(__tsover_div(__tsover_mul(ie(S, o), ie(S, o)), Jn(S)), fe(fe(Jn(__tsover_sub(__tsover_mul(i, Oe(__tsover_div(ie(i, o), Jn(i)))), o)), Jn(__tsover_sub(__tsover_mul(a, Oe(__tsover_div(ie(a, u), Jn(a)))), u))), Jn(__tsover_sub(__tsover_mul(f, Oe(__tsover_div(ie(f, y), Jn(f)))), y))), $));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "p"
      },
      {
        type: "i",
        name: "a"
      },
      {
        type: "i",
        name: "b"
      },
      {
        type: "i",
        name: "c"
      }
    ],
    body: [0, [
      [
        13,
        "ba",
        [
          1,
          "b",
          "-",
          "a"
        ]
      ],
      [
        13,
        "pa",
        [
          1,
          "p",
          "-",
          "a"
        ]
      ],
      [
        13,
        "cb",
        [
          1,
          "c",
          "-",
          "b"
        ]
      ],
      [
        13,
        "pb",
        [
          1,
          "p",
          "-",
          "b"
        ]
      ],
      [
        13,
        "ac",
        [
          1,
          "a",
          "-",
          "c"
        ]
      ],
      [
        13,
        "pc",
        [
          1,
          "p",
          "-",
          "c"
        ]
      ],
      [
        13,
        "nor",
        [
          6,
          "cross",
          ["ba", "ac"]
        ]
      ],
      [
        13,
        "cond",
        [
          1,
          [
            1,
            [
              1,
              [
                6,
                "sign",
                [[
                  6,
                  "dot",
                  [[
                    6,
                    "cross",
                    ["ba", "nor"]
                  ], "pa"]
                ]]
              ],
              "+",
              [
                6,
                "sign",
                [[
                  6,
                  "dot",
                  [[
                    6,
                    "cross",
                    ["cb", "nor"]
                  ], "pb"]
                ]]
              ]
            ],
            "+",
            [
              6,
              "sign",
              [[
                6,
                "dot",
                [[
                  6,
                  "cross",
                  ["ac", "nor"]
                ], "pc"]
              ]]
            ]
          ],
          "<",
          [5, "2"]
        ]
      ],
      [10, [
        6,
        "sqrt",
        [[
          6,
          "select",
          [
            [
              1,
              [
                1,
                [
                  6,
                  "dot",
                  ["nor", "pa"]
                ],
                "*",
                [
                  6,
                  "dot",
                  ["nor", "pa"]
                ]
              ],
              "/",
              [
                6,
                "dot2",
                ["nor"]
              ]
            ],
            [
              6,
              "min",
              [[
                6,
                "min",
                [[
                  6,
                  "dot2",
                  [[
                    1,
                    [
                      1,
                      "ba",
                      "*",
                      [
                        6,
                        "saturate",
                        [[
                          1,
                          [
                            6,
                            "dot",
                            ["ba", "pa"]
                          ],
                          "/",
                          [
                            6,
                            "dot2",
                            ["ba"]
                          ]
                        ]]
                      ]
                    ],
                    "-",
                    "pa"
                  ]]
                ], [
                  6,
                  "dot2",
                  [[
                    1,
                    [
                      1,
                      "cb",
                      "*",
                      [
                        6,
                        "saturate",
                        [[
                          1,
                          [
                            6,
                            "dot",
                            ["cb", "pb"]
                          ],
                          "/",
                          [
                            6,
                            "dot2",
                            ["cb"]
                          ]
                        ]]
                      ]
                    ],
                    "-",
                    "pb"
                  ]]
                ]]
              ], [
                6,
                "dot2",
                [[
                  1,
                  [
                    1,
                    "ac",
                    "*",
                    [
                      6,
                      "saturate",
                      [[
                        1,
                        [
                          6,
                          "dot",
                          ["ac", "pc"]
                        ],
                        "/",
                        [
                          6,
                          "dot2",
                          ["ac"]
                        ]
                      ]]
                    ]
                  ],
                  "-",
                  "pc"
                ]]
              ]]
            ],
            "cond"
          ]
        ]]
      ]]
    ]]
  },
  externals: {
    cross: () => Ws,
    sign: () => ht,
    dot: () => ie,
    sqrt: () => dn,
    select: () => Us,
    dot2: () => Jn,
    min: () => fe,
    saturate: () => Oe
  }
}) && e.f)({}));
q([
  N,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = __tsover_sub(me(O(be(t.xz), t.y)), O(n, r));
  return __tsover_add(fe(se(s.x, s.y), 0), be(se(s, O())));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "p"
      },
      {
        type: "i",
        name: "r"
      },
      {
        type: "i",
        name: "h"
      }
    ],
    body: [0, [[
      13,
      "dd",
      [
        1,
        [
          6,
          "abs",
          [[
            6,
            "vec2f",
            [[
              6,
              "length",
              [[
                7,
                "p",
                "xz"
              ]]
            ], [
              7,
              "p",
              "y"
            ]]
          ]]
        ],
        "-",
        [
          6,
          "vec2f",
          ["r", "h"]
        ]
      ]
    ], [10, [
      1,
      [
        6,
        "min",
        [[
          6,
          "max",
          [[
            7,
            "dd",
            "x"
          ], [
            7,
            "dd",
            "y"
          ]]
        ], [5, "0"]]
      ],
      "+",
      [
        6,
        "length",
        [[
          6,
          "max",
          ["dd", [
            6,
            "vec2f",
            []
          ]]
        ]]
      ]
    ]]]]
  },
  externals: {
    abs: () => me,
    vec2f: () => O,
    length: () => be,
    min: () => fe,
    max: () => se
  }
}) && e.f)({}));
q([
  N,
  A,
  A,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s, i) => {
  "use gpu";
  const o = me(t), a = O(n, r), u = ln(__tsover_div(sd(a, __tsover_sub(a, __tsover_mul(o.xz, 2))), Jn(a)), -1, 1), f = O(__tsover_sub(__tsover_mul(be(__tsover_sub(o.xz, __tsover_mul(__tsover_mul(a, O(__tsover_sub(1, u), __tsover_add(1, u))), 0.5))), ht(__tsover_sub(__tsover_add(__tsover_mul(o.x, a.y), __tsover_mul(o.z, a.x)), __tsover_mul(a.x, a.y)))), i), __tsover_sub(o.y, s));
  return __tsover_add(fe(se(f.x, f.y), 0), be(se(f, O())));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "p"
      },
      {
        type: "i",
        name: "la"
      },
      {
        type: "i",
        name: "lb"
      },
      {
        type: "i",
        name: "h"
      },
      {
        type: "i",
        name: "ra"
      }
    ],
    body: [0, [
      [
        13,
        "ap",
        [
          6,
          "abs",
          ["p"]
        ]
      ],
      [
        13,
        "b",
        [
          6,
          "vec2f",
          ["la", "lb"]
        ]
      ],
      [
        13,
        "f",
        [
          6,
          "clamp",
          [
            [
              1,
              [
                6,
                "ndot",
                ["b", [
                  1,
                  "b",
                  "-",
                  [
                    1,
                    [
                      7,
                      "ap",
                      "xz"
                    ],
                    "*",
                    [5, "2"]
                  ]
                ]]
              ],
              "/",
              [
                6,
                "dot2",
                ["b"]
              ]
            ],
            [
              4,
              "-",
              [5, "1"]
            ],
            [5, "1"]
          ]
        ]
      ],
      [
        13,
        "q",
        [
          6,
          "vec2f",
          [[
            1,
            [
              1,
              [
                6,
                "length",
                [[
                  1,
                  [
                    7,
                    "ap",
                    "xz"
                  ],
                  "-",
                  [
                    1,
                    [
                      1,
                      "b",
                      "*",
                      [
                        6,
                        "vec2f",
                        [[
                          1,
                          [5, "1"],
                          "-",
                          "f"
                        ], [
                          1,
                          [5, "1"],
                          "+",
                          "f"
                        ]]
                      ]
                    ],
                    "*",
                    [5, "0.5"]
                  ]
                ]]
              ],
              "*",
              [
                6,
                "sign",
                [[
                  1,
                  [
                    1,
                    [
                      1,
                      [
                        7,
                        "ap",
                        "x"
                      ],
                      "*",
                      [
                        7,
                        "b",
                        "y"
                      ]
                    ],
                    "+",
                    [
                      1,
                      [
                        7,
                        "ap",
                        "z"
                      ],
                      "*",
                      [
                        7,
                        "b",
                        "x"
                      ]
                    ]
                  ],
                  "-",
                  [
                    1,
                    [
                      7,
                      "b",
                      "x"
                    ],
                    "*",
                    [
                      7,
                      "b",
                      "y"
                    ]
                  ]
                ]]
              ]
            ],
            "-",
            "ra"
          ], [
            1,
            [
              7,
              "ap",
              "y"
            ],
            "-",
            "h"
          ]]
        ]
      ],
      [10, [
        1,
        [
          6,
          "min",
          [[
            6,
            "max",
            [[
              7,
              "q",
              "x"
            ], [
              7,
              "q",
              "y"
            ]]
          ], [5, "0"]]
        ],
        "+",
        [
          6,
          "length",
          [[
            6,
            "max",
            ["q", [
              6,
              "vec2f",
              []
            ]]
          ]]
        ]
      ]]
    ]]
  },
  externals: {
    abs: () => me,
    vec2f: () => O,
    clamp: () => ln,
    ndot: () => sd,
    dot2: () => Jn,
    length: () => be,
    sign: () => ht,
    min: () => fe,
    max: () => se
  }
}) && e.f)({}));
q([
  N,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = O(__tsover_sub(be(t.xz), n), t.y);
  return __tsover_sub(be(s), r);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "majorRadius"
      },
      {
        type: "i",
        name: "minorRadius"
      }
    ],
    body: [0, [[
      13,
      "q",
      [
        6,
        "vec2f",
        [[
          1,
          [
            6,
            "length",
            [[
              7,
              "point",
              "xz"
            ]]
          ],
          "-",
          "majorRadius"
        ], [
          7,
          "point",
          "y"
        ]]
      ]
    ], [10, [
      1,
      [
        6,
        "length",
        ["q"]
      ],
      "-",
      "minorRadius"
    ]]]]
  },
  externals: {
    vec2f: () => O,
    length: () => be
  }
}) && e.f)({}));
q([
  N,
  O,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = N(me(t.x), t.yz), o = __tsover_mul(n.y, i.x) > __tsover_mul(n.x, i.y) ? be(N(__tsover_sub(i.xy, __tsover_mul(n, r)), i.z)) : be(O(__tsover_sub(be(i.xy), r), i.z));
  return __tsover_sub(o, s);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "sc"
      },
      {
        type: "i",
        name: "majorRadius"
      },
      {
        type: "i",
        name: "minorRadius"
      }
    ],
    body: [0, [
      [
        13,
        "p",
        [
          6,
          "vec3f",
          [[
            6,
            "abs",
            [[
              7,
              "point",
              "x"
            ]]
          ], [
            7,
            "point",
            "yz"
          ]]
        ]
      ],
      [
        13,
        "dist",
        [
          105,
          [
            1,
            [
              1,
              [
                7,
                "sc",
                "y"
              ],
              "*",
              [
                7,
                "p",
                "x"
              ]
            ],
            ">",
            [
              1,
              [
                7,
                "sc",
                "x"
              ],
              "*",
              [
                7,
                "p",
                "y"
              ]
            ]
          ],
          [
            6,
            "length",
            [[
              6,
              "vec3f",
              [[
                1,
                [
                  7,
                  "p",
                  "xy"
                ],
                "-",
                [
                  1,
                  "sc",
                  "*",
                  "majorRadius"
                ]
              ], [
                7,
                "p",
                "z"
              ]]
            ]]
          ],
          [
            6,
            "length",
            [[
              6,
              "vec2f",
              [[
                1,
                [
                  6,
                  "length",
                  [[
                    7,
                    "p",
                    "xy"
                  ]]
                ],
                "-",
                "majorRadius"
              ], [
                7,
                "p",
                "z"
              ]]
            ]]
          ]
        ]
      ],
      [10, [
        1,
        "dist",
        "-",
        "minorRadius"
      ]]
    ]]
  },
  externals: {
    vec3f: () => N,
    abs: () => me,
    length: () => be,
    vec2f: () => O
  }
}) && e.f)({}));
const od = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([A, A], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => fe(t, n)), {
  v: 2,
  name: void 0,
  ast: {
    params: [{
      type: "i",
      name: "d1"
    }, {
      type: "i",
      name: "d2"
    }],
    body: [0, [[10, [
      6,
      "std.min",
      ["d1", "d2"]
    ]]]]
  },
  externals: { "std.min": () => fe }
}) && e.f)({})), "opUnion");
q([
  A,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  const s = se(r - me(t - n), 0) / r;
  return fe(t, n) - s * s * r * (1 / 4);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "d1"
      },
      {
        type: "i",
        name: "d2"
      },
      {
        type: "i",
        name: "k"
      }
    ],
    body: [0, [[
      13,
      "h",
      [
        1,
        [
          6,
          "std.max",
          [[
            1,
            "k",
            "-",
            [
              6,
              "std.abs",
              [[
                1,
                "d1",
                "-",
                "d2"
              ]]
            ]
          ], [5, "0"]]
        ],
        "/",
        "k"
      ]
    ], [10, [
      1,
      [
        6,
        "std.min",
        ["d1", "d2"]
      ],
      "-",
      [
        1,
        [
          1,
          [
            1,
            "h",
            "*",
            "h"
          ],
          "*",
          "k"
        ],
        "*",
        [
          1,
          [5, "1"],
          "/",
          [5, "4"]
        ]
      ]
    ]]]]
  },
  externals: {
    "std.max": () => se,
    "std.abs": () => me,
    "std.min": () => fe
  }
}) && e.f)({}));
q([
  A,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  const s = se(r - me(t + n), 0) / r;
  return se(-n, t) + s * s * r * (1 / 4);
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "d1"
      },
      {
        type: "i",
        name: "d2"
      },
      {
        type: "i",
        name: "k"
      }
    ],
    body: [0, [[
      13,
      "h",
      [
        1,
        [
          6,
          "std.max",
          [[
            1,
            "k",
            "-",
            [
              6,
              "std.abs",
              [[
                1,
                "d1",
                "+",
                "d2"
              ]]
            ]
          ], [5, "0"]]
        ],
        "/",
        "k"
      ]
    ], [10, [
      1,
      [
        6,
        "std.max",
        [[
          4,
          "-",
          "d2"
        ], "d1"]
      ],
      "+",
      [
        1,
        [
          1,
          [
            1,
            "h",
            "*",
            "h"
          ],
          "*",
          "k"
        ],
        "*",
        [
          1,
          [5, "1"],
          "/",
          [5, "4"]
        ]
      ]
    ]]]]
  },
  externals: {
    "std.max": () => se,
    "std.abs": () => me
  }
}) && e.f)({}));
const Vo = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  N,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  const s = O(n, me(t.z) - r);
  return fe(se(s.x, s.y), 0) + be(se(s, O()));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "dd"
      },
      {
        type: "i",
        name: "halfHeight"
      }
    ],
    body: [0, [[
      13,
      "w",
      [
        6,
        "d.vec2f",
        ["dd", [
          1,
          [
            6,
            "std.abs",
            [[
              7,
              "point",
              "z"
            ]]
          ],
          "-",
          "halfHeight"
        ]]
      ]
    ], [10, [
      1,
      [
        6,
        "std.min",
        [[
          6,
          "std.max",
          [[
            7,
            "w",
            "x"
          ], [
            7,
            "w",
            "y"
          ]]
        ], [5, "0"]]
      ],
      "+",
      [
        6,
        "std.length",
        [[
          6,
          "std.max",
          ["w", [
            6,
            "d.vec2f",
            []
          ]]
        ]]
      ]
    ]]]]
  },
  externals: {
    "d.vec2f": () => O,
    "std.abs": () => me,
    "std.min": () => fe,
    "std.max": () => se,
    "std.length": () => be
  }
}) && e.f)({})), "opExtrudeZ");
q([
  N,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  const s = O(n, me(t.x) - r);
  return fe(se(s.x, s.y), 0) + be(se(s, O()));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "dd"
      },
      {
        type: "i",
        name: "halfHeight"
      }
    ],
    body: [0, [[
      13,
      "w",
      [
        6,
        "d.vec2f",
        ["dd", [
          1,
          [
            6,
            "std.abs",
            [[
              7,
              "point",
              "x"
            ]]
          ],
          "-",
          "halfHeight"
        ]]
      ]
    ], [10, [
      1,
      [
        6,
        "std.min",
        [[
          6,
          "std.max",
          [[
            7,
            "w",
            "x"
          ], [
            7,
            "w",
            "y"
          ]]
        ], [5, "0"]]
      ],
      "+",
      [
        6,
        "std.length",
        [[
          6,
          "std.max",
          ["w", [
            6,
            "d.vec2f",
            []
          ]]
        ]]
      ]
    ]]]]
  },
  externals: {
    "d.vec2f": () => O,
    "std.abs": () => me,
    "std.min": () => fe,
    "std.max": () => se,
    "std.length": () => be
  }
}) && e.f)({}));
const Wo = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([
  N,
  A,
  A
], A)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  const s = O(n, me(t.y) - r);
  return fe(se(s.x, s.y), 0) + be(se(s, O()));
}), {
  v: 2,
  name: void 0,
  ast: {
    params: [
      {
        type: "i",
        name: "point"
      },
      {
        type: "i",
        name: "dd"
      },
      {
        type: "i",
        name: "halfHeight"
      }
    ],
    body: [0, [[
      13,
      "w",
      [
        6,
        "d.vec2f",
        ["dd", [
          1,
          [
            6,
            "std.abs",
            [[
              7,
              "point",
              "y"
            ]]
          ],
          "-",
          "halfHeight"
        ]]
      ]
    ], [10, [
      1,
      [
        6,
        "std.min",
        [[
          6,
          "std.max",
          [[
            7,
            "w",
            "x"
          ], [
            7,
            "w",
            "y"
          ]]
        ], [5, "0"]]
      ],
      "+",
      [
        6,
        "std.length",
        [[
          6,
          "std.max",
          ["w", [
            6,
            "d.vec2f",
            []
          ]]
        ]]
      ]
    ]]]]
  },
  externals: {
    "d.vec2f": () => O,
    "std.abs": () => me,
    "std.min": () => fe,
    "std.max": () => se,
    "std.length": () => be
  }
}) && e.f)({})), "opExtrudeY"), ad = [256, 128];
class u2 {
  #t;
  #e;
  #n;
  #r;
  #s;
  #i;
  #a;
  #o;
  #c;
  pointsBuffer;
  controlPointsBuffer;
  normalsBuffer;
  bezierTexture;
  endCapUniform;
  n;
  totalLength;
  restLen;
  baseY;
  anchor;
  bbox;
  // Physics parameters
  iterations = 16;
  substeps = 6;
  damping = 0.01;
  bendingStrength = 0.1;
  archStrength = 2;
  endFlatCount = 1;
  endFlatStiffness = 0.05;
  bendingExponent = 1.2;
  archEdgeDeadzone = 0.01;
  constructor(t, n, r, s, i = 0) {
    this.#t = t, this.n = Math.max(2, s | 0), this.anchor = n, this.baseY = n.y, this.#i = r.x, this.#o = i;
    const o = r.x - n.x, a = r.y - n.y;
    this.totalLength = Math.hypot(o, a), this.restLen = this.totalLength / (this.n - 1), this.#e = Array.from({ length: this.n }), this.#a = Array.from({ length: this.n - 1 }), this.#n = Array.from({ length: this.n }), this.#r = Array.from({ length: this.n }), this.#s = new Float32Array(this.n);
    for (let U = 0; U < this.n; U++) {
      const Y = U / (this.n - 1), F = n[0] * (1 - Y) + r[0] * Y, re = n[1] * (1 - Y) + r[1] * Y + this.#o;
      if (this.#e[U] = O(F, re), this.#r[U] = O(F, re), this.#n[U] = O(0, 1), this.#s[U] = U === 0 || U === this.n - 1 ? 0 : 1, U < this.n - 1) {
        const X = (U + 0.5) / (this.n - 1), J = n[0] * (1 - X) + r[0] * X, ae = n[1] * (1 - X) + r[1] * X + this.#o;
        this.#a[U] = O(J, ae);
      }
    }
    this.pointsBuffer = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createBuffer(kn(O, this.n), this.#e).$usage("storage"), "pointsBuffer"), this.controlPointsBuffer = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createBuffer(kn(O, this.n - 1), this.#a).$usage("storage"), "controlPointsBuffer"), this.normalsBuffer = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createBuffer(kn(O, this.n), this.#n).$usage("storage"), "normalsBuffer"), this.bezierTexture = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createTexture({
      size: ad,
      format: "rgba16float"
    }).$usage("sampled", "storage", "render"), "bezierTexture"), this.endCapUniform = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createUniform(Fe, Fe(0, 0, 0, 0)), "endCapUniform");
    const u = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.bezierTexture.createView(
      Bi("rgba16float", "write-only")
    ), "bezierWriteView"), f = this.pointsBuffer.as("readonly"), y = this.controlPointsBuffer.as("readonly"), S = 0.01, $ = n.x - this.totalLength * S, C = r.x + this.totalLength * S * 10, z = -0.3, k = 0.65;
    this.bbox = [k, C, z, $], this.#c = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((U) => U))(this.#t.createGuardedComputePipeline(/* @__PURE__ */ ((U) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(U.f = ((Y, F) => {
      "use gpu";
      const re = Yo(u.$), X = O(Y, F).add(0.5).div(O(re)), J = O(
        __tsover_add($, __tsover_mul(X.x, __tsover_sub(C, $))),
        __tsover_sub(k, __tsover_mul(X.y, __tsover_sub(k, z)))
      );
      let ae = A(1e10), pe = Ce(0), ve = A(0);
      const ce = A(0.03), he = O(ce, 0), et = O(0, ce);
      let Ye = A(1e10), at = A(1e10), st = A(1e10), Pe = A(1e10);
      for (let ct = 0; ct < __tsover_sub(f.$.length, 1); ct++) {
        const ee = f.$[ct], tt = f.$[__tsover_add(ct, 1)], it = y.$[ct], Gt = ps(J, ee, it, tt);
        if (Gt < ae) {
          ae = Gt, pe = ct;
          const Pt = tt.sub(ee), Mt = J.sub(ee), xt = be(Pt);
          xt > 0 ? ve = ln(__tsover_div(ie(Mt, Pt), __tsover_mul(xt, xt)), 0, 1) : ve = 0;
        }
        Ye = fe(Ye, ps(J.add(he), ee, it, tt)), at = fe(at, ps(J.sub(he), ee, it, tt)), st = fe(st, ps(J.add(et), ee, it, tt)), Pe = fe(Pe, ps(J.sub(et), ee, it, tt));
      }
      const Ae = __tsover_div(__tsover_add(A(pe), ve), A(__tsover_sub(f.$.length, 1))), Se = __tsover_div(__tsover_sub(Ye, at), __tsover_mul(2, ce)), pt = __tsover_div(__tsover_sub(st, Pe), __tsover_mul(2, ce));
      Fo(
        u.$,
        yt(Y, F),
        Fe(ae, Ae, Se, pt)
      );
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "x" }, { type: "i", name: "y" }], body: [0, [[13, "size", [6, "std.textureDimensions", [[7, "bezierWriteView", "$"]]]], [13, "pixelUV", [6, [7, [6, [7, [6, "d.vec2f", ["x", "y"]], "add"], [[5, "0.5"]]], "div"], [[6, "d.vec2f", ["size"]]]]], [13, "sliderPos", [6, "d.vec2f", [[1, "left", "+", [1, [7, "pixelUV", "x"], "*", [1, "right", "-", "left"]]], [1, "top", "-", [1, [7, "pixelUV", "y"], "*", [1, "top", "-", "bottom"]]]]]], [12, "minDist", [6, "d.f32", [[5, "10000000000"]]]], [12, "closestSegment", [6, "d.i32", [[5, "0"]]]], [12, "closestT", [6, "d.f32", [[5, "0"]]]], [13, "epsilon", [6, "d.f32", [[5, "0.03"]]]], [13, "xOffset", [6, "d.vec2f", ["epsilon", [5, "0"]]]], [13, "yOffset2", [6, "d.vec2f", [[5, "0"], "epsilon"]]], [12, "xPlusDist", [6, "d.f32", [[5, "10000000000"]]]], [12, "xMinusDist", [6, "d.f32", [[5, "10000000000"]]]], [12, "yPlusDist", [6, "d.f32", [[5, "10000000000"]]]], [12, "yMinusDist", [6, "d.f32", [[5, "10000000000"]]]], [14, [12, "i", [5, "0"]], [1, "i", "<", [1, [7, [7, "pointsView", "$"], "length"], "-", [5, "1"]]], [102, "++", "i"], [0, [[13, "A", [8, [7, "pointsView", "$"], "i"]], [13, "B", [8, [7, "pointsView", "$"], [1, "i", "+", [5, "1"]]]], [13, "C", [8, [7, "controlPointsView", "$"], "i"]], [13, "dist", [6, "sdBezier", ["sliderPos", "A", "C", "B"]]], [11, [1, "dist", "<", "minDist"], [0, [[2, "minDist", "=", "dist"], [2, "closestSegment", "=", "i"], [13, "AB", [6, [7, "B", "sub"], ["A"]]], [13, "AP", [6, [7, "sliderPos", "sub"], ["A"]]], [13, "ABLength", [6, "std.length", ["AB"]]], [11, [1, "ABLength", ">", [5, "0"]], [0, [[2, "closestT", "=", [6, "std.clamp", [[1, [6, "std.dot", ["AP", "AB"]], "/", [1, "ABLength", "*", "ABLength"]], [5, "0"], [5, "1"]]]]]], [0, [[2, "closestT", "=", [5, "0"]]]]]]]], [2, "xPlusDist", "=", [6, "std.min", ["xPlusDist", [6, "sdBezier", [[6, [7, "sliderPos", "add"], ["xOffset"]], "A", "C", "B"]]]]], [2, "xMinusDist", "=", [6, "std.min", ["xMinusDist", [6, "sdBezier", [[6, [7, "sliderPos", "sub"], ["xOffset"]], "A", "C", "B"]]]]], [2, "yPlusDist", "=", [6, "std.min", ["yPlusDist", [6, "sdBezier", [[6, [7, "sliderPos", "add"], ["yOffset2"]], "A", "C", "B"]]]]], [2, "yMinusDist", "=", [6, "std.min", ["yMinusDist", [6, "sdBezier", [[6, [7, "sliderPos", "sub"], ["yOffset2"]], "A", "C", "B"]]]]]]]], [13, "overallProgress", [1, [1, [6, "d.f32", ["closestSegment"]], "+", "closestT"], "/", [6, "d.f32", [[1, [7, [7, "pointsView", "$"], "length"], "-", [5, "1"]]]]]], [13, "normalX", [1, [1, "xPlusDist", "-", "xMinusDist"], "/", [1, [5, "2"], "*", "epsilon"]]], [13, "normalY", [1, [1, "yPlusDist", "-", "yMinusDist"], "/", [1, [5, "2"], "*", "epsilon"]]], [6, "std.textureStore", [[7, "bezierWriteView", "$"], [6, "d.vec2u", ["x", "y"]], [6, "d.vec4f", ["minDist", "overallProgress", "normalX", "normalY"]]]]]] },
      externals: { "std.textureDimensions": () => Yo, bezierWriteView: () => u, "d.vec2f": () => O, left: () => $, right: () => C, top: () => k, bottom: () => z, "d.f32": () => A, "d.i32": () => Ce, pointsView: () => f, controlPointsView: () => y, sdBezier: () => ps, "std.length": () => be, "std.clamp": () => ln, "std.dot": () => ie, "std.min": () => fe, "std.textureStore": () => Fo, "d.vec2u": () => yt, "d.vec4f": () => Fe }
    }) && U.f)({})), "computeBezierPipeline");
  }
  setDragX(t) {
    const n = this.anchor[0] - this.totalLength, r = this.anchor[0] + this.totalLength;
    this.#i = ln(t, n, r);
  }
  /** Pose range from the example, so the jelly stays a pill instead of curling. */
  setPercent(t) {
    const s = (0.45 + Math.max(0, Math.min(100, t)) / 100 * (0.9 - 0.45) - 0.4) / 0.5 * 1.7 - 0.5;
    this.setDragX(s);
  }
  update(t) {
    if (t <= 0) return;
    const n = t / this.substeps, r = ln(this.damping, 0, 0.999), s = Math.max(
      0,
      1 - Math.abs(this.#i - this.anchor[0]) / this.totalLength
    );
    for (let i = 0; i < this.substeps; i++)
      this.#u(n, r, s), this.#l();
    this.#p(), this.#h(), this.#m(), this.#c.dispatchThreads(...ad);
  }
  #u(t, n, r) {
    for (let s = 0; s < this.n; s++) {
      const i = this.#e[s].x, o = this.#e[s].y;
      if (s === 0) {
        this.#e[s] = O(this.anchor[0], this.anchor[1] + this.#o), this.#r[s] = O(this.anchor[0], this.anchor[1] + this.#o);
        continue;
      }
      if (s === this.n - 1) {
        this.#e[s] = O(this.#i, 0.08 + this.#o), this.#r[s] = O(this.#i, 0.08 + this.#o);
        continue;
      }
      const a = (i - this.#r[s].x) * (1 - n), u = (o - this.#r[s].y) * (1 - n);
      let f = 0;
      if (r > 0) {
        const y = s / (this.n - 1), S = this.archEdgeDeadzone, $ = Yn(S, 1 - S, y) * Yn(S, 1 - S, 1 - y), C = Math.sin(Math.PI * y) * $;
        f = this.archStrength * C * r;
      }
      this.#r[s] = O(i, o), this.#e[s] = O(i + a, o + u + f * t * t), this.#e[s].y < this.baseY + this.#o && (this.#e[s] = O(this.#e[s].x, this.baseY + this.#o));
    }
  }
  #l() {
    for (let t = 0; t < this.iterations; t++) {
      for (let n = 0; n < this.n - 1; n++)
        this.#d(n, n + 1, this.restLen, 0.1);
      for (let n = 1; n < this.n - 1; n++) {
        const r = n / (this.n - 1), i = (Math.abs(r - 0.5) * 2) ** this.bendingExponent, o = this.bendingStrength * (0.05 + 0.95 * i);
        this.#d(n - 1, n + 1, 2 * this.restLen, o);
      }
      if (this.endFlatCount > 0) {
        const n = Math.min(this.endFlatCount, this.n - 2);
        for (let r = 1; r <= n; r++)
          this.#f(r, this.baseY + this.#o, this.endFlatStiffness);
        for (let r = this.n - 1 - n; r < this.n - 1; r++)
          this.#f(r, this.baseY + this.#o, this.endFlatStiffness);
      }
      this.#e[0] = O(this.anchor[0], this.anchor[1] + this.#o), this.#e[this.n - 1] = O(this.#i, 0.08 + this.#o);
    }
  }
  #d(t, n, r, s) {
    const i = this.#e[n].x - this.#e[t].x, o = this.#e[n].y - this.#e[t].y, a = Math.hypot(i, o);
    if (a < 1e-8) return;
    const u = this.#s[t], f = this.#s[n], y = u + f;
    if (y <= 0) return;
    const S = (a - r) / a, $ = u / y * s, C = f / y * s;
    this.#e[t] = O(this.#e[t].x + i * S * $, this.#e[t].y + o * S * $), this.#e[n] = O(this.#e[n].x - i * S * C, this.#e[n].y - o * S * C);
  }
  #f(t, n, r) {
    t <= 0 || t >= this.n - 1 || this.#s[t] <= 0 || (this.#e[t] = O(
      this.#e[t].x,
      this.#e[t].y + (n - this.#e[t].y) * Oe(r)
    ));
  }
  #p() {
    const t = this.n, n = 1e-6;
    for (let r = 0; r < t; r++) {
      let s, i;
      r === 0 && t > 1 ? (s = this.#e[1].x - this.#e[0].x, i = this.#e[1].y - this.#e[0].y) : r === t - 1 && t > 1 ? (s = this.#e[t - 1].x - this.#e[t - 2].x, i = this.#e[t - 1].y - this.#e[t - 2].y) : (s = this.#e[r + 1].x - this.#e[r - 1].x, i = this.#e[r + 1].y - this.#e[r - 1].y);
      let o = Math.hypot(s, i);
      if (o < n && (r > 0 && (s = this.#e[r].x - this.#e[r - 1].x, i = this.#e[r].y - this.#e[r - 1].y, o = Math.hypot(s, i)), o < n && r < t - 1 && (s = this.#e[r + 1].x - this.#e[r].x, i = this.#e[r + 1].y - this.#e[r].y, o = Math.hypot(s, i)), o < n)) {
        this.#n[r] = r > 0 ? this.#n[r - 1] : O(0, 1);
        continue;
      }
      s /= o, i /= o, this.#n[r] = O(-i, s);
    }
  }
  #h() {
    for (let t = 0; t < this.n - 1; t++) {
      const n = this.#e[t], r = this.#e[t + 1], s = this.#n[t], i = this.#n[t + 1];
      if (t === 0 || t === this.n - 2) {
        this.#a[t] = O((n.x + r.x) * 0.5, (n.y + r.y) * 0.5);
        continue;
      }
      if (ie(s, i) > 0.99) {
        this.#a[t] = O((n.x + r.x) * 0.5, (n.y + r.y) * 0.5);
        continue;
      }
      const o = O(s.y, -s.x), a = O(i.y, -i.x), u = r.x - n.x, f = r.y - n.y, y = o.x * a.y - o.y * a.x;
      if (Math.abs(y) <= 1e-6) {
        this.#a[t] = O((n.x + r.x) * 0.5, (n.y + r.y) * 0.5);
        continue;
      }
      const S = (u * a.y - f * a.x) / y, $ = n.x + S * o.x, C = n.y + S * o.y;
      this.#a[t] = O($, C);
    }
  }
  #m() {
    this.pointsBuffer.write(this.#e), this.controlPointsBuffer.write(this.#a), this.normalsBuffer.write(this.#n);
    const t = this.#e.length, n = this.#e[t - 2], r = this.#e[t - 1];
    this.endCapUniform.write(Fe(n.x, n.y, r.x, r.y));
  }
}
const lo = 256 * 2, fo = 256, l2 = 101;
class d2 {
  digitTextureAtlas;
  constructor(t) {
    this.digitTextureAtlas = t.createTexture({
      size: [lo, fo, l2],
      format: "rgba8unorm"
    }).$usage("sampled", "render");
  }
  async fillAtlas() {
    await Promise.all([
      document.fonts.load('180px "Reddit Mono"'),
      document.fonts.load('140px "JetBrains Mono"')
    ]);
    const t = document.createElement("canvas");
    t.width = lo, t.height = fo;
    const n = t.getContext("2d", { willReadFrequently: !0 });
    if (!n)
      throw new Error("Failed to get 2D context");
    n.textAlign = "center", n.textBaseline = "middle", n.fillStyle = "white", n.font = "700 190px ui-sans-serif, system-ui, sans-serif";
    const r = [];
    for (let s = 0; s <= 100; s++) {
      n.clearRect(0, 0, lo, fo), n.fillText(`${s}%`, lo / 2, fo / 2);
      const i = await createImageBitmap(t);
      r.push(i);
    }
    this.digitTextureAtlas.write(r);
  }
}
function f2(e, t) {
  return class extends e {
    constructor(...n) {
      super(...n), t(this);
    }
  };
}
const p2 = f2(Array, (e) => e.fill(0));
let Ie = 1e-6;
function h2(e) {
  function t(E = 0, M = 0) {
    const I = new e(2);
    return E !== void 0 && (I[0] = E, M !== void 0 && (I[1] = M)), I;
  }
  const n = t;
  function r(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E, c[1] = M, c;
  }
  function s(E, M) {
    const I = M ?? new e(2);
    return I[0] = Math.ceil(E[0]), I[1] = Math.ceil(E[1]), I;
  }
  function i(E, M) {
    const I = M ?? new e(2);
    return I[0] = Math.floor(E[0]), I[1] = Math.floor(E[1]), I;
  }
  function o(E, M) {
    const I = M ?? new e(2);
    return I[0] = Math.round(E[0]), I[1] = Math.round(E[1]), I;
  }
  function a(E, M = 0, I = 1, c) {
    const w = c ?? new e(2);
    return w[0] = Math.min(I, Math.max(M, E[0])), w[1] = Math.min(I, Math.max(M, E[1])), w;
  }
  function u(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] + M[0], c[1] = E[1] + M[1], c;
  }
  function f(E, M, I, c) {
    const w = c ?? new e(2);
    return w[0] = E[0] + M[0] * I, w[1] = E[1] + M[1] * I, w;
  }
  function y(E, M) {
    const I = E[0], c = E[1], w = M[0], p = M[1], m = Math.sqrt(I * I + c * c), d = Math.sqrt(w * w + p * p), g = m * d, T = g && ce(E, M) / g;
    return Math.acos(T);
  }
  function S(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] - M[0], c[1] = E[1] - M[1], c;
  }
  const $ = S;
  function C(E, M) {
    return Math.abs(E[0] - M[0]) < Ie && Math.abs(E[1] - M[1]) < Ie;
  }
  function z(E, M) {
    return E[0] === M[0] && E[1] === M[1];
  }
  function k(E, M, I, c) {
    const w = c ?? new e(2);
    return w[0] = E[0] + I * (M[0] - E[0]), w[1] = E[1] + I * (M[1] - E[1]), w;
  }
  function U(E, M, I, c) {
    const w = c ?? new e(2);
    return w[0] = E[0] + I[0] * (M[0] - E[0]), w[1] = E[1] + I[1] * (M[1] - E[1]), w;
  }
  function Y(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = Math.max(E[0], M[0]), c[1] = Math.max(E[1], M[1]), c;
  }
  function F(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = Math.min(E[0], M[0]), c[1] = Math.min(E[1], M[1]), c;
  }
  function re(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] * M, c[1] = E[1] * M, c;
  }
  const X = re;
  function J(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] / M, c[1] = E[1] / M, c;
  }
  function ae(E, M) {
    const I = M ?? new e(2);
    return I[0] = 1 / E[0], I[1] = 1 / E[1], I;
  }
  const pe = ae;
  function ve(E, M, I) {
    const c = I ?? new e(3), w = E[0] * M[1] - E[1] * M[0];
    return c[0] = 0, c[1] = 0, c[2] = w, c;
  }
  function ce(E, M) {
    return E[0] * M[0] + E[1] * M[1];
  }
  function he(E) {
    const M = E[0], I = E[1];
    return Math.sqrt(M * M + I * I);
  }
  const et = he;
  function Ye(E) {
    const M = E[0], I = E[1];
    return M * M + I * I;
  }
  const at = Ye;
  function st(E, M) {
    const I = E[0] - M[0], c = E[1] - M[1];
    return Math.sqrt(I * I + c * c);
  }
  const Pe = st;
  function Ae(E, M) {
    const I = E[0] - M[0], c = E[1] - M[1];
    return I * I + c * c;
  }
  const Se = Ae;
  function pt(E, M) {
    const I = M ?? new e(2), c = E[0], w = E[1], p = c * c + w * w, m = p > 0 ? 1 / Math.sqrt(p) : 1;
    return I[0] = c * m, I[1] = w * m, I;
  }
  function ct(E, M) {
    const I = M ?? new e(2);
    return I[0] = -E[0], I[1] = -E[1], I;
  }
  function ee(E, M) {
    const I = M ?? new e(2);
    return I[0] = E[0], I[1] = E[1], I;
  }
  const tt = ee;
  function it(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] * M[0], c[1] = E[1] * M[1], c;
  }
  const Gt = it;
  function Pt(E, M, I) {
    const c = I ?? new e(2);
    return c[0] = E[0] / M[0], c[1] = E[1] / M[1], c;
  }
  const Mt = Pt;
  function xt(E = 1, M) {
    const I = M ?? new e(2), c = Math.random() * 2 * Math.PI;
    return I[0] = Math.cos(c) * E, I[1] = Math.sin(c) * E, I;
  }
  function D(E) {
    const M = E ?? new e(2);
    return M[0] = 0, M[1] = 0, M;
  }
  function j(E, M, I) {
    const c = I ?? new e(2), w = E[0], p = E[1];
    return c[0] = w * M[0] + p * M[4] + M[12], c[1] = w * M[1] + p * M[5] + M[13], c;
  }
  function v(E, M, I) {
    const c = I ?? new e(2), w = E[0], p = E[1];
    return c[0] = M[0] * w + M[4] * p + M[8], c[1] = M[1] * w + M[5] * p + M[9], c;
  }
  function l(E, M, I, c) {
    const w = c ?? new e(2), p = E[0] - M[0], m = E[1] - M[1], d = Math.sin(I), g = Math.cos(I);
    return w[0] = p * g - m * d + M[0], w[1] = p * d + m * g + M[1], w;
  }
  function _(E, M, I) {
    const c = I ?? new e(2);
    return pt(E, c), re(c, M, c);
  }
  function h(E, M, I) {
    const c = I ?? new e(2);
    return he(E) > M ? _(E, M, c) : ee(E, c);
  }
  function b(E, M, I) {
    const c = I ?? new e(2);
    return k(E, M, 0.5, c);
  }
  return {
    create: t,
    fromValues: n,
    set: r,
    ceil: s,
    floor: i,
    round: o,
    clamp: a,
    add: u,
    addScaled: f,
    angle: y,
    subtract: S,
    sub: $,
    equalsApproximately: C,
    equals: z,
    lerp: k,
    lerpV: U,
    max: Y,
    min: F,
    mulScalar: re,
    scale: X,
    divScalar: J,
    inverse: ae,
    invert: pe,
    cross: ve,
    dot: ce,
    length: he,
    len: et,
    lengthSq: Ye,
    lenSq: at,
    distance: st,
    dist: Pe,
    distanceSq: Ae,
    distSq: Se,
    normalize: pt,
    negate: ct,
    copy: ee,
    clone: tt,
    multiply: it,
    mul: Gt,
    divide: Pt,
    div: Mt,
    random: xt,
    zero: D,
    transformMat4: j,
    transformMat3: v,
    rotate: l,
    setLength: _,
    truncate: h,
    midpoint: b
  };
}
const cd = /* @__PURE__ */ new Map();
function mh(e) {
  let t = cd.get(e);
  return t || (t = h2(e), cd.set(e, t)), t;
}
function m2(e) {
  function t(d, g, T) {
    const x = new e(3);
    return d !== void 0 && (x[0] = d, g !== void 0 && (x[1] = g, T !== void 0 && (x[2] = T))), x;
  }
  const n = t;
  function r(d, g, T, x) {
    const G = x ?? new e(3);
    return G[0] = d, G[1] = g, G[2] = T, G;
  }
  function s(d, g) {
    const T = g ?? new e(3);
    return T[0] = Math.ceil(d[0]), T[1] = Math.ceil(d[1]), T[2] = Math.ceil(d[2]), T;
  }
  function i(d, g) {
    const T = g ?? new e(3);
    return T[0] = Math.floor(d[0]), T[1] = Math.floor(d[1]), T[2] = Math.floor(d[2]), T;
  }
  function o(d, g) {
    const T = g ?? new e(3);
    return T[0] = Math.round(d[0]), T[1] = Math.round(d[1]), T[2] = Math.round(d[2]), T;
  }
  function a(d, g = 0, T = 1, x) {
    const G = x ?? new e(3);
    return G[0] = Math.min(T, Math.max(g, d[0])), G[1] = Math.min(T, Math.max(g, d[1])), G[2] = Math.min(T, Math.max(g, d[2])), G;
  }
  function u(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] + g[0], x[1] = d[1] + g[1], x[2] = d[2] + g[2], x;
  }
  function f(d, g, T, x) {
    const G = x ?? new e(3);
    return G[0] = d[0] + g[0] * T, G[1] = d[1] + g[1] * T, G[2] = d[2] + g[2] * T, G;
  }
  function y(d, g) {
    const T = d[0], x = d[1], G = d[2], L = g[0], V = g[1], Q = g[2], K = Math.sqrt(T * T + x * x + G * G), Z = Math.sqrt(L * L + V * V + Q * Q), ue = K * Z, Ee = ue && ce(d, g) / ue;
    return Math.acos(Ee);
  }
  function S(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] - g[0], x[1] = d[1] - g[1], x[2] = d[2] - g[2], x;
  }
  const $ = S;
  function C(d, g) {
    return Math.abs(d[0] - g[0]) < Ie && Math.abs(d[1] - g[1]) < Ie && Math.abs(d[2] - g[2]) < Ie;
  }
  function z(d, g) {
    return d[0] === g[0] && d[1] === g[1] && d[2] === g[2];
  }
  function k(d, g, T, x) {
    const G = x ?? new e(3);
    return G[0] = d[0] + T * (g[0] - d[0]), G[1] = d[1] + T * (g[1] - d[1]), G[2] = d[2] + T * (g[2] - d[2]), G;
  }
  function U(d, g, T, x) {
    const G = x ?? new e(3);
    return G[0] = d[0] + T[0] * (g[0] - d[0]), G[1] = d[1] + T[1] * (g[1] - d[1]), G[2] = d[2] + T[2] * (g[2] - d[2]), G;
  }
  function Y(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = Math.max(d[0], g[0]), x[1] = Math.max(d[1], g[1]), x[2] = Math.max(d[2], g[2]), x;
  }
  function F(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = Math.min(d[0], g[0]), x[1] = Math.min(d[1], g[1]), x[2] = Math.min(d[2], g[2]), x;
  }
  function re(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] * g, x[1] = d[1] * g, x[2] = d[2] * g, x;
  }
  const X = re;
  function J(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] / g, x[1] = d[1] / g, x[2] = d[2] / g, x;
  }
  function ae(d, g) {
    const T = g ?? new e(3);
    return T[0] = 1 / d[0], T[1] = 1 / d[1], T[2] = 1 / d[2], T;
  }
  const pe = ae;
  function ve(d, g, T) {
    const x = T ?? new e(3), G = d[2] * g[0] - d[0] * g[2], L = d[0] * g[1] - d[1] * g[0];
    return x[0] = d[1] * g[2] - d[2] * g[1], x[1] = G, x[2] = L, x;
  }
  function ce(d, g) {
    return d[0] * g[0] + d[1] * g[1] + d[2] * g[2];
  }
  function he(d) {
    const g = d[0], T = d[1], x = d[2];
    return Math.sqrt(g * g + T * T + x * x);
  }
  const et = he;
  function Ye(d) {
    const g = d[0], T = d[1], x = d[2];
    return g * g + T * T + x * x;
  }
  const at = Ye;
  function st(d, g) {
    const T = d[0] - g[0], x = d[1] - g[1], G = d[2] - g[2];
    return Math.sqrt(T * T + x * x + G * G);
  }
  const Pe = st;
  function Ae(d, g) {
    const T = d[0] - g[0], x = d[1] - g[1], G = d[2] - g[2];
    return T * T + x * x + G * G;
  }
  const Se = Ae;
  function pt(d, g) {
    const T = g ?? new e(3), x = d[0], G = d[1], L = d[2], V = x * x + G * G + L * L, Q = V > 0 ? 1 / Math.sqrt(V) : 1;
    return T[0] = x * Q, T[1] = G * Q, T[2] = L * Q, T;
  }
  function ct(d, g) {
    const T = g ?? new e(3);
    return T[0] = -d[0], T[1] = -d[1], T[2] = -d[2], T;
  }
  function ee(d, g) {
    const T = g ?? new e(3);
    return T[0] = d[0], T[1] = d[1], T[2] = d[2], T;
  }
  const tt = ee;
  function it(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] * g[0], x[1] = d[1] * g[1], x[2] = d[2] * g[2], x;
  }
  const Gt = it;
  function Pt(d, g, T) {
    const x = T ?? new e(3);
    return x[0] = d[0] / g[0], x[1] = d[1] / g[1], x[2] = d[2] / g[2], x;
  }
  const Mt = Pt;
  function xt(d = 1, g) {
    const T = g ?? new e(3), x = Math.random() * 2 * Math.PI, G = Math.random() * 2 - 1, L = Math.sqrt(1 - G * G) * d;
    return T[0] = Math.cos(x) * L, T[1] = Math.sin(x) * L, T[2] = G * d, T;
  }
  function D(d) {
    const g = d ?? new e(3);
    return g[0] = 0, g[1] = 0, g[2] = 0, g;
  }
  function j(d, g, T) {
    const x = T ?? new e(3), G = d[0], L = d[1], V = d[2], Q = g[3] * G + g[7] * L + g[11] * V + g[15] || 1;
    return x[0] = (g[0] * G + g[4] * L + g[8] * V + g[12]) / Q, x[1] = (g[1] * G + g[5] * L + g[9] * V + g[13]) / Q, x[2] = (g[2] * G + g[6] * L + g[10] * V + g[14]) / Q, x;
  }
  function v(d, g, T) {
    const x = T ?? new e(3), G = d[0], L = d[1], V = d[2];
    return x[0] = G * g[0] + L * g[4] + V * g[8], x[1] = G * g[1] + L * g[5] + V * g[9], x[2] = G * g[2] + L * g[6] + V * g[10], x;
  }
  function l(d, g, T) {
    const x = T ?? new e(3), G = d[0], L = d[1], V = d[2];
    return x[0] = G * g[0] + L * g[4] + V * g[8], x[1] = G * g[1] + L * g[5] + V * g[9], x[2] = G * g[2] + L * g[6] + V * g[10], x;
  }
  function _(d, g, T) {
    const x = T ?? new e(3), G = g[0], L = g[1], V = g[2], Q = g[3] * 2, K = d[0], Z = d[1], ue = d[2], Ee = L * ue - V * Z, le = V * K - G * ue, ye = G * Z - L * K;
    return x[0] = K + Ee * Q + (L * ye - V * le) * 2, x[1] = Z + le * Q + (V * Ee - G * ye) * 2, x[2] = ue + ye * Q + (G * le - L * Ee) * 2, x;
  }
  function h(d, g) {
    const T = g ?? new e(3);
    return T[0] = d[12], T[1] = d[13], T[2] = d[14], T;
  }
  function b(d, g, T) {
    const x = T ?? new e(3), G = g * 4;
    return x[0] = d[G + 0], x[1] = d[G + 1], x[2] = d[G + 2], x;
  }
  function E(d, g) {
    const T = g ?? new e(3), x = d[0], G = d[1], L = d[2], V = d[4], Q = d[5], K = d[6], Z = d[8], ue = d[9], Ee = d[10];
    return T[0] = Math.sqrt(x * x + G * G + L * L), T[1] = Math.sqrt(V * V + Q * Q + K * K), T[2] = Math.sqrt(Z * Z + ue * ue + Ee * Ee), T;
  }
  function M(d, g, T, x) {
    const G = x ?? new e(3), L = [], V = [];
    return L[0] = d[0] - g[0], L[1] = d[1] - g[1], L[2] = d[2] - g[2], V[0] = L[0], V[1] = L[1] * Math.cos(T) - L[2] * Math.sin(T), V[2] = L[1] * Math.sin(T) + L[2] * Math.cos(T), G[0] = V[0] + g[0], G[1] = V[1] + g[1], G[2] = V[2] + g[2], G;
  }
  function I(d, g, T, x) {
    const G = x ?? new e(3), L = [], V = [];
    return L[0] = d[0] - g[0], L[1] = d[1] - g[1], L[2] = d[2] - g[2], V[0] = L[2] * Math.sin(T) + L[0] * Math.cos(T), V[1] = L[1], V[2] = L[2] * Math.cos(T) - L[0] * Math.sin(T), G[0] = V[0] + g[0], G[1] = V[1] + g[1], G[2] = V[2] + g[2], G;
  }
  function c(d, g, T, x) {
    const G = x ?? new e(3), L = [], V = [];
    return L[0] = d[0] - g[0], L[1] = d[1] - g[1], L[2] = d[2] - g[2], V[0] = L[0] * Math.cos(T) - L[1] * Math.sin(T), V[1] = L[0] * Math.sin(T) + L[1] * Math.cos(T), V[2] = L[2], G[0] = V[0] + g[0], G[1] = V[1] + g[1], G[2] = V[2] + g[2], G;
  }
  function w(d, g, T) {
    const x = T ?? new e(3);
    return pt(d, x), re(x, g, x);
  }
  function p(d, g, T) {
    const x = T ?? new e(3);
    return he(d) > g ? w(d, g, x) : ee(d, x);
  }
  function m(d, g, T) {
    const x = T ?? new e(3);
    return k(d, g, 0.5, x);
  }
  return {
    create: t,
    fromValues: n,
    set: r,
    ceil: s,
    floor: i,
    round: o,
    clamp: a,
    add: u,
    addScaled: f,
    angle: y,
    subtract: S,
    sub: $,
    equalsApproximately: C,
    equals: z,
    lerp: k,
    lerpV: U,
    max: Y,
    min: F,
    mulScalar: re,
    scale: X,
    divScalar: J,
    inverse: ae,
    invert: pe,
    cross: ve,
    dot: ce,
    length: he,
    len: et,
    lengthSq: Ye,
    lenSq: at,
    distance: st,
    dist: Pe,
    distanceSq: Ae,
    distSq: Se,
    normalize: pt,
    negate: ct,
    copy: ee,
    clone: tt,
    multiply: it,
    mul: Gt,
    divide: Pt,
    div: Mt,
    random: xt,
    zero: D,
    transformMat4: j,
    transformMat4Upper3x3: v,
    transformMat3: l,
    transformQuat: _,
    getTranslation: h,
    getAxis: b,
    getScaling: E,
    rotateX: M,
    rotateY: I,
    rotateZ: c,
    setLength: w,
    truncate: p,
    midpoint: m
  };
}
const ud = /* @__PURE__ */ new Map();
function _a(e) {
  let t = ud.get(e);
  return t || (t = m2(e), ud.set(e, t)), t;
}
function y2(e) {
  const t = mh(e), n = _a(e);
  function r(l, _, h, b, E, M, I, c, w) {
    const p = new e(12);
    return p[3] = 0, p[7] = 0, p[11] = 0, l !== void 0 && (p[0] = l, _ !== void 0 && (p[1] = _, h !== void 0 && (p[2] = h, b !== void 0 && (p[4] = b, E !== void 0 && (p[5] = E, M !== void 0 && (p[6] = M, I !== void 0 && (p[8] = I, c !== void 0 && (p[9] = c, w !== void 0 && (p[10] = w))))))))), p;
  }
  function s(l, _, h, b, E, M, I, c, w, p) {
    const m = p ?? new e(12);
    return m[0] = l, m[1] = _, m[2] = h, m[3] = 0, m[4] = b, m[5] = E, m[6] = M, m[7] = 0, m[8] = I, m[9] = c, m[10] = w, m[11] = 0, m;
  }
  function i(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l[0], h[1] = l[1], h[2] = l[2], h[3] = 0, h[4] = l[4], h[5] = l[5], h[6] = l[6], h[7] = 0, h[8] = l[8], h[9] = l[9], h[10] = l[10], h[11] = 0, h;
  }
  function o(l, _) {
    const h = _ ?? new e(12), b = l[0], E = l[1], M = l[2], I = l[3], c = b + b, w = E + E, p = M + M, m = b * c, d = E * c, g = E * w, T = M * c, x = M * w, G = M * p, L = I * c, V = I * w, Q = I * p;
    return h[0] = 1 - g - G, h[1] = d + Q, h[2] = T - V, h[3] = 0, h[4] = d - Q, h[5] = 1 - m - G, h[6] = x + L, h[7] = 0, h[8] = T + V, h[9] = x - L, h[10] = 1 - m - g, h[11] = 0, h;
  }
  function a(l, _) {
    const h = _ ?? new e(12);
    return h[0] = -l[0], h[1] = -l[1], h[2] = -l[2], h[4] = -l[4], h[5] = -l[5], h[6] = -l[6], h[8] = -l[8], h[9] = -l[9], h[10] = -l[10], h;
  }
  function u(l, _, h) {
    const b = h ?? new e(12);
    return b[0] = l[0] * _, b[1] = l[1] * _, b[2] = l[2] * _, b[4] = l[4] * _, b[5] = l[5] * _, b[6] = l[6] * _, b[8] = l[8] * _, b[9] = l[9] * _, b[10] = l[10] * _, b;
  }
  const f = u;
  function y(l, _, h) {
    const b = h ?? new e(12);
    return b[0] = l[0] + _[0], b[1] = l[1] + _[1], b[2] = l[2] + _[2], b[4] = l[4] + _[4], b[5] = l[5] + _[5], b[6] = l[6] + _[6], b[8] = l[8] + _[8], b[9] = l[9] + _[9], b[10] = l[10] + _[10], b;
  }
  function S(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l[0], h[1] = l[1], h[2] = l[2], h[4] = l[4], h[5] = l[5], h[6] = l[6], h[8] = l[8], h[9] = l[9], h[10] = l[10], h;
  }
  const $ = S;
  function C(l, _) {
    return Math.abs(l[0] - _[0]) < Ie && Math.abs(l[1] - _[1]) < Ie && Math.abs(l[2] - _[2]) < Ie && Math.abs(l[4] - _[4]) < Ie && Math.abs(l[5] - _[5]) < Ie && Math.abs(l[6] - _[6]) < Ie && Math.abs(l[8] - _[8]) < Ie && Math.abs(l[9] - _[9]) < Ie && Math.abs(l[10] - _[10]) < Ie;
  }
  function z(l, _) {
    return l[0] === _[0] && l[1] === _[1] && l[2] === _[2] && l[4] === _[4] && l[5] === _[5] && l[6] === _[6] && l[8] === _[8] && l[9] === _[9] && l[10] === _[10];
  }
  function k(l) {
    const _ = l ?? new e(12);
    return _[0] = 1, _[1] = 0, _[2] = 0, _[4] = 0, _[5] = 1, _[6] = 0, _[8] = 0, _[9] = 0, _[10] = 1, _;
  }
  function U(l, _) {
    const h = _ ?? new e(12);
    if (h === l) {
      let g;
      return g = l[1], l[1] = l[4], l[4] = g, g = l[2], l[2] = l[8], l[8] = g, g = l[6], l[6] = l[9], l[9] = g, h;
    }
    const b = l[0], E = l[1], M = l[2], I = l[4], c = l[5], w = l[6], p = l[8], m = l[9], d = l[10];
    return h[0] = b, h[1] = I, h[2] = p, h[4] = E, h[5] = c, h[6] = m, h[8] = M, h[9] = w, h[10] = d, h;
  }
  function Y(l, _) {
    const h = _ ?? new e(12), b = l[0], E = l[1], M = l[2], I = l[4], c = l[5], w = l[6], p = l[8], m = l[9], d = l[10], g = d * c - w * m, T = -d * I + w * p, x = m * I - c * p, G = 1 / (b * g + E * T + M * x);
    return h[0] = g * G, h[1] = (-d * E + M * m) * G, h[2] = (w * E - M * c) * G, h[4] = T * G, h[5] = (d * b - M * p) * G, h[6] = (-w * b + M * I) * G, h[8] = x * G, h[9] = (-m * b + E * p) * G, h[10] = (c * b - E * I) * G, h;
  }
  function F(l) {
    const _ = l[0], h = l[1], b = l[2], E = l[4], M = l[5], I = l[6], c = l[8], w = l[9], p = l[10];
    return _ * (M * p - w * I) - E * (h * p - w * b) + c * (h * I - M * b);
  }
  const re = Y;
  function X(l, _, h) {
    const b = h ?? new e(12), E = l[0], M = l[1], I = l[2], c = l[4], w = l[5], p = l[6], m = l[8], d = l[9], g = l[10], T = _[0], x = _[1], G = _[2], L = _[4], V = _[5], Q = _[6], K = _[8], Z = _[9], ue = _[10];
    return b[0] = E * T + c * x + m * G, b[1] = M * T + w * x + d * G, b[2] = I * T + p * x + g * G, b[4] = E * L + c * V + m * Q, b[5] = M * L + w * V + d * Q, b[6] = I * L + p * V + g * Q, b[8] = E * K + c * Z + m * ue, b[9] = M * K + w * Z + d * ue, b[10] = I * K + p * Z + g * ue, b;
  }
  const J = X;
  function ae(l, _, h) {
    const b = h ?? k();
    return l !== b && (b[0] = l[0], b[1] = l[1], b[2] = l[2], b[4] = l[4], b[5] = l[5], b[6] = l[6]), b[8] = _[0], b[9] = _[1], b[10] = 1, b;
  }
  function pe(l, _) {
    const h = _ ?? t.create();
    return h[0] = l[8], h[1] = l[9], h;
  }
  function ve(l, _, h) {
    const b = h ?? t.create(), E = _ * 4;
    return b[0] = l[E + 0], b[1] = l[E + 1], b;
  }
  function ce(l, _, h, b) {
    const E = b === l ? l : S(l, b), M = h * 4;
    return E[M + 0] = _[0], E[M + 1] = _[1], E;
  }
  function he(l, _) {
    const h = _ ?? t.create(), b = l[0], E = l[1], M = l[4], I = l[5];
    return h[0] = Math.sqrt(b * b + E * E), h[1] = Math.sqrt(M * M + I * I), h;
  }
  function et(l, _) {
    const h = _ ?? n.create(), b = l[0], E = l[1], M = l[2], I = l[4], c = l[5], w = l[6], p = l[8], m = l[9], d = l[10];
    return h[0] = Math.sqrt(b * b + E * E + M * M), h[1] = Math.sqrt(I * I + c * c + w * w), h[2] = Math.sqrt(p * p + m * m + d * d), h;
  }
  function Ye(l, _) {
    const h = _ ?? new e(12);
    return h[0] = 1, h[1] = 0, h[2] = 0, h[4] = 0, h[5] = 1, h[6] = 0, h[8] = l[0], h[9] = l[1], h[10] = 1, h;
  }
  function at(l, _, h) {
    const b = h ?? new e(12), E = _[0], M = _[1], I = l[0], c = l[1], w = l[2], p = l[4], m = l[5], d = l[6], g = l[8], T = l[9], x = l[10];
    return l !== b && (b[0] = I, b[1] = c, b[2] = w, b[4] = p, b[5] = m, b[6] = d), b[8] = I * E + p * M + g, b[9] = c * E + m * M + T, b[10] = w * E + d * M + x, b;
  }
  function st(l, _) {
    const h = _ ?? new e(12), b = Math.cos(l), E = Math.sin(l);
    return h[0] = b, h[1] = E, h[2] = 0, h[4] = -E, h[5] = b, h[6] = 0, h[8] = 0, h[9] = 0, h[10] = 1, h;
  }
  function Pe(l, _, h) {
    const b = h ?? new e(12), E = l[0], M = l[1], I = l[2], c = l[4], w = l[5], p = l[6], m = Math.cos(_), d = Math.sin(_);
    return b[0] = m * E + d * c, b[1] = m * M + d * w, b[2] = m * I + d * p, b[4] = m * c - d * E, b[5] = m * w - d * M, b[6] = m * p - d * I, l !== b && (b[8] = l[8], b[9] = l[9], b[10] = l[10]), b;
  }
  function Ae(l, _) {
    const h = _ ?? new e(12), b = Math.cos(l), E = Math.sin(l);
    return h[0] = 1, h[1] = 0, h[2] = 0, h[4] = 0, h[5] = b, h[6] = E, h[8] = 0, h[9] = -E, h[10] = b, h;
  }
  function Se(l, _, h) {
    const b = h ?? new e(12), E = l[4], M = l[5], I = l[6], c = l[8], w = l[9], p = l[10], m = Math.cos(_), d = Math.sin(_);
    return b[4] = m * E + d * c, b[5] = m * M + d * w, b[6] = m * I + d * p, b[8] = m * c - d * E, b[9] = m * w - d * M, b[10] = m * p - d * I, l !== b && (b[0] = l[0], b[1] = l[1], b[2] = l[2]), b;
  }
  function pt(l, _) {
    const h = _ ?? new e(12), b = Math.cos(l), E = Math.sin(l);
    return h[0] = b, h[1] = 0, h[2] = -E, h[4] = 0, h[5] = 1, h[6] = 0, h[8] = E, h[9] = 0, h[10] = b, h;
  }
  function ct(l, _, h) {
    const b = h ?? new e(12), E = l[0], M = l[1], I = l[2], c = l[8], w = l[9], p = l[10], m = Math.cos(_), d = Math.sin(_);
    return b[0] = m * E - d * c, b[1] = m * M - d * w, b[2] = m * I - d * p, b[8] = m * c + d * E, b[9] = m * w + d * M, b[10] = m * p + d * I, l !== b && (b[4] = l[4], b[5] = l[5], b[6] = l[6]), b;
  }
  const ee = st, tt = Pe;
  function it(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l[0], h[1] = 0, h[2] = 0, h[4] = 0, h[5] = l[1], h[6] = 0, h[8] = 0, h[9] = 0, h[10] = 1, h;
  }
  function Gt(l, _, h) {
    const b = h ?? new e(12), E = _[0], M = _[1];
    return b[0] = E * l[0], b[1] = E * l[1], b[2] = E * l[2], b[4] = M * l[4], b[5] = M * l[5], b[6] = M * l[6], l !== b && (b[8] = l[8], b[9] = l[9], b[10] = l[10]), b;
  }
  function Pt(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l[0], h[1] = 0, h[2] = 0, h[4] = 0, h[5] = l[1], h[6] = 0, h[8] = 0, h[9] = 0, h[10] = l[2], h;
  }
  function Mt(l, _, h) {
    const b = h ?? new e(12), E = _[0], M = _[1], I = _[2];
    return b[0] = E * l[0], b[1] = E * l[1], b[2] = E * l[2], b[4] = M * l[4], b[5] = M * l[5], b[6] = M * l[6], b[8] = I * l[8], b[9] = I * l[9], b[10] = I * l[10], b;
  }
  function xt(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l, h[1] = 0, h[2] = 0, h[4] = 0, h[5] = l, h[6] = 0, h[8] = 0, h[9] = 0, h[10] = 1, h;
  }
  function D(l, _, h) {
    const b = h ?? new e(12);
    return b[0] = _ * l[0], b[1] = _ * l[1], b[2] = _ * l[2], b[4] = _ * l[4], b[5] = _ * l[5], b[6] = _ * l[6], l !== b && (b[8] = l[8], b[9] = l[9], b[10] = l[10]), b;
  }
  function j(l, _) {
    const h = _ ?? new e(12);
    return h[0] = l, h[1] = 0, h[2] = 0, h[4] = 0, h[5] = l, h[6] = 0, h[8] = 0, h[9] = 0, h[10] = l, h;
  }
  function v(l, _, h) {
    const b = h ?? new e(12);
    return b[0] = _ * l[0], b[1] = _ * l[1], b[2] = _ * l[2], b[4] = _ * l[4], b[5] = _ * l[5], b[6] = _ * l[6], b[8] = _ * l[8], b[9] = _ * l[9], b[10] = _ * l[10], b;
  }
  return {
    add: y,
    clone: $,
    copy: S,
    create: r,
    determinant: F,
    equals: z,
    equalsApproximately: C,
    fromMat4: i,
    fromQuat: o,
    get3DScaling: et,
    getAxis: ve,
    getScaling: he,
    getTranslation: pe,
    identity: k,
    inverse: Y,
    invert: re,
    mul: J,
    mulScalar: f,
    multiply: X,
    multiplyScalar: u,
    negate: a,
    rotate: Pe,
    rotateX: Se,
    rotateY: ct,
    rotateZ: tt,
    rotation: st,
    rotationX: Ae,
    rotationY: pt,
    rotationZ: ee,
    scale: Gt,
    scale3D: Mt,
    scaling: it,
    scaling3D: Pt,
    set: s,
    setAxis: ce,
    setTranslation: ae,
    translate: at,
    translation: Ye,
    transpose: U,
    uniformScale: D,
    uniformScale3D: v,
    uniformScaling: xt,
    uniformScaling3D: j
  };
}
const ld = /* @__PURE__ */ new Map();
function g2(e) {
  let t = ld.get(e);
  return t || (t = y2(e), ld.set(e, t)), t;
}
function _2(e) {
  const t = _a(e);
  function n(c, w, p, m, d, g, T, x, G, L, V, Q, K, Z, ue, Ee) {
    const le = new e(16);
    return c !== void 0 && (le[0] = c, w !== void 0 && (le[1] = w, p !== void 0 && (le[2] = p, m !== void 0 && (le[3] = m, d !== void 0 && (le[4] = d, g !== void 0 && (le[5] = g, T !== void 0 && (le[6] = T, x !== void 0 && (le[7] = x, G !== void 0 && (le[8] = G, L !== void 0 && (le[9] = L, V !== void 0 && (le[10] = V, Q !== void 0 && (le[11] = Q, K !== void 0 && (le[12] = K, Z !== void 0 && (le[13] = Z, ue !== void 0 && (le[14] = ue, Ee !== void 0 && (le[15] = Ee)))))))))))))))), le;
  }
  function r(c, w, p, m, d, g, T, x, G, L, V, Q, K, Z, ue, Ee, le) {
    const ye = le ?? new e(16);
    return ye[0] = c, ye[1] = w, ye[2] = p, ye[3] = m, ye[4] = d, ye[5] = g, ye[6] = T, ye[7] = x, ye[8] = G, ye[9] = L, ye[10] = V, ye[11] = Q, ye[12] = K, ye[13] = Z, ye[14] = ue, ye[15] = Ee, ye;
  }
  function s(c, w) {
    const p = w ?? new e(16);
    return p[0] = c[0], p[1] = c[1], p[2] = c[2], p[3] = 0, p[4] = c[4], p[5] = c[5], p[6] = c[6], p[7] = 0, p[8] = c[8], p[9] = c[9], p[10] = c[10], p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function i(c, w) {
    const p = w ?? new e(16), m = c[0], d = c[1], g = c[2], T = c[3], x = m + m, G = d + d, L = g + g, V = m * x, Q = d * x, K = d * G, Z = g * x, ue = g * G, Ee = g * L, le = T * x, ye = T * G, Ze = T * L;
    return p[0] = 1 - K - Ee, p[1] = Q + Ze, p[2] = Z - ye, p[3] = 0, p[4] = Q - Ze, p[5] = 1 - V - Ee, p[6] = ue + le, p[7] = 0, p[8] = Z + ye, p[9] = ue - le, p[10] = 1 - V - K, p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function o(c, w) {
    const p = w ?? new e(16);
    return p[0] = -c[0], p[1] = -c[1], p[2] = -c[2], p[3] = -c[3], p[4] = -c[4], p[5] = -c[5], p[6] = -c[6], p[7] = -c[7], p[8] = -c[8], p[9] = -c[9], p[10] = -c[10], p[11] = -c[11], p[12] = -c[12], p[13] = -c[13], p[14] = -c[14], p[15] = -c[15], p;
  }
  function a(c, w, p) {
    const m = p ?? new e(16);
    return m[0] = c[0] + w[0], m[1] = c[1] + w[1], m[2] = c[2] + w[2], m[3] = c[3] + w[3], m[4] = c[4] + w[4], m[5] = c[5] + w[5], m[6] = c[6] + w[6], m[7] = c[7] + w[7], m[8] = c[8] + w[8], m[9] = c[9] + w[9], m[10] = c[10] + w[10], m[11] = c[11] + w[11], m[12] = c[12] + w[12], m[13] = c[13] + w[13], m[14] = c[14] + w[14], m[15] = c[15] + w[15], m;
  }
  function u(c, w, p) {
    const m = p ?? new e(16);
    return m[0] = c[0] * w, m[1] = c[1] * w, m[2] = c[2] * w, m[3] = c[3] * w, m[4] = c[4] * w, m[5] = c[5] * w, m[6] = c[6] * w, m[7] = c[7] * w, m[8] = c[8] * w, m[9] = c[9] * w, m[10] = c[10] * w, m[11] = c[11] * w, m[12] = c[12] * w, m[13] = c[13] * w, m[14] = c[14] * w, m[15] = c[15] * w, m;
  }
  const f = u;
  function y(c, w) {
    const p = w ?? new e(16);
    return p[0] = c[0], p[1] = c[1], p[2] = c[2], p[3] = c[3], p[4] = c[4], p[5] = c[5], p[6] = c[6], p[7] = c[7], p[8] = c[8], p[9] = c[9], p[10] = c[10], p[11] = c[11], p[12] = c[12], p[13] = c[13], p[14] = c[14], p[15] = c[15], p;
  }
  const S = y;
  function $(c, w) {
    return Math.abs(c[0] - w[0]) < Ie && Math.abs(c[1] - w[1]) < Ie && Math.abs(c[2] - w[2]) < Ie && Math.abs(c[3] - w[3]) < Ie && Math.abs(c[4] - w[4]) < Ie && Math.abs(c[5] - w[5]) < Ie && Math.abs(c[6] - w[6]) < Ie && Math.abs(c[7] - w[7]) < Ie && Math.abs(c[8] - w[8]) < Ie && Math.abs(c[9] - w[9]) < Ie && Math.abs(c[10] - w[10]) < Ie && Math.abs(c[11] - w[11]) < Ie && Math.abs(c[12] - w[12]) < Ie && Math.abs(c[13] - w[13]) < Ie && Math.abs(c[14] - w[14]) < Ie && Math.abs(c[15] - w[15]) < Ie;
  }
  function C(c, w) {
    return c[0] === w[0] && c[1] === w[1] && c[2] === w[2] && c[3] === w[3] && c[4] === w[4] && c[5] === w[5] && c[6] === w[6] && c[7] === w[7] && c[8] === w[8] && c[9] === w[9] && c[10] === w[10] && c[11] === w[11] && c[12] === w[12] && c[13] === w[13] && c[14] === w[14] && c[15] === w[15];
  }
  function z(c) {
    const w = c ?? new e(16);
    return w[0] = 1, w[1] = 0, w[2] = 0, w[3] = 0, w[4] = 0, w[5] = 1, w[6] = 0, w[7] = 0, w[8] = 0, w[9] = 0, w[10] = 1, w[11] = 0, w[12] = 0, w[13] = 0, w[14] = 0, w[15] = 1, w;
  }
  function k(c, w) {
    const p = w ?? new e(16);
    if (p === c) {
      let qe;
      return qe = c[1], c[1] = c[4], c[4] = qe, qe = c[2], c[2] = c[8], c[8] = qe, qe = c[3], c[3] = c[12], c[12] = qe, qe = c[6], c[6] = c[9], c[9] = qe, qe = c[7], c[7] = c[13], c[13] = qe, qe = c[11], c[11] = c[14], c[14] = qe, p;
    }
    const m = c[0], d = c[1], g = c[2], T = c[3], x = c[4], G = c[5], L = c[6], V = c[7], Q = c[8], K = c[9], Z = c[10], ue = c[11], Ee = c[12], le = c[13], ye = c[14], Ze = c[15];
    return p[0] = m, p[1] = x, p[2] = Q, p[3] = Ee, p[4] = d, p[5] = G, p[6] = K, p[7] = le, p[8] = g, p[9] = L, p[10] = Z, p[11] = ye, p[12] = T, p[13] = V, p[14] = ue, p[15] = Ze, p;
  }
  function U(c, w) {
    const p = w ?? new e(16), m = c[0], d = c[1], g = c[2], T = c[3], x = c[4], G = c[5], L = c[6], V = c[7], Q = c[8], K = c[9], Z = c[10], ue = c[11], Ee = c[12], le = c[13], ye = c[14], Ze = c[15], qe = Z * Ze, At = ye * ue, It = L * Ze, Ut = ye * V, Lt = L * ue, qt = Z * V, Xt = g * Ze, Ht = ye * T, Kt = g * ue, Zt = Z * T, rn = g * V, sn = L * T, on = Q * le, an = Ee * K, wn = x * le, bn = Ee * G, xn = x * K, Yi = Q * G, Vi = m * le, Wi = Ee * d, ji = m * K, qi = Q * d, Xi = m * G, Hi = x * d, Iu = qe * G + Ut * K + Lt * le - (At * G + It * K + qt * le), Uu = At * d + Xt * K + Zt * le - (qe * d + Ht * K + Kt * le), ku = It * d + Ht * G + rn * le - (Ut * d + Xt * G + sn * le), Ou = qt * d + Kt * G + sn * K - (Lt * d + Zt * G + rn * K), Jt = 1 / (m * Iu + x * Uu + Q * ku + Ee * Ou);
    return p[0] = Jt * Iu, p[1] = Jt * Uu, p[2] = Jt * ku, p[3] = Jt * Ou, p[4] = Jt * (At * x + It * Q + qt * Ee - (qe * x + Ut * Q + Lt * Ee)), p[5] = Jt * (qe * m + Ht * Q + Kt * Ee - (At * m + Xt * Q + Zt * Ee)), p[6] = Jt * (Ut * m + Xt * x + sn * Ee - (It * m + Ht * x + rn * Ee)), p[7] = Jt * (Lt * m + Zt * x + rn * Q - (qt * m + Kt * x + sn * Q)), p[8] = Jt * (on * V + bn * ue + xn * Ze - (an * V + wn * ue + Yi * Ze)), p[9] = Jt * (an * T + Vi * ue + qi * Ze - (on * T + Wi * ue + ji * Ze)), p[10] = Jt * (wn * T + Wi * V + Xi * Ze - (bn * T + Vi * V + Hi * Ze)), p[11] = Jt * (Yi * T + ji * V + Hi * ue - (xn * T + qi * V + Xi * ue)), p[12] = Jt * (wn * Z + Yi * ye + an * L - (xn * ye + on * L + bn * Z)), p[13] = Jt * (ji * ye + on * g + Wi * Z - (Vi * Z + qi * ye + an * g)), p[14] = Jt * (Vi * L + Hi * ye + bn * g - (Xi * ye + wn * g + Wi * L)), p[15] = Jt * (Xi * Z + xn * g + qi * L - (ji * L + Hi * Z + Yi * g)), p;
  }
  function Y(c) {
    const w = c[0], p = c[1], m = c[2], d = c[3], g = c[4], T = c[5], x = c[6], G = c[7], L = c[8], V = c[9], Q = c[10], K = c[11], Z = c[12], ue = c[13], Ee = c[14], le = c[15], ye = Q * le, Ze = Ee * K, qe = x * le, At = Ee * G, It = x * K, Ut = Q * G, Lt = m * le, qt = Ee * d, Xt = m * K, Ht = Q * d, Kt = m * G, Zt = x * d, rn = ye * T + At * V + It * ue - (Ze * T + qe * V + Ut * ue), sn = Ze * p + Lt * V + Ht * ue - (ye * p + qt * V + Xt * ue), on = qe * p + qt * T + Kt * ue - (At * p + Lt * T + Zt * ue), an = Ut * p + Xt * T + Zt * V - (It * p + Ht * T + Kt * V);
    return w * rn + g * sn + L * on + Z * an;
  }
  const F = U;
  function re(c, w, p) {
    const m = p ?? new e(16), d = c[0], g = c[1], T = c[2], x = c[3], G = c[4], L = c[5], V = c[6], Q = c[7], K = c[8], Z = c[9], ue = c[10], Ee = c[11], le = c[12], ye = c[13], Ze = c[14], qe = c[15], At = w[0], It = w[1], Ut = w[2], Lt = w[3], qt = w[4], Xt = w[5], Ht = w[6], Kt = w[7], Zt = w[8], rn = w[9], sn = w[10], on = w[11], an = w[12], wn = w[13], bn = w[14], xn = w[15];
    return m[0] = d * At + G * It + K * Ut + le * Lt, m[1] = g * At + L * It + Z * Ut + ye * Lt, m[2] = T * At + V * It + ue * Ut + Ze * Lt, m[3] = x * At + Q * It + Ee * Ut + qe * Lt, m[4] = d * qt + G * Xt + K * Ht + le * Kt, m[5] = g * qt + L * Xt + Z * Ht + ye * Kt, m[6] = T * qt + V * Xt + ue * Ht + Ze * Kt, m[7] = x * qt + Q * Xt + Ee * Ht + qe * Kt, m[8] = d * Zt + G * rn + K * sn + le * on, m[9] = g * Zt + L * rn + Z * sn + ye * on, m[10] = T * Zt + V * rn + ue * sn + Ze * on, m[11] = x * Zt + Q * rn + Ee * sn + qe * on, m[12] = d * an + G * wn + K * bn + le * xn, m[13] = g * an + L * wn + Z * bn + ye * xn, m[14] = T * an + V * wn + ue * bn + Ze * xn, m[15] = x * an + Q * wn + Ee * bn + qe * xn, m;
  }
  const X = re;
  function J(c, w, p) {
    const m = p ?? z();
    return c !== m && (m[0] = c[0], m[1] = c[1], m[2] = c[2], m[3] = c[3], m[4] = c[4], m[5] = c[5], m[6] = c[6], m[7] = c[7], m[8] = c[8], m[9] = c[9], m[10] = c[10], m[11] = c[11]), m[12] = w[0], m[13] = w[1], m[14] = w[2], m[15] = 1, m;
  }
  function ae(c, w) {
    const p = w ?? t.create();
    return p[0] = c[12], p[1] = c[13], p[2] = c[14], p;
  }
  function pe(c, w, p) {
    const m = p ?? t.create(), d = w * 4;
    return m[0] = c[d + 0], m[1] = c[d + 1], m[2] = c[d + 2], m;
  }
  function ve(c, w, p, m) {
    const d = m === c ? m : y(c, m), g = p * 4;
    return d[g + 0] = w[0], d[g + 1] = w[1], d[g + 2] = w[2], d;
  }
  function ce(c, w) {
    const p = w ?? t.create(), m = c[0], d = c[1], g = c[2], T = c[4], x = c[5], G = c[6], L = c[8], V = c[9], Q = c[10];
    return p[0] = Math.sqrt(m * m + d * d + g * g), p[1] = Math.sqrt(T * T + x * x + G * G), p[2] = Math.sqrt(L * L + V * V + Q * Q), p;
  }
  function he(c, w, p, m, d) {
    const g = d ?? new e(16), T = Math.tan(Math.PI * 0.5 - 0.5 * c);
    if (g[0] = T / w, g[1] = 0, g[2] = 0, g[3] = 0, g[4] = 0, g[5] = T, g[6] = 0, g[7] = 0, g[8] = 0, g[9] = 0, g[11] = -1, g[12] = 0, g[13] = 0, g[15] = 0, Number.isFinite(m)) {
      const x = 1 / (p - m);
      g[10] = m * x, g[14] = m * p * x;
    } else
      g[10] = -1, g[14] = -p;
    return g;
  }
  function et(c, w, p, m = 1 / 0, d) {
    const g = d ?? new e(16), T = 1 / Math.tan(c * 0.5);
    if (g[0] = T / w, g[1] = 0, g[2] = 0, g[3] = 0, g[4] = 0, g[5] = T, g[6] = 0, g[7] = 0, g[8] = 0, g[9] = 0, g[11] = -1, g[12] = 0, g[13] = 0, g[15] = 0, m === 1 / 0)
      g[10] = 0, g[14] = p;
    else {
      const x = 1 / (m - p);
      g[10] = p * x, g[14] = m * p * x;
    }
    return g;
  }
  function Ye(c, w, p, m, d, g, T) {
    const x = T ?? new e(16);
    return x[0] = 2 / (w - c), x[1] = 0, x[2] = 0, x[3] = 0, x[4] = 0, x[5] = 2 / (m - p), x[6] = 0, x[7] = 0, x[8] = 0, x[9] = 0, x[10] = 1 / (d - g), x[11] = 0, x[12] = (w + c) / (c - w), x[13] = (m + p) / (p - m), x[14] = d / (d - g), x[15] = 1, x;
  }
  function at(c, w, p, m, d, g, T) {
    const x = T ?? new e(16), G = w - c, L = m - p, V = d - g;
    return x[0] = 2 * d / G, x[1] = 0, x[2] = 0, x[3] = 0, x[4] = 0, x[5] = 2 * d / L, x[6] = 0, x[7] = 0, x[8] = (c + w) / G, x[9] = (m + p) / L, x[10] = g / V, x[11] = -1, x[12] = 0, x[13] = 0, x[14] = d * g / V, x[15] = 0, x;
  }
  function st(c, w, p, m, d, g = 1 / 0, T) {
    const x = T ?? new e(16), G = w - c, L = m - p;
    if (x[0] = 2 * d / G, x[1] = 0, x[2] = 0, x[3] = 0, x[4] = 0, x[5] = 2 * d / L, x[6] = 0, x[7] = 0, x[8] = (c + w) / G, x[9] = (m + p) / L, x[11] = -1, x[12] = 0, x[13] = 0, x[15] = 0, g === 1 / 0)
      x[10] = 0, x[14] = d;
    else {
      const V = 1 / (g - d);
      x[10] = d * V, x[14] = g * d * V;
    }
    return x;
  }
  const Pe = t.create(), Ae = t.create(), Se = t.create();
  function pt(c, w, p, m) {
    const d = m ?? new e(16);
    return t.normalize(t.subtract(w, c, Se), Se), t.normalize(t.cross(p, Se, Pe), Pe), t.normalize(t.cross(Se, Pe, Ae), Ae), d[0] = Pe[0], d[1] = Pe[1], d[2] = Pe[2], d[3] = 0, d[4] = Ae[0], d[5] = Ae[1], d[6] = Ae[2], d[7] = 0, d[8] = Se[0], d[9] = Se[1], d[10] = Se[2], d[11] = 0, d[12] = c[0], d[13] = c[1], d[14] = c[2], d[15] = 1, d;
  }
  function ct(c, w, p, m) {
    const d = m ?? new e(16);
    return t.normalize(t.subtract(c, w, Se), Se), t.normalize(t.cross(p, Se, Pe), Pe), t.normalize(t.cross(Se, Pe, Ae), Ae), d[0] = Pe[0], d[1] = Pe[1], d[2] = Pe[2], d[3] = 0, d[4] = Ae[0], d[5] = Ae[1], d[6] = Ae[2], d[7] = 0, d[8] = Se[0], d[9] = Se[1], d[10] = Se[2], d[11] = 0, d[12] = c[0], d[13] = c[1], d[14] = c[2], d[15] = 1, d;
  }
  function ee(c, w, p, m) {
    const d = m ?? new e(16);
    return t.normalize(t.subtract(c, w, Se), Se), t.normalize(t.cross(p, Se, Pe), Pe), t.normalize(t.cross(Se, Pe, Ae), Ae), d[0] = Pe[0], d[1] = Ae[0], d[2] = Se[0], d[3] = 0, d[4] = Pe[1], d[5] = Ae[1], d[6] = Se[1], d[7] = 0, d[8] = Pe[2], d[9] = Ae[2], d[10] = Se[2], d[11] = 0, d[12] = -(Pe[0] * c[0] + Pe[1] * c[1] + Pe[2] * c[2]), d[13] = -(Ae[0] * c[0] + Ae[1] * c[1] + Ae[2] * c[2]), d[14] = -(Se[0] * c[0] + Se[1] * c[1] + Se[2] * c[2]), d[15] = 1, d;
  }
  function tt(c, w) {
    const p = w ?? new e(16);
    return p[0] = 1, p[1] = 0, p[2] = 0, p[3] = 0, p[4] = 0, p[5] = 1, p[6] = 0, p[7] = 0, p[8] = 0, p[9] = 0, p[10] = 1, p[11] = 0, p[12] = c[0], p[13] = c[1], p[14] = c[2], p[15] = 1, p;
  }
  function it(c, w, p) {
    const m = p ?? new e(16), d = w[0], g = w[1], T = w[2], x = c[0], G = c[1], L = c[2], V = c[3], Q = c[4], K = c[5], Z = c[6], ue = c[7], Ee = c[8], le = c[9], ye = c[10], Ze = c[11], qe = c[12], At = c[13], It = c[14], Ut = c[15];
    return c !== m && (m[0] = x, m[1] = G, m[2] = L, m[3] = V, m[4] = Q, m[5] = K, m[6] = Z, m[7] = ue, m[8] = Ee, m[9] = le, m[10] = ye, m[11] = Ze), m[12] = x * d + Q * g + Ee * T + qe, m[13] = G * d + K * g + le * T + At, m[14] = L * d + Z * g + ye * T + It, m[15] = V * d + ue * g + Ze * T + Ut, m;
  }
  function Gt(c, w) {
    const p = w ?? new e(16), m = Math.cos(c), d = Math.sin(c);
    return p[0] = 1, p[1] = 0, p[2] = 0, p[3] = 0, p[4] = 0, p[5] = m, p[6] = d, p[7] = 0, p[8] = 0, p[9] = -d, p[10] = m, p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function Pt(c, w, p) {
    const m = p ?? new e(16), d = c[4], g = c[5], T = c[6], x = c[7], G = c[8], L = c[9], V = c[10], Q = c[11], K = Math.cos(w), Z = Math.sin(w);
    return m[4] = K * d + Z * G, m[5] = K * g + Z * L, m[6] = K * T + Z * V, m[7] = K * x + Z * Q, m[8] = K * G - Z * d, m[9] = K * L - Z * g, m[10] = K * V - Z * T, m[11] = K * Q - Z * x, c !== m && (m[0] = c[0], m[1] = c[1], m[2] = c[2], m[3] = c[3], m[12] = c[12], m[13] = c[13], m[14] = c[14], m[15] = c[15]), m;
  }
  function Mt(c, w) {
    const p = w ?? new e(16), m = Math.cos(c), d = Math.sin(c);
    return p[0] = m, p[1] = 0, p[2] = -d, p[3] = 0, p[4] = 0, p[5] = 1, p[6] = 0, p[7] = 0, p[8] = d, p[9] = 0, p[10] = m, p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function xt(c, w, p) {
    const m = p ?? new e(16), d = c[0], g = c[1], T = c[2], x = c[3], G = c[8], L = c[9], V = c[10], Q = c[11], K = Math.cos(w), Z = Math.sin(w);
    return m[0] = K * d - Z * G, m[1] = K * g - Z * L, m[2] = K * T - Z * V, m[3] = K * x - Z * Q, m[8] = K * G + Z * d, m[9] = K * L + Z * g, m[10] = K * V + Z * T, m[11] = K * Q + Z * x, c !== m && (m[4] = c[4], m[5] = c[5], m[6] = c[6], m[7] = c[7], m[12] = c[12], m[13] = c[13], m[14] = c[14], m[15] = c[15]), m;
  }
  function D(c, w) {
    const p = w ?? new e(16), m = Math.cos(c), d = Math.sin(c);
    return p[0] = m, p[1] = d, p[2] = 0, p[3] = 0, p[4] = -d, p[5] = m, p[6] = 0, p[7] = 0, p[8] = 0, p[9] = 0, p[10] = 1, p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function j(c, w, p) {
    const m = p ?? new e(16), d = c[0], g = c[1], T = c[2], x = c[3], G = c[4], L = c[5], V = c[6], Q = c[7], K = Math.cos(w), Z = Math.sin(w);
    return m[0] = K * d + Z * G, m[1] = K * g + Z * L, m[2] = K * T + Z * V, m[3] = K * x + Z * Q, m[4] = K * G - Z * d, m[5] = K * L - Z * g, m[6] = K * V - Z * T, m[7] = K * Q - Z * x, c !== m && (m[8] = c[8], m[9] = c[9], m[10] = c[10], m[11] = c[11], m[12] = c[12], m[13] = c[13], m[14] = c[14], m[15] = c[15]), m;
  }
  function v(c, w, p) {
    const m = p ?? new e(16);
    let d = c[0], g = c[1], T = c[2];
    const x = Math.sqrt(d * d + g * g + T * T);
    d /= x, g /= x, T /= x;
    const G = d * d, L = g * g, V = T * T, Q = Math.cos(w), K = Math.sin(w), Z = 1 - Q;
    return m[0] = G + (1 - G) * Q, m[1] = d * g * Z + T * K, m[2] = d * T * Z - g * K, m[3] = 0, m[4] = d * g * Z - T * K, m[5] = L + (1 - L) * Q, m[6] = g * T * Z + d * K, m[7] = 0, m[8] = d * T * Z + g * K, m[9] = g * T * Z - d * K, m[10] = V + (1 - V) * Q, m[11] = 0, m[12] = 0, m[13] = 0, m[14] = 0, m[15] = 1, m;
  }
  const l = v;
  function _(c, w, p, m) {
    const d = m ?? new e(16);
    let g = w[0], T = w[1], x = w[2];
    const G = Math.sqrt(g * g + T * T + x * x);
    g /= G, T /= G, x /= G;
    const L = g * g, V = T * T, Q = x * x, K = Math.cos(p), Z = Math.sin(p), ue = 1 - K, Ee = L + (1 - L) * K, le = g * T * ue + x * Z, ye = g * x * ue - T * Z, Ze = g * T * ue - x * Z, qe = V + (1 - V) * K, At = T * x * ue + g * Z, It = g * x * ue + T * Z, Ut = T * x * ue - g * Z, Lt = Q + (1 - Q) * K, qt = c[0], Xt = c[1], Ht = c[2], Kt = c[3], Zt = c[4], rn = c[5], sn = c[6], on = c[7], an = c[8], wn = c[9], bn = c[10], xn = c[11];
    return d[0] = Ee * qt + le * Zt + ye * an, d[1] = Ee * Xt + le * rn + ye * wn, d[2] = Ee * Ht + le * sn + ye * bn, d[3] = Ee * Kt + le * on + ye * xn, d[4] = Ze * qt + qe * Zt + At * an, d[5] = Ze * Xt + qe * rn + At * wn, d[6] = Ze * Ht + qe * sn + At * bn, d[7] = Ze * Kt + qe * on + At * xn, d[8] = It * qt + Ut * Zt + Lt * an, d[9] = It * Xt + Ut * rn + Lt * wn, d[10] = It * Ht + Ut * sn + Lt * bn, d[11] = It * Kt + Ut * on + Lt * xn, c !== d && (d[12] = c[12], d[13] = c[13], d[14] = c[14], d[15] = c[15]), d;
  }
  const h = _;
  function b(c, w) {
    const p = w ?? new e(16);
    return p[0] = c[0], p[1] = 0, p[2] = 0, p[3] = 0, p[4] = 0, p[5] = c[1], p[6] = 0, p[7] = 0, p[8] = 0, p[9] = 0, p[10] = c[2], p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function E(c, w, p) {
    const m = p ?? new e(16), d = w[0], g = w[1], T = w[2];
    return m[0] = d * c[0], m[1] = d * c[1], m[2] = d * c[2], m[3] = d * c[3], m[4] = g * c[4], m[5] = g * c[5], m[6] = g * c[6], m[7] = g * c[7], m[8] = T * c[8], m[9] = T * c[9], m[10] = T * c[10], m[11] = T * c[11], c !== m && (m[12] = c[12], m[13] = c[13], m[14] = c[14], m[15] = c[15]), m;
  }
  function M(c, w) {
    const p = w ?? new e(16);
    return p[0] = c, p[1] = 0, p[2] = 0, p[3] = 0, p[4] = 0, p[5] = c, p[6] = 0, p[7] = 0, p[8] = 0, p[9] = 0, p[10] = c, p[11] = 0, p[12] = 0, p[13] = 0, p[14] = 0, p[15] = 1, p;
  }
  function I(c, w, p) {
    const m = p ?? new e(16);
    return m[0] = w * c[0], m[1] = w * c[1], m[2] = w * c[2], m[3] = w * c[3], m[4] = w * c[4], m[5] = w * c[5], m[6] = w * c[6], m[7] = w * c[7], m[8] = w * c[8], m[9] = w * c[9], m[10] = w * c[10], m[11] = w * c[11], c !== m && (m[12] = c[12], m[13] = c[13], m[14] = c[14], m[15] = c[15]), m;
  }
  return {
    add: a,
    aim: pt,
    axisRotate: _,
    axisRotation: v,
    cameraAim: ct,
    clone: S,
    copy: y,
    create: n,
    determinant: Y,
    equals: C,
    equalsApproximately: $,
    fromMat3: s,
    fromQuat: i,
    frustum: at,
    frustumReverseZ: st,
    getAxis: pe,
    getScaling: ce,
    getTranslation: ae,
    identity: z,
    inverse: U,
    invert: F,
    lookAt: ee,
    mul: X,
    mulScalar: f,
    multiply: re,
    multiplyScalar: u,
    negate: o,
    ortho: Ye,
    perspective: he,
    perspectiveReverseZ: et,
    rotate: h,
    rotateX: Pt,
    rotateY: xt,
    rotateZ: j,
    rotation: l,
    rotationX: Gt,
    rotationY: Mt,
    rotationZ: D,
    scale: E,
    scaling: b,
    set: r,
    setAxis: ve,
    setTranslation: J,
    translate: it,
    translation: tt,
    transpose: k,
    uniformScale: I,
    uniformScaling: M
  };
}
const dd = /* @__PURE__ */ new Map();
function w2(e) {
  let t = dd.get(e);
  return t || (t = _2(e), dd.set(e, t)), t;
}
function b2(e) {
  const t = _a(e);
  function n(D, j, v, l) {
    const _ = new e(4);
    return D !== void 0 && (_[0] = D, j !== void 0 && (_[1] = j, v !== void 0 && (_[2] = v, l !== void 0 && (_[3] = l)))), _;
  }
  const r = n;
  function s(D, j, v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = D, h[1] = j, h[2] = v, h[3] = l, h;
  }
  function i(D, j, v) {
    const l = v ?? new e(4), _ = j * 0.5, h = Math.sin(_);
    return l[0] = h * D[0], l[1] = h * D[1], l[2] = h * D[2], l[3] = Math.cos(_), l;
  }
  function o(D, j) {
    const v = j ?? t.create(3), l = Math.acos(D[3]) * 2, _ = Math.sin(l * 0.5);
    return _ > Ie ? (v[0] = D[0] / _, v[1] = D[1] / _, v[2] = D[2] / _) : (v[0] = 1, v[1] = 0, v[2] = 0), { angle: l, axis: v };
  }
  function a(D, j) {
    const v = he(D, j);
    return Math.acos(2 * v * v - 1);
  }
  function u(D, j, v) {
    const l = v ?? new e(4), _ = D[0], h = D[1], b = D[2], E = D[3], M = j[0], I = j[1], c = j[2], w = j[3];
    return l[0] = _ * w + E * M + h * c - b * I, l[1] = h * w + E * I + b * M - _ * c, l[2] = b * w + E * c + _ * I - h * M, l[3] = E * w - _ * M - h * I - b * c, l;
  }
  const f = u;
  function y(D, j, v) {
    const l = v ?? new e(4), _ = j * 0.5, h = D[0], b = D[1], E = D[2], M = D[3], I = Math.sin(_), c = Math.cos(_);
    return l[0] = h * c + M * I, l[1] = b * c + E * I, l[2] = E * c - b * I, l[3] = M * c - h * I, l;
  }
  function S(D, j, v) {
    const l = v ?? new e(4), _ = j * 0.5, h = D[0], b = D[1], E = D[2], M = D[3], I = Math.sin(_), c = Math.cos(_);
    return l[0] = h * c - E * I, l[1] = b * c + M * I, l[2] = E * c + h * I, l[3] = M * c - b * I, l;
  }
  function $(D, j, v) {
    const l = v ?? new e(4), _ = j * 0.5, h = D[0], b = D[1], E = D[2], M = D[3], I = Math.sin(_), c = Math.cos(_);
    return l[0] = h * c + b * I, l[1] = b * c - h * I, l[2] = E * c + M * I, l[3] = M * c - E * I, l;
  }
  function C(D, j, v, l) {
    const _ = l ?? new e(4), h = D[0], b = D[1], E = D[2], M = D[3];
    let I = j[0], c = j[1], w = j[2], p = j[3], m = h * I + b * c + E * w + M * p;
    m < 0 && (m = -m, I = -I, c = -c, w = -w, p = -p);
    let d, g;
    if (1 - m > Ie) {
      const T = Math.acos(m), x = Math.sin(T);
      d = Math.sin((1 - v) * T) / x, g = Math.sin(v * T) / x;
    } else
      d = 1 - v, g = v;
    return _[0] = d * h + g * I, _[1] = d * b + g * c, _[2] = d * E + g * w, _[3] = d * M + g * p, _;
  }
  function z(D, j) {
    const v = j ?? new e(4), l = D[0], _ = D[1], h = D[2], b = D[3], E = l * l + _ * _ + h * h + b * b, M = E ? 1 / E : 0;
    return v[0] = -l * M, v[1] = -_ * M, v[2] = -h * M, v[3] = b * M, v;
  }
  function k(D, j) {
    const v = j ?? new e(4);
    return v[0] = -D[0], v[1] = -D[1], v[2] = -D[2], v[3] = D[3], v;
  }
  function U(D, j) {
    const v = j ?? new e(4), l = D[0] + D[5] + D[10];
    if (l > 0) {
      const _ = Math.sqrt(l + 1);
      v[3] = 0.5 * _;
      const h = 0.5 / _;
      v[0] = (D[6] - D[9]) * h, v[1] = (D[8] - D[2]) * h, v[2] = (D[1] - D[4]) * h;
    } else {
      let _ = 0;
      D[5] > D[0] && (_ = 1), D[10] > D[_ * 4 + _] && (_ = 2);
      const h = (_ + 1) % 3, b = (_ + 2) % 3, E = Math.sqrt(D[_ * 4 + _] - D[h * 4 + h] - D[b * 4 + b] + 1);
      v[_] = 0.5 * E;
      const M = 0.5 / E;
      v[3] = (D[h * 4 + b] - D[b * 4 + h]) * M, v[h] = (D[h * 4 + _] + D[_ * 4 + h]) * M, v[b] = (D[b * 4 + _] + D[_ * 4 + b]) * M;
    }
    return v;
  }
  function Y(D, j, v, l, _) {
    const h = _ ?? new e(4), b = D * 0.5, E = j * 0.5, M = v * 0.5, I = Math.sin(b), c = Math.cos(b), w = Math.sin(E), p = Math.cos(E), m = Math.sin(M), d = Math.cos(M);
    switch (l) {
      case "xyz":
        h[0] = I * p * d + c * w * m, h[1] = c * w * d - I * p * m, h[2] = c * p * m + I * w * d, h[3] = c * p * d - I * w * m;
        break;
      case "xzy":
        h[0] = I * p * d - c * w * m, h[1] = c * w * d - I * p * m, h[2] = c * p * m + I * w * d, h[3] = c * p * d + I * w * m;
        break;
      case "yxz":
        h[0] = I * p * d + c * w * m, h[1] = c * w * d - I * p * m, h[2] = c * p * m - I * w * d, h[3] = c * p * d + I * w * m;
        break;
      case "yzx":
        h[0] = I * p * d + c * w * m, h[1] = c * w * d + I * p * m, h[2] = c * p * m - I * w * d, h[3] = c * p * d - I * w * m;
        break;
      case "zxy":
        h[0] = I * p * d - c * w * m, h[1] = c * w * d + I * p * m, h[2] = c * p * m + I * w * d, h[3] = c * p * d - I * w * m;
        break;
      case "zyx":
        h[0] = I * p * d - c * w * m, h[1] = c * w * d + I * p * m, h[2] = c * p * m - I * w * d, h[3] = c * p * d + I * w * m;
        break;
      default:
        throw new Error(`Unknown rotation order: ${l}`);
    }
    return h;
  }
  function F(D, j) {
    const v = j ?? new e(4);
    return v[0] = D[0], v[1] = D[1], v[2] = D[2], v[3] = D[3], v;
  }
  const re = F;
  function X(D, j, v) {
    const l = v ?? new e(4);
    return l[0] = D[0] + j[0], l[1] = D[1] + j[1], l[2] = D[2] + j[2], l[3] = D[3] + j[3], l;
  }
  function J(D, j, v) {
    const l = v ?? new e(4);
    return l[0] = D[0] - j[0], l[1] = D[1] - j[1], l[2] = D[2] - j[2], l[3] = D[3] - j[3], l;
  }
  const ae = J;
  function pe(D, j, v) {
    const l = v ?? new e(4);
    return l[0] = D[0] * j, l[1] = D[1] * j, l[2] = D[2] * j, l[3] = D[3] * j, l;
  }
  const ve = pe;
  function ce(D, j, v) {
    const l = v ?? new e(4);
    return l[0] = D[0] / j, l[1] = D[1] / j, l[2] = D[2] / j, l[3] = D[3] / j, l;
  }
  function he(D, j) {
    return D[0] * j[0] + D[1] * j[1] + D[2] * j[2] + D[3] * j[3];
  }
  function et(D, j, v, l) {
    const _ = l ?? new e(4);
    return _[0] = D[0] + v * (j[0] - D[0]), _[1] = D[1] + v * (j[1] - D[1]), _[2] = D[2] + v * (j[2] - D[2]), _[3] = D[3] + v * (j[3] - D[3]), _;
  }
  function Ye(D) {
    const j = D[0], v = D[1], l = D[2], _ = D[3];
    return Math.sqrt(j * j + v * v + l * l + _ * _);
  }
  const at = Ye;
  function st(D) {
    const j = D[0], v = D[1], l = D[2], _ = D[3];
    return j * j + v * v + l * l + _ * _;
  }
  const Pe = st;
  function Ae(D, j) {
    const v = j ?? new e(4), l = D[0], _ = D[1], h = D[2], b = D[3], E = Math.sqrt(l * l + _ * _ + h * h + b * b);
    return E > 1e-5 ? (v[0] = l / E, v[1] = _ / E, v[2] = h / E, v[3] = b / E) : (v[0] = 0, v[1] = 0, v[2] = 0, v[3] = 1), v;
  }
  function Se(D, j) {
    return Math.abs(D[0] - j[0]) < Ie && Math.abs(D[1] - j[1]) < Ie && Math.abs(D[2] - j[2]) < Ie && Math.abs(D[3] - j[3]) < Ie;
  }
  function pt(D, j) {
    return D[0] === j[0] && D[1] === j[1] && D[2] === j[2] && D[3] === j[3];
  }
  function ct(D) {
    const j = D ?? new e(4);
    return j[0] = 0, j[1] = 0, j[2] = 0, j[3] = 1, j;
  }
  const ee = t.create(), tt = t.create(), it = t.create();
  function Gt(D, j, v) {
    const l = v ?? new e(4), _ = t.dot(D, j);
    return _ < -0.999999 ? (t.cross(tt, D, ee), t.len(ee) < 1e-6 && t.cross(it, D, ee), t.normalize(ee, ee), i(ee, Math.PI, l), l) : _ > 0.999999 ? (l[0] = 0, l[1] = 0, l[2] = 0, l[3] = 1, l) : (t.cross(D, j, ee), l[0] = ee[0], l[1] = ee[1], l[2] = ee[2], l[3] = 1 + _, Ae(l, l));
  }
  const Pt = new e(4), Mt = new e(4);
  function xt(D, j, v, l, _, h) {
    const b = h ?? new e(4);
    return C(D, l, _, Pt), C(j, v, _, Mt), C(Pt, Mt, 2 * _ * (1 - _), b), b;
  }
  return {
    create: n,
    fromValues: r,
    set: s,
    fromAxisAngle: i,
    toAxisAngle: o,
    angle: a,
    multiply: u,
    mul: f,
    rotateX: y,
    rotateY: S,
    rotateZ: $,
    slerp: C,
    inverse: z,
    conjugate: k,
    fromMat: U,
    fromEuler: Y,
    copy: F,
    clone: re,
    add: X,
    subtract: J,
    sub: ae,
    mulScalar: pe,
    scale: ve,
    divScalar: ce,
    dot: he,
    lerp: et,
    length: Ye,
    len: at,
    lengthSq: st,
    lenSq: Pe,
    normalize: Ae,
    equalsApproximately: Se,
    equals: pt,
    identity: ct,
    rotationTo: Gt,
    sqlerp: xt
  };
}
const fd = /* @__PURE__ */ new Map();
function x2(e) {
  let t = fd.get(e);
  return t || (t = b2(e), fd.set(e, t)), t;
}
function v2(e) {
  function t(v, l, _, h) {
    const b = new e(4);
    return v !== void 0 && (b[0] = v, l !== void 0 && (b[1] = l, _ !== void 0 && (b[2] = _, h !== void 0 && (b[3] = h)))), b;
  }
  const n = t;
  function r(v, l, _, h, b) {
    const E = b ?? new e(4);
    return E[0] = v, E[1] = l, E[2] = _, E[3] = h, E;
  }
  function s(v, l) {
    const _ = l ?? new e(4);
    return _[0] = Math.ceil(v[0]), _[1] = Math.ceil(v[1]), _[2] = Math.ceil(v[2]), _[3] = Math.ceil(v[3]), _;
  }
  function i(v, l) {
    const _ = l ?? new e(4);
    return _[0] = Math.floor(v[0]), _[1] = Math.floor(v[1]), _[2] = Math.floor(v[2]), _[3] = Math.floor(v[3]), _;
  }
  function o(v, l) {
    const _ = l ?? new e(4);
    return _[0] = Math.round(v[0]), _[1] = Math.round(v[1]), _[2] = Math.round(v[2]), _[3] = Math.round(v[3]), _;
  }
  function a(v, l = 0, _ = 1, h) {
    const b = h ?? new e(4);
    return b[0] = Math.min(_, Math.max(l, v[0])), b[1] = Math.min(_, Math.max(l, v[1])), b[2] = Math.min(_, Math.max(l, v[2])), b[3] = Math.min(_, Math.max(l, v[3])), b;
  }
  function u(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] + l[0], h[1] = v[1] + l[1], h[2] = v[2] + l[2], h[3] = v[3] + l[3], h;
  }
  function f(v, l, _, h) {
    const b = h ?? new e(4);
    return b[0] = v[0] + l[0] * _, b[1] = v[1] + l[1] * _, b[2] = v[2] + l[2] * _, b[3] = v[3] + l[3] * _, b;
  }
  function y(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] - l[0], h[1] = v[1] - l[1], h[2] = v[2] - l[2], h[3] = v[3] - l[3], h;
  }
  const S = y;
  function $(v, l) {
    return Math.abs(v[0] - l[0]) < Ie && Math.abs(v[1] - l[1]) < Ie && Math.abs(v[2] - l[2]) < Ie && Math.abs(v[3] - l[3]) < Ie;
  }
  function C(v, l) {
    return v[0] === l[0] && v[1] === l[1] && v[2] === l[2] && v[3] === l[3];
  }
  function z(v, l, _, h) {
    const b = h ?? new e(4);
    return b[0] = v[0] + _ * (l[0] - v[0]), b[1] = v[1] + _ * (l[1] - v[1]), b[2] = v[2] + _ * (l[2] - v[2]), b[3] = v[3] + _ * (l[3] - v[3]), b;
  }
  function k(v, l, _, h) {
    const b = h ?? new e(4);
    return b[0] = v[0] + _[0] * (l[0] - v[0]), b[1] = v[1] + _[1] * (l[1] - v[1]), b[2] = v[2] + _[2] * (l[2] - v[2]), b[3] = v[3] + _[3] * (l[3] - v[3]), b;
  }
  function U(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = Math.max(v[0], l[0]), h[1] = Math.max(v[1], l[1]), h[2] = Math.max(v[2], l[2]), h[3] = Math.max(v[3], l[3]), h;
  }
  function Y(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = Math.min(v[0], l[0]), h[1] = Math.min(v[1], l[1]), h[2] = Math.min(v[2], l[2]), h[3] = Math.min(v[3], l[3]), h;
  }
  function F(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] * l, h[1] = v[1] * l, h[2] = v[2] * l, h[3] = v[3] * l, h;
  }
  const re = F;
  function X(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] / l, h[1] = v[1] / l, h[2] = v[2] / l, h[3] = v[3] / l, h;
  }
  function J(v, l) {
    const _ = l ?? new e(4);
    return _[0] = 1 / v[0], _[1] = 1 / v[1], _[2] = 1 / v[2], _[3] = 1 / v[3], _;
  }
  const ae = J;
  function pe(v, l) {
    return v[0] * l[0] + v[1] * l[1] + v[2] * l[2] + v[3] * l[3];
  }
  function ve(v) {
    const l = v[0], _ = v[1], h = v[2], b = v[3];
    return Math.sqrt(l * l + _ * _ + h * h + b * b);
  }
  const ce = ve;
  function he(v) {
    const l = v[0], _ = v[1], h = v[2], b = v[3];
    return l * l + _ * _ + h * h + b * b;
  }
  const et = he;
  function Ye(v, l) {
    const _ = v[0] - l[0], h = v[1] - l[1], b = v[2] - l[2], E = v[3] - l[3];
    return Math.sqrt(_ * _ + h * h + b * b + E * E);
  }
  const at = Ye;
  function st(v, l) {
    const _ = v[0] - l[0], h = v[1] - l[1], b = v[2] - l[2], E = v[3] - l[3];
    return _ * _ + h * h + b * b + E * E;
  }
  const Pe = st;
  function Ae(v, l) {
    const _ = l ?? new e(4), h = v[0], b = v[1], E = v[2], M = v[3], I = h * h + b * b + E * E + M * M, c = I > 0 ? 1 / Math.sqrt(I) : 1;
    return _[0] = h * c, _[1] = b * c, _[2] = E * c, _[3] = M * c, _;
  }
  function Se(v, l) {
    const _ = l ?? new e(4);
    return _[0] = -v[0], _[1] = -v[1], _[2] = -v[2], _[3] = -v[3], _;
  }
  function pt(v, l) {
    const _ = l ?? new e(4);
    return _[0] = v[0], _[1] = v[1], _[2] = v[2], _[3] = v[3], _;
  }
  const ct = pt;
  function ee(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] * l[0], h[1] = v[1] * l[1], h[2] = v[2] * l[2], h[3] = v[3] * l[3], h;
  }
  const tt = ee;
  function it(v, l, _) {
    const h = _ ?? new e(4);
    return h[0] = v[0] / l[0], h[1] = v[1] / l[1], h[2] = v[2] / l[2], h[3] = v[3] / l[3], h;
  }
  const Gt = it;
  function Pt(v) {
    const l = v ?? new e(4);
    return l[0] = 0, l[1] = 0, l[2] = 0, l[3] = 0, l;
  }
  function Mt(v, l, _) {
    const h = _ ?? new e(4), b = v[0], E = v[1], M = v[2], I = v[3];
    return h[0] = l[0] * b + l[4] * E + l[8] * M + l[12] * I, h[1] = l[1] * b + l[5] * E + l[9] * M + l[13] * I, h[2] = l[2] * b + l[6] * E + l[10] * M + l[14] * I, h[3] = l[3] * b + l[7] * E + l[11] * M + l[15] * I, h;
  }
  function xt(v, l, _) {
    const h = _ ?? new e(4);
    return Ae(v, h), F(h, l, h);
  }
  function D(v, l, _) {
    const h = _ ?? new e(4);
    return ve(v) > l ? xt(v, l, h) : pt(v, h);
  }
  function j(v, l, _) {
    const h = _ ?? new e(4);
    return z(v, l, 0.5, h);
  }
  return {
    create: t,
    fromValues: n,
    set: r,
    ceil: s,
    floor: i,
    round: o,
    clamp: a,
    add: u,
    addScaled: f,
    subtract: y,
    sub: S,
    equalsApproximately: $,
    equals: C,
    lerp: z,
    lerpV: k,
    max: U,
    min: Y,
    mulScalar: F,
    scale: re,
    divScalar: X,
    inverse: J,
    invert: ae,
    dot: pe,
    length: ve,
    len: ce,
    lengthSq: he,
    lenSq: et,
    distance: Ye,
    dist: at,
    distanceSq: st,
    distSq: Pe,
    normalize: Ae,
    negate: Se,
    copy: pt,
    clone: ct,
    multiply: ee,
    mul: tt,
    divide: it,
    div: Gt,
    zero: Pt,
    transformMat4: Mt,
    setLength: xt,
    truncate: D,
    midpoint: j
  };
}
const pd = /* @__PURE__ */ new Map();
function T2(e) {
  let t = pd.get(e);
  return t || (t = v2(e), pd.set(e, t)), t;
}
function Mu(e, t, n, r, s, i) {
  return {
    /** @namespace mat3 */
    mat3: g2(e),
    /** @namespace mat4 */
    mat4: w2(t),
    /** @namespace quat */
    quat: x2(n),
    /** @namespace vec2 */
    vec2: mh(r),
    /** @namespace vec3 */
    vec3: _a(s),
    /** @namespace vec4 */
    vec4: T2(i)
  };
}
const {
  /**
   * 4x4 Matrix functions that default to returning `Float32Array`
   * @namespace
   */
  mat4: Ln
} = Mu(Float32Array, Float32Array, Float32Array, Float32Array, Float32Array, Float32Array);
Mu(Float64Array, Float64Array, Float64Array, Float64Array, Float64Array, Float64Array);
Mu(p2, Array, Array, Array, Array, Array);
const yh = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  view: cn,
  proj: cn,
  viewInv: cn,
  projInv: cn
}), "Camera");
function S2(e, t) {
  let n = 0, r = 1 / t, s = e;
  for (; s > 0; )
    n += r * (s % t), s = Math.floor(s / t), r = r / t;
  return n;
}
function* hd(e) {
  let t = 1;
  for (; ; )
    yield S2(t, e), t++;
}
class E2 {
  #t;
  #e;
  #n;
  #r;
  #s;
  #i;
  #a;
  #o;
  #c;
  #u;
  #l;
  constructor(t, n, r, s, i, o, a, u = 0.1, f = 10) {
    this.#u = o, this.#l = a, this.#e = Ln.lookAt(n, r, s, cn()), this.#i = Ln.perspective(i, o / a, u, f, cn()), this.#n = this.#i, this.#r = Ln.invert(this.#e, cn()), this.#a = Ln.invert(this.#i, cn()), this.#s = this.#a, this.#t = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((y) => y))(t.createUniform(yh, {
      view: this.#e,
      proj: this.#n,
      viewInv: this.#r,
      projInv: this.#s
    }), "uniform"), this.#o = hd(2), this.#c = hd(3);
  }
  jitter() {
    const [t, n] = [this.#o.next().value, this.#c.next().value], r = (t - 0.5) * 2 / this.#u, s = (n - 0.5) * 2 / this.#l, i = Ln.identity(cn());
    i[12] = r, i[13] = s;
    const o = Ln.mul(i, this.#i, cn()), a = Ln.invert(o, cn());
    this.#t.patch({
      proj: o,
      projInv: a
    });
  }
  updateView(t, n, r) {
    this.#e = Ln.lookAt(t, n, r, cn()), this.#r = Ln.invert(this.#e, cn()), this.#t.patch({
      view: this.#e,
      viewInv: this.#r
    });
  }
  updateProjection(t, n, r, s = 0.1, i = 100) {
    this.#u = n, this.#l = r, this.#i = Ln.perspective(t, n / r, s, i, cn()), this.#a = Ln.invert(this.#i, cn()), this.#t.patch({
      proj: this.#i,
      projInv: this.#a
    });
  }
  get cameraUniform() {
    return this.#t;
  }
}
const $2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  direction: N,
  color: N
}), "DirectionalLight"), tr = {
  SLIDER: 1,
  BACKGROUND: 2
}, md = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  distance: A,
  objectType: Ce,
  t: A
}), "HitInfo"), jo = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  t: A,
  distance: A,
  normal: O
}), "LineInfo"), yd = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  hit: ke,
  tMin: A,
  tMax: A
}), "BoxIntersection"), gd = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  origin: N,
  direction: N
}), "Ray"), gh = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  left: A,
  right: A,
  bottom: A,
  top: A
}), "SdfBbox"), _d = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(Fi({
  backgroundTexture: { texture: es(A) }
}), "rayMarchLayout"), Yr = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(Fi({
  currentTexture: {
    texture: es()
  },
  historyTexture: {
    texture: es()
  },
  outputTexture: {
    storageTexture: Bi("rgba8unorm", "write-only")
  }
}), "taaResolveLayout"), $a = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(Fi({
  currentTexture: {
    texture: es()
  }
}), "sampleLayout"), wd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r) => {
  "use gpu";
  const s = bs(__tsover_div(__tsover_sub(n, r), __tsover_add(n, r)), 2);
  return __tsover_add(s, __tsover_mul(__tsover_sub(1, s), bs(__tsover_sub(1, t), 5)));
}), {
  v: 2,
  name: "fresnelSchlick",
  ast: { params: [{ type: "i", name: "cosTheta" }, { type: "i", name: "ior1" }, { type: "i", name: "ior2" }], body: [0, [[13, "r0", [6, "std.pow", [[1, [1, "ior1", "-", "ior2"], "/", [1, "ior1", "+", "ior2"]], [5, "2"]]]], [10, [1, "r0", "+", [1, [1, [5, "1"], "-", "r0"], "*", [6, "std.pow", [[1, [5, "1"], "-", "cosTheta"], [5, "5"]]]]]]]] },
  externals: { "std.pow": () => bs }
}) && e.f)({}), bd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  return tc(Ms(t, -n));
}), {
  v: 2,
  name: "beerLambert",
  ast: { params: [{ type: "i", name: "sigma" }, { type: "i", name: "dist" }], body: [0, [[10, [6, "std.exp", [[6, "std.mul", ["sigma", [4, "-", "dist"]]]]]]]] },
  externals: { "std.exp": () => tc, "std.mul": () => Ms }
}) && e.f)({}), xd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n, r, s) => {
  "use gpu";
  const i = N(1).div(n), o = Ct(r, t).mul(i), a = Ct(s, t).mul(i), u = fe(o, a), f = se(o, a), y = se(u.x, u.y, u.z), S = fe(f.x, f.y, f.z), $ = yd();
  return $.hit = S >= y && S >= 0, $.tMin = y, $.tMax = S, $;
}), {
  v: 2,
  name: "intersectBox",
  ast: { params: [{ type: "i", name: "rayOrigin" }, { type: "i", name: "rayDirection" }, { type: "i", name: "boxMin" }, { type: "i", name: "boxMax" }], body: [0, [[13, "invDir", [6, [7, [6, "d.vec3f", [[5, "1"]]], "div"], ["rayDirection"]]], [13, "t1", [6, [7, [6, "std.sub", ["boxMin", "rayOrigin"]], "mul"], ["invDir"]]], [13, "t2", [6, [7, [6, "std.sub", ["boxMax", "rayOrigin"]], "mul"], ["invDir"]]], [13, "tMinVec", [6, "std.min", ["t1", "t2"]]], [13, "tMaxVec", [6, "std.max", ["t1", "t2"]]], [13, "tMin", [6, "std.max", [[7, "tMinVec", "x"], [7, "tMinVec", "y"], [7, "tMinVec", "z"]]]], [13, "tMax", [6, "std.min", [[7, "tMaxVec", "x"], [7, "tMaxVec", "y"], [7, "tMaxVec", "z"]]]], [13, "result", [6, "BoxIntersection", []]], [2, [7, "result", "hit"], "=", [3, [1, "tMax", ">=", "tMin"], "&&", [1, "tMax", ">=", [5, "0"]]]], [2, [7, "result", "tMin"], "=", "tMin"], [2, [7, "result", "tMax"], "=", "tMax"], [10, "result"]]] },
  externals: { "d.vec3f": () => N, "std.sub": () => Ct, "std.min": () => fe, "std.max": () => se, BoxIntersection: () => yd }
}) && e.f)({});
function vd(e, t, n) {
  return [0, 1].map(() => {
    const r = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(e.createTexture({
      size: [t, n],
      format: "rgba8unorm"
    }).$usage("storage", "sampled", "render"), "texture");
    return {
      write: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(r.createView(Bi("rgba8unorm")), "write"),
      sampled: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(r.createView(), "sampled")
    };
  });
}
function Td(e, t, n) {
  const r = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(e.createTexture({
    size: [t, n],
    format: "rgba16float"
  }).$usage("sampled", "render"), "texture");
  return {
    sampled: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(r.createView(), "sampled")
  };
}
const po = 64, Pa = 10, Pr = 1e-3, Sd = N(1), Ed = N(0.6), $d = 0.6, Pd = 10, Md = 0.6, Ma = 1.42, Ad = 3, Aa = 3, ho = 0.1, Ia = 0.5, Id = Pr * 5, yr = 0.024, Vn = 0.17, P2 = 0.08, M2 = 0.45, A2 = 0.9, Ud = 0.4, I2 = 0.9, U2 = -0.7, k2 = 1, O2 = -0.5, kd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  return __tsover_mul(__tsover_mul(__tsover_mul(30, n), n), __tsover_add(__tsover_mul(n, __tsover_sub(n, 2)), 1));
}), {
  v: 2,
  name: "quinticDerivative",
  ast: { params: [{ type: "i", name: "t" }], body: [0, [[10, [1, [1, [1, [5, "30"], "*", "t"], "*", "t"], "*", [1, [1, "t", "*", [1, "t", "-", [5, "2"]]], "+", [5, "1"]]]]]] },
  externals: {}
}) && e.f)({}), Os = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  return __tsover_mul(__tsover_mul(__tsover_mul(n, n), n), __tsover_add(__tsover_mul(n, __tsover_sub(__tsover_mul(n, 6), 15)), 10));
}), {
  v: 2,
  name: "quinticInterpolation",
  ast: { params: [{ type: "i", name: "t" }], body: [0, [[10, [1, [1, [1, "t", "*", "t"], "*", "t"], "*", [1, [1, "t", "*", [1, [1, "t", "*", [5, "6"]], "-", [5, "15"]]], "+", [5, "10"]]]]]] },
  externals: {}
}) && e.f)({}), De = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [H, H],
  H
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => t << n | t >>> 32 - n), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "x" }, { type: "i", name: "k" }], body: [0, [[10, [1, [1, "x", "<<", "k"], "|", [1, "x", ">>>", [1, [5, "32"], "-", "k"]]]]]] },
  externals: {}
}) && e.f)({})), "rotl"), Qt = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [H],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const r = 1065353216 | t & 8388607;
  return Cn(H, A)(r) - 1;
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "mantissa", [1, "value", "&", [5, "8388607"]]], [13, "bits", [1, [5, "1065353216"], "|", "mantissa"]], [13, "f", [6, [6, "std.bitcast", ["d.u32", "d.f32"]], ["bits"]]], [10, [1, "f", "-", [5, "1"]]]]] },
  externals: { "std.bitcast": () => Cn, "d.u32": () => H, "d.f32": () => A }
}) && e.f)({})), "u32To01F32"), we = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [H],
  H
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  {
    let n = t ^ t >>> 17;
    return n = Math.imul(n, 3982152891), n = n ^ n >>> 11, n = Math.imul(n, 2890668881), n = n ^ n >>> 15, n = Math.imul(n, 830770091), n = n ^ n >>> 14, n;
  }
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[11, [6, "std.isBeingTranspiled", []], [0, [[12, "x", [1, "value", "^", [1, "value", ">>>", [5, "17"]]]], [2, "x", "*=", [6, "d.u32", [[5, "3982152891"]]]], [2, "x", "^=", [1, "x", ">>>", [5, "11"]]], [2, "x", "*=", [6, "d.u32", [[5, "2890668881"]]]], [2, "x", "^=", [1, "x", ">>>", [5, "15"]]], [2, "x", "*=", [6, "d.u32", [[5, "830770091"]]]], [2, "x", "^=", [1, "x", ">>>", [5, "14"]]], [10, "x"]]], [0, [[12, "x", [1, "value", "^", [1, "value", ">>>", [5, "17"]]]], [2, "x", "=", [6, "Math.imul", ["x", [5, "3982152891"]]]], [2, "x", "=", [1, "x", "^", [1, "x", ">>>", [5, "11"]]]], [2, "x", "=", [6, "Math.imul", ["x", [5, "2890668881"]]]], [2, "x", "=", [1, "x", "^", [1, "x", ">>>", [5, "15"]]]], [2, "x", "=", [6, "Math.imul", ["x", [5, "830770091"]]]], [2, "x", "=", [1, "x", "^", [1, "x", ">>>", [5, "14"]]]], [10, "x"]]]]]] },
  externals: { "std.isBeingTranspiled": () => nn, "d.u32": () => H, "Math.imul": () => Math.imul }
}) && e.f)({})), "hash"), Gr = 1253408251, zs = 2900286023, qo = 3164612939, Od = 3645529909, Ds = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [A],
  H
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => we(Cn(A, H)(t) ^ Gr)), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[10, [6, "hash", [[1, [6, [6, "std.bitcast", ["d.f32", "d.u32"]], ["value"]], "^", "seedSaltX"]]]]]] },
  externals: { hash: () => we, "std.bitcast": () => Cn, "d.f32": () => A, "d.u32": () => H, seedSaltX: () => Gr }
}) && e.f)({})), "scrambleSeed"), Gs = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [O],
  yt
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const n = Cn(O, yt)(t);
  return yt(we(n.x ^ Gr), we(n.y ^ zs));
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "u32Value", [6, [6, "std.bitcast", ["d.vec2f", "d.vec2u"]], ["value"]]], [10, [6, "d.vec2u", [[6, "hash", [[1, [7, "u32Value", "x"], "^", "seedSaltX"]]], [6, "hash", [[1, [7, "u32Value", "y"], "^", "seedSaltY"]]]]]]]] },
  externals: { "std.bitcast": () => Cn, "d.vec2f": () => O, "d.vec2u": () => yt, hash: () => we, seedSaltX: () => Gr, seedSaltY: () => zs }
}) && e.f)({})), "scrambleSeed2"), Cs = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [N],
  oo
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const n = Cn(N, oo)(t);
  return oo(
    we(n.x ^ Gr),
    we(n.y ^ zs),
    we(n.z ^ qo)
  );
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "u32Value", [6, [6, "std.bitcast", ["d.vec3f", "d.vec3u"]], ["value"]]], [10, [6, "d.vec3u", [[6, "hash", [[1, [7, "u32Value", "x"], "^", "seedSaltX"]]], [6, "hash", [[1, [7, "u32Value", "y"], "^", "seedSaltY"]]], [6, "hash", [[1, [7, "u32Value", "z"], "^", "seedSaltZ"]]]]]]]] },
  externals: { "std.bitcast": () => Cn, "d.vec3f": () => N, "d.vec3u": () => oo, hash: () => we, seedSaltX: () => Gr, seedSaltY: () => zs, seedSaltZ: () => qo }
}) && e.f)({})), "scrambleSeed3"), Bs = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [Fe],
  ao
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const n = Cn(Fe, ao)(t);
  return ao(
    we(n.x ^ Gr),
    we(n.y ^ zs),
    we(n.z ^ qo),
    we(n.w ^ Od)
  );
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "u32Value", [6, [6, "std.bitcast", ["d.vec4f", "d.vec4u"]], ["value"]]], [10, [6, "d.vec4u", [[6, "hash", [[1, [7, "u32Value", "x"], "^", "seedSaltX"]]], [6, "hash", [[1, [7, "u32Value", "y"], "^", "seedSaltY"]]], [6, "hash", [[1, [7, "u32Value", "z"], "^", "seedSaltZ"]]], [6, "hash", [[1, [7, "u32Value", "w"], "^", "seedSaltW"]]]]]]]] },
  externals: { "std.bitcast": () => Cn, "d.vec4f": () => Fe, "d.vec4u": () => ao, hash: () => we, seedSaltX: () => Gr, seedSaltY: () => zs, seedSaltZ: () => qo, seedSaltW: () => Od }
}) && e.f)({})), "scrambleSeed4"), Au = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([], A), "randomGeneratorShell"), Kn = (e, t) => {
  throw new Error(`CPU implementation of ${e}:${t} is not available`);
};
(() => {
  const e = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(ui(O), "seed");
  return {
    seed: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(q([A])(/* @__PURE__ */ ((t) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(t.f = ((n) => {
      "use gpu";
      Kn("BPETER", "seed");
      const r = Ds(n);
      e.$ = __tsover_sub(__tsover_mul(O(Qt(we(r)), Qt(we(De(r, 16)))), 2), 1);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[11, [4, "!", [6, "std.isBeingTranspiled", []]], [0, [[6, "cpuImplNotAvailable", [[103, "BPETER"], [103, "seed"]]]]]], [13, "scrambled", [6, "scrambleSeed", ["value"]]], [2, [7, "seed", "$"], "=", [1, [1, [6, "d.vec2f", [[6, "u32To01F32", [[6, "hash", ["scrambled"]]]], [6, "u32To01F32", [[6, "hash", [[6, "rotl", ["scrambled", [5, "16"]]]]]]]]], "*", [5, "2"]], "-", [5, "1"]]]]] },
      externals: { "std.isBeingTranspiled": () => nn, cpuImplNotAvailable: () => Kn, scrambleSeed: () => Ds, seed: () => e, "d.vec2f": () => O, u32To01F32: () => Qt, hash: () => we, rotl: () => De }
    }) && t.f)({})), "seed"),
    seed2: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(q([O])(/* @__PURE__ */ ((t) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(t.f = ((n) => {
      "use gpu";
      Kn("BPETER", "seed2");
      const r = Gs(n);
      e.$ = __tsover_sub(__tsover_mul(O(
        Qt(we(r.x ^ r.y)),
        Qt(we(De(r.x, 16) ^ r.y))
      ), 2), 1);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[11, [4, "!", [6, "std.isBeingTranspiled", []]], [0, [[6, "cpuImplNotAvailable", [[103, "BPETER"], [103, "seed2"]]]]]], [13, "scrambled", [6, "scrambleSeed2", ["value"]]], [2, [7, "seed", "$"], "=", [1, [1, [6, "d.vec2f", [[6, "u32To01F32", [[6, "hash", [[1, [7, "scrambled", "x"], "^", [7, "scrambled", "y"]]]]]], [6, "u32To01F32", [[6, "hash", [[1, [6, "rotl", [[7, "scrambled", "x"], [5, "16"]]], "^", [7, "scrambled", "y"]]]]]]]], "*", [5, "2"]], "-", [5, "1"]]]]] },
      externals: { "std.isBeingTranspiled": () => nn, cpuImplNotAvailable: () => Kn, scrambleSeed2: () => Gs, seed: () => e, "d.vec2f": () => O, u32To01F32: () => Qt, hash: () => we, rotl: () => De }
    }) && t.f)({})), "seed2"),
    seed3: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(q([N])(/* @__PURE__ */ ((t) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(t.f = ((n) => {
      "use gpu";
      Kn("BPETER", "seed3");
      const r = Cs(n);
      e.$ = __tsover_sub(__tsover_mul(O(
        Qt(we(r.x ^ De(r.z, 16))),
        Qt(we(De(r.y, 16) ^ r.z))
      ), 2), 1);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[11, [4, "!", [6, "std.isBeingTranspiled", []]], [0, [[6, "cpuImplNotAvailable", [[103, "BPETER"], [103, "seed3"]]]]]], [13, "scrambled", [6, "scrambleSeed3", ["value"]]], [2, [7, "seed", "$"], "=", [1, [1, [6, "d.vec2f", [[6, "u32To01F32", [[6, "hash", [[1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]]]]]], [6, "u32To01F32", [[6, "hash", [[1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]]]]]]]], "*", [5, "2"]], "-", [5, "1"]]]]] },
      externals: { "std.isBeingTranspiled": () => nn, cpuImplNotAvailable: () => Kn, scrambleSeed3: () => Cs, seed: () => e, "d.vec2f": () => O, u32To01F32: () => Qt, hash: () => we, rotl: () => De }
    }) && t.f)({})), "seed3"),
    seed4: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((t) => t))(q([Fe])(/* @__PURE__ */ ((t) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(t.f = ((n) => {
      "use gpu";
      Kn("BPETER", "seed4");
      const r = Bs(n);
      e.$ = __tsover_sub(__tsover_mul(O(
        Qt(we(r.x ^ De(r.z, 16) ^ De(r.w, 8))),
        Qt(we(De(r.y, 16) ^ r.z ^ r.w))
      ), 2), 1);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[11, [4, "!", [6, "std.isBeingTranspiled", []]], [0, [[6, "cpuImplNotAvailable", [[103, "BPETER"], [103, "seed4"]]]]]], [13, "scrambled", [6, "scrambleSeed4", ["value"]]], [2, [7, "seed", "$"], "=", [1, [1, [6, "d.vec2f", [[6, "u32To01F32", [[6, "hash", [[1, [1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]], "^", [6, "rotl", [[7, "scrambled", "w"], [5, "8"]]]]]]]], [6, "u32To01F32", [[6, "hash", [[1, [1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]], "^", [7, "scrambled", "w"]]]]]]]], "*", [5, "2"]], "-", [5, "1"]]]]] },
      externals: { "std.isBeingTranspiled": () => nn, cpuImplNotAvailable: () => Kn, scrambleSeed4: () => Bs, seed: () => e, "d.vec2f": () => O, u32To01F32: () => Qt, hash: () => we, rotl: () => De }
    }) && t.f)({})), "seed4"),
    sample: Au(/* @__PURE__ */ ((t) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(t.f = (() => {
      "use gpu";
      Kn("BPETER", "sample");
      const n = ie(e.$, O(23.14077926, 232.61690225)), r = ie(e.$, O(54.47856553, 345.84153136));
      return e.$.x = Kr(__tsover_mul(fn(n), 136.8168)), e.$.y = Kr(__tsover_mul(fn(r), 534.7645)), e.$.y;
    }), {
      v: 2,
      name: void 0,
      ast: { params: [], body: [0, [[11, [4, "!", [6, "std.isBeingTranspiled", []]], [0, [[6, "cpuImplNotAvailable", [[103, "BPETER"], [103, "sample"]]]]]], [13, "a", [6, "std.dot", [[7, "seed", "$"], [6, "d.vec2f", [[5, "23.14077926"], [5, "232.61690225"]]]]]], [13, "b", [6, "std.dot", [[7, "seed", "$"], [6, "d.vec2f", [[5, "54.47856553"], [5, "345.84153136"]]]]]], [2, [7, [7, "seed", "$"], "x"], "=", [6, "std.fract", [[1, [6, "std.cos", ["a"]], "*", [5, "136.8168"]]]]], [2, [7, [7, "seed", "$"], "y"], "=", [6, "std.fract", [[1, [6, "std.cos", ["b"]], "*", [5, "534.7645"]]]]], [10, [7, [7, "seed", "$"], "y"]]]] },
      externals: { "std.isBeingTranspiled": () => nn, cpuImplNotAvailable: () => Kn, "std.dot": () => ie, seed: () => e, "d.vec2f": () => O, "std.fract": () => Kr, "std.cos": () => fn }
    }) && t.f)({})).$name("sample")
  };
})();
const z2 = (() => {
  const e = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(ui(yt), "gpuSeed");
  let t = yt();
  function n(s) {
    t = s;
  }
  const r = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(q(
    [],
    H
  )(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = (() => {
    {
      const i = t[0];
      let o = t[1];
      return o ^= i, n(yt(De(i, 26) ^ o ^ o << 9, De(o, 13))), Math.imul(De(Math.imul(t[0], 2654435771), 5), 5);
    }
  }), {
    v: 2,
    name: void 0,
    ast: { params: [], body: [0, [[11, [6, "std.isBeingTranspiled", []], [0, [[13, "s0", [8, [7, "gpuSeed", "$"], [5, "0"]]], [12, "s1", [8, [7, "gpuSeed", "$"], [5, "1"]]], [2, "s1", "^=", "s0"], [2, [8, [7, "gpuSeed", "$"], [5, "0"]], "=", [1, [1, [6, "rotl", ["s0", [5, "26"]]], "^", "s1"], "^", [1, "s1", "<<", [5, "9"]]]], [2, [8, [7, "gpuSeed", "$"], [5, "1"]], "=", [6, "rotl", ["s1", [5, "13"]]]], [10, [1, [6, "rotl", [[1, [8, [7, "gpuSeed", "$"], [5, "0"]], "*", [5, "2654435771"]], [5, "5"]]], "*", [5, "5"]]]]], [0, [[13, "s0", [8, "cpuSeed", [5, "0"]]], [12, "s1", [8, "cpuSeed", [5, "1"]]], [2, "s1", "^=", "s0"], [6, "updateCpuSeed", [[6, "d.vec2u", [[1, [1, [6, "rotl", ["s0", [5, "26"]]], "^", "s1"], "^", [1, "s1", "<<", [5, "9"]]], [6, "rotl", ["s1", [5, "13"]]]]]]], [10, [6, "Math.imul", [[6, "rotl", [[6, "Math.imul", [[8, "cpuSeed", [5, "0"]], [5, "2654435771"]]], [5, "5"]]], [5, "5"]]]]]]]]] },
    externals: { "std.isBeingTranspiled": () => nn, gpuSeed: () => e, rotl: () => De, cpuSeed: () => t, updateCpuSeed: () => n, "d.vec2u": () => yt, "Math.imul": () => Math.imul }
  }) && s.f)({})), "next");
  return {
    seed: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(q([A])(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = ((i) => {
      const o = Ds(i), a = yt(we(o), we(De(o, 16)));
      n(a);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed", ["value"]]], [13, "newSeed", [6, "d.vec2u", [[6, "hash", ["scrambled"]], [6, "hash", [[6, "rotl", ["scrambled", [5, "16"]]]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", [6, "d.vec2u", ["newSeed"]]]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed: () => Ds, "d.vec2u": () => yt, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && s.f)({})), "seed"),
    seed2: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(q([O])(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = ((i) => {
      const o = Gs(i), a = yt(
        we(o.x ^ o.y),
        we(De(o.x, 16) ^ o.y)
      );
      n(a);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed2", ["value"]]], [13, "newSeed", [6, "d.vec2u", [[6, "hash", [[1, [7, "scrambled", "x"], "^", [7, "scrambled", "y"]]]], [6, "hash", [[1, [6, "rotl", [[7, "scrambled", "x"], [5, "16"]]], "^", [7, "scrambled", "y"]]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", [6, "d.vec2u", ["newSeed"]]]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed2: () => Gs, "d.vec2u": () => yt, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && s.f)({})), "seed2"),
    seed3: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(q([N])(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = ((i) => {
      const o = Cs(i), a = yt(
        we(o.x ^ De(o.z, 16)),
        we(De(o.y, 16) ^ o.z)
      );
      n(a);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed3", ["value"]]], [13, "newSeed", [6, "d.vec2u", [[6, "hash", [[1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]]]], [6, "hash", [[1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", [6, "d.vec2u", ["newSeed"]]]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed3: () => Cs, "d.vec2u": () => yt, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && s.f)({})), "seed3"),
    seed4: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(q([Fe])(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = ((i) => {
      const o = Bs(i), a = yt(
        we(o.x ^ De(o.z, 16) ^ De(o.w, 8)),
        we(De(o.y, 16) ^ o.z ^ o.w)
      );
      n(a);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed4", ["value"]]], [13, "newSeed", [6, "d.vec2u", [[6, "hash", [[1, [1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]], "^", [6, "rotl", [[7, "scrambled", "w"], [5, "8"]]]]]], [6, "hash", [[1, [1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]], "^", [7, "scrambled", "w"]]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", [6, "d.vec2u", ["newSeed"]]]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed4: () => Bs, "d.vec2u": () => yt, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && s.f)({})), "seed4"),
    sample: Au(/* @__PURE__ */ ((s) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(s.f = (() => {
      "use gpu";
      const i = r();
      return Qt(i);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [], body: [0, [[13, "r", [6, "next", []]], [10, [6, "u32To01F32", ["r"]]]]] },
      externals: { next: () => r, u32To01F32: () => Qt }
    }) && s.f)({})).$name("sample")
  };
})();
(() => {
  const e = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(ui(H), "gpuSeed");
  let t = H() | 0;
  function n(i) {
    t = i | 0;
  }
  const r = 1664525, s = 1013904223;
  return {
    seed: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(q([A])(/* @__PURE__ */ ((i) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(i.f = ((o) => {
      const a = Ds(o), u = we(a) ^ we(De(a, 16));
      n(u);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed", ["value"]]], [13, "newSeed", [1, [6, "hash", ["scrambled"]], "^", [6, "hash", [[6, "rotl", ["scrambled", [5, "16"]]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", "newSeed"]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed: () => Ds, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && i.f)({})), "seed"),
    seed2: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(q([O])(/* @__PURE__ */ ((i) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(i.f = ((o) => {
      const a = Gs(o), u = we(a.x ^ a.y) ^ we(De(a.x, 16) ^ a.y);
      n(u);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed2", ["value"]]], [13, "newSeed", [1, [6, "hash", [[1, [7, "scrambled", "x"], "^", [7, "scrambled", "y"]]]], "^", [6, "hash", [[1, [6, "rotl", [[7, "scrambled", "x"], [5, "16"]]], "^", [7, "scrambled", "y"]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", "newSeed"]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed2: () => Gs, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && i.f)({})), "seed2"),
    seed3: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(q([N])(/* @__PURE__ */ ((i) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(i.f = ((o) => {
      const a = Cs(o), u = we(a.x ^ De(a.z, 16)) ^ we(De(a.y, 16) ^ a.z);
      n(u);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed3", ["value"]]], [13, "newSeed", [1, [6, "hash", [[1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]]]], "^", [6, "hash", [[1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", "newSeed"]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed3: () => Cs, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && i.f)({})), "seed3"),
    seed4: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((i) => i))(q([Fe])(/* @__PURE__ */ ((i) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(i.f = ((o) => {
      const a = Bs(o), u = we(a.x ^ De(a.z, 16) ^ De(a.w, 8)) ^ we(De(a.y, 16) ^ a.z ^ a.w);
      n(u);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [{ type: "i", name: "value" }], body: [0, [[13, "scrambled", [6, "scrambleSeed4", ["value"]]], [13, "newSeed", [1, [6, "hash", [[1, [1, [7, "scrambled", "x"], "^", [6, "rotl", [[7, "scrambled", "z"], [5, "16"]]]], "^", [6, "rotl", [[7, "scrambled", "w"], [5, "8"]]]]]], "^", [6, "hash", [[1, [1, [6, "rotl", [[7, "scrambled", "y"], [5, "16"]]], "^", [7, "scrambled", "z"]], "^", [7, "scrambled", "w"]]]]]], [11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", "newSeed"]]], [0, [[6, "updateCpuSeed", ["newSeed"]]]]]]] },
      externals: { scrambleSeed4: () => Bs, hash: () => we, rotl: () => De, "std.isBeingTranspiled": () => nn, gpuSeed: () => e, updateCpuSeed: () => n }
    }) && i.f)({})), "seed4"),
    sample: Au(/* @__PURE__ */ ((i) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(i.f = (() => {
      "use gpu";
      return n(__tsover_add(Math.imul(r, t), s)), Qt(t);
    }), {
      v: 2,
      name: void 0,
      ast: { params: [], body: [0, [[11, [6, "std.isBeingTranspiled", []], [0, [[2, [7, "gpuSeed", "$"], "=", [1, [1, "multiplier", "*", [7, "gpuSeed", "$"]], "+", "increment"]], [10, [6, "u32To01F32", [[7, "gpuSeed", "$"]]]]]], [0, [[6, "updateCpuSeed", [[1, [6, "Math.imul", ["multiplier", "cpuSeed"]], "+", "increment"]]], [10, [6, "u32To01F32", ["cpuSeed"]]]]]]]] },
      externals: { "std.isBeingTranspiled": () => nn, gpuSeed: () => e, multiplier: () => r, increment: () => s, u32To01F32: () => Qt, updateCpuSeed: () => n, "Math.imul": () => Math.imul, cpuSeed: () => t }
    }) && i.f)({})).$name("sample")
  };
})();
const D2 = z2, Ne = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(us(D2), "randomGeneratorSlot"), Cr = Math.PI * 2, Ua = 1e-7, Br = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))($t((e) => {
  Ne.$[e] || console.warn(`Called \`randf.${e}\`, but it wasn't provided`);
}), "warnIfNotProvided"), G2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([A])(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  Br("seed"), Ne.$.seed && Ne.$.seed(t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "seed" }], body: [0, [[6, "warnIfNotProvided", [[103, "seed"]]], [105, [7, [7, "randomGeneratorSlot", "$"], "seed"], [6, [7, [7, "randomGeneratorSlot", "$"], "seed"], ["seed"]], [4, "void", [5, "0"]]]]] },
  externals: { warnIfNotProvided: () => Br, randomGeneratorSlot: () => Ne }
}) && e.f)({})), "randSeed"), gc = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([O])(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  Br("seed2"), Ne.$.seed2 && Ne.$.seed2(t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "seed" }], body: [0, [[6, "warnIfNotProvided", [[103, "seed2"]]], [105, [7, [7, "randomGeneratorSlot", "$"], "seed2"], [6, [7, [7, "randomGeneratorSlot", "$"], "seed2"], ["seed"]], [4, "void", [5, "0"]]]]] },
  externals: { warnIfNotProvided: () => Br, randomGeneratorSlot: () => Ne }
}) && e.f)({})), "randSeed2"), _c = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([N])(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  Br("seed3"), Ne.$.seed3 && Ne.$.seed3(t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "seed" }], body: [0, [[6, "warnIfNotProvided", [[103, "seed3"]]], [105, [7, [7, "randomGeneratorSlot", "$"], "seed3"], [6, [7, [7, "randomGeneratorSlot", "$"], "seed3"], ["seed"]], [4, "void", [5, "0"]]]]] },
  externals: { warnIfNotProvided: () => Br, randomGeneratorSlot: () => Ne }
}) && e.f)({})), "randSeed3"), C2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q([Fe])(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  Br("seed4"), Ne.$.seed4 && Ne.$.seed4(t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "seed" }], body: [0, [[6, "warnIfNotProvided", [[103, "seed4"]]], [105, [7, [7, "randomGeneratorSlot", "$"], "seed4"], [6, [7, [7, "randomGeneratorSlot", "$"], "seed4"], ["seed"]], [4, "void", [5, "0"]]]]] },
  externals: { warnIfNotProvided: () => Br, randomGeneratorSlot: () => Ne }
}) && e.f)({})), "randSeed4"), B2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => Ne.$.sample()), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[10, [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]]]] },
  externals: { randomGeneratorSlot: () => Ne }
}) && e.f)({})), "randFloat01"), N2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  N
)(
  /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => N(
    Ne.$.sample(),
    Ne.$.sample(),
    Ne.$.sample()
  )), {
    v: 2,
    name: void 0,
    ast: { params: [], body: [0, [[10, [6, "d.vec3f", [[6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]]]]]] },
    externals: { "d.vec3f": () => N, randomGeneratorSlot: () => Ne }
  }) && e.f)({})
), "randInUnitCube"), L2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => {
  const t = H(Ne.$.sample() * 6), n = t % 3, r = N();
  return r[n] = A(Us(0, 1, t > 2)), r[(n + 1) % 3] = Ne.$.sample(), r[(n + 2) % 3] = Ne.$.sample(), r;
}), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[13, "face", [6, "d.u32", [[1, [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], "*", [5, "6"]]]]], [13, "axis", [1, "face", "%", [5, "3"]]], [13, "result", [6, "d.vec3f", []]], [2, [8, "result", "axis"], "=", [6, "d.f32", [[6, "select", [[5, "0"], [5, "1"], [1, "face", ">", [5, "2"]]]]]]], [2, [8, "result", [1, [1, "axis", "+", [5, "1"]], "%", [5, "3"]]], "=", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]], [2, [8, "result", [1, [1, "axis", "+", [5, "2"]], "%", [5, "3"]]], "=", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]], [10, "result"]]] },
  externals: { "d.u32": () => H, randomGeneratorSlot: () => Ne, "d.vec3f": () => N, "d.f32": () => A, select: () => Us }
}) && e.f)({})), "randOnUnitCube"), R2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  O
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => {
  const t = dn(Ne.$.sample()), n = Ne.$.sample() * Cr;
  return O(fn(n) * t, gn(n) * t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[13, "radius", [6, "sqrt", [[6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]]]], [13, "angle", [1, [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], "*", "TWO_PI"]], [10, [6, "d.vec2f", [[1, [6, "cos", ["angle"]], "*", "radius"], [1, [6, "sin", ["angle"]], "*", "radius"]]]]]] },
  externals: { sqrt: () => dn, randomGeneratorSlot: () => Ne, TWO_PI: () => Cr, "d.vec2f": () => O, cos: () => fn, sin: () => gn }
}) && e.f)({})), "randInUnitCircle"), wc = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  O
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => {
  const t = Ne.$.sample() * Cr;
  return O(fn(t), gn(t));
}), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[13, "angle", [1, [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], "*", "TWO_PI"]], [10, [6, "d.vec2f", [[6, "cos", ["angle"]], [6, "sin", ["angle"]]]]]]] },
  externals: { randomGeneratorSlot: () => Ne, TWO_PI: () => Cr, "d.vec2f": () => O, cos: () => fn, sin: () => gn }
}) && e.f)({})), "randOnUnitCircle"), bc = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => {
  "use gpu";
  const t = Ne.$.sample(), n = N(Hs(0, 1), Hs(0, 1), Hs(0, 1)), r = yn(n);
  return __tsover_mul(r, t ** 0.33);
}), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[13, "u", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]], [13, "v", [6, "d.vec3f", [[6, "randNormal", [[5, "0"], [5, "1"]]], [6, "randNormal", [[5, "0"], [5, "1"]]], [6, "randNormal", [[5, "0"], [5, "1"]]]]]], [13, "vNorm", [6, "normalize", ["v"]]], [10, [1, "vNorm", "*", [1, "u", "**", [5, "0.33"]]]]]] },
  externals: { randomGeneratorSlot: () => Ne, "d.vec3f": () => N, randNormal: () => Hs, normalize: () => yn }
}) && e.f)({})), "randInUnitSphere"), di = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => {
  const t = 2 * Ne.$.sample() - 1, n = dn(1 - t * t), r = Cr * Ne.$.sample(), s = fn(r) * n, i = gn(r) * n;
  return N(s, i, t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[13, "z", [1, [1, [5, "2"], "*", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]], "-", [5, "1"]]], [13, "oneMinusZSq", [6, "sqrt", [[1, [5, "1"], "-", [1, "z", "*", "z"]]]]], [13, "theta", [1, "TWO_PI", "*", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]]], [13, "x", [1, [6, "cos", ["theta"]], "*", "oneMinusZSq"]], [13, "y", [1, [6, "sin", ["theta"]], "*", "oneMinusZSq"]], [10, [6, "d.vec3f", ["x", "y", "z"]]]]] },
  externals: { randomGeneratorSlot: () => Ne, sqrt: () => dn, TWO_PI: () => Cr, cos: () => fn, sin: () => gn, "d.vec3f": () => N }
}) && e.f)({})), "randOnUnitSphere"), F2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [N],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  const n = bc(), r = ie(t, n);
  return __tsover_mul(ht(r), n);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "normal" }], body: [0, [[13, "value", [6, "randInUnitSphere", []]], [13, "alignment", [6, "dot", ["normal", "value"]]], [10, [1, [6, "sign", ["alignment"]], "*", "value"]]]] },
  externals: { randInUnitSphere: () => bc, dot: () => ie, sign: () => ht }
}) && e.f)({})), "randInUnitHemisphere"), Y2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [N],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  const n = di(), r = ie(t, n);
  return __tsover_mul(ht(r), n);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "normal" }], body: [0, [[13, "value", [6, "randOnUnitSphere", []]], [13, "alignment", [6, "dot", ["normal", "value"]]], [10, [1, [6, "sign", ["alignment"]], "*", "value"]]]] },
  externals: { randOnUnitSphere: () => di, dot: () => ie, sign: () => ht }
}) && e.f)({})), "randOnUnitHemisphere"), Ir = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (() => Ne.$.sample() * (1 - 2 * Ua) + Ua), {
  v: 2,
  name: void 0,
  ast: { params: [], body: [0, [[10, [1, [1, [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []], "*", [1, [5, "1"], "-", [1, [5, "2"], "*", "EPS"]]], "+", "EPS"]]]] },
  externals: { randomGeneratorSlot: () => Ne, EPS: () => Ua }
}) && e.f)({})), "randUniformExclusive"), Hs = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [A, A],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  const r = Cr * Ir();
  return dn(-2 * ai(Ir())) * gn(r) * n + t;
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "mu" }, { type: "i", name: "sigma" }], body: [0, [[13, "theta", [1, "TWO_PI", "*", [6, "randUniformExclusive", []]]], [13, "R", [6, "sqrt", [[1, [4, "-", [5, "2"]], "*", [6, "log", [[6, "randUniformExclusive", []]]]]]]], [10, [1, [1, [1, "R", "*", [6, "sin", ["theta"]]], "*", "sigma"], "+", "mu"]]]] },
  externals: { TWO_PI: () => Cr, randUniformExclusive: () => Ir, sqrt: () => dn, log: () => ai, sin: () => gn }
}) && e.f)({})), "randNormal"), V2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [A],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const n = Ir();
  return -1 / t * ai(n);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "rate" }], body: [0, [[13, "u", [6, "randUniformExclusive", []]], [10, [1, [1, [4, "-", [5, "1"]], "/", "rate"], "*", [6, "log", ["u"]]]]]] },
  externals: { randUniformExclusive: () => Ir, log: () => ai }
}) && e.f)({})), "randExponential"), W2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [A, A],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  const r = Ir();
  return t + n * nc(Math.PI * (r - 0.5));
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "x0" }, { type: "i", name: "gamma" }], body: [0, [[13, "u", [6, "randUniformExclusive", []]], [10, [1, "x0", "+", [1, "gamma", "*", [6, "tan", [[1, "Math.PI", "*", [1, "u", "-", [5, "0.5"]]]]]]]]]] },
  externals: { randUniformExclusive: () => Ir, tan: () => nc, "Math.PI": () => Math.PI }
}) && e.f)({})), "randCauchy"), j2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [A],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  const n = Ne.$.sample();
  return ml(n, t);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "p" }], body: [0, [[13, "u", [6, [7, [7, "randomGeneratorSlot", "$"], "sample"], []]], [10, [6, "step", ["u", "p"]]]]] },
  externals: { randomGeneratorSlot: () => Ne, step: () => ml }
}) && e.f)({})), "randBernoulli"), q2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [Wt],
  O
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  return gc(__tsover_mul(1e-3, O(t))), wc();
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[6, "randSeed2", [[1, [5, "0.001"], "*", [6, "d.vec2f", ["pos"]]]]], [10, [6, "randOnUnitCircle", []]]]] },
  externals: { randSeed2: () => gc, "d.vec2f": () => O, randOnUnitCircle: () => wc }
}) && e.f)({})), "computeJunctionGradient"), er = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(us(q2), "getJunctionGradientSlot");
q(
  [O],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  const n = Wt(ts(t)), r = Kr(t), s = Os(r), i = er.$(n), o = er.$(__tsover_add(n, Wt(1, 0))), a = er.$(__tsover_add(n, Wt(0, 1))), u = er.$(__tsover_add(n, Wt(1, 1))), f = ie(i, __tsover_sub(r, O(0, 0))), y = ie(o, __tsover_sub(r, O(1, 0))), S = ie(a, __tsover_sub(r, O(0, 1))), $ = ie(u, __tsover_sub(r, O(1, 1)));
  return __tsover_add(__tsover_add(__tsover_add(f, __tsover_mul(s.x, __tsover_sub(y, f))), __tsover_mul(s.y, __tsover_sub(S, f))), __tsover_mul(__tsover_mul(s.x, s.y), __tsover_add(__tsover_sub(__tsover_sub(f, y), S), $)));
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[13, "i", [6, "d.vec2i", [[6, "floor", ["pos"]]]]], [13, "f", [6, "fract", ["pos"]]], [13, "u", [6, "quinticInterpolation", ["f"]]], [13, "ga", [6, [7, "getJunctionGradientSlot", "$"], ["i"]]], [13, "gb", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "1"], [5, "0"]]]]]]], [13, "gc", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "0"], [5, "1"]]]]]]], [13, "gd", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "1"], [5, "1"]]]]]]], [13, "va", [6, "dot", ["ga", [1, "f", "-", [6, "d.vec2f", [[5, "0"], [5, "0"]]]]]]], [13, "vb", [6, "dot", ["gb", [1, "f", "-", [6, "d.vec2f", [[5, "1"], [5, "0"]]]]]]], [13, "vc", [6, "dot", ["gc", [1, "f", "-", [6, "d.vec2f", [[5, "0"], [5, "1"]]]]]]], [13, "vd", [6, "dot", ["gd", [1, "f", "-", [6, "d.vec2f", [[5, "1"], [5, "1"]]]]]]], [13, "noise", [1, [1, [1, "va", "+", [1, [7, "u", "x"], "*", [1, "vb", "-", "va"]]], "+", [1, [7, "u", "y"], "*", [1, "vc", "-", "va"]]], "+", [1, [1, [7, "u", "x"], "*", [7, "u", "y"]], "*", [1, [1, [1, "va", "-", "vb"], "-", "vc"], "+", "vd"]]]], [10, "noise"]]] },
  externals: { "d.vec2i": () => Wt, floor: () => ts, fract: () => Kr, quinticInterpolation: () => Os, getJunctionGradientSlot: () => er, dot: () => ie, "d.vec2f": () => O }
}) && e.f)({}));
q(
  [O],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  const n = Wt(ts(t)), r = Kr(t), s = Os(r), i = kd(r), o = er.$(n), a = er.$(__tsover_add(n, Wt(1, 0))), u = er.$(__tsover_add(n, Wt(0, 1))), f = er.$(__tsover_add(n, Wt(1, 1))), y = ie(o, __tsover_sub(r, O(0, 0))), S = ie(a, __tsover_sub(r, O(1, 0))), $ = ie(u, __tsover_sub(r, O(0, 1))), C = ie(f, __tsover_sub(r, O(1, 1))), z = __tsover_add(__tsover_add(__tsover_add(y, __tsover_mul(s.x, __tsover_sub(S, y))), __tsover_mul(s.y, __tsover_sub($, y))), __tsover_mul(__tsover_mul(s.x, s.y), __tsover_add(__tsover_sub(__tsover_sub(y, S), $), C))), k = __tsover_add(__tsover_add(__tsover_add(__tsover_add(o, __tsover_mul(s.x, __tsover_sub(a, o))), __tsover_mul(s.y, __tsover_sub(u, o))), __tsover_mul(__tsover_mul(s.x, s.y), __tsover_add(__tsover_sub(__tsover_sub(o, a), u), f))), __tsover_mul(i, __tsover_sub(__tsover_add(__tsover_mul(s.yx, __tsover_add(__tsover_sub(__tsover_sub(y, S), $), C)), O(S, $)), y)));
  return N(z, k);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[13, "i", [6, "d.vec2i", [[6, "floor", ["pos"]]]]], [13, "f", [6, "fract", ["pos"]]], [13, "u", [6, "quinticInterpolation", ["f"]]], [13, "du", [6, "quinticDerivative", ["f"]]], [13, "ga", [6, [7, "getJunctionGradientSlot", "$"], ["i"]]], [13, "gb", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "1"], [5, "0"]]]]]]], [13, "gc", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "0"], [5, "1"]]]]]]], [13, "gd", [6, [7, "getJunctionGradientSlot", "$"], [[1, "i", "+", [6, "d.vec2i", [[5, "1"], [5, "1"]]]]]]], [13, "va", [6, "dot", ["ga", [1, "f", "-", [6, "d.vec2f", [[5, "0"], [5, "0"]]]]]]], [13, "vb", [6, "dot", ["gb", [1, "f", "-", [6, "d.vec2f", [[5, "1"], [5, "0"]]]]]]], [13, "vc", [6, "dot", ["gc", [1, "f", "-", [6, "d.vec2f", [[5, "0"], [5, "1"]]]]]]], [13, "vd", [6, "dot", ["gd", [1, "f", "-", [6, "d.vec2f", [[5, "1"], [5, "1"]]]]]]], [13, "noise", [1, [1, [1, "va", "+", [1, [7, "u", "x"], "*", [1, "vb", "-", "va"]]], "+", [1, [7, "u", "y"], "*", [1, "vc", "-", "va"]]], "+", [1, [1, [7, "u", "x"], "*", [7, "u", "y"]], "*", [1, [1, [1, "va", "-", "vb"], "-", "vc"], "+", "vd"]]]], [13, "grad", [1, [1, [1, [1, "ga", "+", [1, [7, "u", "x"], "*", [1, "gb", "-", "ga"]]], "+", [1, [7, "u", "y"], "*", [1, "gc", "-", "ga"]]], "+", [1, [1, [7, "u", "x"], "*", [7, "u", "y"]], "*", [1, [1, [1, "ga", "-", "gb"], "-", "gc"], "+", "gd"]]], "+", [1, "du", "*", [1, [1, [1, [7, "u", "yx"], "*", [1, [1, [1, "va", "-", "vb"], "-", "vc"], "+", "vd"]], "+", [6, "d.vec2f", ["vb", "vc"]]], "-", "va"]]]], [10, [6, "d.vec3f", ["noise", "grad"]]]]] },
  externals: { "d.vec2i": () => Wt, floor: () => ts, fract: () => Kr, quinticInterpolation: () => Os, quinticDerivative: () => kd, getJunctionGradientSlot: () => er, dot: () => ie, "d.vec2f": () => O, "d.vec3f": () => N }
}) && e.f)({}));
kn(O);
kn(O);
const X2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [yc],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  return _c(__tsover_mul(1e-3, N(t))), di();
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[6, "randSeed3", [[1, [5, "0.001"], "*", [6, "d.vec3f", ["pos"]]]]], [10, [6, "randOnUnitSphere", []]]]] },
  externals: { randSeed3: () => _c, "d.vec3f": () => N, randOnUnitSphere: () => di }
}) && e.f)({})), "computeJunctionGradient"), zd = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(us(X2), "getJunctionGradientSlot"), fr = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = __tsover_sub(t, n), s = zd.$(yc(n));
  return ie(r, s);
}), {
  v: 2,
  name: "dotProdGrid",
  ast: { params: [{ type: "i", name: "pos" }, { type: "i", name: "junction" }], body: [0, [[13, "relative", [1, "pos", "-", "junction"]], [13, "gridVector", [6, [7, "getJunctionGradientSlot", "$"], [[6, "d.vec3i", ["junction"]]]]], [10, [6, "dot", ["relative", "gridVector"]]]]] },
  externals: { getJunctionGradientSlot: () => zd, "d.vec3i": () => yc, dot: () => ie }
}) && e.f)({});
q(
  [N],
  A
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t) => {
  "use gpu";
  const n = ts(t), r = fr(t, n), s = fr(t, __tsover_add(n, N(0, 0, 1))), i = fr(t, __tsover_add(n, N(0, 1, 0))), o = fr(t, __tsover_add(n, N(0, 1, 1))), a = fr(t, __tsover_add(n, N(1, 0, 0))), u = fr(t, __tsover_add(n, N(1, 0, 1))), f = fr(t, __tsover_add(n, N(1, 1, 0))), y = fr(t, __tsover_add(n, N(1, 1, 1))), S = __tsover_sub(t, n), $ = Os(S), C = mt(r, s, $.z), z = mt(i, o, $.z), k = mt(a, u, $.z), U = mt(f, y, $.z), Y = mt(C, z, $.y), F = mt(k, U, $.y);
  return mt(Y, F, $.x);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[13, "minJunction", [6, "floor", ["pos"]]], [13, "xyz", [6, "dotProdGrid", ["pos", "minJunction"]]], [13, "xyZ", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "0"], [5, "0"], [5, "1"]]]]]]], [13, "xYz", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "0"], [5, "1"], [5, "0"]]]]]]], [13, "xYZ", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "0"], [5, "1"], [5, "1"]]]]]]], [13, "Xyz", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "1"], [5, "0"], [5, "0"]]]]]]], [13, "XyZ", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "1"], [5, "0"], [5, "1"]]]]]]], [13, "XYz", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "1"], [5, "1"], [5, "0"]]]]]]], [13, "XYZ", [6, "dotProdGrid", ["pos", [1, "minJunction", "+", [6, "d.vec3f", [[5, "1"], [5, "1"], [5, "1"]]]]]]], [13, "partial", [1, "pos", "-", "minJunction"]], [13, "smoothPartial", [6, "quinticInterpolation", ["partial"]]], [13, "xy", [6, "mix", ["xyz", "xyZ", [7, "smoothPartial", "z"]]]], [13, "xY", [6, "mix", ["xYz", "xYZ", [7, "smoothPartial", "z"]]]], [13, "Xy", [6, "mix", ["Xyz", "XyZ", [7, "smoothPartial", "z"]]]], [13, "XY", [6, "mix", ["XYz", "XYZ", [7, "smoothPartial", "z"]]]], [13, "x", [6, "mix", ["xy", "xY", [7, "smoothPartial", "y"]]]], [13, "X", [6, "mix", ["Xy", "XY", [7, "smoothPartial", "y"]]]], [10, [6, "mix", ["x", "X", [7, "smoothPartial", "x"]]]]]] },
  externals: { floor: () => ts, dotProdGrid: () => fr, "d.vec3f": () => N, quinticInterpolation: () => Os, mix: () => mt }
}) && e.f)({}));
kn(N);
kn(N);
const Xo = {
  seed: G2,
  seed2: gc,
  seed3: _c,
  seed4: C2,
  sample: B2,
  sampleExclusive: Ir,
  normal: Hs,
  exponential: V2,
  cauchy: W2,
  bernoulli: j2,
  inUnitCircle: R2,
  onUnitCircle: wc,
  inUnitCube: N2,
  onUnitCube: L2,
  inHemisphere: F2,
  onHemisphere: Y2,
  inUnitSphere: bc,
  onUnitSphere: di
};
class H2 {
  canvas;
  mouseX = 1;
  targetMouseX = 1;
  isMouseDown = !1;
  constructor(t) {
    this.canvas = t, this.setupEventListeners();
  }
  setupEventListeners() {
    this.canvas.addEventListener("mouseup", () => {
      this.isMouseDown = !1;
    }), this.canvas.addEventListener("mouseleave", () => {
      this.isMouseDown = !1;
    }), this.canvas.addEventListener("mousedown", (t) => {
      this.handlePointerDown(t.clientX);
    }), this.canvas.addEventListener("mousemove", (t) => {
      this.isMouseDown && this.handlePointerMove(t.clientX);
    }), this.canvas.addEventListener("touchstart", (t) => {
      t.preventDefault();
      const n = t.touches[0];
      this.handlePointerDown(n.clientX);
    }), this.canvas.addEventListener("touchmove", (t) => {
      if (t.preventDefault(), !this.isMouseDown) return;
      const n = t.touches[0];
      this.handlePointerMove(n.clientX);
    }), this.canvas.addEventListener("touchend", (t) => {
      t.preventDefault(), this.isMouseDown = !1;
    });
  }
  handlePointerDown(t) {
    this.isMouseDown = !0, this.updateTargetMouseX(t);
  }
  handlePointerMove(t) {
    this.updateTargetMouseX(t);
  }
  updateTargetMouseX(t) {
    const n = this.canvas.getBoundingClientRect(), r = Math.min(n.width, n.height), s = n.left + (n.width - r) / 2, i = (t - s) / r, o = Math.max(M2, Math.min(A2, i));
    this.targetMouseX = (o - Ud) / (I2 - Ud) * (k2 - U2) + O2;
  }
  update() {
    this.isMouseDown && (this.mouseX += (this.targetMouseX - this.mouseX) * P2);
  }
  get currentMouseX() {
    return this.mouseX;
  }
  get isPointerDown() {
    return this.isMouseDown;
  }
}
const K2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(ph({
  workgroupSize: [16, 16],
  in: {
    gid: Vt.globalInvocationId
  }
})(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (({ gid: t }) => {
  const n = co(Yr.$.currentTexture, yt(t.xy), 0), r = co(Yr.$.historyTexture, yt(t.xy), 0);
  let s = N(9999), i = N(-9999);
  const o = Yo(Yr.$.currentTexture);
  for (const J of wo([-1, 0, 1]))
    for (const ae of wo([-1, 0, 1])) {
      const pe = Wt(t.xy).add(Wt(J, ae)), ve = ln(
        pe,
        Wt(0, 0),
        Wt(o.xy).sub(Wt(1))
      ), ce = co(Yr.$.currentTexture, ve, 0);
      s = fe(s, ce.rgb), i = se(i, ce.rgb);
    }
  const a = ln(r.rgb, s, i), u = O(t.xy).div(O(o.xy)), f = A(0.71), y = A(0.85), S = A(0.47), $ = A(0.55), C = A(0.02), z = Yn(f - C, f + C, u.x), k = A(1) - Yn(y - C, y + C, u.x), U = Yn(S - C, S + C, u.y), Y = A(1) - Yn($ - C, $ + C, u.y), F = z * k * U * Y, re = mt(A(0.9), A(0.7), F), X = Fe(mt(n.rgb, a, re), 1);
  Fo(Yr.$.outputTexture, yt(t.x, t.y), X);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "d", props: [{ name: "gid", alias: "gid" }] }], body: [0, [[13, "currentColor", [6, "std.textureLoad", [[7, [7, "taaResolveLayout", "$"], "currentTexture"], [6, "d.vec2u", [[7, "gid", "xy"]]], [5, "0"]]]], [13, "historyColor", [6, "std.textureLoad", [[7, [7, "taaResolveLayout", "$"], "historyTexture"], [6, "d.vec2u", [[7, "gid", "xy"]]], [5, "0"]]]], [12, "minColor", [6, "d.vec3f", [[5, "9999"]]]], [12, "maxColor", [6, "d.vec3f", [[4, "-", [5, "9999"]]]]], [13, "dimensions", [6, "std.textureDimensions", [[7, [7, "taaResolveLayout", "$"], "currentTexture"]]]], [18, [13, "x"], [6, "tgpu.unroll", [[100, [[4, "-", [5, "1"]], [5, "0"], [5, "1"]]]]], [0, [[18, [13, "y"], [6, "tgpu.unroll", [[100, [[4, "-", [5, "1"]], [5, "0"], [5, "1"]]]]], [0, [[13, "sampleCoord", [6, [7, [6, "d.vec2i", [[7, "gid", "xy"]]], "add"], [[6, "d.vec2i", ["x", "y"]]]]], [13, "clampedCoord", [6, "std.clamp", ["sampleCoord", [6, "d.vec2i", [[5, "0"], [5, "0"]]], [6, [7, [6, "d.vec2i", [[7, "dimensions", "xy"]]], "sub"], [[6, "d.vec2i", [[5, "1"]]]]]]]], [13, "neighborColor", [6, "std.textureLoad", [[7, [7, "taaResolveLayout", "$"], "currentTexture"], "clampedCoord", [5, "0"]]]], [2, "minColor", "=", [6, "std.min", ["minColor", [7, "neighborColor", "rgb"]]]], [2, "maxColor", "=", [6, "std.max", ["maxColor", [7, "neighborColor", "rgb"]]]]]]]]]], [13, "historyColorClamped", [6, "std.clamp", [[7, "historyColor", "rgb"], "minColor", "maxColor"]]], [13, "uv", [6, [7, [6, "d.vec2f", [[7, "gid", "xy"]]], "div"], [[6, "d.vec2f", [[7, "dimensions", "xy"]]]]]], [13, "textRegionMinX", [6, "d.f32", [[5, "0.71"]]]], [13, "textRegionMaxX", [6, "d.f32", [[5, "0.85"]]]], [13, "textRegionMinY", [6, "d.f32", [[5, "0.47"]]]], [13, "textRegionMaxY", [6, "d.f32", [[5, "0.55"]]]], [13, "borderSize", [6, "d.f32", [[5, "0.02"]]]], [13, "fadeInX", [6, "std.smoothstep", [[1, "textRegionMinX", "-", "borderSize"], [1, "textRegionMinX", "+", "borderSize"], [7, "uv", "x"]]]], [13, "fadeOutX", [1, [6, "d.f32", [[5, "1"]]], "-", [6, "std.smoothstep", [[1, "textRegionMaxX", "-", "borderSize"], [1, "textRegionMaxX", "+", "borderSize"], [7, "uv", "x"]]]]], [13, "fadeInY", [6, "std.smoothstep", [[1, "textRegionMinY", "-", "borderSize"], [1, "textRegionMinY", "+", "borderSize"], [7, "uv", "y"]]]], [13, "fadeOutY", [1, [6, "d.f32", [[5, "1"]]], "-", [6, "std.smoothstep", [[1, "textRegionMaxY", "-", "borderSize"], [1, "textRegionMaxY", "+", "borderSize"], [7, "uv", "y"]]]]], [13, "inTextRegion", [1, [1, [1, "fadeInX", "*", "fadeOutX"], "*", "fadeInY"], "*", "fadeOutY"]], [13, "blendFactor", [6, "std.mix", [[6, "d.f32", [[5, "0.9"]]], [6, "d.f32", [[5, "0.7"]]], "inTextRegion"]]], [13, "resolvedColor", [6, "d.vec4f", [[6, "std.mix", [[7, "currentColor", "rgb"], "historyColorClamped", "blendFactor"]], [5, "1"]]]], [6, "std.textureStore", [[7, [7, "taaResolveLayout", "$"], "outputTexture"], [6, "d.vec2u", [[7, "gid", "x"], [7, "gid", "y"]]], "resolvedColor"]]]] },
  externals: { "std.textureLoad": () => co, taaResolveLayout: () => Yr, "d.vec2u": () => yt, "d.vec3f": () => N, "std.textureDimensions": () => Yo, "tgpu.unroll": () => wo, "d.vec2i": () => Wt, "std.clamp": () => ln, "std.min": () => fe, "std.max": () => se, "d.vec2f": () => O, "d.f32": () => A, "std.smoothstep": () => Yn, "std.mix": () => mt, "d.vec4f": () => Fe, "std.textureStore": () => Fo }
}) && e.f)({})), "taaResolveFn");
function Dd(e, t, n) {
  return [0, 1].map(() => {
    const r = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(e.createTexture({
      size: [t, n],
      format: "rgba8unorm"
    }).$usage("storage", "sampled"), "texture");
    return {
      write: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(r.createView(Bi("rgba8unorm")), "write"),
      sampled: /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(r.createView(), "sampled")
    };
  });
}
class Z2 {
  #t;
  #e;
  #n;
  #r;
  #s;
  constructor(t, n, r) {
    this.#n = t, this.#r = n, this.#s = r, this.#t = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((s) => s))(t.createComputePipeline({ compute: K2 }), "pipeline"), this.#e = Dd(t, n, r);
  }
  resolve(t, n, r) {
    const s = 1 - r;
    return this.#t.with(
      this.#n.createBindGroup(Yr, {
        currentTexture: t,
        historyTexture: n === 1 ? t : this.#e[s].sampled,
        outputTexture: this.#e[r].write
      })
    ).dispatchWorkgroups(Math.ceil(this.#r / 16), Math.ceil(this.#s / 16)), this.#e[r].sampled;
  }
  resize(t, n) {
    this.#r = t, this.#s = n, this.#e = Dd(this.#n, t, n);
  }
  getResolvedTexture(t) {
    return this.#e[t].sampled;
  }
}
let Gd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r, s) {
  "use gpu";
  let i = A();
  for (let z = 0; z < po; z++) {
    const k = n.add(r.mul(i)), U = xr(k);
    if (i = __tsover_add(i, U), U < Pr)
      break;
  }
  const o = Ho(n, r, i, A()), a = ns.$, u = A(0.25), f = N(a.left, a.bottom, -u), y = N(a.right, a.top, u), S = xd(n, r, f, y);
  if (!S.hit)
    return o;
  let $ = se(A(0), S.tMin), C = H();
  for (let z = 0; z < po && !(C >= po); z++) {
    const k = n.add(r.mul($)), U = qd(k);
    if ($ = __tsover_add($, U.distance), C++, U.distance < Pr) {
      const Y = n.add(r.mul($));
      if (U.objectType !== tr.SLIDER)
        break;
      const F = Vd(Y, U), re = r, X = Oe(ie(Xr(re), F)), J = wd(X, A(1), A(Ma)), ae = Oe(N(__tsover_add(Y.y, 0.2))), pe = __tsover_div(1, Ma), ve = __tsover_sub(1, __tsover_mul(__tsover_mul(pe, pe), __tsover_sub(1, __tsover_mul(X, X))));
      let ce = N();
      if (ve > 0) {
        const he = yn(re.mul(pe).add(F.mul(__tsover_sub(__tsover_mul(pe, X), dn(ve))))), Ye = Y.add(he.mul(__tsover_mul(Pr, 2))).add(he.mul(__tsover_mul(Pr, 2))), at = Bd(Ye, he), st = U.t, Pe = Ve.$.sceneParams.jellyColor, Ae = Pe.rgb.mul(1.5), Se = A(20), pt = Ct(1, Pe.rgb).mul(Se), ct = bd(pt.mul(st ** 2), 0.08), ee = Ve.$.sceneParams.light.direction.mul(-1), tt = se(0, ie(ee, he)), it = Ae.mul(__tsover_mul(__tsover_mul(Ad, tt), st ** 3));
        ce = at.mul(ct).add(it);
      }
      return Fe(mt(ce, ae, J), 1);
    }
    if ($ > i)
      break;
  }
  return o;
}), {
  v: 2,
  name: "rayMarch",
  ast: { params: [{ type: "i", name: "rayOrigin" }, { type: "i", name: "rayDirection" }, { type: "i", name: "_uv" }], body: [0, [[12, "backgroundDist", [6, "d.f32", []]], [14, [12, "i", [5, "0"]], [1, "i", "<", "MAX_STEPS"], [102, "++", "i"], [0, [[13, "p", [6, [7, "rayOrigin", "add"], [[6, [7, "rayDirection", "mul"], ["backgroundDist"]]]]], [13, "hit", [6, "getMainSceneDist", ["p"]]], [2, "backgroundDist", "+=", "hit"], [11, [1, "hit", "<", "SURF_DIST"], [0, [[17]]]]]]], [13, "background", [6, "renderBackground", ["rayOrigin", "rayDirection", "backgroundDist", [6, "d.f32", []]]]], [13, "bbox", [7, "sliderBBoxAccess", "$"]], [13, "zDepth", [6, "d.f32", [[5, "0.25"]]]], [13, "sliderMin", [6, "d.vec3f", [[7, "bbox", "left"], [7, "bbox", "bottom"], [4, "-", "zDepth"]]]], [13, "sliderMax", [6, "d.vec3f", [[7, "bbox", "right"], [7, "bbox", "top"], "zDepth"]]], [13, "intersection", [6, "intersectBox", ["rayOrigin", "rayDirection", "sliderMin", "sliderMax"]]], [11, [4, "!", [7, "intersection", "hit"]], [0, [[10, "background"]]]], [12, "distanceFromOrigin", [6, "std.max", [[6, "d.f32", [[5, "0"]]], [7, "intersection", "tMin"]]]], [12, "totalSteps", [6, "d.u32", []]], [14, [12, "i", [5, "0"]], [1, "i", "<", "MAX_STEPS"], [102, "++", "i"], [0, [[11, [1, "totalSteps", ">=", "MAX_STEPS"], [0, [[17]]]], [13, "currentPosition", [6, [7, "rayOrigin", "add"], [[6, [7, "rayDirection", "mul"], ["distanceFromOrigin"]]]]], [13, "hitInfo", [6, "getSceneDist", ["currentPosition"]]], [2, "distanceFromOrigin", "+=", [7, "hitInfo", "distance"]], [102, "++", "totalSteps"], [11, [1, [7, "hitInfo", "distance"], "<", "SURF_DIST"], [0, [[13, "hitPosition", [6, [7, "rayOrigin", "add"], [[6, [7, "rayDirection", "mul"], ["distanceFromOrigin"]]]]], [11, [4, "!", [1, [7, "hitInfo", "objectType"], "===", "ObjectType.SLIDER"]], [0, [[17]]]], [13, "N", [6, "getNormal", ["hitPosition", "hitInfo"]]], [13, "I", "rayDirection"], [13, "cosi", [6, "std.saturate", [[6, "std.dot", [[6, "std.neg", ["I"]], "N"]]]]], [13, "F", [6, "fresnelSchlick", ["cosi", [6, "d.f32", [[5, "1"]]], [6, "d.f32", ["JELLY_IOR"]]]]], [13, "reflection", [6, "std.saturate", [[6, "d.vec3f", [[1, [7, "hitPosition", "y"], "+", [5, "0.2"]]]]]]], [13, "eta", [1, [5, "1"], "/", "JELLY_IOR"]], [13, "k", [1, [5, "1"], "-", [1, [1, "eta", "*", "eta"], "*", [1, [5, "1"], "-", [1, "cosi", "*", "cosi"]]]]], [12, "refractedColor", [6, "d.vec3f", []]], [11, [1, "k", ">", [5, "0"]], [0, [[13, "refrDir", [6, "std.normalize", [[6, [7, [6, [7, "I", "mul"], ["eta"]], "add"], [[6, [7, "N", "mul"], [[1, [1, "eta", "*", "cosi"], "-", [6, "std.sqrt", ["k"]]]]]]]]]], [13, "p", [6, [7, "hitPosition", "add"], [[6, [7, "refrDir", "mul"], [[1, "SURF_DIST", "*", [5, "2"]]]]]]], [13, "exitPos", [6, [7, "p", "add"], [[6, [7, "refrDir", "mul"], [[1, "SURF_DIST", "*", [5, "2"]]]]]]], [13, "env", [6, "rayMarchNoJelly", ["exitPos", "refrDir"]]], [13, "progress", [7, "hitInfo", "t"]], [13, "jellyColor", [7, [7, [7, "layout", "$"], "sceneParams"], "jellyColor"]], [13, "scatterTint", [6, [7, [7, "jellyColor", "rgb"], "mul"], [[5, "1.5"]]]], [13, "density", [6, "d.f32", [[5, "20"]]]], [13, "absorb", [6, [7, [6, "std.sub", [[5, "1"], [7, "jellyColor", "rgb"]]], "mul"], ["density"]]], [13, "T", [6, "beerLambert", [[6, [7, "absorb", "mul"], [[1, "progress", "**", [5, "2"]]]], [5, "0.08"]]]], [13, "lightDir", [6, [7, [7, [7, [7, [7, "layout", "$"], "sceneParams"], "light"], "direction"], "mul"], [[4, "-", [5, "1"]]]]], [13, "forward", [6, "std.max", [[5, "0"], [6, "std.dot", ["lightDir", "refrDir"]]]]], [13, "scatter", [6, [7, "scatterTint", "mul"], [[1, [1, "JELLY_SCATTER_STRENGTH", "*", "forward"], "*", [1, "progress", "**", [5, "3"]]]]]], [2, "refractedColor", "=", [6, [7, [6, [7, "env", "mul"], ["T"]], "add"], ["scatter"]]]]]], [10, [6, "d.vec4f", [[6, "std.mix", ["refractedColor", "reflection", "F"]], [5, "1"]]]]]]], [11, [1, "distanceFromOrigin", ">", "backgroundDist"], [0, [[17]]]]]]], [10, "background"]]] },
  externals: { "d.f32": () => A, MAX_STEPS: () => po, getMainSceneDist: () => xr, SURF_DIST: () => Pr, renderBackground: () => Ho, sliderBBoxAccess: () => ns, "d.vec3f": () => N, intersectBox: () => xd, "std.max": () => se, "d.u32": () => H, getSceneDist: () => qd, "ObjectType.SLIDER": () => tr.SLIDER, getNormal: () => Vd, "std.saturate": () => Oe, "std.dot": () => ie, "std.neg": () => Xr, fresnelSchlick: () => wd, JELLY_IOR: () => Ma, "std.normalize": () => yn, "std.sqrt": () => dn, rayMarchNoJelly: () => Bd, layout: () => Ve, "std.sub": () => Ct, beerLambert: () => bd, JELLY_SCATTER_STRENGTH: () => Ad, "d.vec4f": () => Fe, "std.mix": () => mt }
}) && e.f)({}), Ho = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r, s, i) {
  "use gpu";
  const o = n.add(r.mul(s)), a = Cd(
    o,
    N(Ve.$.endCap.z, 0, 0),
    Ve.$.sceneParams.shownPercent
  );
  let u = A();
  const f = A(1), y = 0.2;
  let S = A(), $ = A(0.05);
  const C = Ve.$.sceneParams.light.direction, z = 0.2;
  S = __tsover_sub(S, __tsover_mul(C.x, z)), $ = __tsover_add($, __tsover_mul(C.z, z));
  const k = Ve.$.endCap.x, U = __tsover_mul(__tsover_add(k, 1), 0.5);
  if (me(__tsover_add(o.x, S)) < f && me(__tsover_add(o.z, $)) < y) {
    const et = __tsover_mul(__tsover_div(__tsover_add(__tsover_add(o.x, S), __tsover_mul(f, 2)), f), 0.5), Ye = __tsover_mul(__tsover_div(__tsover_add(__tsover_add(o.z, $), __tsover_mul(y, 2)), y), 0.5), at = O(__tsover_sub(et, 0.5), __tsover_sub(Ye, 0.5)), st = O(at.x, __tsover_sub(1, __tsover_mul(__tsover_mul(me(__tsover_sub(at.y, 0.5)), 2) ** 2, 0.3))), Pe = se(
      0,
      __tsover_mul(__tsover_sub(Dr(Ve.$.bezierTexture, Ve.$.filteringSampler, st, 0).x, 0.25), 8)
    ), Ae = Yn(0, -0.2, __tsover_sub(o.x, k)), Se = __tsover_sub(1, __tsover_mul(me(__tsover_sub(at.y, 0.5)), 2) ** 3), pt = Oe(__tsover_sub(1, U)), ct = __tsover_mul(__tsover_mul(Oe(Ae), Oe(Se)), pt);
    u = __tsover_div(__tsover_mul(__tsover_mul(__tsover_mul(Pe ** 3, ct), 3), __tsover_add(1, C.z)), 1.5);
  }
  const Y = Oe(__tsover_add(n.y, 0.01)), F = o.add(N(0, 1, 0).mul(__tsover_mul(__tsover_mul(i, __tsover_div(Y, __tsover_add(1, Y))), __tsover_add(1, __tsover_div(Xo.sample(), 2))))), re = Ko(F), X = Ve.$.sceneParams.jellyColor, J = Yd(Ct(o, N(k, 0, 0))), ae = X.rgb.mul(__tsover_mul(__tsover_div(1, __tsover_add(__tsover_mul(J, 15), 1)), 0.4)), pe = X.rgb.mul(__tsover_mul(__tsover_div(1, __tsover_add(__tsover_mul(J, 40), 1)), 0.3)).mul(me(re.z)), ve = Ld(F, re, n), ce = Nd(Sd.mul(ve), F, re).add(Fe(ae, 0)).add(Fe(pe, 0)), he = Oe(ce.rgb.mul(0.5));
  return Fe(mt(ce.rgb, he, a.x).mul(__tsover_add(1, u)), 1);
}), {
  v: 2,
  name: "renderBackground",
  ast: { params: [{ type: "i", name: "rayOrigin" }, { type: "i", name: "rayDirection" }, { type: "i", name: "backgroundHitDist" }, { type: "i", name: "offset" }], body: [0, [[13, "hitPosition", [6, [7, "rayOrigin", "add"], [[6, [7, "rayDirection", "mul"], ["backgroundHitDist"]]]]], [13, "percentageSample", [6, "renderPercentageOnGround", ["hitPosition", [6, "d.vec3f", [[7, [7, [7, "layout", "$"], "endCap"], "z"], [5, "0"], [5, "0"]]], [7, [7, [7, "layout", "$"], "sceneParams"], "shownPercent"]]]], [12, "highlights", [6, "d.f32", []]], [13, "highlightWidth", [6, "d.f32", [[5, "1"]]]], [13, "highlightHeight", [5, "0.2"]], [12, "offsetX", [6, "d.f32", []]], [12, "offsetZ", [6, "d.f32", [[5, "0.05"]]]], [13, "lightDir", [7, [7, [7, [7, "layout", "$"], "sceneParams"], "light"], "direction"]], [13, "causticScale", [5, "0.2"]], [2, "offsetX", "-=", [1, [7, "lightDir", "x"], "*", "causticScale"]], [2, "offsetZ", "+=", [1, [7, "lightDir", "z"], "*", "causticScale"]], [13, "endCapX", [7, [7, [7, "layout", "$"], "endCap"], "x"]], [13, "sliderStretch", [1, [1, "endCapX", "+", [5, "1"]], "*", [5, "0.5"]]], [11, [3, [1, [6, "std.abs", [[1, [7, "hitPosition", "x"], "+", "offsetX"]]], "<", "highlightWidth"], "&&", [1, [6, "std.abs", [[1, [7, "hitPosition", "z"], "+", "offsetZ"]]], "<", "highlightHeight"]], [0, [[13, "uvX_orig", [1, [1, [1, [1, [7, "hitPosition", "x"], "+", "offsetX"], "+", [1, "highlightWidth", "*", [5, "2"]]], "/", "highlightWidth"], "*", [5, "0.5"]]], [13, "uvZ_orig", [1, [1, [1, [1, [7, "hitPosition", "z"], "+", "offsetZ"], "+", [1, "highlightHeight", "*", [5, "2"]]], "/", "highlightHeight"], "*", [5, "0.5"]]], [13, "centeredUV", [6, "d.vec2f", [[1, "uvX_orig", "-", [5, "0.5"]], [1, "uvZ_orig", "-", [5, "0.5"]]]]], [13, "finalUV", [6, "d.vec2f", [[7, "centeredUV", "x"], [1, [5, "1"], "-", [1, [1, [1, [6, "std.abs", [[1, [7, "centeredUV", "y"], "-", [5, "0.5"]]]], "*", [5, "2"]], "**", [5, "2"]], "*", [5, "0.3"]]]]]], [13, "density", [6, "std.max", [[5, "0"], [1, [1, [7, [6, "std.textureSampleLevel", [[7, [7, "layout", "$"], "bezierTexture"], [7, [7, "layout", "$"], "filteringSampler"], "finalUV", [5, "0"]]], "x"], "-", [5, "0.25"]], "*", [5, "8"]]]]], [13, "fadeX", [6, "std.smoothstep", [[5, "0"], [4, "-", [5, "0.2"]], [1, [7, "hitPosition", "x"], "-", "endCapX"]]]], [13, "fadeZ", [1, [5, "1"], "-", [1, [1, [6, "std.abs", [[1, [7, "centeredUV", "y"], "-", [5, "0.5"]]]], "*", [5, "2"]], "**", [5, "3"]]]], [13, "fadeStretch", [6, "std.saturate", [[1, [5, "1"], "-", "sliderStretch"]]]], [13, "edgeFade", [1, [1, [6, "std.saturate", ["fadeX"]], "*", [6, "std.saturate", ["fadeZ"]]], "*", "fadeStretch"]], [2, "highlights", "=", [1, [1, [1, [1, [1, "density", "**", [5, "3"]], "*", "edgeFade"], "*", [5, "3"]], "*", [1, [5, "1"], "+", [7, "lightDir", "z"]]], "/", [5, "1.5"]]]]]], [13, "originYBound", [6, "std.saturate", [[1, [7, "rayOrigin", "y"], "+", [5, "0.01"]]]]], [13, "posOffset", [6, [7, "hitPosition", "add"], [[6, [7, [6, "d.vec3f", [[5, "0"], [5, "1"], [5, "0"]]], "mul"], [[1, [1, "offset", "*", [1, "originYBound", "/", [1, [5, "1"], "+", "originYBound"]]], "*", [1, [5, "1"], "+", [1, [6, "randf.sample", []], "/", [5, "2"]]]]]]]]], [13, "newNormal", [6, "getNormalMain", ["posOffset"]]], [13, "jellyColor", [7, [7, [7, "layout", "$"], "sceneParams"], "jellyColor"]], [13, "sqDist", [6, "sqLength", [[6, "std.sub", ["hitPosition", [6, "d.vec3f", ["endCapX", [5, "0"], [5, "0"]]]]]]]], [13, "bounceLight", [6, [7, [7, "jellyColor", "rgb"], "mul"], [[1, [1, [5, "1"], "/", [1, [1, "sqDist", "*", [5, "15"]], "+", [5, "1"]]], "*", [5, "0.4"]]]]], [13, "sideBounceLight", [6, [7, [6, [7, [7, "jellyColor", "rgb"], "mul"], [[1, [1, [5, "1"], "/", [1, [1, "sqDist", "*", [5, "40"]], "+", [5, "1"]]], "*", [5, "0.3"]]]], "mul"], [[6, "std.abs", [[7, "newNormal", "z"]]]]]], [13, "litColor", [6, "calculateLighting", ["posOffset", "newNormal", "rayOrigin"]]], [13, "backgroundColor", [6, [7, [6, [7, [6, "applyAO", [[6, "GROUND_ALBEDO.mul", ["litColor"]], "posOffset", "newNormal"]], "add"], [[6, "d.vec4f", ["bounceLight", [5, "0"]]]]], "add"], [[6, "d.vec4f", ["sideBounceLight", [5, "0"]]]]]], [13, "textColor", [6, "std.saturate", [[6, [7, [7, "backgroundColor", "rgb"], "mul"], [[5, "0.5"]]]]]], [10, [6, "d.vec4f", [[6, [7, [6, "std.mix", [[7, "backgroundColor", "rgb"], "textColor", [7, "percentageSample", "x"]]], "mul"], [[1, [5, "1"], "+", "highlights"]]], [5, "1"]]]]]] },
  externals: { renderPercentageOnGround: () => Cd, "d.vec3f": () => N, layout: () => Ve, "d.f32": () => A, "std.abs": () => me, "d.vec2f": () => O, "std.max": () => se, "std.textureSampleLevel": () => Dr, "std.smoothstep": () => Yn, "std.saturate": () => Oe, "randf.sample": () => Xo.sample, getNormalMain: () => Ko, sqLength: () => Yd, "std.sub": () => Ct, calculateLighting: () => Ld, applyAO: () => Nd, "GROUND_ALBEDO.mul": () => Sd.mul, "d.vec4f": () => Fe, "std.mix": () => mt }
}) && e.f)({}), Cd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r, s) {
  "use gpu";
  if (me(__tsover_sub(n.x, r.x)) > __tsover_mul(0.22, 0.5) || me(__tsover_sub(n.z, r.z)) > __tsover_mul(0.1, 0.5))
    return Fe();
  const a = __tsover_sub(n.x, r.x), u = __tsover_sub(n.z, r.z), f = __tsover_div(__tsover_add(a, __tsover_mul(0.22, 0.5)), 0.22), y = __tsover_div(__tsover_add(u, __tsover_mul(0.1, 0.5)), 0.1);
  return f < 0 || f > 1 || y < 0 || y > 1 ? Fe() : Dr(
    Ve.$.digitsTexture,
    Ve.$.filteringSampler,
    O(f, y),
    s,
    0
  );
}), {
  v: 2,
  name: "renderPercentageOnGround",
  ast: { params: [{ type: "i", name: "hitPosition" }, { type: "i", name: "center" }, { type: "i", name: "percentage" }], body: [0, [[13, "textWidth", [5, "0.22"]], [13, "textHeight", [5, "0.1"]], [11, [3, [1, [6, "std.abs", [[1, [7, "hitPosition", "x"], "-", [7, "center", "x"]]]], ">", [1, "textWidth", "*", [5, "0.5"]]], "||", [1, [6, "std.abs", [[1, [7, "hitPosition", "z"], "-", [7, "center", "z"]]]], ">", [1, "textHeight", "*", [5, "0.5"]]]], [0, [[10, [6, "d.vec4f", []]]]]], [13, "localX", [1, [7, "hitPosition", "x"], "-", [7, "center", "x"]]], [13, "localZ", [1, [7, "hitPosition", "z"], "-", [7, "center", "z"]]], [13, "uvX", [1, [1, "localX", "+", [1, "textWidth", "*", [5, "0.5"]]], "/", "textWidth"]], [13, "uvZ", [1, [1, "localZ", "+", [1, "textHeight", "*", [5, "0.5"]]], "/", "textHeight"]], [11, [3, [3, [3, [1, "uvX", "<", [5, "0"]], "||", [1, "uvX", ">", [5, "1"]]], "||", [1, "uvZ", "<", [5, "0"]]], "||", [1, "uvZ", ">", [5, "1"]]], [0, [[10, [6, "d.vec4f", []]]]]], [10, [6, "std.textureSampleLevel", [[7, [7, "layout", "$"], "digitsTexture"], [7, [7, "layout", "$"], "filteringSampler"], [6, "d.vec2f", ["uvX", "uvZ"]], "percentage", [5, "0"]]]]]] },
  externals: { "std.abs": () => me, "d.vec4f": () => Fe, "std.textureSampleLevel": () => Dr, layout: () => Ve, "d.vec2f": () => O }
}) && e.f)({}), Bd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  let s = A(), i = A();
  for (let o = 0; o < 6; o++) {
    const a = n.add(r.mul(s));
    if (i = xr(a), s = __tsover_add(s, i), s > Pa || i < __tsover_mul(Pr, 10))
      break;
  }
  return s < Pa ? Ho(
    n,
    r,
    s,
    A(Ve.$.sceneParams.blurEnabled === 1 ? 0.87 : 0)
  ).rgb : N();
}), {
  v: 2,
  name: "rayMarchNoJelly",
  ast: { params: [{ type: "i", name: "rayOrigin" }, { type: "i", name: "rayDirection" }], body: [0, [[12, "distanceFromOrigin", [6, "d.f32", []]], [12, "hit", [6, "d.f32", []]], [14, [12, "i", [5, "0"]], [1, "i", "<", [5, "6"]], [102, "++", "i"], [0, [[13, "p", [6, [7, "rayOrigin", "add"], [[6, [7, "rayDirection", "mul"], ["distanceFromOrigin"]]]]], [2, "hit", "=", [6, "getMainSceneDist", ["p"]]], [2, "distanceFromOrigin", "+=", "hit"], [11, [3, [1, "distanceFromOrigin", ">", "MAX_DIST"], "||", [1, "hit", "<", [1, "SURF_DIST", "*", [5, "10"]]]], [0, [[17]]]]]]], [11, [1, "distanceFromOrigin", "<", "MAX_DIST"], [0, [[10, [7, [6, "renderBackground", ["rayOrigin", "rayDirection", "distanceFromOrigin", [6, "d.f32", [[105, [1, [7, [7, [7, "layout", "$"], "sceneParams"], "blurEnabled"], "===", [5, "1"]], [5, "0.87"], [5, "0"]]]]]], "rgb"]]]]], [10, [6, "d.vec3f", []]]]] },
  externals: { "d.f32": () => A, getMainSceneDist: () => xr, MAX_DIST: () => Pa, SURF_DIST: () => Pr, renderBackground: () => Ho, layout: () => Ve, "d.vec3f": () => N }
}) && e.f)({}), Nd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r, s) {
  "use gpu";
  const i = Rd(r, s), o = n.mul(i);
  return Fe(o, 1);
}), {
  v: 2,
  name: "applyAO",
  ast: { params: [{ type: "i", name: "litColor" }, { type: "i", name: "hitPosition" }, { type: "i", name: "normal" }], body: [0, [[13, "ao", [6, "calculateAO", ["hitPosition", "normal"]]], [13, "finalColor", [6, [7, "litColor", "mul"], ["ao"]]], [10, [6, "d.vec4f", ["finalColor", [5, "1"]]]]]] },
  externals: { calculateAO: () => Rd, "d.vec4f": () => Fe }
}) && e.f)({}), Ld = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r, s) {
  "use gpu";
  const i = Xr(Ve.$.sceneParams.light.direction), o = Fd(n, i), a = se(ie(r, i), 0), u = yn(Ct(s, n)), f = hl(Xr(i), r), y = se(ie(u, f), 0) ** Pd, S = Ve.$.sceneParams.light.color.mul(__tsover_mul(y, Md)), $ = N(0.9), C = $.mul(Ve.$.sceneParams.light.color).mul(a).mul(o), z = $.mul(Ed).mul($d), k = S.mul(o);
  return Oe(C.add(z).add(k));
}), {
  v: 2,
  name: "calculateLighting",
  ast: { params: [{ type: "i", name: "hitPosition" }, { type: "i", name: "normal" }, { type: "i", name: "rayOrigin" }], body: [0, [[13, "lightDir", [6, "std.neg", [[7, [7, [7, [7, "layout", "$"], "sceneParams"], "light"], "direction"]]]], [13, "fakeShadow", [6, "getFakeShadow", ["hitPosition", "lightDir"]]], [13, "diffuse", [6, "std.max", [[6, "std.dot", ["normal", "lightDir"]], [5, "0"]]]], [13, "viewDir", [6, "std.normalize", [[6, "std.sub", ["rayOrigin", "hitPosition"]]]]], [13, "reflectDir", [6, "std.reflect", [[6, "std.neg", ["lightDir"]], "normal"]]], [13, "specularFactor", [1, [6, "std.max", [[6, "std.dot", ["viewDir", "reflectDir"]], [5, "0"]]], "**", "SPECULAR_POWER"]], [13, "specular", [6, [7, [7, [7, [7, [7, "layout", "$"], "sceneParams"], "light"], "color"], "mul"], [[1, "specularFactor", "*", "SPECULAR_INTENSITY"]]]], [13, "baseColor", [6, "d.vec3f", [[5, "0.9"]]]], [13, "directionalLight", [6, [7, [6, [7, [6, [7, "baseColor", "mul"], [[7, [7, [7, [7, "layout", "$"], "sceneParams"], "light"], "color"]]], "mul"], ["diffuse"]], "mul"], ["fakeShadow"]]], [13, "ambientLight", [6, [7, [6, [7, "baseColor", "mul"], ["AMBIENT_COLOR"]], "mul"], ["AMBIENT_INTENSITY"]]], [13, "finalSpecular", [6, [7, "specular", "mul"], ["fakeShadow"]]], [10, [6, "std.saturate", [[6, [7, [6, [7, "directionalLight", "add"], ["ambientLight"]], "add"], ["finalSpecular"]]]]]]] },
  externals: { "std.neg": () => Xr, layout: () => Ve, getFakeShadow: () => Fd, "std.max": () => se, "std.dot": () => ie, "std.normalize": () => yn, "std.sub": () => Ct, "std.reflect": () => hl, SPECULAR_POWER: () => Pd, SPECULAR_INTENSITY: () => Md, "d.vec3f": () => N, AMBIENT_COLOR: () => Ed, AMBIENT_INTENSITY: () => $d, "std.saturate": () => Oe }
}) && e.f)({}), Rd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  let s = A(0), i = A(1);
  const o = __tsover_div(ho, Aa);
  for (let u = 1; u <= Aa; u++) {
    const f = __tsover_mul(o, A(u)), y = n.add(r.mul(f)), S = __tsover_sub(jd(y), Id), $ = se(0, __tsover_sub(f, S));
    if (s = __tsover_add(s, __tsover_mul($, i)), i = __tsover_mul(i, 0.5), s > __tsover_div(ho, Ia))
      break;
  }
  const a = __tsover_sub(1, __tsover_div(__tsover_mul(Ia, s), ho));
  return Oe(a);
}), {
  v: 2,
  name: "calculateAO",
  ast: { params: [{ type: "i", name: "position" }, { type: "i", name: "normal" }], body: [0, [[12, "totalOcclusion", [6, "d.f32", [[5, "0"]]]], [12, "sampleWeight", [6, "d.f32", [[5, "1"]]]], [13, "stepDistance", [1, "AO_RADIUS", "/", "AO_STEPS"]], [14, [12, "i", [5, "1"]], [1, "i", "<=", "AO_STEPS"], [102, "++", "i"], [0, [[13, "sampleHeight", [1, "stepDistance", "*", [6, "d.f32", ["i"]]]], [13, "samplePosition", [6, [7, "position", "add"], [[6, [7, "normal", "mul"], ["sampleHeight"]]]]], [13, "distanceToSurface", [1, [6, "getSceneDistForAO", ["samplePosition"]], "-", "AO_BIAS"]], [13, "occlusionContribution", [6, "std.max", [[5, "0"], [1, "sampleHeight", "-", "distanceToSurface"]]]], [2, "totalOcclusion", "+=", [1, "occlusionContribution", "*", "sampleWeight"]], [2, "sampleWeight", "*=", [5, "0.5"]], [11, [1, "totalOcclusion", ">", [1, "AO_RADIUS", "/", "AO_INTENSITY"]], [0, [[17]]]]]]], [13, "rawAO", [1, [5, "1"], "-", [1, [1, "AO_INTENSITY", "*", "totalOcclusion"], "/", "AO_RADIUS"]]], [10, [6, "std.saturate", ["rawAO"]]]]] },
  externals: { "d.f32": () => A, AO_RADIUS: () => ho, AO_STEPS: () => Aa, getSceneDistForAO: () => jd, AO_BIAS: () => Id, "std.max": () => se, AO_INTENSITY: () => Ia, "std.saturate": () => Oe }
}) && e.f)({}), Fd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  const s = Ve.$.sceneParams.jellyColor, i = Ve.$.endCap.x;
  if (n.y < -0.03) {
    const o = A(30), u = __tsover_add(Jo(n.xz), 0.02), f = Oe(__tsover_sub(1, __tsover_mul(u, o))), y = Oe(__tsover_add(__tsover_mul(__tsover_mul(-n.z, 4), r.z), 1));
    return N(1).mul(f).mul(__tsover_mul(y, 0.5));
  } else {
    const o = O(
      __tsover_add(__tsover_mul(__tsover_sub(n.x, __tsover_mul(__tsover_mul(n.z, r.x), ht(r.z))), 0.5), 0.5),
      __tsover_sub(__tsover_sub(1, __tsover_mul(__tsover_div(-n.z, r.z), 0.5)), 0.2)
    ), a = Dr(
      Ve.$.bezierTexture,
      Ve.$.filteringSampler,
      o,
      0
    ), u = mt(0, a.y, Oe(__tsover_add(__tsover_mul(n.x, 1.5), 1.1))), f = mt(N(0, 0, 0), s.rgb, u), y = __tsover_mul(__tsover_mul(20, Oe(o.y)), __tsover_add(0.8, __tsover_mul(i, 0.2))), S = -0.3, $ = A(10), C = __tsover_mul(__tsover_mul(__tsover_mul(Oe(__tsover_mul(o.x, $)), Oe(__tsover_mul(__tsover_sub(1, o.x), $))), Oe(__tsover_mul(__tsover_sub(1, o.y), $))), Oe(o.y)), z = __tsover_mul(Oe(__tsover_mul(__tsover_sub(1, r.y), 2)), C);
    return mt(
      N(1),
      mt(f, N(1), Oe(__tsover_add(__tsover_mul(a.x, y), S))),
      z
    );
  }
}), {
  v: 2,
  name: "getFakeShadow",
  ast: { params: [{ type: "i", name: "position" }, { type: "i", name: "lightDir" }], body: [0, [[13, "jellyColor", [7, [7, [7, "layout", "$"], "sceneParams"], "jellyColor"]], [13, "endCapX", [7, [7, [7, "layout", "$"], "endCap"], "x"]], [11, [1, [7, "position", "y"], "<", [4, "-", "GroundParams.groundThickness"]], [0, [[13, "fadeSharpness", [6, "d.f32", [[5, "30"]]]], [13, "inset", [5, "0.02"]], [13, "cutout", [1, [6, "rectangleCutoutDist", [[7, "position", "xz"]]], "+", "inset"]], [13, "edgeDarkening", [6, "std.saturate", [[1, [5, "1"], "-", [1, "cutout", "*", "fadeSharpness"]]]]], [13, "lightGradient", [6, "std.saturate", [[1, [1, [1, [4, "-", [7, "position", "z"]], "*", [5, "4"]], "*", [7, "lightDir", "z"]], "+", [5, "1"]]]]], [10, [6, [7, [6, [7, [6, "d.vec3f", [[5, "1"]]], "mul"], ["edgeDarkening"]], "mul"], [[1, "lightGradient", "*", [5, "0.5"]]]]]]], [0, [[13, "finalUV", [6, "d.vec2f", [[1, [1, [1, [7, "position", "x"], "-", [1, [1, [7, "position", "z"], "*", [7, "lightDir", "x"]], "*", [6, "std.sign", [[7, "lightDir", "z"]]]]], "*", [5, "0.5"]], "+", [5, "0.5"]], [1, [1, [5, "1"], "-", [1, [1, [4, "-", [7, "position", "z"]], "/", [7, "lightDir", "z"]], "*", [5, "0.5"]]], "-", [5, "0.2"]]]]], [13, "data", [6, "std.textureSampleLevel", [[7, [7, "layout", "$"], "bezierTexture"], [7, [7, "layout", "$"], "filteringSampler"], "finalUV", [5, "0"]]]], [13, "jellySaturation", [6, "std.mix", [[5, "0"], [7, "data", "y"], [6, "std.saturate", [[1, [1, [7, "position", "x"], "*", [5, "1.5"]], "+", [5, "1.1"]]]]]]], [13, "shadowColor", [6, "std.mix", [[6, "d.vec3f", [[5, "0"], [5, "0"], [5, "0"]]], [7, "jellyColor", "rgb"], "jellySaturation"]]], [13, "contrast", [1, [1, [5, "20"], "*", [6, "std.saturate", [[7, "finalUV", "y"]]]], "*", [1, [5, "0.8"], "+", [1, "endCapX", "*", [5, "0.2"]]]]], [13, "shadowOffset", [4, "-", [5, "0.3"]]], [13, "featherSharpness", [6, "d.f32", [[5, "10"]]]], [13, "uvEdgeFeather", [1, [1, [1, [6, "std.saturate", [[1, [7, "finalUV", "x"], "*", "featherSharpness"]]], "*", [6, "std.saturate", [[1, [1, [5, "1"], "-", [7, "finalUV", "x"]], "*", "featherSharpness"]]]], "*", [6, "std.saturate", [[1, [1, [5, "1"], "-", [7, "finalUV", "y"]], "*", "featherSharpness"]]]], "*", [6, "std.saturate", [[7, "finalUV", "y"]]]]], [13, "influence", [1, [6, "std.saturate", [[1, [1, [5, "1"], "-", [7, "lightDir", "y"]], "*", [5, "2"]]]], "*", "uvEdgeFeather"]], [10, [6, "std.mix", [[6, "d.vec3f", [[5, "1"]]], [6, "std.mix", ["shadowColor", [6, "d.vec3f", [[5, "1"]]], [6, "std.saturate", [[1, [1, [7, "data", "x"], "*", "contrast"], "+", "shadowOffset"]]]]], "influence"]]]]]]]] },
  externals: { layout: () => Ve, "GroundParams.groundThickness": () => qr.groundThickness, "d.f32": () => A, rectangleCutoutDist: () => Jo, "std.saturate": () => Oe, "d.vec3f": () => N, "d.vec2f": () => O, "std.sign": () => ht, "std.textureSampleLevel": () => Dr, "std.mix": () => mt }
}) && e.f)({}), Yd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  return ie(n, n);
}), {
  v: 2,
  name: "sqLength",
  ast: { params: [{ type: "i", name: "a" }], body: [0, [[10, [6, "std.dot", ["a", "a"]]]]] },
  externals: { "std.dot": () => ie }
}) && e.f)({}), Vd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  return r.objectType === tr.SLIDER && r.t < 0.96 ? Wd(n, r) : Us(
    Zo(n),
    Ko(n),
    r.objectType === tr.BACKGROUND
  );
}), {
  v: 2,
  name: "getNormal",
  ast: { params: [{ type: "i", name: "position" }, { type: "i", name: "hitInfo" }], body: [0, [[11, [3, [1, [7, "hitInfo", "objectType"], "===", "ObjectType.SLIDER"], "&&", [1, [7, "hitInfo", "t"], "<", [5, "0.96"]]], [0, [[10, [6, "getSliderNormal", ["position", "hitInfo"]]]]]], [10, [6, "std.select", [[6, "getNormalCap", ["position"]], [6, "getNormalMain", ["position"]], [1, [7, "hitInfo", "objectType"], "===", "ObjectType.BACKGROUND"]]]]]] },
  externals: { "ObjectType.SLIDER": () => tr.SLIDER, getSliderNormal: () => Wd, "std.select": () => Us, getNormalCap: () => Zo, getNormalMain: () => Ko, "ObjectType.BACKGROUND": () => tr.BACKGROUND }
}) && e.f)({}), Wd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n, r) {
  "use gpu";
  const s = Ns(n.xy), i = s.normal, o = __tsover_mul(Vn, 0.85), a = me(n.z), u = se(
    0,
    __tsover_div(__tsover_mul(__tsover_sub(a, o), Vn), __tsover_sub(Vn, o))
  ), f = __tsover_sub(yr, s.distance), y = 0.9, S = __tsover_sub(1, y), $ = ht(n.z), C = N(0, 0, $), z = __tsover_add(__tsover_mul(y, yr), __tsover_mul(S, Vn)), k = Yn(
    z,
    0,
    __tsover_add(__tsover_mul(u, S), __tsover_mul(f, y))
  ), U = N(i.xy, 0), Y = mt(C, U, __tsover_add(__tsover_mul(k, 0.5), 0.5));
  let F = yn(Y);
  if (r.t > 0.94) {
    const re = __tsover_div(__tsover_sub(r.t, 0.94), 0.02), X = Zo(n);
    F = yn(mt(F, X, re));
  }
  return F;
}), {
  v: 2,
  name: "getSliderNormal",
  ast: { params: [{ type: "i", name: "position" }, { type: "i", name: "hitInfo" }], body: [0, [[13, "poly2D", [6, "sdInflatedPolyline2D", [[7, "position", "xy"]]]], [13, "gradient2D", [7, "poly2D", "normal"]], [13, "threshold", [1, "LINE_HALF_THICK", "*", [5, "0.85"]]], [13, "absZ", [6, "std.abs", [[7, "position", "z"]]]], [13, "zDistance", [6, "std.max", [[5, "0"], [1, [1, [1, "absZ", "-", "threshold"], "*", "LINE_HALF_THICK"], "/", [1, "LINE_HALF_THICK", "-", "threshold"]]]]], [13, "edgeDistance", [1, "LINE_RADIUS", "-", [7, "poly2D", "distance"]]], [13, "edgeContrib", [5, "0.9"]], [13, "zContrib", [1, [5, "1"], "-", "edgeContrib"]], [13, "zDirection", [6, "std.sign", [[7, "position", "z"]]]], [13, "zAxisVector", [6, "d.vec3f", [[5, "0"], [5, "0"], "zDirection"]]], [13, "edgeBlendDistance", [1, [1, "edgeContrib", "*", "LINE_RADIUS"], "+", [1, "zContrib", "*", "LINE_HALF_THICK"]]], [13, "blendFactor", [6, "std.smoothstep", ["edgeBlendDistance", [5, "0"], [1, [1, "zDistance", "*", "zContrib"], "+", [1, "edgeDistance", "*", "edgeContrib"]]]]], [13, "normal2D", [6, "d.vec3f", [[7, "gradient2D", "xy"], [5, "0"]]]], [13, "blendedNormal", [6, "std.mix", ["zAxisVector", "normal2D", [1, [1, "blendFactor", "*", [5, "0.5"]], "+", [5, "0.5"]]]]], [12, "normal", [6, "std.normalize", ["blendedNormal"]]], [11, [1, [7, "hitInfo", "t"], ">", [5, "0.94"]], [0, [[13, "ratio", [1, [1, [7, "hitInfo", "t"], "-", [5, "0.94"]], "/", [5, "0.02"]]], [13, "fullNormal", [6, "getNormalCap", ["position"]]], [2, "normal", "=", [6, "std.normalize", [[6, "std.mix", ["normal", "fullNormal", "ratio"]]]]]]]], [10, "normal"]]] },
  externals: { sdInflatedPolyline2D: () => Ns, LINE_HALF_THICK: () => Vn, "std.abs": () => me, "std.max": () => se, LINE_RADIUS: () => yr, "std.sign": () => ht, "d.vec3f": () => N, "std.smoothstep": () => Yn, "std.mix": () => mt, "std.normalize": () => yn, getNormalCap: () => Zo }
}) && e.f)({}), Ko = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  return me(n.z) > 0.22 || me(n.x) > 1.02 ? N(0, 1, 0) : Jd(n, 1e-4);
}), {
  v: 2,
  name: "getNormalMain",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[11, [3, [1, [6, "std.abs", [[7, "position", "z"]]], ">", [5, "0.22"]], "||", [1, [6, "std.abs", [[7, "position", "x"]]], ">", [5, "1.02"]]], [0, [[10, [6, "d.vec3f", [[5, "0"], [5, "1"], [5, "0"]]]]]]], [10, [6, "getNormalMainSdf", ["position", [5, "0.0001"]]]]]] },
  externals: { "std.abs": () => me, "d.vec3f": () => N, getNormalMainSdf: () => Jd }
}) && e.f)({}), Zo = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  return Zd(n, 0.01);
}), {
  v: 2,
  name: "getNormalCap",
  ast: { params: [{ type: "i", name: "pos" }], body: [0, [[10, [6, "getNormalCapSdf", ["pos", [5, "0.01"]]]]]] },
  externals: { getNormalCapSdf: () => Zd }
}) && e.f)({}), jd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = xr(n), s = Xd(n);
  return fe(r, s);
}), {
  v: 2,
  name: "getSceneDistForAO",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "mainScene", [6, "getMainSceneDist", ["position"]]], [13, "sliderApprox", [6, "sliderApproxDist", ["position"]]], [10, [6, "std.min", ["mainScene", "sliderApprox"]]]]] },
  externals: { getMainSceneDist: () => xr, sliderApproxDist: () => Xd, "std.min": () => fe }
}) && e.f)({}), qd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = xr(n), s = Hd(n), i = md();
  return s.distance < r ? (i.distance = s.distance, i.objectType = tr.SLIDER, i.t = s.t) : (i.distance = r, i.objectType = tr.BACKGROUND), i;
}), {
  v: 2,
  name: "getSceneDist",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "mainScene", [6, "getMainSceneDist", ["position"]]], [13, "poly3D", [6, "sliderSdf3D", ["position"]]], [13, "hitInfo", [6, "HitInfo", []]], [11, [1, [7, "poly3D", "distance"], "<", "mainScene"], [0, [[2, [7, "hitInfo", "distance"], "=", [7, "poly3D", "distance"]], [2, [7, "hitInfo", "objectType"], "=", "ObjectType.SLIDER"], [2, [7, "hitInfo", "t"], "=", [7, "poly3D", "t"]]]], [0, [[2, [7, "hitInfo", "distance"], "=", "mainScene"], [2, [7, "hitInfo", "objectType"], "=", "ObjectType.BACKGROUND"]]]], [10, "hitInfo"]]] },
  externals: { getMainSceneDist: () => xr, sliderSdf3D: () => Hd, HitInfo: () => md, "ObjectType.SLIDER": () => tr.SLIDER, "ObjectType.BACKGROUND": () => tr.BACKGROUND }
}) && e.f)({}), Xd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = ns.$, s = n.xy;
  if (s.x < r.left || s.x > r.right || s.y < r.bottom || s.y > r.top)
    return 1e9;
  const i = Ns(s);
  return __tsover_sub(Vo(n, i.distance, Vn), yr);
}), {
  v: 2,
  name: "sliderApproxDist",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "bbox", [7, "sliderBBoxAccess", "$"]], [13, "p", [7, "position", "xy"]], [11, [3, [3, [3, [1, [7, "p", "x"], "<", [7, "bbox", "left"]], "||", [1, [7, "p", "x"], ">", [7, "bbox", "right"]]], "||", [1, [7, "p", "y"], "<", [7, "bbox", "bottom"]]], "||", [1, [7, "p", "y"], ">", [7, "bbox", "top"]]], [0, [[10, [5, "1000000000"]]]]], [13, "poly2D", [6, "sdInflatedPolyline2D", ["p"]]], [13, "dist3D", [1, [6, "sdf.opExtrudeZ", ["position", [7, "poly2D", "distance"], "LINE_HALF_THICK"]], "-", "LINE_RADIUS"]], [10, "dist3D"]]] },
  externals: { sliderBBoxAccess: () => ns, sdInflatedPolyline2D: () => Ns, "sdf.opExtrudeZ": () => Vo, LINE_HALF_THICK: () => Vn, LINE_RADIUS: () => yr }
}) && e.f)({}), Hd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = Ns(n.xy);
  let s = A(0);
  return r.t > 0.94 ? s = xc(n) : s = __tsover_sub(Vo(n, r.distance, Vn), yr), jo({
    t: r.t,
    distance: s,
    normal: r.normal
  });
}), {
  v: 2,
  name: "sliderSdf3D",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "poly2D", [6, "sdInflatedPolyline2D", [[7, "position", "xy"]]]], [12, "finalDist", [6, "d.f32", [[5, "0"]]]], [11, [1, [7, "poly2D", "t"], ">", [5, "0.94"]], [0, [[2, "finalDist", "=", [6, "cap3D", ["position"]]]]], [0, [[13, "body", [1, [6, "sdf.opExtrudeZ", ["position", [7, "poly2D", "distance"], "LINE_HALF_THICK"]], "-", "LINE_RADIUS"]], [2, "finalDist", "=", "body"]]]], [10, [6, "LineInfo", [[104, { t: [7, "poly2D", "t"], distance: "finalDist", normal: [7, "poly2D", "normal"] }]]]]]] },
  externals: { sdInflatedPolyline2D: () => Ns, "d.f32": () => A, cap3D: () => xc, "sdf.opExtrudeZ": () => Vo, LINE_HALF_THICK: () => Vn, LINE_RADIUS: () => yr, LineInfo: () => jo }
}) && e.f)({}), xc = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = Ve.$.endCap.xy, s = Ve.$.endCap.zw, i = ec(__tsover_sub(s.y, r.y), __tsover_sub(s.x, r.x)), o = Ql(fn(i), -gn(i), gn(i), fn(i));
  let a = Ct(n, N(r, 0));
  a = N(o.mul(a.xy), a.z);
  const u = rd(a.zx, O(1, 0), Vn);
  return __tsover_sub(Wo(a, u, 1e-3), yr);
}), {
  v: 2,
  name: "cap3D",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "secondLastPoint", [7, [7, [7, "layout", "$"], "endCap"], "xy"]], [13, "lastPoint", [7, [7, [7, "layout", "$"], "endCap"], "zw"]], [13, "angle", [6, "std.atan2", [[1, [7, "lastPoint", "y"], "-", [7, "secondLastPoint", "y"]], [1, [7, "lastPoint", "x"], "-", [7, "secondLastPoint", "x"]]]]], [13, "rot", [6, "d.mat2x2f", [[6, "std.cos", ["angle"]], [4, "-", [6, "std.sin", ["angle"]]], [6, "std.sin", ["angle"]], [6, "std.cos", ["angle"]]]]], [12, "pieP", [6, "std.sub", ["position", [6, "d.vec3f", ["secondLastPoint", [5, "0"]]]]]], [2, "pieP", "=", [6, "d.vec3f", [[6, [7, "rot", "mul"], [[7, "pieP", "xy"]]], [7, "pieP", "z"]]]], [13, "hmm", [6, "sdf.sdPie", [[7, "pieP", "zx"], [6, "d.vec2f", [[5, "1"], [5, "0"]]], "LINE_HALF_THICK"]]], [10, [1, [6, "sdf.opExtrudeY", ["pieP", "hmm", [5, "0.001"]]], "-", "LINE_RADIUS"]]]] },
  externals: { layout: () => Ve, "std.atan2": () => ec, "d.mat2x2f": () => Ql, "std.cos": () => fn, "std.sin": () => gn, "std.sub": () => Ct, "d.vec3f": () => N, "sdf.sdPie": () => rd, "d.vec2f": () => O, LINE_HALF_THICK: () => Vn, "sdf.opExtrudeY": () => Wo, LINE_RADIUS: () => yr }
}) && e.f)({}), Ns = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = ns.$, s = O(
    __tsover_div(__tsover_sub(n.x, r.left), __tsover_sub(r.right, r.left)),
    __tsover_div(__tsover_sub(r.top, n.y), __tsover_sub(r.top, r.bottom))
  ), i = Oe(s), o = Dr(
    Ve.$.bezierTexture,
    Ve.$.filteringSampler,
    i,
    0
  ), a = o.x, u = o.y, f = o.zw;
  return jo({
    t: u,
    distance: a,
    normal: f
  });
}), {
  v: 2,
  name: "sdInflatedPolyline2D",
  ast: { params: [{ type: "i", name: "p" }], body: [0, [[13, "bbox", [7, "sliderBBoxAccess", "$"]], [13, "uv", [6, "d.vec2f", [[1, [1, [7, "p", "x"], "-", [7, "bbox", "left"]], "/", [1, [7, "bbox", "right"], "-", [7, "bbox", "left"]]], [1, [1, [7, "bbox", "top"], "-", [7, "p", "y"]], "/", [1, [7, "bbox", "top"], "-", [7, "bbox", "bottom"]]]]]], [13, "clampedUV", [6, "std.saturate", ["uv"]]], [13, "sampledColor", [6, "std.textureSampleLevel", [[7, [7, "layout", "$"], "bezierTexture"], [7, [7, "layout", "$"], "filteringSampler"], "clampedUV", [5, "0"]]]], [13, "segUnsigned", [7, "sampledColor", "x"]], [13, "progress", [7, "sampledColor", "y"]], [13, "normal", [7, "sampledColor", "zw"]], [10, [6, "LineInfo", [[104, { t: "progress", distance: "segUnsigned", normal: "normal" }]]]]]] },
  externals: { sliderBBoxAccess: () => ns, "d.vec2f": () => O, "std.saturate": () => Oe, "std.textureSampleLevel": () => Dr, layout: () => Ve, LineInfo: () => jo }
}) && e.f)({}), xr = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = qr.groundThickness, s = qr.groundRoundness;
  return od(
    id(n, N(0, 1, 0), 0.06),
    __tsover_sub(Wo(n, -Jo(n.xz), __tsover_sub(r, s)), s)
  );
}), {
  v: 2,
  name: "getMainSceneDist",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "groundThickness", "GroundParams.groundThickness"], [13, "groundRoundness", "GroundParams.groundRoundness"], [10, [6, "sdf.opUnion", [[6, "sdf.sdPlane", ["position", [6, "d.vec3f", [[5, "0"], [5, "1"], [5, "0"]]], [5, "0.06"]]], [1, [6, "sdf.opExtrudeY", ["position", [4, "-", [6, "rectangleCutoutDist", [[7, "position", "xz"]]]], [1, "groundThickness", "-", "groundRoundness"]]], "-", "groundRoundness"]]]]]] },
  externals: { "GroundParams.groundThickness": () => qr.groundThickness, "GroundParams.groundRoundness": () => qr.groundRoundness, "sdf.opUnion": () => od, "sdf.sdPlane": () => id, "d.vec3f": () => N, "sdf.opExtrudeY": () => Wo, rectangleCutoutDist: () => Jo }
}) && e.f)({}), Jo = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = qr.groundRoundness;
  return nd(
    n,
    O(__tsover_add(1, r), __tsover_add(0.2, r)),
    __tsover_add(0.2, r)
  );
}), {
  v: 2,
  name: "rectangleCutoutDist",
  ast: { params: [{ type: "i", name: "position" }], body: [0, [[13, "groundRoundness", "GroundParams.groundRoundness"], [10, [6, "sdf.sdRoundedBox2d", ["position", [6, "d.vec2f", [[1, [5, "1"], "+", "groundRoundness"], [1, [5, "0.2"], "+", "groundRoundness"]]], [1, [5, "0.2"], "+", "groundRoundness"]]]]]] },
  externals: { "GroundParams.groundRoundness": () => qr.groundRoundness, "sdf.sdRoundedBox2d": () => nd, "d.vec2f": () => O }
}) && e.f)({}), Kd = /* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (function(n) {
  "use gpu";
  const r = Fe(n.x, n.y, -1, 1), s = To.$.viewInv, o = To.$.projInv.mul(r), a = Fe(ii(o.xyz, o.w), 1), u = s.mul(a), f = s.columns[3].xyz, y = yn(Ct(u.xyz, f));
  return gd({
    origin: f,
    direction: y
  });
}), {
  v: 2,
  name: "getRay",
  ast: { params: [{ type: "i", name: "ndc" }], body: [0, [[13, "clipPos", [6, "d.vec4f", [[7, "ndc", "x"], [7, "ndc", "y"], [4, "-", [5, "1"]], [5, "1"]]]], [13, "invView", [7, [7, "cameraAccess", "$"], "viewInv"]], [13, "invProj", [7, [7, "cameraAccess", "$"], "projInv"]], [13, "viewPos", [6, [7, "invProj", "mul"], ["clipPos"]]], [13, "viewPosNormalized", [6, "d.vec4f", [[6, "std.div", [[7, "viewPos", "xyz"], [7, "viewPos", "w"]]], [5, "1"]]]], [13, "worldPos", [6, [7, "invView", "mul"], ["viewPosNormalized"]]], [13, "rayOrigin", [7, [8, [7, "invView", "columns"], [5, "3"]], "xyz"]], [13, "rayDir", [6, "std.normalize", [[6, "std.sub", [[7, "worldPos", "xyz"], "rayOrigin"]]]]], [10, [6, "Ray", [[104, { origin: "rayOrigin", direction: "rayDir" }]]]]]] },
  externals: { "d.vec4f": () => Fe, cameraAccess: () => To, "std.div": () => ii, "std.normalize": () => yn, "std.sub": () => Ct, Ray: () => gd }
}) && e.f)({});
const _h = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(/* @__PURE__ */ vr({
  seed: O,
  jellyColor: Fe,
  light: $2,
  blurEnabled: H,
  shownPercent: H
}), "SceneParams"), Ve = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(Fi({
  filteringSampler: { sampler: "filtering", sampleType: "float" },
  bezierTexture: { texture: es(A) },
  digitsTexture: { texture: Jc(A) },
  endCap: { uniform: Fe },
  sceneParams: { uniform: _h }
}), "layout"), To = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(hh(yh), "cameraAccess"), qr = {
  groundThickness: 0.03,
  groundRoundness: 0.02
}, ns = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(hh(gh), "sliderBBoxAccess"), Wr = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(us(), "sdfSlot"), wh = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(q(
  [N, A],
  N
)(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = ((t, n) => {
  "use gpu";
  const r = N(1, -1, 0), s = r.xyy.mul(n), i = r.yyx.mul(n), o = r.yxy.mul(n), a = r.xxx.mul(n), u = s.mul(Wr.$(t.add(s))), f = i.mul(Wr.$(t.add(i))), y = o.mul(Wr.$(t.add(o))), S = a.mul(Wr.$(t.add(a)));
  return yn(u.add(f).add(y).add(S));
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "i", name: "position" }, { type: "i", name: "epsilon" }], body: [0, [[13, "k", [6, "d.vec3f", [[5, "1"], [4, "-", [5, "1"]], [5, "0"]]]], [13, "offset1", [6, [7, [7, "k", "xyy"], "mul"], ["epsilon"]]], [13, "offset2", [6, [7, [7, "k", "yyx"], "mul"], ["epsilon"]]], [13, "offset3", [6, [7, [7, "k", "yxy"], "mul"], ["epsilon"]]], [13, "offset4", [6, [7, [7, "k", "xxx"], "mul"], ["epsilon"]]], [13, "sample1", [6, [7, "offset1", "mul"], [[6, [7, "sdfSlot", "$"], [[6, [7, "position", "add"], ["offset1"]]]]]]], [13, "sample2", [6, [7, "offset2", "mul"], [[6, [7, "sdfSlot", "$"], [[6, [7, "position", "add"], ["offset2"]]]]]]], [13, "sample3", [6, [7, "offset3", "mul"], [[6, [7, "sdfSlot", "$"], [[6, [7, "position", "add"], ["offset3"]]]]]]], [13, "sample4", [6, [7, "offset4", "mul"], [[6, [7, "sdfSlot", "$"], [[6, [7, "position", "add"], ["offset4"]]]]]]], [10, [6, "std.normalize", [[6, [7, [6, [7, [6, [7, "sample1", "add"], ["sample2"]], "add"], ["sample3"]], "add"], ["sample4"]]]]]]] },
  externals: { "d.vec3f": () => N, sdfSlot: () => Wr, "std.normalize": () => yn }
}) && e.f)({})), "getNormalFromSdf"), Zd = wh.with(Wr, xc), Jd = wh.with(Wr, xr), J2 = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((e) => e))(e2({
  in: { uv: O },
  out: Fe
})(/* @__PURE__ */ ((e) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(e.f = (({ uv: t }) => {
  "use gpu";
  Xo.seed2(Ve.$.sceneParams.seed.mul(t));
  const n = O(__tsover_sub(__tsover_mul(t.x, 2), 1), -__tsover_sub(__tsover_mul(t.y, 2), 1)), r = Kd(n), s = Gd(r.origin, r.direction, t);
  return Fe(rc(s.rgb.mul(1.3)), 1);
}), {
  v: 2,
  name: void 0,
  ast: { params: [{ type: "d", props: [{ name: "uv", alias: "uv" }] }], body: [0, [[6, "randf.seed2", [[6, [7, [7, [7, [7, "layout", "$"], "sceneParams"], "seed"], "mul"], ["uv"]]]], [13, "ndc", [6, "d.vec2f", [[1, [1, [7, "uv", "x"], "*", [5, "2"]], "-", [5, "1"]], [4, "-", [1, [1, [7, "uv", "y"], "*", [5, "2"]], "-", [5, "1"]]]]]], [13, "ray", [6, "getRay", ["ndc"]]], [13, "color", [6, "rayMarch", [[7, "ray", "origin"], [7, "ray", "direction"], "uv"]]], [10, [6, "d.vec4f", [[6, "std.tanh", [[6, [7, [7, "color", "rgb"], "mul"], [[5, "1.3"]]]]], [5, "1"]]]]]] },
  externals: { "randf.seed2": () => Xo.seed2, layout: () => Ve, "d.vec2f": () => O, getRay: () => Kd, rayMarch: () => Gd, "d.vec4f": () => Fe, "std.tanh": () => rc }
}) && e.f)({})), "rayMarchFragmentFn");
async function Q2(e, t, n = {}) {
  const r = e.enabledFeatures.has("timestamp-query"), s = t.canvas, i = 17, o = new u2(e, O(-1, 0), O(0.9, 0), i, -0.03), a = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(o.bezierTexture.createView(), "bezierTexture"), u = o.bbox, f = new d2(e);
  await f.fillAtlas();
  const y = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(f.digitTextureAtlas.createView(Jc(A)), "digitsTexture");
  let S = 0.5;
  const $ = n.camera?.fov ?? Math.PI / 4;
  let [C, z] = [s.width * S, s.height * S], k = vd(e, C, z), U = Td(e, C, z);
  const Y = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(e.createSampler({
    magFilter: "linear",
    minFilter: "linear"
  }), "filteringSampler"), F = new E2(
    e,
    n.camera?.position ?? N(0.024, 2.7, 1.9),
    n.camera?.target ?? N(0, 0, 0),
    N(0, 1, 0),
    $,
    C,
    z
  ), re = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(Hf(gh, {
    left: u[3],
    right: u[1],
    bottom: u[2],
    top: u[0]
  }), "sliderBBox"), X = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(e.createUniform(_h, {
    seed: O(),
    jellyColor: Fe(1, 0.45, 0.075, 1),
    light: {
      direction: yn(N(0.19, -0.24, 0.75)),
      color: N(1, 1, 1)
    },
    blurEnabled: 0,
    shownPercent: 0
  }), "sceneParamsUniform"), J = e.createBindGroup(Ve, {
    filteringSampler: Y,
    bezierTexture: a,
    digitsTexture: y,
    endCap: o.endCapUniform.buffer,
    sceneParams: X.buffer
  }), ae = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(e.with(To, F.cameraUniform).with(ns, re).createRenderPipeline({
    vertex: td,
    fragment: J2,
    targets: { format: "rgba8unorm" }
  }).with(J), "rayMarchPipeline"), pe = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((ee) => ee))(e.createRenderPipeline({
    vertex: td,
    fragment: /* @__PURE__ */ ((ee) => (globalThis.__TYPEGPU_META__ ??= /* @__PURE__ */ new WeakMap()).set(ee.f = (({ uv: tt }) => {
      "use gpu";
      return ed($a.$.currentTexture, Y.$, tt);
    }), {
      v: 2,
      name: "fragment",
      ast: { params: [{ type: "d", props: [{ name: "uv", alias: "uv" }] }], body: [0, [[10, [6, "std.textureSample", [[7, [7, "sampleLayout", "$"], "currentTexture"], [7, "filteringSampler", "$"], "uv"]]]]] },
      externals: { "std.textureSample": () => ed, sampleLayout: () => $a, filteringSampler: () => Y }
    }) && ee.f)({})
  }), "blitPipeline"), ve = n.deferStart ? null : new H2(s);
  let ce = null, he = 0;
  const et = new Z2(e, C, z);
  function Ye() {
    return {
      rayMarch: e.createBindGroup(_d, {
        backgroundTexture: U.sampled
      }),
      render: [0, 1].map(
        (ee) => e.createBindGroup($a, {
          currentTexture: et.getResolvedTexture(ee)
        })
      )
    };
  }
  let at = Ye();
  function st() {
    [C, z] = [s.width * S, s.height * S], F.updateProjection($, C, z), k = vd(e, C, z), U = Td(e, C, z), et.resize(C, z), he = 0, at = Ye();
  }
  function Pe() {
    he++, F.jitter(), X.patch({
      seed: O((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2)
    });
    const ee = he % 2;
    ae.withColorAttachment({
      view: k[ee].sampled
    }).draw(3), et.resolve(k[ee].sampled, he, ee), pe.with(at.render[ee]).withColorAttachment({
      view: t
    }).draw(3);
  }
  let Ae = 0, Se = !1;
  function pt(ee) {
    if (!Se) return;
    const tt = Math.min(
      ce !== null ? (ee - ce) * 1e-3 : 0,
      0.1
    );
    ce = ee, ve && (ve.update(), o.setDragX(ve.currentMouseX)), o.update(tt), Pe(), Ae = requestAnimationFrame(pt);
  }
  function ct() {
    Se || (Se = !0, ce = null, Ae = requestAnimationFrame(pt));
  }
  return n.deferStart || ct(), {
    rayMarchPipeline: ae,
    backgroundTexture: U,
    get qualityScale() {
      return S;
    },
    set qualityScale(ee) {
      S = ee, st();
    },
    set lightDirection(ee) {
      X.patch({
        light: {
          direction: ee
        }
      });
    },
    set jellyColor(ee) {
      X.patch({
        jellyColor: ee
      });
    },
    set blurEnabled(ee) {
      X.patch({
        blurEnabled: ee ? 1 : 0
      });
    },
    async computeOptimalQuality() {
      if (!r)
        return 0.5;
      const ee = 5, tt = 2;
      let it = 0.3, Gt = 0;
      const Pt = ae.withPerformanceCallback((Mt, xt) => {
        Gt = Number(xt - Mt) / 1e6;
      });
      for (let Mt = 0; Mt < 8; Mt++) {
        const xt = /* @__PURE__ */ (globalThis.__TYPEGPU_AUTONAME__ ?? ((j) => j))(e.createTexture({
          size: [s.width * it, s.height * it],
          format: "rgba8unorm"
        }).$usage("render"), "testTexture");
        if (Pt.withColorAttachment({
          view: xt
        }).with(
          e.createBindGroup(_d, {
            backgroundTexture: U.sampled
          })
        ).draw(3), await e.device.queue.onSubmittedWorkDone(), xt.destroy(), Math.abs(Gt - ee) < tt)
          break;
        const D = Gt > ee ? -0.1 : 0.1;
        it = Math.max(0.3, Math.min(1, it + D));
      }
      return it;
    },
    onResize() {
      st(), Pe();
    },
    setPercent(ee) {
      const tt = Math.max(0, Math.min(100, Math.round(ee)));
      o.setPercent(tt), X.patch({ shownPercent: tt });
    },
    start: ct,
    pause() {
      Se = !1, cancelAnimationFrame(Ae);
    },
    resume: ct,
    onCleanup() {
      Se = !1, cancelAnimationFrame(Ae);
    }
  };
}
function ew(e) {
  const t = String(e).replace("#", ""), n = t.length === 3 ? t.split("").map((r) => r + r).join("") : t;
  return [
    Number.parseInt(n.slice(0, 2), 16) / 255,
    Number.parseInt(n.slice(2, 4), 16) / 255,
    Number.parseInt(n.slice(4, 6), 16) / 255
  ];
}
function ka(e) {
  return Math.max(1, Math.min(100, Math.round(Number(e) || 1)));
}
async function tw(e, t) {
  if (!navigator.gpu) throw new Error("WebGPU is not available");
  const n = await X0(), r = n.configureContext({ canvas: e, alphaMode: "premultiplied" });
  function s() {
    const F = e.getBoundingClientRect(), re = Math.min(window.devicePixelRatio || 1, 2), X = Math.max(2, Math.round((Math.min(F.width, F.height) || 176) * re));
    return e.width !== X || e.height !== X ? (e.width = X, e.height = X, !0) : !1;
  }
  s();
  const i = await Q2(n, r, { deferStart: !0 });
  i.qualityScale = 0.85;
  const [o, a, u] = ew(t.color || "#ff7313");
  i.jellyColor = Fe(o, a, u, 1);
  let f = ka(t.value), y = !1;
  i.setPercent(f);
  function S(F) {
    const re = e.getBoundingClientRect(), X = (F.clientX - re.left) / Math.max(1, re.width);
    return ka(1 + Math.max(0, Math.min(1, X)) * 99);
  }
  function $(F) {
    y = !0, e.setPointerCapture?.(F.pointerId), f = S(F), i.setPercent(f), t.onInput?.(f, !1);
  }
  function C(F) {
    y && (f = S(F), i.setPercent(f), t.onInput?.(f, !1));
  }
  function z(F) {
    y && (y = !1, f = S(F), i.setPercent(f), t.onInput?.(f, !0));
  }
  function k() {
    y = !1;
  }
  e.addEventListener("pointerdown", $), e.addEventListener("pointermove", C), e.addEventListener("pointerup", z), e.addEventListener("pointercancel", k);
  const U = new IntersectionObserver((F) => {
    F.some((re) => re.isIntersecting) ? i.resume() : i.pause();
  });
  U.observe(e);
  const Y = new ResizeObserver(() => {
    s() && i.onResize();
  });
  return Y.observe(e), i.start(), {
    setValue(F) {
      y || (f = ka(F), i.setPercent(f));
    },
    destroy() {
      U.disconnect(), Y.disconnect(), e.removeEventListener("pointerdown", $), e.removeEventListener("pointermove", C), e.removeEventListener("pointerup", z), e.removeEventListener("pointercancel", k), i.onCleanup(), n.destroy();
    }
  };
}
export {
  tw as mountGpuJelly
};
