/* ==========================================================================
   DATA FILE – BC Mathematics 8.  To add another grade: copy this file, change
   grade / title / topics / items, and load it with the "Load data file…" button
   on index.html — files register themselves (window.CURRICULUMS.push), so any
   number of grades can be mixed on one sheet.  The engine (math.js) never changes.
   Optional item fields:  marks  (default 2) — shown as [n marks] and summed
   into the print Score total.

   Item fields:
     t   topic id (must exist in topics)
     lv  minimum level 1-3 (default 1)      mx  maximum level (default 3)
     v   variables, evaluated top to bottom as JS expressions; 'd' = current level
     ok  optional constraint; variables are re-rolled until it is true
     q   question text      s  array of step strings      a  answer text
         Anything inside {…} is a JS expression using the variables.
     r   alternative to q/s/a: expression returning {q,s,a} (for complex logic)
   Helpers: R(a,b) P(array) gcd lcm N(x) sg(x) sum fr(n,d) fm mix pf pfc pfStr
            pw(b,e) rt(i,x) tbl eq tri usd until  + anything you define in
            `helpers` below.  fr/pw/rt emit KaTeX when available, HTML otherwise.
   ========================================================================== */
(window.CURRICULUMS = window.CURRICULUMS || []).push({
  grade: 8,
  title: 'BC Grade 8 Math',
  helpers: {
    TRIP: [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]],
    DIE: [{ t: 'an even number', f: [2, 4, 6] }, { t: 'a prime number', f: [2, 3, 5] }, { t: 'a number greater than 4', f: [5, 6] }, { t: 'a multiple of 3', f: [3, 6] }, { t: 'a number less than 3', f: [1, 2] }]
  },
  topics: [
    { id: 'sq', n: 'Perfect squares & cubes', code: 'LS-G8-NU-01', strand: 'Number', standards: [58581] },
    { id: 'rt', n: 'Square & cube roots', code: 'LS-G8-NU-02', strand: 'Number', standards: [58582] },
    { id: 'fr', n: 'Operations with fractions & mixed numbers', code: 'LS-G8-CF-01', strand: 'Computational fluency', standards: [58585] },
    { id: 'oo', n: 'Order of operations (with brackets)', code: 'LS-G8-CF-01', strand: 'Computational fluency', standards: [58585] },
    { id: 'ra', n: 'Ratios, rates & proportions', code: 'LS-G8-NU-04', strand: 'Number', standards: [58584] },
    { id: 'pc', n: 'Percents (including <1% and >100%)', code: 'LS-G8-NU-03', strand: 'Number', standards: [58583] },
    { id: 'fl', n: 'Financial literacy (best buys, sales, tax)', code: 'LS-G8-DP-03', strand: 'Data and probability', standards: [58594] },
    { id: 'ex', n: 'Expressions & substitution', code: 'LS-G8-CF-02', strand: 'Computational fluency', standards: [58587] },
    { id: 'eqn', n: 'Solving linear equations', code: 'LS-G8-CF-03', strand: 'Computational fluency', standards: [58588] },
    { id: 'lin', n: 'Discrete linear relations (tables & patterns)', code: 'LS-G8-PA-01', strand: 'Patterning', standards: [58586] },
    { id: 'py', n: 'Pythagorean theorem', code: 'LS-G8-GM-02', strand: 'Geometry and measurement', standards: [58590] },
    { id: 'sv', n: '3D objects: nets, surface area & volume', code: 'LS-G8-GM-01/03', strand: 'Geometry and measurement', standards: [58589,58591] },
    { id: 'pb', n: 'Probability (theoretical & independent events)', code: 'LS-G8-DP-02', strand: 'Data and probability', standards: [58593] },
    { id: 'st', n: 'Central tendency (mean, median, mode)', code: 'LS-G8-DP-01', strand: 'Data and probability', standards: [58592] }
  ],
  items: [
    /* ---- squares & cubes ---- */
    {
      t: 'sq', v: { c: 'R(0,1)', n: 'c?R(2,d<3?6:10):R(2,d<2?12:20)', p: 'c?3:2' },
      q: 'Evaluate {pw(n,p)}', s: ['{pw(n,p)} means {Array(p).fill(n).join(" × ")}', '= {n**p}'], a: '{n**p}'
    },
    {
      t: 'sq', lv: 2, v: { n: 'P([36,64,72,100,125,144,216,225,343,400,512,729,48,90,180,1000])', E: 'Object.values(pfc(n))', sq: 'E.every(e=>e%2==0)', cu: 'E.every(e=>e%3==0)' },
      q: 'Is {n} a perfect square, a perfect cube, both, or neither? Use prime factorization.',
      s: ['Prime factorization: {n} = {pfStr(n)}', 'Perfect square needs every exponent even: {sq?"yes":"no"}', 'Perfect cube needs every exponent a multiple of 3: {cu?"yes":"no"}'],
      a: '{sq&&cu?"Both":sq?"Perfect square":cu?"Perfect cube":"Neither"}'
    },
    /* ---- roots ---- */
    {
      t: 'rt', v: { c: 'R(0,1)', k: 'c?R(2,10):R(2,d<2?12:20)', w: 'c?k**3:k*k' },
      q: 'Find {rt(c?3:2,w)}', s: ['Which number {c?"used 3 times in a product":"multiplied by itself"} gives {w}?', '{Array(c?3:2).fill(k).join(" × ")} = {w}'], a: '{k}'
    },
    {
      t: 'rt', lv: 2, v: { n: 'until(()=>R(10,150),x=>!Number.isInteger(Math.sqrt(x)))', k: 'Math.floor(Math.sqrt(n))', lo: 'k*k', hi: '(k+1)**2', rr: 'n-lo<hi-n?k:k+1' },
      q: 'Estimate {rt(2,n)} to the nearest whole number.', s: ['Nearest perfect squares: {pw(k,2)} = {lo} and {pw(k+1,2)} = {hi}', '{n} is {n-lo} above {lo} and {hi-n} below {hi}', 'It is closer to {rr*rr}, so {rt(2,n)} ≈ {rr}'], a: '≈ {rr}'
    },
    {
      t: 'rt', lv: 3, v: { n: 'until(()=>R(10,300),x=>!Number.isInteger(Math.cbrt(x)))', k: 'Math.floor(Math.cbrt(n))', lo: 'k**3', hi: '(k+1)**3', rr: 'n-lo<hi-n?k:k+1' },
      q: 'Estimate {rt(3,n)} to the nearest whole number.', s: ['Nearest perfect cubes: {pw(k,3)} = {lo} and {pw(k+1,3)} = {hi}', '{n} is {n-lo} above {lo} and {hi-n} below {hi}', 'Closer to {rr**3}, so {rt(3,n)} ≈ {rr}'], a: '≈ {rr}'
    },
    /* ---- fractions ---- */
    { t: 'fr', r: 'fracQ(d)' },
    /* ---- order of operations ---- */
    {
      t: 'oo', mx: 1, v: { a: 'R(2,9)', b: 'R(2,9)', c: 'R(2,9)' },
      q: 'Evaluate (BEDMAS): {a} + {b} × {c}', s: ['Multiply first: {b} × {c} = {b*c}', 'Add: {a} + {b*c} = {a+b*c}'], a: '{a+b*c}'
    },
    {
      t: 'oo', lv: 2, mx: 2, v: { a: 'R(2,9)', b: 'R(2,9)', c: 'R(2,9)', e: 'R(2,5)', x: 'R(2,6)' },
      q: 'Evaluate (BEDMAS): ({a} + {b}) × {c} − {x*e} ÷ {e}', s: ['Brackets: {a} + {b} = {a+b}', 'Multiply and divide: {a+b} × {c} = {(a+b)*c} and {x*e} ÷ {e} = {x}', 'Subtract: {(a+b)*c} − {x} = {(a+b)*c-x}'], a: '{(a+b)*c-x}'
    },
    {
      t: 'oo', lv: 3, v: { a: 'R(2,9)', b: 'R(2,9)', c: 'R(2,9)', e: 'R(2,5)', x: 'R(2,6)', f: 'R(2,6)' },
      q: 'Evaluate (BEDMAS): {a} + {f} × ({b} + {c}) − {x*e} ÷ {e}', s: ['Brackets: {b} + {c} = {b+c}', 'Multiply and divide: {f} × {b+c} = {f*(b+c)} and {x*e} ÷ {e} = {x}', 'Left to right: {a} + {f*(b+c)} − {x} = {a+f*(b+c)-x}'], a: '{a+f*(b+c)-x}'
    },
    /* ---- ratios, rates ---- */
    {
      t: 'ra', v: { a: 'R(2,9)', b: 'R(1,9)', k: 'R(2,8)' }, ok: 'a!=b&&gcd(a,b)==1',
      q: 'Simplify the ratio {a*k} : {b*k}', s: ['The greatest common factor of {a*k} and {b*k} is {k}', 'Divide both terms by {k}: {a*k}÷{k} : {b*k}÷{k}'], a: '{a} : {b}'
    },
    {
      t: 'ra', v: { s: 'R(40,110)', t: 'R(2,6)' },
      q: 'A car travels {s*t} km in {t} hours. What is its unit rate in km/h?', s: ['Unit rate = distance ÷ time', '{s*t} ÷ {t} = {s}'], a: '{s} km/h'
    },
    {
      t: 'ra', v: { a: 'R(2,7)', b: 'R(a+1,9)', k: 'R(2,6)' },
      q: 'A recipe uses {a} cups of flour for {b} servings. How many cups are needed for {b*k} servings?',
      s: ['Set up a proportion: {fr(a,b)} = {fr("x",b*k)}', '{b*k} ÷ {b} = {k}, so multiply the top by {k} too', 'x = {a} × {k} = {a*k}'], a: '{a*k} cups'
    },
    {
      t: 'ra', lv: 2, v: { a: 'R(1,5)', b: 'R(a+1,8)', k: 'R(2,9)', t: '(a+b)*k' },
      q: 'Share ${t} in the ratio {a} : {b}. How much does each person get?', s: ['Total parts: {a} + {b} = {a+b}', 'One part: {t} ÷ {a+b} = {k}', '{a} × {k} = {a*k} and {b} × {k} = {b*k}'], a: '${a*k} and ${b*k}'
    },
    {
      t: 'ra', lv: 3, v: { s: 'R(2,9)*5', n: 'R(2,6)', m: 'R(7,15)' },
      q: 'On a map, {n} cm represents {n*s} km. Two towns are {m} cm apart on the map. What is the actual distance?', s: ['Scale: {n*s} ÷ {n} = {s} km per cm', '{m} × {s} = {m*s}'], a: '{m*s} km'
    },
    /* ---- percents ---- */
    {
      t: 'pc', v: { p: 'P([10,15,20,25,30,40,60,75])', n: '20*R(2,20)' },
      q: 'What is {p}% of {n}?', s: ['{p}% = {p}/100 = {p/100}', '{p/100} × {n} = {N(n*p/100)}'], a: '{N(n*p/100)}'
    },
    {
      t: 'pc', v: { b: 'P([20,40,80,200])', p: 'P([5,10,20,25,30,40,60,75])', a: 'b*p/100' },
      q: '{a} is what percent of {b}?', s: ['Write as a fraction: {fr(a,b)}', 'Multiply by 100: {a} ÷ {b} × 100 = {p}'], a: '{p}%'
    },
    {
      t: 'pc', lv: 2, v: { p: 'P([120,125,150,200,250])', n: '20*R(2,15)' },
      q: 'What is {p}% of {n}? (Hint: the answer is bigger than {n}.)', s: ['{p}% = {p/100}', '{p/100} × {n} = {N(n*p/100)}'], a: '{N(n*p/100)}'
    },
    {
      t: 'pc', lv: 3, v: { p: 'P([0.5,0.25,0.2,0.1])', n: 'R(1,9)*2000' },
      q: 'What is {p}% of {n}?', s: ['{p}% = {p} ÷ 100 = {p/100}', '{p/100} × {n} = {N(n*p/100)}'], a: '{N(n*p/100)}'
    },
    /* ---- financial literacy ---- */
    {
      t: 'fl', v: { qs: '[200,400,500,600,800,1000].sort(()=>RNG()-.5)', q1: 'qs[0]', q2: 'qs[1]', u1: 'R(40,90)', u2: 'until(()=>u1+P([-8,-6,-4,-3,3,5,8]),x=>x!=u1)', p1: 'q1/100*u1', p2: 'q2/100*u2' },
      q: 'Juice A: {q1} mL for {usd(p1)}. Juice B: {q2} mL for {usd(p2)}. Which is the better buy?',
      s: ['Unit price per 100 mL: A = {usd(p1)} ÷ {q1/100} = {usd(u1)}', 'B = {usd(p2)} ÷ {q2/100} = {usd(u2)}', 'The lower unit price is the better buy'], a: '{u1<u2?"Juice A":"Juice B"}'
    },
    {
      t: 'fl', v: { pr: '20*R(2,10)', ds: 'P([10,20,25,30,40])', sl: 'pr*(100-ds)/100' },
      q: 'A jacket costs ${pr}. It is {ds}% off. What is the sale price?', s: ['Discount: {ds}% of {pr} = ${N(pr*ds/100)}', 'Sale price: {pr} − {N(pr*ds/100)} = ${N(sl)}'], a: '${N(sl)}'
    },
    {
      t: 'fl', lv: 2, v: { pr: '20*R(2,10)', ds: 'P([10,20,25,30,40])', sl: 'pr*(100-ds)/100' },
      q: 'A game costs ${pr} and is {ds}% off. Tax is 12% (5% GST + 7% PST). What is the final price?', s: ['Sale price: {pr} × {(100-ds)/100} = ${N(sl)}', 'Tax: 12% of {N(sl)} = ${N(sl*.12)}', 'Total: {N(sl)} + {N(sl*.12)} = ${N(sl*1.12)}'], a: '${N(sl*1.12)}'
    },
    {
      t: 'fl', lv: 3, v: { pa: '20*R(3,6)', da: 'P([20,25,30])', pb: 'pa-R(1,3)*5', db: 'Math.round(pa*da/100)+R(-4,4)||5', ca: 'pa*(100-da)/100', cb: 'pb-db' },
      q: 'Store A sells a bag for ${pa} with {da}% off. Store B sells the same bag for ${pb} with ${db} off. Which store is cheaper?',
      s: ['Store A: {pa} − {N(pa*da/100)} = ${N(ca)}', 'Store B: {pb} − {db} = ${N(cb)}'], a: '{ca==cb?"Same price":ca<cb?"Store A ($"+N(ca)+")":"Store B ($"+N(cb)+")"}'
    },
    /* ---- expressions ---- */
    {
      t: 'ex', v: { a: 'R(2,9)', b: 'R(1,12)', n: 'R(1,10)', m: 'P(["+","−"])', val: 'm=="+"?a*n+b:a*n-b' },
      q: 'Evaluate {a}n {m} {b} when n = {n}.', s: ['Replace n with {n}: {a}({n}) {m} {b}', '{a*n} {m} {b} = {val}'], a: '{val}'
    },
    {
      t: 'ex', lv: 2, v: { a: 'R(2,6)', b: 'R(2,6)', c: 'R(1,15)', x: 'R(1,9)', y: 'R(1,9)', val: 'a*x-b*y+c' },
      q: 'Evaluate {a}x − {b}y + {c} when x = {x} and y = {y}.', s: ['Substitute: {a}({x}) − {b}({y}) + {c}', '{a*x} − {b*y} + {c} = {val}'], a: '{val}'
    },
    {
      t: 'ex', lv: 2, v: { m: 'R(2,6)', k: 'R(2,12)', t: 'R(0,2)', tx: '[k+" more than "+m+" times a number n",k+" less than "+m+" times a number n",k+" added to the product of "+m+" and a number n"][t]', w: '[m+"n + "+k,m+"n − "+k,m+"n + "+k][t]' },
      q: 'Write an algebraic expression for: “{tx}”.', s: ['“{m} times n” is {m}n', 'Then apply the wording with {k}'], a: '{w}'
    },
    {
      t: 'ex', lv: 3, v: { p: 'P([0.5,1.5,2.5])', k: 'P([3,4,5])', c: 'R(10,40)', n: '2*R(3,10)', val: 'p*n-k*n+c' },
      q: 'Evaluate {p}n − {k}n + {c} when n = {n}.', s: ['{p}({n}) = {N(p*n)} and {k}({n}) = {k*n}', '{N(p*n)} − {k*n} + {c} = {N(val)}'], a: '{N(val)}'
    },
    /* ---- equations ---- */
    {
      t: 'eqn', mx: 1, v: { x: 'R(12,30)', a: 'R(2,12)', t: 'R(0,3)', e: '["x + "+a+" = "+(x+a),"x − "+a+" = "+(x-a),a+"x = "+a*x,"x ÷ "+a+" = "+x][t]', st: '["Subtract "+a+" from both sides","Add "+a+" to both sides","Divide both sides by "+a,"Multiply both sides by "+a][t]', ans: 't==3?x*a:x' },
      q: 'Solve: {e}', s: ['{st}', 'x = {ans}'], a: 'x = {ans}'
    },
    {
      t: 'eqn', lv: 2, v: { a: 'R(2,9)', x: 'R(1,12)', b: 'R(1,15)', m: 'P(["+","−"])', c: 'm=="+"?a*x+b:a*x-b' }, ok: 'c>0',
      q: 'Solve: {a}x {m} {b} = {c}', s: ['{m=="+"?"Subtract":"Add"} {b} on both sides: {a}x = {m=="+"?c-b:c+b}', 'Divide both sides by {a}: x = {x}'], a: 'x = {x}'
    },
    {
      t: 'eqn', lv: 3, v: { a: 'R(2,6)', k: 'R(1,9)', b: 'R(1,12)' },
      q: 'Solve: x ÷ {a} + {b} = {k+b}', s: ['Subtract {b}: x ÷ {a} = {k}', 'Multiply by {a}: x = {a*k}'], a: 'x = {a*k}'
    },
    {
      t: 'eqn', lv: 3, v: { a: 'R(2,6)', b: 'R(1,9)', x: 'R(-5,10)', c: 'a*(x+b)' }, ok: 'x+b!=0',
      q: 'Solve: {a}(x + {b}) = {c}', s: ['Divide both sides by {a}: x + {b} = {x+b}', 'Subtract {b}: x = {sg(x)}'], a: 'x = {sg(x)}'
    },
    /* ---- linear relations ---- */
    {
      t: 'lin', mx: 1, v: { m: 'R(2,6)', b: 'R(0,9)', xs: '[1,2,3,4,5]', h: '[R(0,1),R(2,4)]', ys: 'xs.map(x=>m*x+b)' },
      q: 'Complete the table for the rule {eq(m,b)}.{tbl(xs,ys.map((y,i)=>h.includes(i)?"?":y))}',
      s: ['{h.map(i=>"x = "+xs[i]+": y = "+m+"("+xs[i]+")"+(b?" + "+b:"")+" = "+ys[i]).join("<br>")}'], a: '{h.map(i=>"y = "+ys[i]+" when x = "+xs[i]).join("; ")}'
    },
    {
      t: 'lin', lv: 2, v: { m: 'R(2,7)', b: 'R(0,9)', xs: '[1,2,3,4,5]', ys: 'xs.map(x=>m*x+b)' },
      q: 'Find the rule (equation) for this table.{tbl(xs,ys)}', s: ['y goes up by {m} each time x goes up by 1, so the rate is {m}', 'Use (1, {m+b}): {m+b} = {m}(1) + b, so b = {b}'], a: '{eq(m,b)}'
    },
    {
      t: 'lin', lv: 3, v: { m: 'R(2,6)', b: 'R(1,9)', n1: 'R(10,25)', n2: 'R(5,15)' },
      q: 'Figure n of a pattern uses {m}n + {b} tiles. (a) How many tiles are in figure {n1}? (b) Which figure uses {m*n2+b} tiles?',
      s: ['(a) {m}({n1}) + {b} = {m*n1+b}', '(b) {m}n + {b} = {m*n2+b} → {m}n = {m*n2} → n = {n2}'], a: '(a) {m*n1+b} tiles   (b) figure {n2}'
    },
    /* ---- Pythagorean theorem ---- */
    {
      t: 'py', v: { k: 'd==1?1:R(1,3)', tr: 'P(TRIP.slice(0,d==1?2:4)).map(v=>v*k)', a: 'tr[0]', b: 'tr[1]', c: 'tr[2]' },
      q: 'Find the hypotenuse c (units: cm).{tri(a,b,"c = ?")}', s: ['c² = a² + b²', 'c² = {a*a} + {b*b} = {c*c}', 'c = {rt(2,c*c)} = {c}'], a: '{c} cm'
    },
    {
      t: 'py', lv: 2, v: { k: 'R(1,3)', tr: 'P(TRIP).map(v=>v*k)', a: 'tr[0]', b: 'tr[1]', c: 'tr[2]' },
      q: 'Find the missing leg b (units: cm).{tri(a,"b = ?",c)}', s: ['b² = c² − a²', 'b² = {c*c} − {a*a} = {b*b}', 'b = {rt(2,b*b)} = {b}'], a: '{b} cm'
    },
    {
      t: 'py', lv: 2, v: { a: 'R(3,12)', b: 'R(3,12)', c2: 'a*a+b*b' }, ok: '!Number.isInteger(Math.sqrt(c2))',
      q: 'A right triangle has legs {a} cm and {b} cm. Find the hypotenuse to one decimal place.', s: ['c² = {a}² + {b}² = {c2}', 'c = {rt(2,c2)} ≈ {Math.sqrt(c2).toFixed(1)}'], a: '≈ {Math.sqrt(c2).toFixed(1)} cm'
    },
    {
      t: 'py', lv: 3, v: { c: 'R(5,9)', a: 'R(1,3)', h2: 'c*c-a*a' },
      q: 'A {c} m ladder leans on a wall with its foot {a} m from the wall. How high does it reach? (nearest tenth)', s: ['The ladder is the hypotenuse: h² = {c}² − {a}² = {h2}', 'h = {rt(2,h2)} ≈ {Math.sqrt(h2).toFixed(1)}'], a: '≈ {Math.sqrt(h2).toFixed(1)} m'
    },
    {
      t: 'py', lv: 3, v: { k: 'R(1,3)', good: 'R(0,1)', tr: 'P(TRIP).map(v=>v*k)', a: 'tr[0]', b: 'tr[1]', c: 'tr[2]+(good?0:R(1,2))' },
      q: 'Is a triangle with sides {a}, {b} and {c} a right triangle?', s: ['The longest side would be the hypotenuse: check a² + b² = c²', '{a*a} + {b*b} = {a*a+b*b} and {c}² = {c*c}'], a: '{a*a+b*b==c*c?"Yes":"No"}'
    },
    /* ---- 3D objects ---- */
    {
      t: 'sv', mx: 1, v: { s: 'P([["cube",6,12,8],["rectangular prism",6,12,8],["triangular prism",5,9,6],["square pyramid",5,8,5]])', i: 'R(1,3)', w: '["","faces","edges","vertices"][i]' },
      q: 'How many {w} does a {s[0]} have? (A net folds up into this solid.)', s: ['Picture or sketch the {s[0]} and count the {w}'], a: '{s[i]}'
    },
    {
      t: 'sv', v: { l: 'R(3,12)', w: 'R(2,9)', h: 'R(2,10)' },
      q: 'Find the volume of a rectangular prism {l} cm × {w} cm × {h} cm.', s: ['V = l × w × h', 'V = {l} × {w} × {h} = {l*w*h}'], a: '{l*w*h} cm³'
    },
    {
      t: 'sv', lv: 2, v: { l: 'R(3,12)', w: 'R(2,9)', h: 'R(2,10)' },
      q: 'Find the surface area of a rectangular prism {l} cm × {w} cm × {h} cm.', s: ['Three pairs of faces: {l}×{w}, {l}×{h}, {w}×{h}', 'Areas: {l*w}, {l*h}, {w*h}', 'SA = 2({l*w} + {l*h} + {w*h}) = {2*(l*w+l*h+w*h)}'], a: '{2*(l*w+l*h+w*h)} cm²'
    },
    {
      t: 'sv', lv: 2, v: { r: 'R(2,8)', h: 'R(3,12)', V: '3.14*r*r*h' },
      q: 'Find the volume of a cylinder with radius {r} cm and height {h} cm. Use π ≈ 3.14 and round to 1 decimal.', s: ['V = π r² h', 'V = 3.14 × {pw(r,2)} × {h} = 3.14 × {r*r} × {h}', 'V ≈ {V.toFixed(1)}'], a: '≈ {V.toFixed(1)} cm³'
    },
    {
      t: 'sv', lv: 3, v: { r: 'R(2,8)', h: 'R(3,12)', sa: '2*3.14*r*r+2*3.14*r*h' },
      q: 'Find the surface area of a cylinder with radius {r} cm and height {h} cm. Use π ≈ 3.14, round to 1 decimal.',
      s: ['Net: two circles + one rectangle (its length is the circumference)', 'SA = 2πr² + 2πrh', '= 2(3.14)({r*r}) + 2(3.14)({r})({h}) ≈ {(2*3.14*r*r).toFixed(1)} + {(2*3.14*r*h).toFixed(1)}'], a: '≈ {sa.toFixed(1)} cm²'
    },
    {
      t: 'sv', lv: 3, v: { b: '2*R(2,6)', ht: 'R(3,9)', L: 'R(4,12)', ba: 'b*ht/2' },
      q: 'A triangular prism has a triangular base with base {b} cm and height {ht} cm, and the prism is {L} cm long. Find its volume.', s: ['Base area = ½ × {b} × {ht} = {ba}', 'V = base area × length = {ba} × {L} = {ba*L}'], a: '{ba*L} cm³'
    },
    /* ---- probability ---- */
    {
      t: 'pb', v: { r: 'R(2,8)', b: 'R(2,8)', g: 'R(1,6)', t: 'r+b+g', c: 'P([["red",r],["blue",b],["green",g]])' },
      q: 'A bag has {r} red, {b} blue and {g} green marbles. One is drawn at random. What is P({c[0]})?', s: ['Total marbles = {t}', 'P = favourable ÷ total = {fr(c[1],t)}', 'Simplify: {fm(c[1],t)}'], a: '{fm(c[1],t)}'
    },
    {
      t: 'pb', v: { e: 'P(DIE)' },
      q: 'A fair six-sided die is rolled. What is the probability of rolling {e.t}?', s: ['Favourable outcomes: {e.f.join(", ")} ({e.f.length})', 'P = {fr(e.f.length,6)} = {fm(e.f.length,6)}'], a: '{fm(e.f.length,6)}'
    },
    {
      t: 'pb', lv: 2, v: { e: 'P(DIE)', c: 'P(["heads","tails"])' },
      q: 'A fair coin is flipped and a fair die is rolled. What is P({c} and {e.t})?', s: ['The events are independent: P(A and B) = P(A) × P(B)', 'P({c}) = {fr(1,2)} and P({e.t}) = {fm(e.f.length,6)}', '{fr(1,2)} × {fm(e.f.length,6)} = {fm(e.f.length,12)}'], a: '{fm(e.f.length,12)}'
    },
    {
      t: 'pb', lv: 2, v: { p: 'R(3,17)*5/100' },
      q: 'The probability that it rains tomorrow is {p} ({N(p*100)}%). What is the probability that it does NOT rain?', s: ['P(not A) = 1 − P(A)', '1 − {p} = {N(1-p)}'], a: '{N(1-p)} ({N((1-p)*100)}%)'
    },
    {
      t: 'pb', lv: 3, v: { r: 'R(2,6)', b: 'R(2,6)', t: 'r+b' },
      q: 'A bag has {r} red and {b} blue marbles. A marble is drawn, replaced, and another is drawn. What is P(red then blue)?', s: ['With replacement the draws are independent', 'P(red) = {fr(r,t)}, P(blue) = {fr(b,t)}', '{fr(r,t)} × {fr(b,t)} = {fm(r*b,t*t)}'], a: '{fm(r*b,t*t)}'
    },
    /* ---- central tendency ---- */
    { t: 'st', r: 'statsQ()' },
    {
      t: 'st', lv: 2, v: { n: 'R(4,6)', m: 'R(60,90)', kl: 'until(()=>{const k=Array.from({length:n-1},()=>R(m-15,m+15));return [k,m*n-sum(k)]},x=>x[1]>=0&&x[1]<=100)', k: 'kl[0]', l: 'kl[1]' },
      q: 'Sam’s scores on {n-1} tests are {k}. What score does Sam need on test {n} to have a mean of {m}?', s: ['Total needed: {m} × {n} = {m*n}', 'Total so far: {sum(k)}', 'Needed: {m*n} − {sum(k)} = {l}'], a: '{l}'
    }
  ]
});
