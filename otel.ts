// tiny otel-ish tracer stub to hint instrumentation
// in real project you swap with @opentelemetry/api + browser sdk

export function trace(name: string, attrs?: Record<string, string>) {
  const start = performance.now();
  return {
    end() {
      const dur = performance.now() - start;
      if (window && (window as any).console) {
        // cheap hook: replace with otel exporter
        console.debug('[trace]', name, dur.toFixed(1) + 'ms', attrs || {});
      }
    }
  };
}
