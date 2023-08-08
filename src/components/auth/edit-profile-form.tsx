'use client'

import { Input } from '@/components/ui/input'

import { Button } from '@/components/ui/button'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '../ui/form'
import { generateUsername } from 'unique-username-generator'
import { type ProfileSchema } from '@/api/supabase-api'
import { Textarea } from '@/components/ui/textarea'

const editProfileFormSchema = z.object({
    username: z
        .string({ required_error: 'A username is required.' })
        .min(5, 'Username must be at least 5 characters long.'),
    full_name: z.string().optional(),
    bio: z.string().optional(),
    interests: z
        .string({
            required_error:
                'Tell us a little about what interests you (comma-seperated).',
        })
        .optional(),
})

type EditProfileProps = {
    profile: ProfileSchema
}

function EditProfileForm({ profile }: EditProfileProps) {
    const supabase = createClientComponentClient()

    const defaultValues: Partial<z.infer<typeof editProfileFormSchema>> = {
        username: profile.username,
        full_name: profile.full_name,
        bio: profile.bio,
        interests: profile.interests?.join(', ') || '',
    }
    const form = useForm<z.infer<typeof editProfileFormSchema>>({
        resolver: zodResolver(editProfileFormSchema),
        defaultValues: defaultValues,
    })

    async function onSubmit(values: z.infer<typeof editProfileFormSchema>) {
        console.log(values)
        const interestsList = values.interests?.split(/,\s+/)
        const { data, error } = await supabase
            .from('profiles')
            .update({
                username: values.username,
                full_name: values.full_name,
                bio: values.bio,
                interests: interestsList,
            })
            .eq('id', profile.id)
        console.log(error, data)
    }

    const formFields = (
        <>
            <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                            <Input
                                placeholder={generateUsername()}
                                type="username"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="full_name"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                            <Input {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Bio</FormLabel>
                        <FormControl>
                            <Textarea {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="interests"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Interests (Comma-seperated)</FormLabel>
                        <FormControl>
                            <Input
                                placeholder="hiking, trying new restaurants, video games"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </>
    )

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                {formFields}
                <Button className="w-full" type="submit">
                    Update Profile
                </Button>
            </form>
        </Form>
    )
}

export { EditProfileForm }
