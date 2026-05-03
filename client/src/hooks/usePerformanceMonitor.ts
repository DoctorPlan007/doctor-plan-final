import { useEffect } from 'react';

interface PerformanceMetrics {
  lcp?: number;
  fid?: number;
  cls?: number;
  ttfb?: number;
}

/**
 * 📊 Hook para monitorear Core Web Vitals
 */
export function usePerformanceMonitor(onMetrics?: (metrics: PerformanceMetrics) => void) {
  useEffect(() => {
    const metrics: PerformanceMetrics = {};

    // LCP (Largest Contentful Paint)
    if ('PerformanceObserver' in window) {
      try {
        const lcpObserver = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          const lastEntry = entries[entries.length - 1];
          metrics.lcp = lastEntry.renderTime || lastEntry.loadTime;
          console.log('[PERF] LCP:', metrics.lcp);
          onMetrics?.(metrics);
        });

        lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
        return () => lcpObserver.disconnect();
      } catch (e) {
        console.warn('[PERF] LCP monitoring not supported');
      }
    }
  }, [onMetrics]);
}

/**
 * ⚡ Hook para medir tiempo de carga de componente
 */
export function useComponentLoadTime(componentName: string) {
  useEffect(() => {
    const startTime = performance.now();

    return () => {
      const endTime = performance.now();
      const loadTime = endTime - startTime;
      console.log(`[PERF] ${componentName} loaded in ${loadTime.toFixed(2)}ms`);
    };
  }, [componentName]);
}
