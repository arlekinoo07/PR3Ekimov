// import { Bar, BarChart } from "recharts"

// import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
// import { type ChartConfig } from "@/components/ui/chart"


// export function Block1() {

//     const chartData = [
//   { month: "January", desktop: 186, mobile: 80 },
//   { month: "February", desktop: 305, mobile: 200 },
//   { month: "March", desktop: 237, mobile: 120 },
//   { month: "April", desktop: 73, mobile: 190 },
//   { month: "May", desktop: 209, mobile: 130 },
//   { month: "June", desktop: 214, mobile: 140 },
// ]
// const chartConfig = {
//   desktop: {
//     label: "Desktop",
//     color: "#2563eb",
//   },
//   mobile: {
//     label: "Mobile",
//     color: "#60a5fa",
//   },
// } satisfies ChartConfig
//   return (
//     <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
//       <BarChart accessibilityLayer data={chartData}>
//         <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
//         <Bar dataKey="mobile" fill="var(--color-mobile)" radius={4} />
//       </BarChart>
//     </ChartContainer>
//   )
// }
"use client"

import { ChartContainer, type ChartConfig } from "@/components/ui/chart"
import { Bar, BarChart } from "recharts"


const chartData = [
  { month: "Public", desktop: 8, },
  { month: "Subscribers", desktop: 16, },
  { month: "Subscribes", desktop: 18, },
  { month: "Likes", desktop: 18, },

]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#2563eb",
  },
} satisfies ChartConfig

export default function ChartExample() {
  return (
    <div >
      <div className="flex relative mx-80">
        <div className="flex flex-col gap-14 pt-19">
          <p>18</p>
          <p>16</p>
          <p>14</p>
          <p>12</p>
          <p>10</p>
          <p>8</p>
          <p>6</p>
          <p>4</p>
          <p>2</p>
          <p>0</p>
        </div>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={chartData} >
            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4}/>
          </BarChart>
        </ChartContainer>
        <div className="flex flex-col gap-19.75 pt-22 absolute ml-10">
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
          <div className="w-[800px] h-[1px] bg-black"></div>
        </div>
      </div>
      <div className="flex pl-96">
        <p>Публикации</p>
        <p className="pl-19">Подписчики</p>
        <p className="pl-23">Подписки</p>
        <p className="pl-30">Лайки</p>
      </div>
    </div>
  )
}
