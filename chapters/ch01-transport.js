window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch01',
    number: 1,
    title: 'The Transport Equation',
    subtitle: 'The simplest PDE: pure advection',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Transport?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Transport?</h2>

<div class="env-block intuition">
    <div class="env-title">A Simple Observation</div>
    <div class="env-body">
        <p>Stand on a bridge over a river and drop a leaf onto the surface. The leaf drifts downstream, carried by the current. Its shape does not change; it merely translates. This is <strong>transport</strong> (or <strong>advection</strong>): a quantity is carried along by a background flow without diffusing, reacting, or dissipating.</p>
        <p>Many phenomena share this structure: pollution carried by wind, a signal propagating along a wire, traffic density moving along a highway, even the probability density of a random walker subject to a drift. Before we study the heat equation (which smooths things out) or the wave equation (which oscillates), we study transport, where information simply moves.</p>
    </div>
</div>

<h3>From ODE to PDE</h3>

<p>In an ODE such as \\(\\dot{x} = f(x)\\), the unknown is a function of one variable (time). A PDE involves functions of <em>several</em> independent variables, typically space and time. The transport equation is the simplest PDE that couples space and time:</p>

\\[
u_t + c\\, u_x = 0,
\\]

<p>where \\(u(x,t)\\) is the unknown (say, concentration of a dye), \\(x\\) is position, \\(t\\) is time, and \\(c\\) is a constant <strong>wave speed</strong>. This equation says that the <em>total rate of change of \\(u\\) along the flow</em> is zero.</p>

<h3>What This Chapter Covers</h3>

<p>We will:</p>
<ol>
    <li><strong>Derive</strong> the transport equation from conservation of mass.</li>
    <li><strong>Solve</strong> it explicitly by the method of characteristics.</li>
    <li><strong>Visualize</strong> how initial profiles propagate without distortion.</li>
    <li><strong>Generalize</strong> to variable-speed transport \\(u_t + c(x,t)\\,u_x = 0\\), where characteristics curve and waves can steepen or compress.</li>
    <li><strong>See numerics</strong>: how different finite-difference schemes succeed or fail at capturing transport.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>The transport equation is sometimes called the <em>advection equation</em>. The method of characteristics for first-order PDEs was developed in the early 19th century by Lagrange, Charpit, and Cauchy. It remains the fundamental tool for understanding first-order PDEs and motivates much of the theory of hyperbolic systems.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Equation u_t + c u_x = 0
        // ================================================================
        {
            id: 'sec-equation',
            title: 'u_t + cu_x = 0',
            content: `
<h2>The Transport Equation: \\(u_t + c\\,u_x = 0\\)</h2>

<h3>Derivation from Conservation</h3>

<div class="env-block intuition">
    <div class="env-title">Conservation of Stuff</div>
    <div class="env-body">
        <p>Consider a substance (dye, pollutant, heat) with density \\(u(x,t)\\) moving at constant speed \\(c > 0\\) to the right. The total amount of substance in an interval \\([a, b]\\) is \\(\\int_a^b u(x,t)\\,dx\\). The <em>flux</em> (amount flowing past a point per unit time) is \\(c\\,u\\). Conservation says: the rate of change of the total amount in \\([a,b]\\) equals the net inflow:</p>
        \\[
        \\frac{d}{dt}\\int_a^b u(x,t)\\,dx = c\\,u(a,t) - c\\,u(b,t) = -\\int_a^b (c\\,u)_x\\,dx.
        \\]
    </div>
</div>

<p>If \\(u\\) is smooth enough to pass the derivative inside the integral:</p>

\\[
\\int_a^b u_t(x,t)\\,dx = -\\int_a^b c\\,u_x(x,t)\\,dx.
\\]

<p>Since this holds for every interval \\([a,b]\\), the integrands must be equal:</p>

<div class="env-block theorem">
    <div class="env-title">The Transport Equation</div>
    <div class="env-body">
        \\[u_t + c\\,u_x = 0, \\qquad x \\in \\mathbb{R},\\; t > 0.\\]
        <p>Here \\(c \\in \\mathbb{R}\\) is a constant. If \\(c > 0\\), information travels to the right; if \\(c < 0\\), to the left.</p>
    </div>
</div>

<h3>The Traveling Wave Solution</h3>

<p>Let us guess a solution of the form \\(u(x,t) = f(x - ct)\\) for some function \\(f\\). Then:</p>

\\[
u_t = -c\\,f'(x - ct), \\qquad u_x = f'(x - ct).
\\]

<p>Substituting: \\(u_t + c\\,u_x = -c\\,f' + c\\,f' = 0\\). So \\(u(x,t) = f(x - ct)\\) is a solution for <em>any</em> differentiable function \\(f\\). The profile \\(f\\) simply slides to the right at speed \\(c\\), without changing shape.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Traveling Wave)</div>
    <div class="env-body">
        <p>A <strong>traveling wave</strong> is a solution of the form \\(u(x,t) = f(x - ct)\\). The quantity \\(\\xi = x - ct\\) is called the <strong>traveling wave coordinate</strong>. The profile \\(f(\\xi)\\) is frozen; only its position changes with time.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Gaussian Pulse</div>
    <div class="env-body">
        <p>Let \\(f(\\xi) = e^{-\\xi^2}\\). Then \\(u(x,t) = e^{-(x - ct)^2}\\) is a Gaussian bump centered at \\(x = ct\\), drifting to the right at speed \\(c\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why "Transport"?</div>
    <div class="env-body">
        <p>The equation does not create, destroy, or reshape the profile. It merely <em>transports</em> it. Compare this with the heat equation \\(u_t = k\\,u_{xx}\\), which smooths peaks and fills valleys, or the wave equation \\(u_{tt} = c^2 u_{xx}\\), which generates oscillations. Transport is the simplest: pure translation.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-transport-animated"></div>
`,
            visualizations: [
                {
                    id: 'viz-transport-animated',
                    title: 'Traveling Wave: u(x,t) = f(x - ct)',
                    description: 'A Gaussian pulse slides to the right at speed c. The profile does not change shape. Adjust c to see faster or slower (or leftward) transport.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 280, originY: 260, scale: 40
                        });

                        var cVal = 1.0;
                        VizEngine.createSlider(controls, 'c (speed)', -3, 3, cVal, 0.1, function(v) {
                            cVal = v;
                        });

                        var paused = false;
                        VizEngine.createButton(controls, 'Pause/Play', function() {
                            paused = !paused;
                        });

                        function gaussian(xi) {
                            return Math.exp(-xi * xi);
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var time = paused ? 0 : t / 1000;

                            // Draw the initial profile in dimmed color
                            viz.drawFunction(function(x) { return gaussian(x); },
                                -7, 7, viz.colors.blue + '44', 1.5);

                            // Draw the transported profile
                            var shift = cVal * time;
                            viz.drawFunction(function(x) { return gaussian(x - shift); },
                                -7, 7, viz.colors.teal, 2.5);

                            // Mark the center
                            var centerX = shift;
                            if (Math.abs(centerX) < 7) {
                                viz.drawPoint(centerX, gaussian(0), viz.colors.orange, null, 5);
                            }

                            // Labels
                            viz.screenText('u(x,t) = exp(-(x - ct)\u00B2)', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('c = ' + cVal.toFixed(1) + ',  t = ' + time.toFixed(1), viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('u', viz.originX + 15, 15, viz.colors.text, 12);

                            // Ghost label
                            viz.screenText('initial profile', 100, viz.originY - 60, viz.colors.blue + '66', 10);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify by direct substitution that \\(u(x,t) = \\sin(x - 2t)\\) solves \\(u_t + 2u_x = 0\\).',
                    hint: 'Compute \\(u_t\\) and \\(u_x\\) separately, then add.',
                    solution: '\\(u_t = -2\\cos(x - 2t)\\) and \\(u_x = \\cos(x - 2t)\\). Then \\(u_t + 2u_x = -2\\cos(x-2t) + 2\\cos(x-2t) = 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'If \\(u(x,t) = f(x - ct)\\) solves the transport equation with speed \\(c\\), show that \\(v(x,t) = g(x + ct)\\) solves \\(v_t - cv_x = 0\\).',
                    hint: 'Compute \\(v_t\\) and \\(v_x\\) and substitute.',
                    solution: '\\(v_t = c\\,g\'(x+ct)\\) and \\(v_x = g\'(x+ct)\\). Then \\(v_t - cv_x = cg\' - cg\' = 0\\). The minus sign in the equation corresponds to leftward-moving waves when \\(c > 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Characteristic Lines
        // ================================================================
        {
            id: 'sec-characteristics',
            title: 'Characteristic Lines',
            content: `
<h2>Characteristic Lines</h2>

<div class="env-block intuition">
    <div class="env-title">Following the Flow</div>
    <div class="env-body">
        <p>Imagine you are standing in a river, watching a patch of dye drift past. If you <em>walk along the bank at the same speed as the current</em>, the dye concentration you observe never changes. You are moving along a <strong>characteristic</strong> of the transport equation.</p>
    </div>
</div>

<h3>The Key Idea</h3>

<p>Consider the transport equation \\(u_t + c\\,u_x = 0\\). Define a curve \\(x(t)\\) in the \\((x,t)\\)-plane by the ODE</p>

\\[
\\frac{dx}{dt} = c, \\qquad x(0) = x_0.
\\]

<p>The solution is \\(x(t) = x_0 + ct\\), a straight line with slope \\(1/c\\) in the \\((x,t)\\)-plane (or slope \\(c\\) if we plot \\(x\\) vs \\(t\\)). Along this curve:</p>

\\[
\\frac{d}{dt}u(x(t), t) = u_x \\cdot \\frac{dx}{dt} + u_t = c\\,u_x + u_t = 0.
\\]

<p>So \\(u\\) is <strong>constant along characteristics</strong>.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Characteristic Curve)</div>
    <div class="env-body">
        <p>For the equation \\(u_t + c\\,u_x = 0\\), the <strong>characteristic curves</strong> are the lines \\(x - ct = \\text{const}\\) in the \\((x,t)\\)-plane. Along each such line, the solution \\(u\\) is constant. Information propagates at speed \\(c\\) along these lines.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.1 (Solution Along Characteristics)</div>
    <div class="env-body">
        <p>If \\(u\\) solves \\(u_t + c\\,u_x = 0\\) and \\(u(x,0) = \\phi(x)\\), then along the characteristic \\(x(t) = x_0 + ct\\):</p>
        \\[u(x(t), t) = u(x_0, 0) = \\phi(x_0).\\]
        <p>Since \\(x_0 = x - ct\\), we get \\(u(x,t) = \\phi(x - ct)\\).</p>
    </div>
</div>

<p>The characteristic lines fill the entire \\((x,t)\\)-plane. They are parallel (because \\(c\\) is constant), and through every point \\((x,t)\\) there passes exactly one characteristic. This means the initial value problem has a <strong>unique solution</strong>.</p>

<div class="env-block remark">
    <div class="env-title">Geometric Picture</div>
    <div class="env-body">
        <p>In the \\((x,t)\\)-plane, the characteristics are a family of parallel lines with slope \\(dt/dx = 1/c\\). The solution surface \\(u = u(x,t)\\) is "ruled" by these lines: the value of \\(u\\) is carried from the \\(x\\)-axis (where initial data lives) upward along each characteristic without changing.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-characteristics-xt"></div>
`,
            visualizations: [
                {
                    id: 'viz-characteristics-xt',
                    title: 'Characteristic Lines in the (x,t)-Plane',
                    description: 'Each colored line is a characteristic x - ct = const. Information from the initial data at t = 0 travels upward along these lines. Adjust c to tilt the characteristics.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 360, scale: 40
                        });

                        var cVal = 1.5;
                        VizEngine.createSlider(controls, 'c (speed)', -3, 3, cVal, 0.1, function(v) {
                            cVal = v;
                            draw();
                        });

                        var charColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.green,
                            viz.colors.orange, viz.colors.purple, viz.colors.red,
                            viz.colors.yellow, viz.colors.pink
                        ];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom grid for (x,t) plane, t >= 0
                            var xMin = -7, xMax = 7, tMax = 8;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
                                var sx = viz.originX + x * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var t = 0; t <= Math.floor(tMax); t++) {
                                var sy = viz.originY - t * viz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            // x-axis (t=0)
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            // t-axis (x=0)
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
                                if (x === 0) continue;
                                ctx.fillText(x.toString(), viz.originX + x * viz.scale, viz.originY + 4);
                            }
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            for (var t = 1; t <= Math.floor(tMax); t++) {
                                ctx.fillText(t.toString(), viz.originX - 6, viz.originY - t * viz.scale);
                            }

                            // Characteristic lines: x - ct = x0
                            var nChars = 15;
                            for (var i = -Math.floor(nChars/2); i <= Math.floor(nChars/2); i++) {
                                var x0 = i;
                                var col = charColors[(i + 100) % charColors.length];
                                ctx.strokeStyle = col + '88';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();

                                // Line: x(t) = x0 + c*t => at t, x = x0 + c*t
                                var t0 = 0;
                                var t1 = tMax;
                                var xAtT0 = x0 + cVal * t0;
                                var xAtT1 = x0 + cVal * t1;

                                var sx0 = viz.originX + xAtT0 * viz.scale;
                                var sy0 = viz.originY - t0 * viz.scale;
                                var sx1 = viz.originX + xAtT1 * viz.scale;
                                var sy1 = viz.originY - t1 * viz.scale;

                                ctx.moveTo(sx0, sy0);
                                ctx.lineTo(sx1, sy1);
                                ctx.stroke();

                                // Mark starting point on x-axis
                                if (Math.abs(x0) <= xMax) {
                                    ctx.fillStyle = col;
                                    ctx.beginPath();
                                    ctx.arc(sx0, sy0, 3, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // Direction arrow
                            if (Math.abs(cVal) > 0.05) {
                                var arrowX0 = 0;
                                var arrowT0 = 2;
                                var arrowT1 = 3;
                                var arrowX1 = cVal * (arrowT1 - arrowT0);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                var asx0 = viz.originX + (arrowX0 + cVal * arrowT0) * viz.scale;
                                var asy0 = viz.originY - arrowT0 * viz.scale;
                                var asx1 = viz.originX + (arrowX0 + cVal * arrowT1) * viz.scale;
                                var asy1 = viz.originY - arrowT1 * viz.scale;
                                ctx.beginPath(); ctx.moveTo(asx0, asy0); ctx.lineTo(asx1, asy1); ctx.stroke();
                                var angle = Math.atan2(asy1 - asy0, asx1 - asx0);
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath();
                                ctx.moveTo(asx1, asy1);
                                ctx.lineTo(asx1 - 10 * Math.cos(angle - Math.PI/6), asy1 - 10 * Math.sin(angle - Math.PI/6));
                                ctx.lineTo(asx1 - 10 * Math.cos(angle + Math.PI/6), asy1 - 10 * Math.sin(angle + Math.PI/6));
                                ctx.closePath(); ctx.fill();
                            }

                            // Labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 13);
                            viz.screenText('t', viz.originX + 12, 10, viz.colors.text, 13);
                            viz.screenText('Characteristics: x - ct = const', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('c = ' + cVal.toFixed(1), viz.width / 2, 38, viz.colors.teal, 12);

                            if (Math.abs(cVal) < 0.05) {
                                viz.screenText('c \u2248 0: characteristics are vertical (no transport)', viz.width / 2, 56, viz.colors.orange, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(u_t + 3u_x = 0\\), what is the slope of the characteristics in the \\((x,t)\\)-plane? Through the point \\((2, 0)\\), write the equation of the characteristic.',
                    hint: 'The characteristics satisfy \\(dx/dt = c\\). In the \\((x,t)\\)-plane with \\(t\\) vertical, the slope is \\(dt/dx = 1/c\\).',
                    solution: 'The characteristics have slope \\(dt/dx = 1/3\\) (equivalently \\(dx/dt = 3\\)). Through \\((2,0)\\): \\(x = 2 + 3t\\), or \\(x - 3t = 2\\).'
                },
                {
                    question: 'If \\(c = 0\\), describe the characteristics and the solution.',
                    hint: 'What happens to the ODE \\(dx/dt = 0\\)?',
                    solution: 'When \\(c = 0\\), the characteristics are vertical lines \\(x = x_0\\). The equation becomes \\(u_t = 0\\), so \\(u(x,t) = \\phi(x)\\) for all \\(t\\). The solution is time-independent: nothing moves.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Initial Value Problem
        // ================================================================
        {
            id: 'sec-ivp',
            title: 'The Initial Value Problem',
            content: `
<h2>The Initial Value Problem</h2>

<div class="env-block intuition">
    <div class="env-title">The Recipe</div>
    <div class="env-body">
        <p>Given the initial profile \\(u(x, 0) = \\phi(x)\\), the entire future is determined: each point on the initial profile rides along its characteristic at speed \\(c\\). No two characteristics cross (they are parallel), so the solution is well-defined for all time.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.2 (Solution of the IVP)</div>
    <div class="env-body">
        <p>The initial value problem</p>
        \\[
        \\begin{cases}
        u_t + c\\,u_x = 0, & x \\in \\mathbb{R},\\; t > 0, \\\\
        u(x,0) = \\phi(x), & x \\in \\mathbb{R},
        \\end{cases}
        \\]
        <p>has the unique solution</p>
        \\[u(x,t) = \\phi(x - ct).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Existence:</strong> Define \\(u(x,t) = \\phi(x - ct)\\). Then \\(u_t = -c\\,\\phi'(x - ct)\\) and \\(u_x = \\phi'(x - ct)\\), so \\(u_t + c\\,u_x = 0\\). Also \\(u(x,0) = \\phi(x)\\). \\(\\checkmark\\)</p>
        <p><strong>Uniqueness:</strong> Suppose \\(u\\) and \\(v\\) both solve the IVP. Let \\(w = u - v\\). Then \\(w_t + c\\,w_x = 0\\) and \\(w(x,0) = 0\\). Along any characteristic \\(x = x_0 + ct\\), \\(w\\) is constant and equals \\(w(x_0, 0) = 0\\). So \\(w \\equiv 0\\), i.e., \\(u = v\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Different Initial Profiles</h3>

<p>The beauty of the formula \\(u(x,t) = \\phi(x - ct)\\) is its universality. No matter what \\(\\phi\\) is (smooth or rough, localized or periodic), the solution is the same shifted profile. Let us explore several choices:</p>

<ul>
    <li><strong>Gaussian bump:</strong> \\(\\phi(x) = e^{-x^2}\\). Produces a smooth traveling pulse.</li>
    <li><strong>Step function:</strong> \\(\\phi(x) = \\begin{cases} 1, & x \\leq 0, \\\\ 0, & x > 0. \\end{cases}\\) A sharp discontinuity that moves at speed \\(c\\) without smearing. (Contrast with the heat equation, which would instantly smooth this.)</li>
    <li><strong>Sine wave:</strong> \\(\\phi(x) = \\sin(x)\\). A periodic profile that translates in phase: \\(u(x,t) = \\sin(x - ct)\\).</li>
</ul>

<div class="env-block warning">
    <div class="env-title">Discontinuities Propagate</div>
    <div class="env-body">
        <p>Unlike the heat equation, the transport equation preserves discontinuities. A step function remains a step function for all time. This is a hallmark of <strong>hyperbolic</strong> PDEs. It also means we need to be careful about what "solution" means when \\(\\phi\\) is not smooth (the PDE is satisfied only in a distributional sense).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-initial-profile"></div>
`,
            visualizations: [
                {
                    id: 'viz-initial-profile',
                    title: 'Choose an Initial Profile and Watch It Propagate',
                    description: 'Select from Gaussian bump, step function, or sine wave. The initial profile (dim) translates at speed c. The transport equation preserves the shape exactly.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 280, originY: 240, scale: 35
                        });

                        var cVal = 1.0;
                        var profileType = 'bump';
                        var paused = false;

                        VizEngine.createSlider(controls, 'c', -3, 3, cVal, 0.1, function(v) {
                            cVal = v;
                        });

                        var bumpBtn = VizEngine.createButton(controls, 'Bump', function() { profileType = 'bump'; });
                        var stepBtn = VizEngine.createButton(controls, 'Step', function() { profileType = 'step'; });
                        var sineBtn = VizEngine.createButton(controls, 'Sine', function() { profileType = 'sine'; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        function phi(x, type) {
                            if (type === 'bump') return Math.exp(-x * x);
                            if (type === 'step') return x <= 0 ? 1 : 0;
                            if (type === 'sine') return Math.sin(x);
                            return 0;
                        }

                        viz.animate(function(t) {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var time = paused ? 0 : t / 1000;
                            var shift = cVal * time;
                            var xMin = -8, xMax = 8;

                            // Initial profile (ghost)
                            viz.drawFunction(function(x) { return phi(x, profileType); },
                                xMin, xMax, viz.colors.blue + '44', 1.5);

                            // Current profile
                            viz.drawFunction(function(x) { return phi(x - shift, profileType); },
                                xMin, xMax, viz.colors.teal, 2.5);

                            // Labels
                            var label = profileType === 'bump' ? 'exp(-x\u00B2)' :
                                        profileType === 'step' ? 'step function' : 'sin(x)';
                            viz.screenText('\u03C6(x) = ' + label, viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('u(x,t) = \u03C6(x - ct),  c = ' + cVal.toFixed(1) + ',  t = ' + time.toFixed(1),
                                viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 12);
                            viz.screenText('u', viz.originX + 15, 15, viz.colors.text, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(u_t + 2u_x = 0\\) with \\(u(x,0) = e^{-x^2}\\). Where is the peak of the solution at time \\(t = 3\\)?',
                    hint: 'The solution is \\(u(x,t) = \\phi(x - 2t)\\). The peak of \\(e^{-\\xi^2}\\) is at \\(\\xi = 0\\).',
                    solution: '\\(u(x,t) = e^{-(x-2t)^2}\\). The peak is where \\(x - 2t = 0\\), i.e., \\(x = 2t\\). At \\(t = 3\\), the peak is at \\(x = 6\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Variable Coefficients
        // ================================================================
        {
            id: 'sec-variable-speed',
            title: 'Variable Coefficients',
            content: `
<h2>Variable Coefficients: \\(u_t + c(x,t)\\,u_x = 0\\)</h2>

<div class="env-block intuition">
    <div class="env-title">When Speed Depends on Position</div>
    <div class="env-body">
        <p>In real transport, the velocity often varies. Water flows faster in the center of a river than near the banks. Traffic moves quickly on empty highway and slowly in congestion. When \\(c\\) depends on \\(x\\) or \\(t\\), the characteristics are no longer straight lines; they <em>curve</em>.</p>
    </div>
</div>

<p>Consider the more general equation</p>

\\[
u_t + c(x,t)\\,u_x = 0.
\\]

<p>The characteristic curves now satisfy the ODE</p>

\\[
\\frac{dx}{dt} = c(x(t), t), \\qquad x(0) = x_0.
\\]

<p>This is generally a nonlinear ODE, and the characteristics are curved. But the fundamental principle still holds:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 1.3 (Variable-Speed Transport)</div>
    <div class="env-body">
        <p>The solution \\(u\\) is constant along each characteristic curve. If \\(x(t; x_0)\\) denotes the characteristic starting at \\(x_0\\), then</p>
        \\[u(x(t; x_0), t) = \\phi(x_0).\\]
        <p>The value at any point \\((x, t)\\) is determined by tracing the characteristic back to \\(t = 0\\).</p>
    </div>
</div>

<h3>What Can Go Wrong?</h3>

<p>When \\(c\\) varies, characteristics may:</p>
<ul>
    <li><strong>Converge</strong>: characteristics bunch together. The wave profile steepens and may eventually form a <strong>shock</strong> (a discontinuity that develops from smooth data). This is the genesis of shock waves in gas dynamics.</li>
    <li><strong>Diverge</strong>: characteristics spread apart. The wave profile flattens and stretches.</li>
    <li><strong>Cross</strong>: if characteristics intersect, the solution would be multi-valued, which is physically impossible. This signals the breakdown of the classical solution and the need for <em>weak solutions</em> (Chapter 19).</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: \\(u_t + x\\,u_x = 0\\)</div>
    <div class="env-body">
        <p>Here \\(c(x,t) = x\\). The characteristic ODE is \\(dx/dt = x\\), giving \\(x(t) = x_0 e^t\\). The characteristics are exponential curves that spread apart for \\(x > 0\\) and converge toward the origin for \\(x < 0\\).</p>
        <p>The solution: \\(u(x,t) = \\phi(x\\,e^{-t})\\). As \\(t \\to \\infty\\), the argument \\(xe^{-t} \\to 0\\), so the solution flattens to the constant \\(\\phi(0)\\) everywhere.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Burgers' Equation (Preview)</div>
    <div class="env-body">
        <p>In the inviscid Burgers' equation \\(u_t + u\\,u_x = 0\\), the speed is the solution itself: \\(c = u\\). Taller parts of the wave move faster, so the wave steepens. Eventually characteristics cross and a shock forms. This is the prototype of nonlinear wave breaking (Chapter 19).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-variable-speed"></div>
`,
            visualizations: [
                {
                    id: 'viz-variable-speed',
                    title: 'Variable-Speed Transport: Curving Characteristics',
                    description: 'When c depends on x, characteristics curve. Here c(x) = 1 + 0.5\u00B7sin(x) (or other choices). Watch how the wave distorts as different parts travel at different speeds.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 360, scale: 35
                        });

                        var speedType = 'linear';
                        VizEngine.createButton(controls, 'c(x) = x', function() { speedType = 'linear'; draw(); });
                        VizEngine.createButton(controls, 'c(x) = 1+0.5sin(x)', function() { speedType = 'sinusoidal'; draw(); });
                        VizEngine.createButton(controls, 'c(x) = 1/(1+x\u00B2)', function() { speedType = 'decay'; draw(); });

                        var charColors = [
                            viz.colors.blue, viz.colors.teal, viz.colors.green,
                            viz.colors.orange, viz.colors.purple, viz.colors.red,
                            viz.colors.yellow, viz.colors.pink
                        ];

                        function speedFn(x) {
                            if (speedType === 'linear') return x;
                            if (speedType === 'sinusoidal') return 1 + 0.5 * Math.sin(x);
                            if (speedType === 'decay') return 1 / (1 + x * x);
                            return 1;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // (x,t) plane
                            var xMin = -5, xMax = 5, tMax = 8;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
                                var sx = viz.originX + x * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, viz.height); ctx.stroke();
                            }
                            for (var t = 0; t <= Math.floor(tMax); t++) {
                                var sy = viz.originY - t * viz.scale;
                                ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(viz.width, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            // Draw characteristics by Euler integration
                            var nChars = 13;
                            var dt = 0.02;
                            for (var i = 0; i < nChars; i++) {
                                var x0 = xMin + (xMax - xMin) * i / (nChars - 1);
                                var col = charColors[i % charColors.length];
                                ctx.strokeStyle = col + 'aa';
                                ctx.lineWidth = 1.8;
                                ctx.beginPath();

                                var xc = x0;
                                var sx = viz.originX + xc * viz.scale;
                                var sy = viz.originY;
                                ctx.moveTo(sx, sy);

                                for (var tc = 0; tc < tMax; tc += dt) {
                                    var v = speedFn(xc);
                                    xc += v * dt;
                                    if (Math.abs(xc) > 20) break;
                                    sx = viz.originX + xc * viz.scale;
                                    sy = viz.originY - (tc + dt) * viz.scale;
                                    ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // Starting dot
                                var sx0 = viz.originX + x0 * viz.scale;
                                ctx.fillStyle = col;
                                ctx.beginPath();
                                ctx.arc(sx0, viz.originY, 3, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Labels
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 13);
                            viz.screenText('t', viz.originX + 12, 10, viz.colors.text, 13);

                            var label = speedType === 'linear' ? 'c(x) = x' :
                                        speedType === 'sinusoidal' ? 'c(x) = 1 + 0.5 sin(x)' :
                                        'c(x) = 1/(1+x\u00B2)';
                            viz.screenText('Variable speed: ' + label, viz.width / 2, 20, viz.colors.white, 14);

                            if (speedType === 'linear') {
                                viz.screenText('Exponential divergence: characteristics spread for x > 0', viz.width / 2, 38, viz.colors.orange, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(u_t + x\\,u_x = 0\\) with \\(u(x,0) = x^2\\). Verify your answer.',
                    hint: 'The characteristics satisfy \\(dx/dt = x\\), so \\(x(t) = x_0 e^t\\). Express \\(x_0\\) in terms of \\(x\\) and \\(t\\).',
                    solution: '\\(x_0 = x\\,e^{-t}\\), so \\(u(x,t) = \\phi(x\\,e^{-t}) = (x\\,e^{-t})^2 = x^2 e^{-2t}\\). Check: \\(u_t = -2x^2 e^{-2t}\\), \\(u_x = 2x\\,e^{-2t}\\). Then \\(u_t + x\\,u_x = -2x^2 e^{-2t} + 2x^2 e^{-2t} = 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'For \\(u_t + (1+t)\\,u_x = 0\\) with \\(u(x,0) = \\sin(x)\\), find the solution and show that the wave accelerates.',
                    hint: 'The characteristic ODE is \\(dx/dt = 1 + t\\). Integrate to find \\(x(t)\\) and express \\(x_0\\) in terms of \\(x\\) and \\(t\\).',
                    solution: '\\(x(t) = x_0 + t + t^2/2\\), so \\(x_0 = x - t - t^2/2\\). The solution is \\(u(x,t) = \\sin(x - t - t^2/2)\\). The effective displacement grows quadratically in \\(t\\), so the wave accelerates.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to the Next Chapter
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead</h2>

<h3>What We Learned</h3>

<p>The transport equation \\(u_t + c\\,u_x = 0\\) is the simplest PDE, yet it introduces the central ideas that recur throughout this course:</p>

<ul>
    <li><strong>Characteristics:</strong> curves along which the PDE reduces to an ODE. For constant \\(c\\), these are straight lines; for variable \\(c(x,t)\\), they curve.</li>
    <li><strong>Finite propagation speed:</strong> information travels at speed \\(c\\), not instantaneously. This is the defining feature of <em>hyperbolic</em> PDEs.</li>
    <li><strong>Preservation of regularity:</strong> the transport equation does not smooth or roughen the initial data. Singularities propagate forever.</li>
    <li><strong>Uniqueness via characteristics:</strong> because characteristics fill the plane without crossing (for constant \\(c\\)), the solution is uniquely determined by the initial data.</li>
</ul>

<h3>Numerical Transport</h3>

<p>Computing solutions of the transport equation numerically is surprisingly tricky. The two main pitfalls are:</p>

<ul>
    <li><strong>Numerical diffusion</strong>: the upwind scheme (which respects the direction of information flow) is stable but adds artificial smearing, making sharp fronts blurry.</li>
    <li><strong>Numerical dispersion</strong>: the centered-difference scheme preserves sharp features better but introduces oscillations (wiggles) near discontinuities, and can be unstable.</li>
</ul>

<p>The visualization below lets you compare these two schemes and see the artifacts firsthand.</p>

<div class="viz-placeholder" data-viz="viz-numerical-transport"></div>

<h3>A Physical Interpretation: Traffic Flow</h3>

<p>One of the most tangible applications of transport is <strong>traffic flow</strong>. Model cars as particles on a highway. If the density of cars is \\(\\rho(x,t)\\) and they all travel at a constant speed \\(v\\), then \\(\\rho\\) satisfies \\(\\rho_t + v\\,\\rho_x = 0\\). A cluster of cars simply shifts along the highway at speed \\(v\\).</p>

<p>In reality, speed depends on density (drivers slow down in heavy traffic), leading to the nonlinear equation \\(\\rho_t + (\\rho\\,v(\\rho))_x = 0\\). This is the Lighthill-Whitham-Richards model of traffic flow, a conservation law whose characteristics can cross, producing traffic jams (shocks). We will return to conservation laws in Chapter 19.</p>

<div class="viz-placeholder" data-viz="viz-traffic-flow"></div>

<h3>What's Next</h3>

<p>In <strong>Chapter 2: Method of Characteristics</strong>, we generalize to:</p>
<ul>
    <li>Quasilinear first-order PDEs \\(a(x, y, u)\\,u_x + b(x, y, u)\\,u_y = c(x, y, u)\\).</li>
    <li>The full Cauchy problem for general first-order equations.</li>
    <li>The formation and meaning of shocks when characteristics cross.</li>
</ul>

<p>The transport equation is just the beginning. But every idea we used here, characteristics, conservation, propagation speed, will reappear in richer and more subtle forms throughout the course.</p>
`,
            visualizations: [
                {
                    id: 'viz-numerical-transport',
                    title: 'Numerical Schemes: Upwind vs Centered Difference',
                    description: 'Both schemes approximate \\(u_t + u_x = 0\\) with a step-function initial condition. The upwind scheme (blue) smears the front (numerical diffusion). The centered scheme (red) creates oscillations (numerical dispersion). The exact solution is shown in white.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 260, scale: 1
                        });

                        var nPoints = 200;
                        var dx = 2.0;
                        var cfl = 0.8;
                        var dt = cfl * dx;
                        var nSteps = 0;
                        var maxSteps = 120;
                        var running = false;

                        // Arrays for upwind and centered schemes
                        var upwind = new Float64Array(nPoints);
                        var centered = new Float64Array(nPoints);

                        function initArrays() {
                            for (var i = 0; i < nPoints; i++) {
                                var x = i * dx;
                                var val = x < nPoints * dx * 0.3 ? 1 : 0;
                                upwind[i] = val;
                                centered[i] = val;
                            }
                            nSteps = 0;
                        }
                        initArrays();

                        VizEngine.createButton(controls, 'Run', function() {
                            if (!running) { running = true; step(); }
                        });
                        VizEngine.createButton(controls, 'Pause', function() { running = false; });
                        VizEngine.createButton(controls, 'Reset', function() { running = false; initArrays(); draw(); });

                        function stepSchemes() {
                            var newUp = new Float64Array(nPoints);
                            var newCen = new Float64Array(nPoints);
                            var nu = cfl; // c*dt/dx

                            for (var i = 1; i < nPoints - 1; i++) {
                                // Upwind (c > 0, so use backward difference)
                                newUp[i] = upwind[i] - nu * (upwind[i] - upwind[i - 1]);
                                // Centered difference
                                newCen[i] = centered[i] - nu * 0.5 * (centered[i + 1] - centered[i - 1]);
                            }
                            // Boundary: keep fixed
                            newUp[0] = upwind[0];
                            newCen[0] = centered[0];
                            newUp[nPoints - 1] = 0;
                            newCen[nPoints - 1] = 0;

                            upwind = newUp;
                            centered = newCen;
                            nSteps++;
                        }

                        function step() {
                            if (!running || nSteps >= maxSteps) { running = false; draw(); return; }
                            stepSchemes();
                            draw();
                            requestAnimationFrame(step);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var plotW = viz.width - 100;
                            var plotH = 180;
                            var plotL = 60;
                            var plotB = 250;
                            var plotT = plotB - plotH;

                            // Background
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            ctx.strokeRect(plotL, plotT, plotW, plotH);

                            // Exact solution: step at position shifted by c*n*dt
                            var exactShift = nSteps * cfl * dx;
                            var exactPos = nPoints * dx * 0.3 + exactShift;

                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 3]);
                            ctx.beginPath();
                            for (var i = 0; i < nPoints; i++) {
                                var x = i * dx;
                                var px = plotL + (x / (nPoints * dx)) * plotW;
                                var val = x < exactPos ? 1 : 0;
                                var py = plotB - val * plotH * 0.85;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Upwind
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < nPoints; i++) {
                                var px = plotL + (i / nPoints) * plotW;
                                var py = plotB - upwind[i] * plotH * 0.85;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Centered
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < nPoints; i++) {
                                var px = plotL + (i / nPoints) * plotW;
                                var py = plotB - centered[i] * plotH * 0.85;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Legend
                            var legY = plotB + 25;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.white;
                            ctx.fillRect(plotL, legY, 12, 12);
                            ctx.fillText('Exact', plotL + 16, legY + 10);
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotL + 80, legY, 12, 12);
                            ctx.fillText('Upwind', plotL + 96, legY + 10);
                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(plotL + 170, legY, 12, 12);
                            ctx.fillText('Centered', plotL + 186, legY + 10);

                            // Title
                            viz.screenText('Numerical Transport: step ' + nSteps + '/' + maxSteps,
                                viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('CFL = ' + cfl.toFixed(1) + ', \u0394x = ' + dx.toFixed(1),
                                viz.width / 2, 38, viz.colors.teal, 11);

                            if (nSteps > 20) {
                                viz.screenText('Upwind: diffused front. Centered: oscillations.',
                                    viz.width / 2, 56, viz.colors.orange, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-traffic-flow',
                    title: 'Traffic Flow: Cars as Particles',
                    description: 'Cars (particles) move at constant speed along a highway. A cluster of cars simply translates. In the constant-speed model, density satisfies the transport equation. Watch the density wave propagate.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });

                        var speed = 1.5;
                        var paused = false;

                        VizEngine.createSlider(controls, 'Speed', 0.5, 3, speed, 0.1, function(v) {
                            speed = v;
                        });
                        VizEngine.createButton(controls, 'Pause/Play', function() { paused = !paused; });

                        // Generate cars: a cluster plus some sparse cars
                        var cars = [];
                        function initCars() {
                            cars = [];
                            // Sparse region left
                            for (var i = 0; i < 8; i++) {
                                cars.push(20 + i * 35 + Math.random() * 15);
                            }
                            // Dense cluster
                            for (var i = 0; i < 15; i++) {
                                cars.push(300 + i * 12 + Math.random() * 5);
                            }
                            // Sparse region right
                            for (var i = 0; i < 6; i++) {
                                cars.push(520 + i * 40 + Math.random() * 15);
                            }
                        }
                        initCars();

                        var roadY = 130;
                        var densityY = 250;
                        var densityH = 60;
                        var roadLen = 560;

                        viz.animate(function(t) {
                            if (paused) { drawFrame(0); return; }
                            drawFrame(t / 1000);
                        });

                        function drawFrame(time) {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Road
                            ctx.fillStyle = '#1a1a2e';
                            ctx.fillRect(0, roadY - 20, roadLen, 40);
                            ctx.strokeStyle = viz.colors.yellow + '66';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([15, 10]);
                            ctx.beginPath();
                            ctx.moveTo(0, roadY);
                            ctx.lineTo(roadLen, roadY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Move and draw cars
                            var shift = speed * time * 40; // pixels
                            var positions = [];
                            for (var i = 0; i < cars.length; i++) {
                                var px = (cars[i] + shift) % (roadLen + 60) - 30;
                                positions.push(px);

                                // Car body
                                ctx.fillStyle = viz.colors.teal;
                                ctx.fillRect(px - 8, roadY - 6, 16, 12);
                                // Windshield
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillRect(px + 2, roadY - 5, 5, 4);
                                // Wheels
                                ctx.fillStyle = '#333';
                                ctx.beginPath(); ctx.arc(px - 4, roadY + 6, 2, 0, Math.PI * 2); ctx.fill();
                                ctx.beginPath(); ctx.arc(px + 4, roadY + 6, 2, 0, Math.PI * 2); ctx.fill();
                            }

                            // Compute density (kernel density estimate)
                            var bins = 56;
                            var binW = roadLen / bins;
                            var density = new Float64Array(bins);
                            for (var i = 0; i < positions.length; i++) {
                                var b = Math.floor(positions[i] / binW);
                                if (b >= 0 && b < bins) density[b]++;
                            }
                            var maxDens = 0;
                            for (var i = 0; i < bins; i++) {
                                if (density[i] > maxDens) maxDens = density[i];
                            }
                            if (maxDens < 1) maxDens = 1;

                            // Draw density plot
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'bottom';
                            viz.screenText('Car density \u03C1(x,t)', roadLen / 2, densityY - densityH - 8, viz.colors.white, 12);

                            // Axis line
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(0, densityY);
                            ctx.lineTo(roadLen, densityY);
                            ctx.stroke();

                            // Density bars
                            for (var i = 0; i < bins; i++) {
                                var h = (density[i] / maxDens) * densityH;
                                var bx = i * binW;
                                ctx.fillStyle = viz.colors.teal + '88';
                                ctx.fillRect(bx, densityY - h, binW - 1, h);
                            }

                            // Labels
                            viz.screenText('Traffic Flow: Constant Speed Model', roadLen / 2, 20, viz.colors.white, 14);
                            viz.screenText('v = ' + speed.toFixed(1) + ' (all cars same speed)',
                                roadLen / 2, 40, viz.colors.teal, 11);
                            viz.screenText('\u03C1_t + v\u03C1_x = 0: density cluster translates intact',
                                roadLen / 2, roadLen > 500 ? 310 : 300, viz.colors.orange, 10);
                        }

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In the traffic flow model, if cars have speed \\(v(\\rho) = v_{\\max}(1 - \\rho/\\rho_{\\max})\\), write the conservation law for \\(\\rho\\) and compute the characteristic speed. For what density do waves become stationary?',
                    hint: 'The flux is \\(q = \\rho\\,v(\\rho)\\). The conservation law is \\(\\rho_t + q_x = 0\\). By the chain rule, \\(q_x = q\'(\\rho)\\rho_x\\).',
                    solution: 'Flux: \\(q(\\rho) = \\rho\\,v_{\\max}(1 - \\rho/\\rho_{\\max}) = v_{\\max}(\\rho - \\rho^2/\\rho_{\\max})\\). The conservation law is \\(\\rho_t + q\'(\\rho)\\rho_x = 0\\) where \\(q\'(\\rho) = v_{\\max}(1 - 2\\rho/\\rho_{\\max})\\). The characteristic speed is \\(q\'(\\rho)\\), which <em>decreases</em> with density. Waves are stationary when \\(q\'(\\rho) = 0\\), i.e., \\(\\rho = \\rho_{\\max}/2\\). For \\(\\rho > \\rho_{\\max}/2\\), density waves travel <em>backward</em> (traffic jams propagate upstream).'
                }
            ]
        }
    ]
});
