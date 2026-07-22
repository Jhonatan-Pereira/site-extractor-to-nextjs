export type ChartSeriesConfig<T extends Record<string, unknown>> = {
  key: keyof T & string;
  label: string;
  color?: string;
};

export type ChartDatum = Record<string, unknown>;

export type DonutDatum = {
  name: string;
  value: number;
  color?: string;
};

export type SparklineDatum =
  | number
  | {
      value: number;
      color?: string;
    };
