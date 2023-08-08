'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import * as z from 'zod'

import { Form } from '@/components/ui/form'

const findActivityFormSchema = z.object({
    placeSelectionIDs: z.array(z.string()),
})

type FindActivityFormValues = z.infer<typeof findActivityFormSchema>

// This can come from your database or API.
const defaultValues: Partial<FindActivityFormValues> = {
    placeSelectionIDs: [],
}

interface FindActivityProps {
    itineraryID: string
}

export function FindActivityForm({ itineraryID }: FindActivityProps) {
    function getPlanFromItinerary() {
        itineraryID
    }
    const form = useForm<FindActivityFormValues>({
        resolver: zodResolver(findActivityFormSchema),
        defaultValues,
    })

    function onSubmit(data: FindActivityFormValues) {
        console.log(data)
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-wrap space-y-8"
            >
                {/* <ActivityCard activityBlock={} /> */}
            </form>
        </Form>
    )
}
