'use client';

import type { CSSProperties } from 'react';
import { useNextStep, NextStepViewport } from 'nextstepjs';

/**
 * Demo page mirroring the website's viewport showcase so the `demo` tour
 * (nextstepjs-remix/steps.tsx) has real targets: anchored elements (#chart-1,
 * #chart-2), a default-viewport target (#form-username) and custom
 * NextStepViewport scroll areas (form-demo, product-list, dashboard-demo).
 * Inline styles keep the scroll containers self-contained (no CSS framework needed)
 * and responsive for the mobile E2E project.
 */

const panel: CSSProperties = {
  border: '1px solid #d1d5db',
  borderRadius: 8,
  background: '#fff',
};

const scrollBox = (extra: CSSProperties): CSSProperties => ({
  ...panel,
  ...extra,
});

export default function Demo() {
  const { startNextStep } = useNextStep();

  return (
    <div style={{ padding: 16, maxWidth: 980, margin: '0 auto' }}>
      <header style={{ textAlign: 'center', padding: '16px 0' }}>
        <h1 style={{ fontSize: 30, fontWeight: 700 }}>Welcome to the Demo Page</h1>
        <p style={{ marginTop: 8, color: '#6b7280' }}>
          Here you can see NextStep in action in a variety of scenarios.
        </p>
        <button
          type="button"
          onClick={() => startNextStep('demo')}
          style={{
            marginTop: 16,
            padding: '8px 16px',
            borderRadius: 6,
            background: '#2563eb',
            color: '#fff',
            cursor: 'pointer',
          }}
        >
          Start the Tour
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 16 }}>
        {/* Vertical scroll -> form-demo viewport, holds #form-username */}
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: '8px 0' }}>
            Scrollable Form - Vertical
          </h2>
          <div style={scrollBox({ height: 320, overflowY: 'auto' })}>
            <NextStepViewport id="form-demo">
              <form style={{ padding: 16 }}>
                <p style={{ height: 140, margin: 0 }}>Scroll down to reach the username field.</p>
                <label htmlFor="form-username" style={{ display: 'block', marginBottom: 8 }}>
                  Username
                </label>
                <input
                  id="form-username"
                  name="username"
                  placeholder="Enter your username"
                  style={{ width: '100%', padding: 8, border: '1px solid #d1d5db', borderRadius: 6 }}
                />
                <div style={{ height: 600 }} aria-hidden />
              </form>
            </NextStepViewport>
          </div>
        </section>

        {/* Horizontal + vertical scroll -> product-list viewport, holds #product-3 */}
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: '8px 0' }}>
            Scrollable Content - Horizontal and Vertical
          </h2>
          <div style={scrollBox({ height: 320, overflow: 'auto' })}>
            <NextStepViewport id="product-list">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(6, 220px)',
                  gap: 16,
                  padding: 16,
                }}
              >
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    id={`product-${i + 1}`}
                    style={{ height: 150, ...panel, padding: 12 }}
                  >
                    Product {i + 1}
                  </div>
                ))}
              </div>
            </NextStepViewport>
          </div>
        </section>

        {/* Horizontal scroll -> dashboard-demo viewport, holds #chart-1 / #chart-2 */}
        <section>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: '8px 0' }}>Dashboard</h2>
          <div style={scrollBox({ overflowX: 'auto' })}>
            <NextStepViewport id="dashboard-demo">
              <div style={{ display: 'flex', gap: 16, padding: 16, width: 1400 }}>
                <div id="chart-1" style={{ width: 640, height: 220, ...panel, padding: 12 }}>
                  Chart 1
                </div>
                <div id="chart-2" style={{ width: 640, height: 220, ...panel, padding: 12 }}>
                  Chart 2
                </div>
              </div>
            </NextStepViewport>
          </div>
        </section>
      </div>
    </div>
  );
}
