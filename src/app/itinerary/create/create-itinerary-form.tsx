'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { format, parse } from 'date-fns'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  IconCalendar,
  IconTargetArrow,
  IconChevronRight,
  IconChevronUp,
  IconChevronDown,
} from '@tabler/icons-react'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePlannerContext } from '../layout'

const createItineraryFormSchema = z.object({
  goal: z.string().min(2, 'This field must be at least 2 characters').max(60, {
    message: 'The plan goal must not be longer than 30 characters.',
  }),
  itinerary_date: z.date({
    required_error: 'An itinerary date is required.',
  }),
  start_time: z.string({
    required_error: 'A start time is required.',
  }),
  end_time: z.string({
    required_error: 'An end time is required.',
  }),
  location: z
    .string({
      required_error: 'A location is required.',
    })
    .max(60, {
      message: 'Location must not be longer than 60 characters.',
    }),
})

type CreateItineraryFormValues = z.infer<typeof createItineraryFormSchema>

// This can come from your database or API.
const defaultValues: Partial<CreateItineraryFormValues> = {
  goal: '',
  itinerary_date: new Date(Date.now()),
  start_time: format(new Date(Date.now()), 'HH:mm'),
  end_time: '',
  location: '',
}

export function CreateItineraryForm() {
  const router = useRouter()
  const { setItineraryFields, itineraryFields } = usePlannerContext()
  const [advancedSearch, setAdvancedSearch] = useState(false)
  const form = useForm<CreateItineraryFormValues>({
    resolver: zodResolver(createItineraryFormSchema),
    defaultValues,
  })
  useEffect(() => {
    if (itineraryFields?.query) {
      console.log('rerouting')
      router.push('/itinerary/plan')
    }
  }, [itineraryFields, router])

  async function onSubmit(data: CreateItineraryFormValues) {
    const config = {
      query: data.goal || '',
      location: '',
      startTime: new Date(Date.now()),
      endTime: parse('23:59', 'HH:mm', new Date(Date.now())),
    }

    if (data.location) {
      config.location = data.location
    }

    if (data.start_time) {
      const [startHour, startMinute] = data.start_time
        .split(':')
        .map((elem) => Number(elem))
      const startTime = new Date(data.itinerary_date)
      startTime.setHours(startHour, startMinute)
      config.startTime = startTime
    }

    if (data.end_time) {
      const [endHour, endMinute] = data.end_time
        .split(':')
        .map((elem) => Number(elem))
      const endTime = new Date(data.itinerary_date)
      endTime.setHours(endHour, endMinute)
      config.endTime = endTime
    }

    if (setItineraryFields) {
      console.log('got to set fn with config', config)
      setItineraryFields(config)
    } else {
      console.error('setItineraryFields is not defined')
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex w-full flex-row flex-wrap gap-4"
      >
        <FormField
          control={form.control}
          name="goal"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconTargetArrow className="mr-1" />
                What do you want to do?
              </FormLabel>
              <FormControl>
                <Textarea
                  placeholder="e.g an exploratory adventure with 2 friends"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="button"
          variant="outline"
          className="w-1/4"
          onClick={() => setAdvancedSearch(!advancedSearch)}
        >
          Advanced {advancedSearch ? <IconChevronUp /> : <IconChevronDown />}
        </Button>

        {advancedSearch && (
          <div className="grid w-full grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem className="col-span-2 flex flex-col sm:col-span-1 ">
                  <FormLabel className="flex flex-row items-center space-x-10">
                    Starting Location
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                      placeholder="e.g. Singapore"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="itinerary_date"
              render={({ field }) => (
                <FormItem className="col-span-2 flex flex-col sm:col-span-1 ">
                  <FormLabel className="flex flex-row items-center space-x-10">
                    Itinerary Date
                  </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={
                            cn(
                              'pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            ) + ' text-base'
                          }
                        >
                          {field.value ? (
                            format(field.value, 'PPP')
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <IconCalendar className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="start_time"
              render={({ field }) => (
                <FormItem className="col-span-2 flex flex-col sm:col-span-1 ">
                  <FormLabel className="flex flex-row items-center space-x-10">
                    Start Time
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="time"
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="end_time"
              render={({ field }) => (
                <FormItem className="col-span-2 flex flex-col sm:col-span-1 ">
                  <FormLabel className="flex flex-row items-center space-x-10">
                    End Time
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="time"
                      placeholder="20:00"
                      className={cn(
                        'pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}

        <Button type="submit" className="grow pr-1.5">
          Create an Itinerary
          <IconChevronRight />
        </Button>
      </form>
    </Form>
  )
}
