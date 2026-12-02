// Generatoare de exerciții de matematică, pe clase.
// Fiecare generator întoarce { q: text, a: răspuns numeric, kind: tipul exercițiului,
//   col?: { top, bottom, op } – exercițiu scris în coloană (unul sub altul) }.

const PRACTICE = (() => {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const neg = (n) => (n < 0 ? `(${String(n).replace("-", "−")})` : String(n));
  const sgn = (b) => (b < 0 ? `− ${-b}` : `+ ${b}`);
  const round2 = (x) => Math.round(x * 100) / 100;
  const dec = (x) => String(x).replace(".", ",");
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);

  // scădere: de la 10 în sus o scriem în coloană, ca la școală
  const sub = (a, b, kind = "Scădere") => ({ q: `${a} − ${b}`, a: a - b, kind, col: a >= 10 ? { top: a, bottom: b, op: "−" } : null });
  const add = (a, b, kind = "Adunare") => ({ q: `${a} + ${b}`, a: a + b, kind });
  // scădere cu împrumut garantat (o cifră a scăzătorului mai mare decât cea de sus)
  const subBorrow = (digits) => {
    for (;;) {
      const a = rnd(10 ** (digits - 1) + 1, 10 ** digits - 1), b = rnd(10 ** (digits - 2), a - 1);
      const sa = String(a), sb = String(b).padStart(sa.length, "0");
      if ([...sb].some((d, i) => +d > +sa[i])) return sub(a, b, "Scădere cu împrumut");
    }
  };
  // scădere fără împrumut: fiecare cifră de jos ≤ cifra de sus
  const subNoBorrow = (digits) => {
    let a;
    do { a = rnd(10 ** (digits - 1), 10 ** digits - 1); } while (a === 10 ** (digits - 1));
    let b;
    do { b = +[...String(a)].map(d => rnd(0, +d)).join(""); } while (b === 0 || b === a);
    return sub(a, b, "Scădere fără împrumut");
  };
  // a + b + c = S, a + b = X, b + c = Y  →  c = S − X, a = S − Y, b = X − a
  const threeHidden = (lo, hi) => {
    const a = rnd(lo, hi), b = rnd(lo, hi), c = rnd(lo, Math.min(hi * 2, 999 - a - b));
    const S = a + b + c, X = a + b, Y = b + c;
    return {
      kind: "Trei numere ascunse", explain: "suma3",
      lines: [`a + b + c = ${S}`, `a + b = ${X}`, `b + c = ${Y}`],
      q: `a + b + c = ${S}; a + b = ${X}; b + c = ${Y}`,
      multi: [{ k: "a", a }, { k: "b", a: b }, { k: "c", a: c }],
      a
    };
  };
  const EMO = ["🍎", "⭐", "🐟", "🎈", "🌸", "🍪", "🚗", "🐞"];

  const G = {
    pregatitoare: [
      () => { const a = rnd(0, 9), b = rnd(0, 10 - a); return add(a, b); },
      () => { const a = rnd(1, 10), b = rnd(0, a); return sub(a, b); },
      () => { const c = rnd(2, 10), a = rnd(0, c); return { q: `${a} + ? = ${c}`, a: c - a, kind: "Numărul care lipsește" }; },
      () => { const n = rnd(1, 10), e = pick(EMO); return { q: `${e.repeat(n)}  Câte sunt?`, a: n, kind: "Numărăm" }; },
      () => { const n = rnd(0, 30); return { q: `Ce număr urmează după ${n}?`, a: n + 1, kind: "Vecinii numerelor" }; },
      () => { const n = rnd(1, 31); return { q: `Ce număr este înainte de ${n}?`, a: n - 1, kind: "Vecinii numerelor" }; }
    ],
    clasa1: [
      () => { const a = rnd(5, 9), b = rnd(11 - a, 9); return add(a, b, "Adunare cu trecere peste 10"); },
      () => { const a = rnd(11, 20), b = rnd(2, 9); return sub(a, b); },
      () => { const z = rnd(1, 9), u = rnd(0, 9); return { q: `${z} zeci și ${u} unități = ?`, a: z * 10 + u, kind: "Zeci și unități" }; },
      () => { const a = rnd(1, 7) * 10 + rnd(0, 5), b = rnd(1, 9 - Math.floor(a / 10)) * 10 + rnd(0, 4); return add(a, b); },
      () => subNoBorrow(2),
      () => { const r = rnd(2, 12), b = rnd(2, 8); return { q: `? − ${b} = ${r}`, a: r + b, kind: "Numărul care lipsește" }; },
      () => { const n = rnd(2, 10); return { q: `Dublul lui ${n}`, a: 2 * n, kind: "Dublul" }; },
      () => { const a = rnd(1, 9) * 10, b = rnd(1, a / 10) * 10; return sub(a, b, "Scădere de zeci"); }
    ],
    clasa2: [
      () => { const a = rnd(100, 699), b = rnd(100, 999 - a); return add(a, b); },
      () => subBorrow(2),
      () => subBorrow(3),
      () => subNoBorrow(3),
      () => { const a = rnd(2, 5), b = rnd(0, 10); return { q: `${a} × ${b}`, a: a * b, kind: "Înmulțire" }; },
      () => { const d = rnd(2, 5), c = rnd(1, 10); return { q: `${d * c} : ${d}`, a: c, kind: "Împărțire" }; },
      () => { const c = rnd(300, 900), a = rnd(100, c - 50); return { q: `? + ${a} = ${c}`, a: c - a, kind: "Numărul care lipsește" }; },
      () => { const n = rnd(5, 49) * 2; return { q: `Jumătate din ${n}`, a: n / 2, kind: "Jumătatea" }; },
      () => threeHidden(100, 399),   // numere de trei cifre
      () => threeHidden(100, 399),
      () => threeHidden(12, 99)      // variantă mai ușoară
    ],
    clasa3: [
      () => { const a = rnd(2, 10), b = rnd(2, 10); return { q: `${a} × ${b}`, a: a * b, kind: "Tabla înmulțirii" }; },
      () => { const b = rnd(2, 10), c = rnd(2, 10); return { q: `${b * c} : ${b}`, a: c, kind: "Împărțire" }; },
      () => subBorrow(4),
      () => subBorrow(3),
      () => { const a = rnd(1000, 6000), b = rnd(100, 3999); return add(a, b); },
      () => { const a = rnd(2, 99), m = pick([10, 100]); return { q: `${a} × ${m}`, a: a * m, kind: "Înmulțire cu 10, 100" }; },
      () => { const d = rnd(2, 5), n = d * rnd(2, 10); return { q: `1/${d} din ${n}`, a: n / d, kind: "Fracții" }; },
      () => { const s = rnd(30, 95), c = rnd(11, s - 5); return { q: `Ana are ${s} lei și cheltuie ${c} lei. Câți lei îi rămân?`, a: s - c, kind: "Problemă", col: { top: s, bottom: c, op: "−" } }; }
    ],
    clasa4: [
      () => { const a = rnd(2, 50), b = rnd(2, 9), c = rnd(2, 9); return { q: `${a} + ${b} × ${c}`, a: a + b * c, kind: "Ordinea operațiilor" }; },
      () => { const b = rnd(2, 9), c = rnd(2, 9), a = rnd(1, 20); return { q: `(${a} + ${b}) × ${c}`, a: (a + b) * c, kind: "Ordinea operațiilor" }; },
      () => { const c = rnd(2, 9), q = rnd(2, 9), a = rnd(q * c + 1, 100); return { q: `${a} − ${q * c} : ${c}`, a: a - q, kind: "Ordinea operațiilor" }; },
      () => { const a = rnd(12, 999), b = rnd(2, 9); return { q: `${a} × ${b}`, a: a * b, kind: "Înmulțire" }; },
      () => { const d = rnd(2, 9), c = rnd(12, 120); return { q: `${d * c} : ${d}`, a: c, kind: "Împărțire" }; },
      () => subBorrow(5),
      () => subBorrow(6),
      () => { const d = pick([2, 3, 4, 5, 10]), n = d * rnd(2, 12), k = rnd(1, d - 1); return { q: `${k}/${d} din ${n}`, a: n / d * k, kind: "Fracții" }; },
      () => { const L = rnd(5, 30), l = rnd(2, L - 1); return { q: `Perimetrul dreptunghiului cu L = ${L} cm și l = ${l} cm (cm)`, a: 2 * (L + l), kind: "Geometrie" }; },
      () => { const l = rnd(3, 25); return { q: `Perimetrul pătratului cu latura ${l} cm (cm)`, a: 4 * l, kind: "Geometrie" }; }
    ],
    clasa5: [
      () => { const a = rnd(2, 10), e = a > 5 ? 2 : rnd(2, 3); return { q: `${a}${e === 2 ? "²" : "³"}`, a: a ** e, kind: "Puteri" }; },
      () => { const a = rnd(2, 5), b = rnd(1, 20); return { q: `${a}² + ${b}`, a: a * a + b, kind: "Puteri" }; },
      () => { const e1 = rnd(1, 6), e2 = rnd(1, 6); return { q: `2^${e1} × 2^${e2} = 2^?`, a: e1 + e2, kind: "Reguli cu puteri" }; },
      () => { const e1 = rnd(5, 12), e2 = rnd(1, e1 - 1); return { q: `7^${e1} : 7^${e2} = 7^?`, a: e1 - e2, kind: "Reguli cu puteri" }; },
      () => { const x = round2(rnd(10, 99) / 10), y = round2(rnd(5, 250) / 100); return { q: `${dec(x)} + ${dec(y)}`, a: round2(x + y), kind: "Numere zecimale" }; },
      () => { const x = round2(rnd(50, 99) / 10), y = round2(rnd(5, 45) / 10); return { q: `${dec(x)} − ${dec(y)}`, a: round2(x - y), kind: "Numere zecimale" }; },
      () => { const d = rnd(5, 12), a = rnd(1, d - 2), b = rnd(1, d - a - 1); return { q: `${a}/${d} + ${b}/${d} = ?/${d}`, a: a + b, kind: "Fracții" }; },
      () => { const a = rnd(10, 90), b = a + 2 * rnd(1, 20); return { q: `Media aritmetică a numerelor ${a} și ${b}`, a: (a + b) / 2, kind: "Media aritmetică" }; },
      () => subBorrow(6)
    ],
    clasa6: [
      () => { const a = -rnd(1, 20), b = rnd(1, 20); return { q: `${neg(a)} + ${b}`, a: a + b, kind: "Numere întregi" }; },
      () => { const a = rnd(1, 15), b = -rnd(1, 15); return { q: `${a} − ${neg(b)}`, a: a - b, kind: "Numere întregi" }; },
      () => { const a = -rnd(2, 9), b = pick([-1, 1]) * rnd(2, 9); return { q: `${neg(a)} × ${neg(b)}`, a: a * b, kind: "Numere întregi" }; },
      () => { const b = pick([-1, 1]) * rnd(2, 9), c = pick([-1, 1]) * rnd(2, 9); return { q: `${neg(b * c)} : ${neg(b)}`, a: c, kind: "Numere întregi" }; },
      () => { const p = pick([10, 20, 25, 50, 75]), n = 20 * rnd(1, 15); return { q: `${p}% din ${n}`, a: p * n / 100, kind: "Procente" }; },
      () => { const g = rnd(2, 12), a = g * rnd(1, 6), b = g * rnd(1, 6); return { q: `c.m.m.d.c.(${a}, ${b})`, a: gcd(a, b), kind: "Divizibilitate" }; },
      () => { const a = rnd(2, 12), b = rnd(2, 12); return { q: `c.m.m.m.c.[${a}, ${b}]`, a: a * b / gcd(a, b), kind: "Divizibilitate" }; },
      () => { const k = rnd(2, 6), a = rnd(2, 9), c = rnd(2, 9); return { q: `x / ${a} = ${c * k} / ${a * k}, x = ?`, a: c, kind: "Proporții" }; },
      () => { const n = rnd(1, 30), m = rnd(1, 20); return { q: `|−${n}| + ${m}`, a: n + m, kind: "Modul" }; }
    ],
    clasa7: [
      () => { const x = rnd(-5, 10), a = rnd(2, 6), b = rnd(-10, 15); return { q: `${a}x ${sgn(b)} = ${a * x + b}, x = ?`, a: x, kind: "Ecuații" }; },
      () => { const k = rnd(2, 15); return { q: `√${k * k}`, a: k, kind: "Radicali" }; },
      () => { const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20]]); return { q: `Catete ${p} și ${q} → ipotenuza = ?`, a: r, kind: "Teorema lui Pitagora" }; },
      () => { const [p, q, r] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]); return { q: `Ipotenuza ${r}, o catetă ${q} → cealaltă catetă = ?`, a: p, kind: "Teorema lui Pitagora" }; },
      () => { const b = 2 * rnd(2, 12), h = rnd(2, 15); return { q: `Aria triunghiului cu baza ${b} și înălțimea ${h}`, a: b * h / 2, kind: "Arii" }; },
      () => { const [a, b, r] = pick([[2, 8, 4], [3, 12, 6], [2, 18, 6], [5, 20, 10], [3, 27, 9], [2, 32, 8]]); return { q: `√${a} · √${b}`, a: r, kind: "Radicali" }; },
      () => { const n = rnd(2, 12); return { q: `(−${n})²`, a: n * n, kind: "Puteri" }; },
      () => { const r = rnd(2, 10); return { q: `Lungimea cercului cu raza ${r}, împărțită la π`, a: 2 * r, kind: "Cercul" }; }
    ],
    clasa8: [
      () => { const a = rnd(-4, 5) || 2, b = rnd(-9, 9), x = rnd(-4, 5); return { q: `f(x) = ${a}x ${sgn(b)}, f(${x}) = ?`, a: a * x + b, kind: "Funcții" }; },
      () => { const a = rnd(2, 9), b = rnd(1, 5); return { q: `(${a} + ${b})² − ${a}² − ${b}²`, a: 2 * a * b, kind: "Calcul prescurtat" }; },
      () => { const m = rnd(3, 9) * 10, d = rnd(1, 9); return { q: `${m + d}² − ${m - d}²`, a: (2 * m) * (2 * d), kind: "Calcul prescurtat" }; },
      () => { const x = rnd(-6, 9), a = rnd(2, 5), b = rnd(1, 6); return { q: `${a}(x + ${b}) = ${a * (x + b)}, x = ?`, a: x, kind: "Ecuații" }; },
      () => { const x = rnd(1, 20), y = rnd(1, 20); return { q: `x + y = ${x + y} și x − y = ${x - y}. x = ?`, a: x, kind: "Sisteme" }; },
      () => { const l = rnd(2, 10); return { q: `Volumul cubului cu latura ${l} cm (cm³)`, a: l ** 3, kind: "Geometrie în spațiu" }; },
      () => { const L = rnd(3, 12), l = rnd(2, 8), h = rnd(2, 10); return { q: `Volumul paralelipipedului ${L} × ${l} × ${h} (cm³)`, a: L * l * h, kind: "Geometrie în spațiu" }; },
      () => { const l = rnd(2, 12); return { q: `Aria totală a cubului cu latura ${l} cm (cm²)`, a: 6 * l * l, kind: "Geometrie în spațiu" }; }
    ]
  };

  const out = {};
  for (const [id, list] of Object.entries(G)) out[id] = () => pick(list)();
  out.count = (id) => (G[id] || []).length;
  return out;
})();
