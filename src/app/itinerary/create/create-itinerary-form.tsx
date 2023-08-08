'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import {
    IconCalendar,
    IconTargetArrow,
    IconCalendarEvent,
    IconHourglassHigh,
    IconHourglassLow,
    IconCurrentLocation,
    IconChevronRight,
} from '@tabler/icons-react'
import { createItinerary } from '@/api/grpc-api'
import { ProfileSchema } from '@/api/supabase-api'

const createItineraryFormSchema = z.object({
    goal: z.string().max(60, {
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
    end_time: '23:59',
    location: '',
}

type CreateItineraryFormProps = {
    profile: ProfileSchema
}

export function CreateItineraryForm({ profile }: CreateItineraryFormProps) {
    const form = useForm<CreateItineraryFormValues>({
        resolver: zodResolver(createItineraryFormSchema),
        defaultValues,
    })

    async function onSubmit(data: CreateItineraryFormValues) {
        'use server'
        const [startHour, startMinute] = data.start_time
            .split(':')
            .map((elem) => Number(elem))
        const startTime = new Date(data.itinerary_date)
        startTime.setHours(startHour, startMinute)

        const [endHour, endMinute] = data.end_time
            .split(':')
            .map((elem) => Number(elem))
        const endTime = new Date(data.itinerary_date)
        endTime.setHours(endHour, endMinute)

        const resp = createItinerary(
            data.goal,
            data.location,
            startTime,
            endTime,
            profile.interests || []
        )
        console.log(resp)
    }

    return (
        <Form {...form}>
            <form
                action={form.handleSubmit(onSubmit)}
                className="flex flex-wrap space-y-8"
            >
                <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                        <FormItem className="w-full px-4">
                            <FormLabel className="flex flex-row items-center space-x-10">
                                <IconTargetArrow className="mr-1" />
                                Plan Goal
                            </FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="e.g an exploratory adventure with 2 friends"
                                    className="resize-none"
                                    {...field}
                                />
                            </FormControl>
                            <FormDescription>
                                Tell us a little more about what you would like
                                to do.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
                            <FormLabel className="flex flex-row items-center space-x-10">
                                <IconCurrentLocation className="mr-1" />
                                Location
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
                            <FormDescription>
                                The starting point for your itinerary.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="itinerary_date"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
                            <FormLabel className="flex flex-row items-center space-x-10">
                                <IconCalendarEvent className="mr-1" />
                                Itinerary Date
                            </FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button
                                            variant="outline"
                                            className={cn(
                                                'pl-3 text-left font-normal',
                                                !field.value &&
                                                    'text-muted-foreground'
                                            )}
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
                                <PopoverContent
                                    className="w-auto p-0"
                                    align="start"
                                >
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                        disabled={(date) =>
                                            date > new Date() ||
                                            date < new Date('1900-01-01')
                                        }
                                        initialFocus
                                    />
                                </PopoverContent>
                            </Popover>
                            <FormDescription>
                                Used to find timely activities.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="start_time"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
                            <FormLabel className="flex flex-row items-center space-x-10">
                                <IconHourglassHigh className="mr-1" />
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
                            <FormDescription>
                                Used to find timely activities.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="end_time"
                    render={({ field }) => (
                        <FormItem className="flex w-full flex-col px-4 sm:w-1/2">
                            <FormLabel className="flex flex-row items-center space-x-10">
                                <IconHourglassLow className="mr-1" />
                                End Time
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
                            <FormDescription>
                                Used to find timely activities.
                            </FormDescription>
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
