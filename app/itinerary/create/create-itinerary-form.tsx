"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { format } from "date-fns"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
} from "@/components/ui/command"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { toast } from "@/components/ui/use-toast"
import { IconCalendar, IconMapPinFilled } from "@tabler/icons-react"

const accountFormSchema = z.object({
    goal: z
        .string()
        .max(60, {
            message: "The plan goal must not be longer than 30 characters.",
        }),
    itinerary_date: z.date({
        required_error: "An itinerary date is required.",
    }),
    start_time: z.date({
        required_error: "A start time is required.",
    }),
    end_time: z.date({
        required_error: "An end time is required.",
    }),
    location: z.string({
        required_error: "A location is required.",
    })
})

type AccountFormValues = z.infer<typeof accountFormSchema>

// This can come from your database or API.
const defaultValues: Partial<AccountFormValues> = {
    // name: "Your name",
    // dob: new Date("2023-01-23"),
}

export function CreateItineraryForm() {
    const form = useForm<AccountFormValues>({
        resolver: zodResolver(accountFormSchema),
        defaultValues,
    })

    function onSubmit(data: AccountFormValues) {
        toast({
            title: "You submitted the following values:",
            description: (
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                    <code className="text-white">{JSON.stringify(data, null, 2)}</code>
                </pre>
            ),
        })
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                    control={form.control}
                    name="goal"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Plan Goal</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g an exploratory adventure with 2 friends" {...field} />
                            </FormControl>
                            <FormDescription>
                                Tell us a little more about what you'd like to do.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="inline-grid w-full grid-cols-2">
                    <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel className="flex flex-row items-center space-x-10">
                                    <IconMapPinFilled className="h-4 w-4" />
                                    Location
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        className={cn(
                                            "w-[240px] pl-3 text-left font-normal",
                                            !field.value && "text-muted-foreground"
                                        )}
                                        placeholder="e.g. Singapore"
                                    >
                                    </Input>
                                </FormControl>
                                <FormDescription>
                                    This is the starting point for your itinerary.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="itinerary_date"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Itinerary Date</FormLabel>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <FormControl>
                                            <Button
                                                variant="outline"
                                                className={cn(
                                                    "w-[240px] pl-3 text-left font-normal",
                                                    !field.value && "text-muted-foreground"
                                                )}
                                            >
                                                {field.value ? (
                                                    format(field.value, "PPP")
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
                                            disabled={(date) =>
                                                date > new Date() || date < new Date("1900-01-01")
                                            }
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                                <FormDescription>
                                    The itinerary date is used to find timely activities.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="inline-grid w-full grid-cols-2">
                    <FormField
                        control={form.control}
                        name="start_time"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>Start Time</FormLabel>
                                <FormControl>
                                    <Input type="time" className={cn(
                                        "w-[240px] pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )} />
                                </FormControl>
                                <FormDescription>
                                    The start time is used to find timely activities.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="end_time"
                        render={({ field }) => (
                            <FormItem className="flex flex-col">
                                <FormLabel>End Time</FormLabel>
                                <FormControl>
                                    <Input type="time" className={cn(
                                        "w-[240px] pl-3 text-left font-normal",
                                        !field.value && "text-muted-foreground"
                                    )} />
                                </FormControl>
                                <FormDescription>
                                    The end time is used to find timely activities.
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit">Generate a Plan</Button>
            </form>
        </Form >
    )
}