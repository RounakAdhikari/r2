import { useEffect, useRef } from "react";
import {
  SciChartSurface,
  NumericAxis,
  OhlcDataSeries,
  FastCandlestickRenderableSeries
} from "scichart";

// REQUIRED
SciChartSurface.configure({
  wasmUrl: "https://cdn.jsdelivr.net/npm/scichart@latest/_wasm/scichart2d.wasm",
  dataUrl: "https://cdn.jsdelivr.net/npm/scichart@latest/_wasm/scichart2d.data"
});

export default function CandleStickChart() {
  const chartDivRef = useRef(null);

  useEffect(() => {
    let surface;

    const init = async () => {
      const { sciChartSurface, wasmContext } =
        await SciChartSurface.create(chartDivRef.current);

      surface = sciChartSurface;

      surface.xAxes.add(new NumericAxis(wasmContext));
      surface.yAxes.add(new NumericAxis(wasmContext));

      const data = new OhlcDataSeries(wasmContext, {
        xValues: [1, 2, 3, 4],
        openValues: [100, 102, 101, 103],
        highValues: [105, 106, 108, 109],
        lowValues: [95, 99, 100, 101],
        closeValues: [102, 101, 107, 108]
      });

      surface.renderableSeries.add(
        new FastCandlestickRenderableSeries(wasmContext, {
          dataSeries: data,
          fillUp: "#4caf50",
          fillDown: "#f44336",
          strokeUp: "#4caf50",
          strokeDown: "#f44336"
        })
      );
    };

    init();

    return () => {
      if (surface && !surface.isDeleted) {
        surface.delete();
      }
    };
  }, []);

  return (
    <div
      ref={chartDivRef}
      style={{ width: "100%", height: "400px" }}
    />
  );
}
