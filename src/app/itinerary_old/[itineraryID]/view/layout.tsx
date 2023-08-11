import * as React from 'react'
import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import { CardLayout } from '@/components/card-layout'
import { format, parseISO } from 'date-fns'
import { Separator } from '@/components/ui/separator'
export default async function ViewItineraryLayout({
  children,
  params: { itineraryID },
}: {
  children: React.ReactNode
  params: { itineraryID: string }
}) {
  const supabase = createServerComponentClient({ cookies })
  const { data, error } = await supabase
    .from('itinerary_configs')
    .select('*')
    .eq('id', itineraryID)
    .maybeSingle()

  console.log(data, error)

  const { location, query, start_time, end_time, created_at } = data
  console.log(parseISO(created_at))
  const title = 'Itinerary #' + itineraryID

  const startTimeDate = format(parseISO(start_time), 'h:mm aaa')
  const endTimeDate = format(parseISO(end_time), 'h:mm aaa')
  const createdAtDate = format(parseISO(created_at), 'MMM d')
  const description = (
    <div>
      <p>{query}</p>
      <p>{location}</p>
      <p>{`${startTimeDate} - ${endTimeDate}`}</p>
      <p>{'Created ' + createdAtDate}</p>
    </div>
  )

  return (
    <CardLayout
      title={title}
      description={description}
      className="m-auto w-full"
    >
      <Separator />
      {children}
    </CardLayout>
  )
}
