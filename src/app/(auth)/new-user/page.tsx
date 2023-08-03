'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

import {
  IconCalendarEvent,
  IconHourglassLow,
  IconCurrentLocation,
  IconChevronRight,
} from '@tabler/icons-react'
import { useSession } from 'next-auth/react'

const createItineraryFormSchema = z.object({
  username: z.string().max(60, {
    message: 'The plan goal must not be longer than 30 characters.',
  }),
  first_name: z.string().max(60, {
    message: 'First name exceeds maximum character length of 60 characters.',
  }),
  last_name: z.string().max(60, {
    message: 'Last name exceeds maximum character length of 60 characters.',
  }),
  image: z.string(),
  interests: z.array(z.string()),
})

type CreateItineraryFormValues = z.infer<typeof createItineraryFormSchema>

// This can come from your database or API.

export default function NewUserForm(props: unknown) {
  console.log('PROPS', props)
  const { data: session } = useSession()

  const defaultValues: Partial<CreateItineraryFormValues> = {
    username: session?.user.username,
    first_name: '',
    last_name: '',
    image: undefined,
    interests: [],
  }

  const form = useForm<CreateItineraryFormValues>({
    resolver: zodResolver(createItineraryFormSchema),
    defaultValues,
  })

  async function onSubmit(data: CreateItineraryFormValues) {
    console.log(data)
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-wrap space-y-8"
      >
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconCurrentLocation className="mr-1" />
                Username
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className={cn(
                    'pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground'
                  )}
                  placeholder="username"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="first_name"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconCurrentLocation className="mr-1" />
                First Name
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className={cn(
                    'pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground'
                  )}
                  placeholder="John"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="last_name"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconCurrentLocation className="mr-1" />
                Last Name
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className={cn(
                    'pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground'
                  )}
                  placeholder="Smith"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="image"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconCalendarEvent className="mr-1" />
                Profile Picture
              </FormLabel>
              <FormControl>
                <Input
                  type="text"
                  className={cn(
                    'pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground'
                  )}
                  placeholder="Image Here"
                  {...field}
                />
              </FormControl>
              <FormDescription>Used to find timely activities.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="interests"
          render={({ field }) => (
            <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
              <FormLabel className="flex flex-row items-center space-x-10">
                <IconHourglassLow className="mr-1" />
                End Time
              </FormLabel>
              <FormControl>
                <Textarea
                  className={cn(
                    'pl-3 text-left font-normal',
                    !field.value && 'text-muted-foreground'
                  )}
                  {...field}
                />
              </FormControl>
              <FormDescription>Used to find timely activities.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="mx-4 pr-1.5">
          Create an Itinerary
          <IconChevronRight />
        </Button>
      </form>
    </Form>
  )
}
