'use client'

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { H1 } from '@/components/ui/typography'
import { useSelectedLayoutSegment } from 'next/navigation'

export default function PlanLayout(props: {
  params: { id: string }
  children: React.ReactNode
}) {
  const segment = useSelectedLayoutSegment()

  return (
    <section className="m-auto w-4/5">
      <header className="flex flex-row items-center justify-center">
        <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-between space-y-2">
          <H1>
            Create <br /> Your Plan
          </H1>
        </div>
        <Tabs defaultValue={segment || 'plan'} className="w-full">
          <TabsList className="grid w-[400px] grid-cols-3">
            <TabsTrigger value="plan">Plan</TabsTrigger>
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="confirm">Confirm</TabsTrigger>
          </TabsList>
        </Tabs>
      </header>
      {props.children}
    </section>
  )
}
