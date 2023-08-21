import { Button } from '@/components/ui/button'
import { Tabs, TabsContent } from '@/components/ui/tabs'
import { ActivityBlockType } from '@/types/itinerary'
import { TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function ActivtiesComponent({
  plan,
}: {
  plan: ActivityBlockType[]
}) {
  // const [currentActivityBlock, setCurrentActivityBlock] =
  //   useState<ActivityBlockType | null>(null)
  // useEffect(() => {
  //   if (plan.length > 0) {
  //     setCurrentActivityBlock(plan[0])
  //   }
  // }, [plan])

  return (
    <div className="relative grid w-full grid-cols-1 justify-items-stretch gap-4 md:grid-cols-2">
      <Tabs orientation="vertical" defaultValue="0" className="w-full">
        <TabsList className="grid w-max grid-cols-3">
          {plan &&
            plan.map((activityBlock, index) => (
              <TabsTrigger key={index} value={activityBlock.name}>
                {activityBlock.name}
              </TabsTrigger>
            ))}
        </TabsList>

        <TabsContent value=""></TabsContent>
      </Tabs>

      <Button className="sticky bottom-4 col-span-1 md:col-start-2">
        Continue
      </Button>
    </div>
  )
}
