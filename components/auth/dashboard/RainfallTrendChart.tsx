import Image from "next/image";

export default function RainfallTrendChart() {
  return (
    <section className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white">
      <Image
        src="/images/rainfall-chart.png"
        alt="Rainfall trend over the past five days"
        width={700}
        height={400}
        priority
        className="h-auto w-full object-contain"
      />
    </section>
  );
}