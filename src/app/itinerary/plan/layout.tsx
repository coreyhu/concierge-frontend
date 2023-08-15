'use client'
import { ItineraryConfigView } from '@/components/plan/itinerary-config-view'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { H1 } from '@/components/ui/typography'
import { usePlannerContext } from '../layout'

export default function PlanLayout(props: {
  children: React.ReactNode
  plan: React.ReactNode
  activities: React.ReactNode
  confirm: React.ReactNode
}) {
  const { itineraryFields } = usePlannerContext()
  if (!itineraryFields) {
    return <p>Loading...</p>
  }
  return (
    <section className="m-auto flex w-4/5 flex-col items-start justify-center">
      <div className="mb-4 flex w-full flex-row flex-wrap items-center justify-between space-y-2">
        <H1>
          Create <br /> Your Plan
        </H1>
        <ItineraryConfigView
          query={itineraryFields.query}
          location={itineraryFields.location}
          startTime={itineraryFields.startTime}
          endTime={itineraryFields.endTime}
        />
      </div>
      <Tabs defaultValue="plan" className="w-full">
        <TabsList className="grid w-[400px] grid-cols-3">
          <TabsTrigger value="plan">Plan</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
          <TabsTrigger value="confirm">Confirm</TabsTrigger>
        </TabsList>
        <TabsContent value="plan" className="w-full">
          <Card>
            <CardHeader></CardHeader>
            <CardContent className="space-y-2">{props.plan}</CardContent>
            <CardFooter>
              <Button>Save changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="activities">
          <Card>
            <CardHeader>
              <CardTitle>Activities</CardTitle>
              <CardDescription>
                Change your password here. After saving, you'll be logged out.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">{props.activities}</CardContent>
            <CardFooter>
              <Button>Save password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="confirm">
          <Card>
            <CardHeader>
              <CardTitle>Confirm</CardTitle>
              <CardDescription>
                Change your password here. After saving, you'll be logged out.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">{props.confirm}</CardContent>
            <CardFooter>
              <Button>Save password</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </section>
  )
}
