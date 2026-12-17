import {
  Bar,
  BarChart,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export type Column = {
  label: string;
  value: number | null;
  valueText: string;
  detail?: string;
};

type Props = {
  columns: Column[];
  categoryName: string;
  valueName: string;
};

export function ColumnChart({ columns, categoryName, valueName }: Props) {
  return (
    <>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={columns}
            margin={{ top: 24, right: 0, bottom: 0, left: 0 }}
          >
            {/* 모든 막대에 값을 표시하므로 세로축 눈금과 격자선은 생략한다. */}
            <YAxis hide domain={[0, "auto"]} />
            <XAxis
              dataKey="label"
              interval={0}
              tickLine={false}
              axisLine={{ stroke: "var(--axis)" }}
              tick={{ fill: "var(--ink-muted)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "var(--grid)", opacity: 0.5 }}
              isAnimationActive={false}
              content={({ active, payload }) => {
                const column = payload?.[0]?.payload as Column | undefined;
                if (!active || !column) return null;
                return (
                  <div className="rounded-md border border-hairline bg-surface px-3 py-2 text-sm shadow-md">
                    <p className="font-semibold">{column.valueText}</p>
                    <p className="text-muted">{column.label}</p>
                    {column.detail && (
                      <p className="text-muted">{column.detail}</p>
                    )}
                  </div>
                );
              }}
            />
            <Bar
              dataKey="value"
              name={valueName}
              fill="var(--series)"
              maxBarSize={24}
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            >
              <LabelList
                dataKey="valueText"
                position="top"
                fill="var(--ink)"
                fontSize={12}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-muted">표로 보기</summary>
        <table className="mt-2 w-full tabular-nums">
          <thead>
            <tr className="border-b border-hairline text-left text-muted">
              <th className="py-1 font-normal">{categoryName}</th>
              <th className="py-1 text-right font-normal">{valueName}</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((column) => (
              <tr key={column.label} className="border-b border-hairline">
                <td className="py-1">{column.label}</td>
                <td className="py-1 text-right">
                  {column.valueText}
                  {column.detail && (
                    <span className="text-muted"> ({column.detail})</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </>
  );
}
