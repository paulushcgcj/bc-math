/* ==========================================================================
   DATA FILE – BC Mathematics 7.  Same engine and item format as
   curriculum-grade8.js (see its header for the field reference); loaded next to
   it so both grades can share one sheet.  Topic labels are our own short
   paraphrases — no verbatim provincial standard text is shipped (licensing).

   Grade-7 scope notes (from the B.C. curriculum, restated in our own words):
   facts to 100; integer ops (incl. negative results, brackets, no exponents);
   decimal ops with brackets; fraction↔decimal↔ratio↔percent relationships;
   discrete linear relations (integral coords, 4 quadrants); two-step equations
   with whole-number parts; circles (C = πd, A = πr²); volume of prisms and
   cylinders; Cartesian plotting; combinations of transformations; circle
   graphs; hands-on chance experiments pairing two independent events; financial
   percentages (discount, tax, tip, CAD).

   Conventions mirrored from G8: answers exact by construction; fractions via
   fr()/fm() (reduced); π ≈ 3.14 numeric where G8's cylinder items set the
   precedent, stated inside the question; money as ${N(...)} or usd(cents);
   every family reachable at d ≥ 2 carries at least 3 worked steps.

   Helpers defined here: D1 (one-decimal display, typographic minus), NE (paren
   the negatives for display), M (two-decimal money), C3 / A3 (numeric-π strings),
   and lookup tables CT (circle vocabulary), BMS (fraction benchmarks), DCTS
   (terminating/repeating decimals), SUM2 (dice-sum pairs), CGD / CGD2 / CGS
   (circle-graph data).
   ========================================================================== */
(window.CURRICULUMS = window.CURRICULUMS || []).push({
  grade: 7,
  code: 'G7',
  band: 'K9',
  title: 'BC Grade 7 Math',
  helpers: {
    D1: (x) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1),
    NE: (x) => (x < 0 ? `(−${-x})` : String(x)),
    M: (v) => '$' + Number(v).toFixed(2),
    C3: (d) => (3.14 * d).toFixed(1),
    A3: (r) => (3.14 * r * r).toFixed(1),
    CT: [
      ['the distance all the way around the circle', 'circumference'],
      ['the distance from the centre to any point on the circle', 'radius'],
      ['the distance straight across the circle through the centre', 'diameter'],
      ['the point that is the same distance from every point on the circle', 'centre'],
      ['a segment joining two points on the circle', 'chord']
    ],
    BMS: [
      [2, 3, '0.67', '½'], [5, 8, '0.625', '½'], [1, 6, '0.17', '0'], [9, 10, '0.9', '1'],
      [7, 9, '0.78', '1'], [3, 8, '0.375', '½'], [1, 5, '0.2', '0'], [11, 12, '0.92', '1']
    ],
    DCTS: [
      [3, 4, '0.75', 1], [1, 5, '0.2', 1], [7, 8, '0.875', 1], [1, 3, '0.333…', 0],
      [5, 6, '0.8333…', 0], [7, 9, '0.777…', 0], [5, 12, '0.4166…', 0], [3, 14, '0.2142857…', 0]
    ],
    SUM2: [
      [4, 3, '(1,3), (2,2), (3,1)'], [5, 4, '(1,4), (2,3), (3,2), (4,1)'],
      [6, 5, '(1,5), (2,4), (3,3), (4,2), (5,1)'], [7, 6, '(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)'],
      [8, 5, '(2,6), (3,5), (4,4), (5,3), (6,2)'], [9, 4, '(3,6), (4,5), (5,4), (6,3)'],
      [10, 3, '(4,6), (5,5), (6,4)']
    ],
    CGD: [
      [['Soccer', 'Hockey', 'Other'], [40, 35, 25]],
      [['Reading', 'Sports', 'Music'], [45, 30, 25]],
      [['Bus', 'Walk', 'Bike'], [55, 25, 20]],
      [['Comics', 'Novels', 'Neither'], [60, 25, 15]]
    ],
    CGD2: [
      [30, [72, 108, 144]], [40, [72, 108, 180]], [50, [72, 144, 216]]
    ],
    CGS: ['Homework', 'Video games', 'TV', 'Board games', 'Reading', 'Music']
  },
  topics: [
    { id: 'facts', n: 'Multiply & divide facts, extending past 100', code: 'LS-G7-CF-01', strand: 'Computational fluency', standards: [58545] },
    { id: 'inte', n: 'Integer operations & BEDMAS', code: 'LS-G7-CF-02', strand: 'Computational fluency', standards: [58546] },
    { id: 'dec', n: 'Decimal operations, brackets', code: 'LS-G7-CF-03', strand: 'Computational fluency', standards: [58547] },
    { id: 'rel', n: 'Fractions, decimals & percents link', code: 'LS-G7-NU-01', strand: 'Number', standards: [58548] },
    { id: 'lin', n: 'Linear patterns: rules, tables, graphs', code: 'LS-G7-PA-01', strand: 'Patterning', standards: [58549] },
    { id: 'eq', n: 'Two-step equations', code: 'LS-G7-CF-04', strand: 'Computational fluency', standards: [58550] },
    { id: 'circ', n: 'Circle parts, circumference & area', code: 'LS-G7-GM-01', strand: 'Geometry and measurement', standards: [58551] },
    { id: 'vol', n: 'Volume: prisms & cylinders', code: 'LS-G7-GM-02', strand: 'Geometry and measurement', standards: [58552] },
    { id: 'cart', n: 'Plotting points, four quadrants', code: 'LS-G7-GM-03', strand: 'Geometry and measurement', standards: [58553] },
    { id: 'transf', n: 'Slide, turn & flip on the grid', code: 'LS-G7-GM-04', strand: 'Geometry and measurement', standards: [58554] },
    { id: 'cg', n: 'Circle-graph pie charts', code: 'LS-G7-GM-05', strand: 'Geometry and measurement', standards: [58555] },
    { id: 'prob', n: 'Chance experiments, two events', code: 'LS-G7-DP-01', strand: 'Data and probability', standards: [58556] },
    { id: 'fin', n: 'Money percentages: sales & tips', code: 'LS-G7-DP-02', strand: 'Data and probability', standards: [58557] }
  ],
  items: [
    /* ---- facts to 100 (LS-G7-CF-01) ---- */
    {
      t: 'facts', mx: 1, v: { a: 'R(3,9)', b: 'R(3,9)' },
      q: 'Evaluate: {a} × {b}', s: ['{a} groups of {b}', 'Count up by {b}s: {a} × {b} = {a*b}'], a: '{a*b}'
    },
    {
      t: 'facts', mx: 1, v: { a: 'R(3,9)', b: 'R(3,9)' },
      q: 'Evaluate: {a*b} ÷ {b}', s: ['Think of the related multiplication: {b} × ? = {a*b}', '{b} × {a} = {a*b}'], a: '{a}'
    },
    {
      t: 'facts', lv: 2, v: { a: 'R(4,9)', b: 'R(6,12)', p: 'a*b' },
      q: 'You know that {a} × {b} = {p}. Use it to find {p} ÷ {b} and {p} ÷ {a}.',
      s: ['The numbers {a}, {b} and {p} form a fact family', 'Division undoes multiplication', '{p} ÷ {b} = {a} and {p} ÷ {a} = {b}'],
      a: '{a} and {b}'
    },
    {
      t: 'facts', lv: 2, v: { n: 'R(12,48)', h: 'n*5' },
      q: 'Use a mental strategy (multiply by 10, then divide by 2) to find {n} × 5.',
      s: ['{n} × 10 = {n*10}', '{n*10} ÷ 2 = {h}', 'So {n} × 5 = {h}'], a: '{h}'
    },
    {
      t: 'facts', lv: 2, v: { n: 'R(4,24)', p: 'n*25' },
      q: 'Use a mental strategy (multiply by 100, then divide by 4) to find {n} × 25.',
      s: ['{n} × 100 = {n*100}', '{n*100} ÷ 4 = {p}', 'So {n} × 25 = {p}'], a: '{p}'
    },
    {
      t: 'facts', lv: 3, v: { t: 'R(2,7)', u: 'R(1,9)', m: 'R(3,9)', c: 't*10+u', p: 'm*c' },
      q: 'Break apart to multiply: {m} × {c}',
      s: ['{c} = {t*10} + {u}', '{m} × {t*10} = {m*t*10}', '{m} × {u} = {m*u}', 'Add the parts: {m*t*10} + {m*u} = {p}'],
      a: '{p}'
    },
    {
      t: 'facts', lv: 3, v: { a: 'R(3,9)', b: 'R(2,9)', c: 'R(2,4)' },
      q: 'Given that {a} × {b} = {a*b}, find {a*c} × {b}.',
      s: ['{a*c} = {a} × {c}, so {a*c} × {b} = {a} × {c} × {b}', 'Reorder (commutative), then regroup (associative): ({a} × {b}) × {c}', '= {a*b} × {c} = {a*b*c}'],
      a: '{a*b*c}'
    },
    /* ---- integers (LS-G7-CF-02) ---- */
    {
      t: 'inte', mx: 1, v: { a: 'R(2,9)', b: 'R(-9,-2)' },
      q: 'Evaluate: {a} + {NE(b)}',
      s: ['Adding {NE(b)} means moving {Math.abs(b)} units to the left on a number line', '{a} − {Math.abs(b)} = {sg(a+b)}'],
      a: '{sg(a+b)}'
    },
    {
      t: 'inte', mx: 1, v: { a: 'R(1,9)', b: 'R(a+2,12)' },
      q: 'Evaluate: {a} − {b}',
      s: ['{b} is larger than {a}, so the difference is negative', 'Count back from {a} to 0, then on to −{b-a}', '{a} − {b} = {sg(a-b)}'],
      a: '{sg(a-b)}'
    },
    {
      t: 'inte', lv: 2, v: { a: 'R(3,12)', b: 'R(2,9)', m: 'P([1,-1])', x: 'm*a', p: 'x*b' },
      q: 'Evaluate: {NE(x)} × {b}',
      s: ['{m<0?"One factor is negative, so the product is negative.":"Both factors are positive, so the product is positive."}', 'Multiply the sizes: {a} × {b} = {a*b}', 'Attach the sign: {NE(x)} × {b} = {sg(p)}'],
      a: '{sg(p)}'
    },
    {
      t: 'inte', lv: 2, v: { a: 'R(2,9)', b: 'R(2,9)', p: 'a*b' },
      q: 'Evaluate: {NE(sg(-p))} ÷ {NE(sg(-a))}',
      s: ['A negative divided by a negative gives a positive', 'Divide the sizes: {p} ÷ {a} = {b}', 'Check by multiplying: {NE(sg(-a))} × {b} = {NE(sg(-p))}'],
      a: '{b}'
    },
    {
      t: 'inte', lv: 2, v: { a: 'R(2,9)', b: 'R(-9,-1)' },
      q: 'What is the distance between {a} and {sg(b)} on a number line?',
      s: ['The larger value is {a}; the smaller is {sg(b)}', 'Distance = larger − smaller', '{a} − ({sg(b)}) = {a-b}'],
      a: '{a-b}'
    },
    {
      t: 'inte', lv: 3, v: { a: 'R(2,7)', b: 'R(2,9)', c: 'R(2,9)' },
      q: 'Evaluate: {a} × {NE(-b)} + {a} × {c}',
      s: ['BEDMAS: do both products before adding', 'First product: {a} × (−{b}) = {sg(-a*b)}', 'Second product: {a} × {c} = {a*c}', 'Add: {sg(-a*b)} + {a*c} = {sg(a*(c-b))}'],
      a: '{sg(a*(c-b))}'
    },
    {
      t: 'inte', lv: 3, v: { k: 'R(2,5)', a: 'R(2,9)', m: 'P([1,-1])' },
      q: 'Evaluate: {NE(m*k)} × ({sg(-a)}) + {2*k*a}',
      s: ['Multiply first: {NE(m*k)} × ({sg(-a)}) = {sg(-m*k*a)}', 'The other term is {2*k*a}', 'Add: {sg(-m*k*a)} + {2*k*a} = {sg((2-m)*k*a)}'],
      a: '{sg((2-m)*k*a)}'
    },
    /* ---- decimals (LS-G7-CF-03) ---- */
    {
      t: 'dec', mx: 1, v: { a: 'R(12,89)', b: 'R(11,99)' },
      q: 'Evaluate: {D1(a/10)} + {D1(b/10)}',
      s: ['Line up the decimal points', '{a} tenths + {b} tenths = {a+b} tenths'], a: '{D1((a+b)/10)}'
    },
    {
      t: 'dec', mx: 1, v: { a: 'R(35,99)', b: 'R(11,34)' },
      q: 'Evaluate: {D1(a/10)} − {D1(b/10)}',
      s: ['Line up the decimal points', '{a} tenths − {b} tenths = {a-b} tenths'], a: '{D1((a-b)/10)}'
    },
    {
      t: 'dec', lv: 2, v: { a: 'R(12,49)', b: 'R(2,9)' },
      q: 'Evaluate: {D1(a/10)} × {b}',
      s: ['Ignore the decimal point for a moment: {a} × {b} = {a*b}', '{D1(a/10)} has one decimal place, so the product gets one decimal place', '{a*b} tenths = {D1(a*b/10)}'],
      a: '{D1(a*b/10)}'
    },
    {
      t: 'dec', lv: 2, v: { b: 'R(2,9)', c: 'R(3,25)', x: 'b*c' },
      q: 'Evaluate: {D1(x/10)} ÷ {b}',
      s: ['Rewrite as tenths: {D1(x/10)} is {x} tenths', 'The related fact is {b} × {c} = {x}', 'So the quotient is {c} tenths = {D1(c/10)}'],
      a: '{D1(c/10)}'
    },
    {
      t: 'dec', lv: 2, v: { a: 'R(11,49)', b: 'R(11,49)', k: 'R(2,5)' },
      q: 'Evaluate: {k} × ({D1(a/10)} + {D1(b/10)})',
      s: ['Brackets first: {D1(a/10)} + {D1(b/10)} = {D1((a+b)/10)}', '{k} groups of {D1((a+b)/10)}', 'Then multiply: {k} × {D1((a+b)/10)} = {D1(k*(a+b)/10)}'],
      a: '{D1(k*(a+b)/10)}'
    },
    {
      t: 'dec', lv: 3, v: { a: 'R(11,49)', b: 'R(11,49)', c: 'R(2,6)' },
      q: 'Evaluate: ({D1(a/10)} + {D1(b/10)}) × {c} − {D1((a+b)/10)}',
      s: ['Brackets: {D1(a/10)} + {D1(b/10)} = {D1((a+b)/10)}', 'Multiply: {D1((a+b)/10)} × {c} = {D1((a+b)*c/10)}', 'Subtract: {D1((a+b)*c/10)} − {D1((a+b)/10)} = {D1((a+b)*(c-1)/10)}'],
      a: '{D1((a+b)*(c-1)/10)}'
    },
    {
      t: 'dec', lv: 3, v: { p: 'R(300,750)', n: 'R(1,3)', c: 'R(100,250)' }, ok: 'p+n*c<1000',
      q: 'A notebook costs {usd(p)} and each pen costs {usd(c)}. You buy one notebook and {n} pen{n>1?"s":""}, paying with a $10.00 bill. How much change do you get?',
      s: ['Pens: {n} × {usd(c)} = {usd(n*c)}', 'Total: {usd(p)} + {usd(n*c)} = {usd(p+n*c)}', 'Change: $10.00 − {usd(p+n*c)} = {usd(1000-(p+n*c))}'],
      a: '{usd(1000-(p+n*c))}'
    },
    /* ---- fraction / decimal / percent relationships (LS-G7-NU-01) ---- */
    {
      t: 'rel', mx: 1, v: { n: 'R(1,9)', d: 'P([10,100])' },
      q: 'Write as a decimal: {fr(n,d)}',
      s: ['The fraction bar means divide: {n} ÷ {d}', '{n} ÷ {d} = {N(n/d)}'], a: '{N(n/d)}'
    },
    {
      t: 'rel', mx: 1, v: { d: 'R(1,9)' },
      q: 'Write as a percent: {N(d/10)}',
      s: ['Multiply by 100 (move the decimal point two places right)', '{N(d/10)} × 100 = {d*10}'], a: '{d*10}%'
    },
    {
      t: 'rel', lv: 2, v: { d: 'P([2,4,5,10,20,25,50])', n: 'R(1,d-1)', k: '100/d', p: 'n*k' },
      q: 'Write as a percent: {fr(n,d)}',
      s: ['Multiply the top and bottom by {k} to reach a denominator of 100', '{fr(n,d)} = {fr(n*k,100)}', 'Parts out of 100 are percents: {p}%'],
      a: '{p}%'
    },
    {
      t: 'rel', lv: 2, v: { e: 'P(DCTS)', n: 'e[0]', d: 'e[1]', dec: 'e[2]', term: 'e[3]', g: 'gcd(n,d)' },
      q: 'Convert {fr(n,d)} to a decimal. Does the decimal terminate or repeat?',
      s: ['{n} ÷ {d} = {dec}', 'Reduced, the fraction is {fr(n/g,d/g)}, with bottom number {d/g}', '{term?"The bottom has only factors 2 and 5, so the division stops.":"The bottom has a prime factor other than 2 or 5, so the division never stops."}', '{term?"The decimal terminates.":"A block of digits repeats forever, so the decimal repeats."}'],
      a: '{dec} — {term?"terminating":"repeating"}'
    },
    {
      t: 'rel', lv: 2, v: { a: 'R(11,89)', b: 'R(11,89)', c: 'R(11,89)', s3: '[a,b,c].sort((x,y)=>x-y)' }, ok: 'a!=b&&b!=c&&a!=c',
      q: 'Order these from least to greatest: {D1(a/10)}, {D1(b/10)}, {D1(c/10)}.',
      s: ['Compare the whole-number part first, then the tenths digit', 'Smallest: {D1(s3[0]/10)}', 'Then {D1(s3[1]/10)}, then largest: {D1(s3[2]/10)}'],
      a: '{D1(s3[0]/10)}, {D1(s3[1]/10)}, {D1(s3[2]/10)}'
    },
    {
      t: 'rel', lv: 2, v: { e: 'P(BMS)', n: 'e[0]', d: 'e[1]', dv: 'e[2]', b: 'e[3]' },
      q: 'Which benchmark (0, ½ or 1) is {fr(n,d)} closest to?',
      s: ['Convert: {fr(n,d)} ≈ {dv}', 'Compare {dv} with 0, with 0.5 and with 1', 'The nearest benchmark is {b}'],
      a: '{b}'
    },
    {
      t: 'rel', lv: 3, v: { a: 'R(1,9)', b: 'R(1,9)', t: 'a+b', p: '100*a/t' }, ok: 'Number.isInteger(p)',
      q: 'A juice punch is mixed with {a} part{a>1?"s":""} of syrup to {b} part{b>1?"s":""} of water. What percent of the punch is syrup?',
      s: ['Total parts: {a} + {b} = {t}', 'Fraction that is syrup: {fr(a,t)}', 'Convert to a percent: {fr(a,t)} = {p}%'],
      a: '{p}%'
    },
    {
      t: 'rel', lv: 3, v: { p: 'P([15,35,40,65,85])', n: '20*R(2,9)' },
      q: 'A hiking trail is {n} km long and {p}% complete. How many kilometres have been hiked?',
      s: ['Convert the percent to a decimal: {p} ÷ 100 = {N(p/100)}', 'Multiply by the trail length: {N(p/100)} × {n}', '= {N(p*n/100)} km hiked'],
      a: '{N(p*n/100)} km'
    },
    /* ---- discrete linear relations (LS-G7-PA-01) ---- */
    {
      t: 'lin', mx: 1, v: { m: 'R(2,6)', b: 'R(1,9)', n: 'R(1,10)' },
      q: 'A pattern has the rule y = {m}n + {b}. Find y when n = {n}.',
      s: ['Substitute n = {n}: {m} × {n} + {b}', '{m*n} + {b} = {m*n+b}'], a: '{m*n+b}'
    },
    {
      t: 'lin', mx: 1, v: { m: 'R(2,5)', b: 'R(1,9)' },
      q: 'Complete the table for y = {m}x + {b}.{tbl([1,2,3,4],[m+b,2*m+b,3*m+b,"?"])}',
      s: ['The rule says: multiply x by {m}, then add {b}', 'x = 4: {m} × 4 + {b} = {4*m+b}'], a: '{4*m+b}'
    },
    {
      t: 'lin', lv: 2, v: { m: 'R(2,6)', b: 'R(1,9)', xs: '[1,2,3,4,5]', h: '[R(0,1),R(3,4)]', ys: 'xs.map(x=>m*x+b)' },
      q: 'Complete the table for the rule y = {m}x + {b}.{tbl(xs,ys.map((y,i)=>h.includes(i)?"?":y))}',
      s: ['x = {xs[h[0]]}: {m} × {xs[h[0]]} + {b} = {ys[h[0]]}', 'x = {xs[h[1]]}: {m} × {xs[h[1]]} + {b} = {ys[h[1]]}', 'The two missing cells are {ys[h[0]]} and {ys[h[1]]}'],
      a: '{h.map(i=>"y = "+ys[i]+" when x = "+xs[i]).join("; ")}'
    },
    {
      t: 'lin', lv: 2, v: { m: 'R(2,7)', b: 'R(2,9)', xs: '[1,2,3,4]', ys: 'xs.map(x=>m*x+b)' },
      q: 'What rule makes this table?{tbl(xs,ys)}',
      s: ['y rises by {m} for each step of x, so the rate is {m}', 'At x = 1, y = {m+b}; undo one step: {m+b} − {m} = {b}', 'The rule is y = {m}x + {b}'],
      a: 'y = {m}x + {b}'
    },
    {
      t: 'lin', lv: 2, v: { m: 'R(2,5)', b: 'R(1,9)', x: 'R(1,10)', t: 'R(0,1)', off: 't?0:R(1,3)*P([1,-1])', y: 'm*x+b+off' },
      q: 'Does the point ({x}, {y}) lie on {eq(m,b)}?',
      s: ['Substitute x = {x} into {eq(m,b)}', '{m} × {x} + {b} = {m*x+b}', 'The point’s y-value is {y} — {y==m*x+b?"the same, so it fits.":"different by "+Math.abs(y-(m*x+b))+", so it does not fit."}'],
      a: '{y==m*x+b?"Yes":"No"}'
    },
    {
      t: 'lin', lv: 3, marks: 3, v: { m: 'R(2,6)', b: 'R(10,50)', g: 'R(3,9)' },
      q: 'A phone plan charges ${b.toFixed(2)} each month plus ${m.toFixed(2)} per gigabyte of data. (a) Write an expression for the cost of g gigabytes. (b) What is the cost for {g} GB?',
      s: ['(a) monthly fee plus {m} per GB: {m}g + {b}', '(b) substitute g = {g}: {m} × {g} + {b}', 'Total: ${(m*g+b).toFixed(2)}'],
      a: '(a) {m}g + {b}   (b) ${m*g+b}'
    },
    {
      t: 'lin', lv: 3, v: { m: 'R(3,8)', b: 'R(1,9)', n: 'R(6,15)' },
      q: 'A pattern follows y = {m}n + {b}. Which value of n gives y = {m*n+b}?',
      s: ['Set up the equation: {m}n + {b} = {m*n+b}', 'Subtract {b}: {m}n = {m*n}', 'Divide by {m}: n = {n}'],
      a: 'n = {n}'
    },
    /* ---- two-step equations (LS-G7-CF-04) ---- */
    {
      t: 'eq', mx: 1, v: { x: 'R(2,20)', a: 'R(2,15)' },
      q: 'Solve: x + {a} = {x+a}', s: ['Subtract {a} from both sides', '{x+a} − {a} = {x}'], a: 'x = {x}'
    },
    {
      t: 'eq', mx: 1, v: { a: 'R(2,9)', x: 'R(2,12)' },
      q: 'Solve: {a}x = {a*x}', s: ['Divide both sides by {a}', '{a*x} ÷ {a} = {x}'], a: 'x = {x}'
    },
    {
      t: 'eq', lv: 2, v: { a: 'R(2,9)', x: 'R(2,12)', b: 'R(1,15)' },
      q: 'Solve: {a}x + {b} = {a*x+b}',
      s: ['Undo the addition first: subtract {b} from both sides', '{a}x = {a*x+b} − {b} = {a*x}', 'Divide both sides by {a}: x = {a*x} ÷ {a}'],
      a: 'x = {x}'
    },
    {
      t: 'eq', lv: 2, v: { a: 'R(2,9)', x: 'R(3,12)', b: 'R(1,15)' },
      q: 'Solve: {a}x − {b} = {a*x-b}',
      s: ['Undo the subtraction: add {b} to both sides', '{a}x = {a*x-b} + {b} = {a*x}', 'Divide both sides by {a}: x = {a*x} ÷ {a}'],
      a: 'x = {x}'
    },
    {
      t: 'eq', lv: 2, v: { a: 'R(2,6)', b: 'R(1,9)', x: 'R(1,12)' },
      q: 'Solve: {b} + {a}x = {b+a*x}',
      s: ['Subtract {b} from both sides: {a}x = {a*x}', 'Divide by {a}: x = {a*x} ÷ {a}', 'So x = {x}'],
      a: 'x = {x}'
    },
    {
      t: 'eq', lv: 2, v: { a: 'R(2,9)', x: 'R(1,12)', b: 'R(1,9)' },
      q: 'Solve: {a}(x + {b}) = {a*(x+b)}',
      s: ['Divide both sides by {a}: x + {b} = {a*(x+b)} ÷ {a} = {x+b}', 'Subtract {b}: x = {x+b} − {b}', 'So x = {x}'],
      a: 'x = {x}'
    },
    {
      t: 'eq', lv: 2, v: { a: 'R(2,6)', x: 'R(2,10)', b: 'R(1,12)', t: 'R(0,1)', xp: 't?x:x+R(1,3)', c: 'a*x+b' },
      q: 'Is x = {xp} the solution of {a}x + {b} = {c}?',
      s: ['Substitute x = {xp} into the left side', '{a} × {xp} + {b} = {a*xp+b}', 'Compare with the right side, {c}: {a*xp+b==c?"they are equal — checked.":"they differ — not the solution."}'],
      a: '{a*xp+b==c?"Yes":"No"}'
    },
    {
      t: 'eq', lv: 3, v: { a: 'R(2,6)', b: 'R(1,9)', k: 'R(1,9)' },
      q: 'Solve: x ÷ {a} + {b} = {k+b}',
      s: ['Subtract {b} from both sides: x ÷ {a} = {k}', 'Multiply both sides by {a}: x = {k} × {a}', 'So x = {a*k}'],
      a: 'x = {a*k}'
    },
    {
      t: 'eq', lv: 3, v: { a: 'R(2,7)', x: 'R(2,9)', b: 'R(1,12)', m: 'P(["plus","minus"])' }, ok: 'm=="plus"||a*x-b>0',
      q: '{a} times a number, {m} {b}, equals {m=="plus"?a*x+b:a*x-b}. What is the number?',
      s: ['Translate to symbols: {a}x {m=="plus"?"+":"−"} {b} = {m=="plus"?a*x+b:a*x-b}', '{m=="plus"?"Subtract "+b:"Add "+b} from both sides: {a}x = {a*x}', 'Divide by {a}: x = {x}'],
      a: 'x = {x}'
    },
    /* ---- circles (LS-G7-GM-01) ---- */
    {
      t: 'circ', mx: 1, v: { e: 'P(CT)' },
      q: 'What is {e[0]}?', s: ['Sketch a circle and mark the part being described', 'Match the description to the circle vocabulary'], a: '{e[1]}'
    },
    {
      t: 'circ', mx: 1, v: { r: 'R(2,15)', m: 'P([0,1])' },
      q: 'A circle has {m==0?"a radius of "+r+" cm":"a diameter of "+2*r+" cm"}. Find {m==0?"the diameter":"the radius"}.',
      s: ['The diameter is always twice the radius', '{m==0?r+" × 2 = "+2*r+" cm":2*r+" ÷ 2 = "+r+" cm"}'],
      a: '{m==0?2*r+" cm":r+" cm"}'
    },
    {
      t: 'circ', lv: 2, v: { d: 'R(2,20)' },
      q: 'Find the circumference of a circle with diameter {d} cm. Use π ≈ 3.14 and round to 1 decimal.',
      s: ['C = π × d', 'C = 3.14 × {d} = {N(3.14*d)}', 'Rounded to one decimal place: {C3(d)}'],
      a: '≈ {C3(d)} cm'
    },
    {
      t: 'circ', lv: 2, v: { r: 'R(2,12)' },
      q: 'Find the circumference of a circle with radius {r} cm. Use π ≈ 3.14 and round to 1 decimal.',
      s: ['Diameter: d = 2 × {r} = {2*r}', 'C = π × d = 3.14 × {2*r} = {N(3.14*2*r)}', 'Rounded to one decimal place: {C3(2*r)}'],
      a: '≈ {C3(2*r)} cm'
    },
    {
      t: 'circ', lv: 2, v: { r: 'P([2,3,4,5,6,8,10])' },
      q: 'Find the area of a circle with radius {r} cm. Use π ≈ 3.14 and round to 1 decimal.',
      s: ['A = π × r × r', 'r × r = {r} × {r} = {r*r}', 'A = 3.14 × {r*r} = {N(3.14*r*r)}', 'Rounded to one decimal place: {A3(r)}'],
      a: '≈ {A3(r)} cm²'
    },
    {
      t: 'circ', lv: 3, v: { r: 'R(2,10)', d: '2*r' },
      q: 'A circular mat has diameter {d} cm. Find its area. Use π ≈ 3.14 and round to 1 decimal.',
      s: ['Radius: {d} ÷ 2 = {r}', 'A = π r² = 3.14 × {r*r} = {N(3.14*r*r)}', 'Rounded to one decimal place: {A3(r)}'],
      a: '≈ {A3(r)} cm²'
    },
    {
      t: 'circ', lv: 3, v: { d: 'R(2,20)' },
      q: 'The circumference of a wheel is {N(3.14*d)} cm. Find its diameter. Use π ≈ 3.14.',
      s: ['C = π × d, so d = C ÷ π', 'd = {N(3.14*d)} ÷ 3.14', 'd = {d}'],
      a: '{d} cm'
    },
    {
      t: 'circ', lv: 3, v: { d: 'R(3,24)' },
      q: 'A circle has diameter {d} cm. Using π ≈ 3.14, what is the value of C ÷ d?',
      s: ['Circumference: C = 3.14 × {d} = {N(3.14*d)}', 'Divide by the diameter: {N(3.14*d)} ÷ {d}', 'The answer is 3.14 — the ratio C : d is the same for every circle'],
      a: '3.14 (the ratio C : d is always π)'
    },
    /* ---- volume (LS-G7-GM-02) ---- */
    {
      t: 'vol', mx: 1, v: { l: 'R(2,9)', w: 'R(2,9)', h: 'R(2,9)' },
      q: 'Find the volume of a rectangular prism {l} cm × {w} cm × {h} cm.',
      s: ['V = l × w × h', 'V = {l} × {w} × {h} = {l*w*h}'], a: '{l*w*h} cm³'
    },
    {
      t: 'vol', mx: 1, v: { l: 'R(2,5)', w: 'R(2,5)', h: 'R(2,4)' },
      q: 'How many 1 cm³ cubes exactly fill a prism {l} cm × {w} cm × {h} cm?',
      s: ['One layer holds {l} × {w} = {l*w} cubes', 'There are {h} layers', '{l*w} × {h} = {l*w*h} cubes'],
      a: '{l*w*h} cubes'
    },
    {
      t: 'vol', lv: 2, v: { ba: 'R(4,20)', h: 'R(3,9)' },
      q: 'A prism has base area {ba} cm² and height {h} cm. Find its volume.',
      s: ['V = base area × height', 'V = {ba} × {h}', 'V = {ba*h}'], a: '{ba*h} cm³'
    },
    {
      t: 'vol', lv: 2, v: { r: 'R(2,8)', h: 'R(3,12)' },
      q: 'Find the volume of a cylinder with radius {r} cm and height {h} cm. Use π ≈ 3.14 and round to 1 decimal.',
      s: ['V = π r² h', 'r² = {r} × {r} = {r*r}', 'V = 3.14 × {r*r} × {h} = {N(3.14*r*r*h)}'],
      a: '≈ {(3.14*r*r*h).toFixed(1)} cm³'
    },
    {
      t: 'vol', lv: 2, v: { l: 'R(2,9)', w: 'R(2,9)', h: 'R(2,9)' },
      q: 'A prism has volume {l*w*h} cm³, length {l} cm and width {w} cm. Find its height.',
      s: ['Base area: {l} × {w} = {l*w} cm²', 'Height = V ÷ base area', '{l*w*h} ÷ {l*w} = {h}'],
      a: '{h} cm'
    },
    {
      t: 'vol', lv: 3, v: { r: 'R(2,6)', h: 'R(3,10)' },
      q: 'A cylinder holds {N(3.14*r*r*h)} cm³ of juice. Its radius is {r} cm. Find its height. Use π ≈ 3.14.',
      s: ['Base area = π r² = 3.14 × {r*r} = {N(3.14*r*r)} cm²', 'h = V ÷ base area', '{N(3.14*r*r*h)} ÷ {N(3.14*r*r)} = {h}'],
      a: '{h} cm'
    },
    {
      t: 'vol', lv: 3, v: { l: 'R(4,10)', w: 'R(3,8)', h: 'P([4,6,8,10])' },
      q: 'A tank measures {l} cm × {w} cm × {h} cm. It is filled halfway. How many cm³ of water does it hold?',
      s: ['Full volume: {l} × {w} × {h} = {l*w*h} cm³', 'Half full: {l*w*h} ÷ 2', 'Water: {l*w*h/2} cm³'],
      a: '{l*w*h/2} cm³'
    },
    /* ---- Cartesian coordinates (LS-G7-GM-03) ---- */
    {
      t: 'cart', mx: 1, v: { x: 'R(1,9)*P([1,-1])', y: 'R(1,9)*P([1,-1])' },
      q: 'In which quadrant does the point ({sg(x)}, {sg(y)}) lie?',
      s: ['Quadrant I (+, +), II (−, +), III (−, −), IV (+, −)', 'Here x is {x>0?"positive":"negative"} and y is {y>0?"positive":"negative"}'],
      a: 'Quadrant {x>0&&y>0?"I":x<0&&y>0?"II":x<0?"III":"IV"}'
    },
    {
      t: 'cart', mx: 1, v: { x: 'R(-9,9)', y: 'R(-9,9)' },
      q: 'Consider the ordered pair ({sg(x)}, {sg(y)}). State its x-coordinate and its y-coordinate.',
      s: ['An ordered pair is written (x, y) — horizontal value first', 'The first number is the x-coordinate', 'The second number is the y-coordinate'],
      a: 'x = {sg(x)}, y = {sg(y)}'
    },
    {
      t: 'cart', lv: 2, v: { x: 'R(-9,9)', y: 'R(-9,9)', k: 'P([0,1])' }, ok: 'x!=0&&y!=0',
      q: 'Reflect the point ({sg(x)}, {sg(y)}) in the {k==0?"x-axis":"y-axis"}. Write the coordinates of the image.',
      s: ['{k==0?"Reflecting in the x-axis keeps x and flips the sign of y.":"Reflecting in the y-axis keeps y and flips the sign of x."}', 'New x-coordinate: {k==0?sg(x):sg(-x)}', 'New y-coordinate: {k==0?sg(-y):sg(y)}'],
      a: '({k==0?sg(x):sg(-x)}, {k==0?sg(-y):sg(y)})'
    },
    {
      t: 'cart', lv: 2, v: { a: 'R(-8,8)', b: 'R(-8,8)', c: 'R(-8,8)', m: 'P([0,1])' }, ok: 'a!=b',
      q: 'Find the distance between ({sg(m?a:c)}, {sg(m?c:a)}) and ({sg(m?b:c)}, {sg(m?c:b)}).',
      s: ['The two points share one coordinate, so the segment is straight up-down or left-right', '{m?"Both have y = "+sg(c)+", a horizontal segment.":"Both have x = "+sg(c)+", a vertical segment."}', 'Distance = {Math.max(a,b)} − {Math.min(a,b)} = {Math.abs(a-b)}'],
      a: '{Math.abs(a-b)} units'
    },
    {
      t: 'cart', lv: 2, v: { a: 'R(-6,6)', b: 'R(-6,6)', c: 'R(-6,6)' }, ok: 'a!=b&&b!=c&&a!=c',
      q: 'Three vertices of a rectangle are ({sg(a)}, {sg(b)}), ({sg(a)}, {sg(c)}) and ({sg(b)}, {sg(b)}). Give the fourth vertex.',
      s: ['The first two points share x = {sg(a)}; the first and third share y = {sg(b)}', 'The fourth vertex takes x from the third point: {sg(b)}', 'and y from the second point: {sg(c)}'],
      a: '({sg(b)}, {sg(c)})'
    },
    {
      t: 'cart', lv: 3, v: { x: 'R(-7,7)', y: 'R(-7,7)', dx: 'R(1,5)*P([1,-1])', dy: 'R(1,5)*P([1,-1])' }, ok: 'x+dx>=-9&&x+dx<=9&&y+dy>=-9&&y+dy<=9',
      q: 'A bug crawls from ({sg(x)}, {sg(y)}) {dx>0?"right":"left"} {Math.abs(dx)} units and {dy>0?"up":"down"} {Math.abs(dy)} units. Where does it end up?',
      s: ['New x: {sg(x)} {(dx<0?"−":"+")} {Math.abs(dx)} = {sg(x+dx)}', 'New y: {sg(y)} {(dy<0?"−":"+")} {Math.abs(dy)} = {sg(y+dy)}', 'The end point is ({sg(x+dx)}, {sg(y+dy)})'],
      a: '({sg(x+dx)}, {sg(y+dy)})'
    },
    {
      t: 'cart', lv: 3, v: { x: 'R(1,9)', y: 'R(1,9)', k: 'P([0,1])' },
      q: 'The points ({sg(x)}, {sg(y)}) and ({sg(k?x:-x)}, {sg(k?-y:y)}) are reflections of each other. Which axis is the mirror line?',
      s: ['Compare the two ordered pairs coordinate by coordinate', '{k==0?"The x-values are opposites while y stays the same.":"The y-values are opposites while x stays the same."}', 'That is exactly what a mirror across the {k==0?"y-axis":"x-axis"} does'],
      a: '{k==0?"y-axis":"x-axis"}'
    },
    /* ---- transformations (LS-G7-GM-04) ---- */
    {
      t: 'transf', mx: 1, v: { x: 'R(-5,5)', y: 'R(-5,5)', dx: 'P([1,2,3])*P([1,-1])', dy: 'P([1,2,3])*P([1,-1])' },
      q: 'Translate A({sg(x)}, {sg(y)}) by the rule (x, y) → (x {dx>0?"+":"−"} {Math.abs(dx)}, y {dy>0?"+":"−"} {Math.abs(dy)}). Where is the image A′?',
      s: ['New x: {sg(x)} {(dx<0?"−":"+")} {Math.abs(dx)} = {sg(x+dx)}', 'New y: {sg(y)} {(dy<0?"−":"+")} {Math.abs(dy)} = {sg(y+dy)}'],
      a: '({sg(x+dx)}, {sg(y+dy)})'
    },
    {
      t: 'transf', lv: 2, v: { x: 'R(1,8)*P([1,-1])', y: 'R(1,8)*P([1,-1])', c: 'P([0,1])' },
      q: 'Rotate P({sg(x)}, {sg(y)}) 90° {c==0?"clockwise":"counterclockwise"} about the origin.',
      s: ['{c==0?"A 90° clockwise turn maps (x, y) to (y, −x).":"A 90° counterclockwise turn maps (x, y) to (−y, x)."}', 'Swap the two numbers, then change the sign of one of them', 'The image is ({c==0?sg(y):sg(-y)}, {c==0?sg(-x):sg(x)})'],
      a: '({c==0?sg(y):sg(-y)}, {c==0?sg(-x):sg(x)})'
    },
    {
      t: 'transf', lv: 2, v: { a: 'R(2,7)', b: 'R(2,7)', k: 'P([0,1])', im: 'k==0?"(0, 0), ("+a+", 0) and (0, "+sg(-b)+")":"(0, 0), ("+sg(-a)+", 0) and (0, "+b+")"' },
      q: 'A triangle has vertices (0, 0), ({a}, 0) and (0, {b}). Reflect it in the {k==0?"x-axis":"y-axis"}. Write the vertices of the image.',
      s: ['{k==0?"Reflecting in the x-axis: (x, y) → (x, −y).":"Reflecting in the y-axis: (x, y) → (−x, y)."}', '{k==0?"The vertex (0, "+b+") is off the mirror line, so it moves to (0, "+sg(-b)+").":"The vertex ("+a+", 0) is off the mirror line, so it moves to ("+sg(-a)+", 0)."}', 'Vertices that sit on the mirror line stay fixed'],
      a: '{im}'
    },
    {
      t: 'transf', lv: 2, v: { x: 'R(1,8)', y: 'R(1,8)', k: 'P([0,1])' },
      q: 'P({sg(x)}, {sg(y)}) maps to ({k==0?sg(x):sg(-x)}, {k==0?sg(-y):sg(y)}). Name the single transformation that did this.',
      s: ['Compare the before and after coordinates', '{k==0?"x stays the same; y changed sign.":"y stays the same; x changed sign."}', 'Only one coordinate flipping sign means a flip across the other axis'],
      a: '{k==0?"Reflection in the x-axis":"Reflection in the y-axis"}'
    },
    {
      t: 'transf', lv: 3, v: { x: 'R(-4,4)', y: 'R(-4,4)' },
      q: 'Point P is at ({sg(x)}, {sg(y)}). Move it right 3 units and down 2 units, then reflect the image in the y-axis. Give the final point.',
      s: ['Translate: ({sg(x)}, {sg(y)}) → ({sg(x+3)}, {sg(y-2)})', 'Reflect in the y-axis: (x, y) → (−x, y)', 'Final point: ({sg(-(x+3))}, {sg(y-2)})'],
      a: '({sg(-(x+3))}, {sg(y-2)})'
    },
    {
      t: 'transf', lv: 3, marks: 3, v: { a: 'R(2,6)', b: 'R(2,6)', dx: 'R(1,4)', dy: 'R(1,4)' },
      q: 'Rotate A({a}, {b}) 90° counterclockwise about the origin, then translate the image by (x, y) → (x + {dx}, y + {dy}). Give the final point.',
      s: ['90° counterclockwise: (x, y) → (−y, x), so A → ({sg(-b)}, {a})', 'Add {dx} to the x-coordinate: {sg(-b)} + {dx} = {sg(dx-b)}', 'Add {dy} to the y-coordinate: {a} + {dy} = {a+dy}'],
      a: '({sg(dx-b)}, {sg(a+dy)})'
    },
    /* ---- circle graphs (LS-G7-GM-05) ---- */
    {
      t: 'cg', mx: 1, v: { p: 'P([10,20,25,30,40,45,50,60,75,90])', d: 'p*3.6' },
      q: 'A sector of a circle graph measures {d}°. What percent of the whole circle is it?',
      s: ['The whole circle is 360°, which equals 100%', 'Fraction of the circle: {d} ÷ 360 = {N(d/360)}', 'As a percent: {N(d/360)} × 100 = {p}'],
      a: '{p}%'
    },
    {
      t: 'cg', mx: 1, v: { p: 'P([10,20,25,30,40,45,50,60,75])', d: 'p*3.6' },
      q: 'In a circle graph, what central angle should the sector for {p}% use?',
      s: ['1% of 360° is 3.6°', 'Multiply: {p} × 3.6 = {N(d)}'], a: '{N(d)}°'
    },
    {
      t: 'cg', lv: 2, v: { e: 'P(CGD2)', t: 'e[0]', d: 'P(e[1])' },
      q: 'A circle graph shows the favourite subjects of {t} students. The Science sector measures {d}°. How many students chose Science?',
      s: ['Fraction of the circle: {fr(d,360)}', 'Reduced, that is {fm(d,360)}', '{fm(d,360)} of {t} = {t*d/360}'],
      a: '{t*d/360} students'
    },
    {
      t: 'cg', lv: 2, v: { t: 'P([50,100])', n: 'R(1,t/5-1)*5', deg: 'n*360/t' },
      q: '{n} of {t} students in a class walk to school. In a circle graph, how many degrees is the “Walking” sector?',
      s: ['Fraction who walk: {fr(n,t)}', 'Reduced: {fm(n,t)}', 'Degrees: {fr(n,t)} × 360° = {deg}°'],
      a: '{deg}°'
    },
    {
      t: 'cg', lv: 2, v: { e: 'P(CGD)', n: 'e[0]', p: 'e[1]', mx: 'Math.max(...p)', i: 'p.indexOf(mx)' },
      q: 'A circle graph shows a class survey: {n[0]} {p[0]}%, {n[1]} {p[1]}%, {n[2]} {p[2]}%. Which activity has the largest sector, and what is its angle?',
      s: ['The largest percent gives the largest sector: {n[i]} at {mx}%', 'A percent becomes an angle by ×3.6', '{mx} × 3.6 = {mx*3.6}°'],
      a: '{n[i]}, {mx*3.6}°'
    },
    {
      t: 'cg', lv: 3, marks: 3, v: { a: 'R(2,8)*5', b: 'R(2,8)*5', c: 'R(2,8)*5', rest: '100-a-b-c' }, ok: 'a+b+c>=40&&a+b+c<=85&&a!=b&&b!=c&&a!=c',
      q: 'A circle graph shows Exercise {a}%, Chores {b}% and Reading {c}%; the remaining sector is Free time. What percent is Free time, and what is its angle?',
      s: ['All sectors together make 100%', 'Known parts: {a} + {b} + {c} = {a+b+c}', 'Free time: 100 − {a+b+c} = {rest}%', 'Angle: {rest} × 3.6 = {rest*3.6}°'],
      a: '{rest}%, {rest*3.6}°'
    },
    {
      t: 'cg', lv: 3, v: { t: 'P([40,80,120])', a: 'R(1,5)*8', b: 'R(1,5)*8' }, ok: 'a!=b&&a+b<t',
      q: 'In a class of {t} students, {a} voted for pizza and {b} voted for burgers (the rest voted sandwiches). By how many degrees do the pizza and burgers sectors differ in a circle graph?',
      s: ['One vote is worth 360 ÷ {t} = {N(360/t)}°', 'The votes differ by {Math.abs(a-b)}', 'Angle difference: {Math.abs(a-b)} × {N(360/t)} = {Math.abs(a-b)*360/t}°'],
      a: '{Math.abs(a-b)*360/t}°'
    },
    /* ---- experimental probability (LS-G7-DP-01) ---- */
    {
      t: 'prob', mx: 1, v: { t: 'P([20,40,60])', k: 'P(t==20?[3,5,8,10,15,18]:[5,8,10,15,20,24,30])' },
      q: 'A coin was tossed {t} times and landed on heads {k} times. What is the experimental probability of heads? Give a reduced fraction.',
      s: ['Experimental P = successes ÷ trials', 'P = {fr(k,t)}', 'Divide top and bottom by the GCF {gcd(k,t)}: {fm(k,t)}'],
      a: '{fm(k,t)}'
    },
    {
      t: 'prob', mx: 1,
      q: 'Two coins are tossed at the same time. How many different outcomes are possible?',
      s: ['Each coin can land heads or tails — 2 ways', 'Multiply the choices of the two coins: 2 × 2', 'The list is HH, HT, TH, TT'],
      a: '4'
    },
    {
      t: 'prob', lv: 1, mx: 2, v: { t: 'P([30,60,90,120])', off: 'P([-1,0,0,1,1,2])', k: 't/6+off' }, ok: 'k>=1',
      q: 'Two dice were rolled {t} times. The two dice matched (doubles) on {k} of those rolls. What is the experimental probability of doubles, reduced?',
      s: ['Experimental P = matching rolls ÷ total rolls', 'P = {fr(k,t)}', 'Reduce by the GCF {gcd(k,t)}: {fm(k,t)}'],
      a: '{fm(k,t)}'
    },
    {
      t: 'prob', lv: 2, v: { e: 'P(SUM2)', s2: 'e[0]', w: 'e[1]', cs: 'e[2]' },
      q: 'Two fair dice are rolled. What is the probability that the sum is {s2}? (Each of the 36 pairs is equally likely.)',
      s: ['Count the pairs that sum to {s2}: {cs}', 'That is {w} favourable outcomes out of 36', 'P = {fr(w,36)} = {fm(w,36)}'],
      a: '{fm(w,36)}'
    },
    {
      t: 'prob', lv: 2, marks: 3, v: { n: 'P([40,60,80,120])', k: 'P([15,20,24,30,36,42,48,60])' }, ok: 'k<n',
      q: 'A coin was tossed {n} times and came up heads {k} times. (a) Find the experimental P(heads), reduced. (b) Is that value above, below, or equal to the expected ½?',
      s: ['(a) P = {fr(k,n)} = {fm(k,n)}', 'Compare {fm(k,n)} with {fr(1,2)} by looking at {k} against half of {n}', '{k*2==n?"They match: the experiment hit the expected rate exactly.":k*2>n?"More than half the tosses were heads.":"Fewer than half the tosses were heads."}'],
      a: '(a) {fm(k,n)}   (b) {k*2==n?"equal to ½":k*2>n?"above ½":"below ½"}'
    },
    {
      t: 'prob', lv: 2, v: { r: 'R(1,5)', b: 'R(1,5)', n: 'R(3,8)', e: 'Math.floor(n/2)' },
      q: 'Spinner 1 has {r} red sections and {b} blue sections of equal size. Spinner 2 has {n} equal sections numbered 1 to {n}. Both spinners are spun. What is P(red and an even number)?',
      s: ['The spins are independent, so multiply the two probabilities', 'P(red) = {fr(r,r+b)}', 'Even numbers from 1 to {n}: there are {e}, so P(even) = {fr(e,n)}', 'P = {fr(r,r+b)} × {fr(e,n)} = {fm(r*e,(r+b)*n)}'],
      a: '{fm(r*e,(r+b)*n)}'
    },
    {
      t: 'prob', lv: 3, v: { k: 'R(2,5)' },
      q: 'Two fair dice are rolled. What is the probability that BOTH dice show a number greater than {k}?',
      s: ['Each die has {6-k} numbers above {k}, out of 6', 'Count the grid: {(6-k)*(6-k)} winning pairs of 36', 'P(one die succeeds) = {fr(6-k,6)}', 'Independent rolls: {fr(6-k,6)} × {fr(6-k,6)} = {fr((6-k)*(6-k),36)}', 'Reduced: {fm((6-k)*(6-k),36)}'],
      a: '{fm((6-k)*(6-k),36)}'
    },
    {
      t: 'prob', lv: 3, v: { n: 'P([20,40,50,100])', k: 'P([4,6,8,10,12,15,20,25,30,40])' }, ok: 'k<n',
      q: 'In {n} trials of an experiment, outcome A happened {k} times. At the same rate, how many times would you expect A in {3*n} trials?',
      s: ['Rate from the experiment: {fr(k,n)}', 'The new trial count is {n} × 3 = {3*n}', 'Expected successes: {k} × 3 = {3*k}'],
      a: '{3*k} times'
    },
    /* ---- financial percentage (LS-G7-DP-02) ---- */
    {
      t: 'fin', mx: 1, v: { pr: '20*R(2,9)', ds: 'P([10,20,25,50])', item: 'P(["backpack","hoodie","watch","lamp"])' },
      q: 'A {item} costs {M(pr)}. A sale takes {ds}% off. What is the discount amount?',
      s: ['Discount = {ds}% of {pr}', '{ds} ÷ 100 = {N(ds/100)}', '{N(ds/100)} × {pr} = {M(pr*ds/100)}'],
      a: '{M(pr*ds/100)}'
    },
    {
      t: 'fin', mx: 1, v: { pr: '20*R(2,9)', ds: 'P([10,20,25,50])', sl: 'pr*(100-ds)/100', item: 'P(["bike helmet","pair of sneakers","jacket","backpack"])' },
      q: 'A {item} lists for {M(pr)} and is marked {ds}% off. What is the sale price?',
      s: ['Discount: {ds}% of {pr} = {M(pr*ds/100)}', 'Subtract: {pr} − {N(pr*ds/100)} = {M(sl)}'],
      a: '{M(sl)}'
    },
    {
      t: 'fin', lv: 2, v: { pr: 'R(3,19)*50', gst: 'pr*0.05', item: 'P(["bike","tool set","sleeping bag","pair of boots"])' },
      q: 'A {item} costs {M(pr)} before tax. GST is 5%. What is the total price after GST?',
      s: ['GST = 5% of {pr}', '0.05 × {pr} = {M(gst)}', 'Total: {pr} + {N(gst)} = {M(pr+gst)}'],
      a: '{M(pr+gst)}'
    },
    {
      t: 'fin', lv: 2, v: { b: 'R(6,40)*5', p: 'P([10,20])' },
      q: 'A lunch bill is {M(b)}. A {p}% tip is added for good service. How much is the tip?',
      s: ['Tip = {p}% of {b}', '{p} ÷ 100 = {N(p/100)}', '{N(p/100)} × {b} = {M(b*p/100)}'],
      a: '{M(b*p/100)}'
    },
    {
      t: 'fin', lv: 2, v: { pr: 'P([100,150,200,250,300])', ds: 'P([20,40])', sl: 'pr*(100-ds)/100' }, ok: 'Number.isInteger(sl)',
      q: 'A game costs {M(pr)} and is {ds}% off. Tax is 12% (5% GST + 7% PST). What is the final price?',
      s: ['Sale price: {pr} × {N((100-ds)/100)} = {M(sl)}', 'Tax: 12% of {N(sl)} = {M(sl*.12)}', 'Total: {N(sl)} + {N(sl*.12)} = {M(sl*1.12)}'],
      a: '{M(sl*1.12)}'
    },
    {
      t: 'fin', lv: 3, marks: 3, v: { pa: 'P([100,200,300,400])', da: 'P([20,25,50])', pb: 'pa-R(1,5)*10', db: 'R(1,5)*10', ca: 'pa*(100-da)/100' }, ok: 'ca!=pb-db',
      q: 'Store A sells a tent for {M(pa)} with {da}% off. Store B sells the same tent for {M(pb)} with {M(db)} off. Which store ends up cheaper, and by how much?',
      s: ['Store A: {pa} − {N(pa*da/100)} = {M(ca)}', 'Store B: {pb} − {db} = {M(pb-db)}', 'Difference: {M(Math.abs(ca-(pb-db)))}'],
      a: '{ca<pb-db?"Store A":"Store B"}, cheaper by {M(Math.abs(ca-(pb-db)))}'
    },
    {
      t: 'fin', lv: 3, v: { pr: 'P([50,60,80,100,150,200,250,400])', ds: 'P([20,25,50])', sl: 'pr*(100-ds)/100' }, ok: 'Number.isInteger(sl)',
      q: 'After {ds}% off, a jacket costs {M(sl)}. What was the original price?',
      s: ['An offer of {ds}% off means {sl} is {100-ds}% of the original', 'Original = {sl} × 100 ÷ {100-ds}', 'Original = {M(pr)}'],
      a: '{M(pr)}'
    }
  ]
});
