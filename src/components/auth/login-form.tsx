'use client'

import { Input } from '@/components/ui/input'

import { Button } from '@/components/ui/button'
import * as z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '../ui/form'
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'

const loginFormSchema = z.object({
    email: z
        .string({ required_error: 'An email is required.' })
        .email({ message: 'Must use a valid email.' }),
    password: z.string({
        required_error: 'A password is required.',
    }),
})

const defaultValues: Partial<z.infer<typeof loginFormSchema>> = {
    email: undefined,
    password: undefined,
}

function LoginForm() {
    const supabase = createClientComponentClient()
    const form = useForm<z.infer<typeof loginFormSchema>>({
        resolver: zodResolver(loginFormSchema),
        defaultValues: defaultValues,
    })

    async function onSubmit(values: z.infer<typeof loginFormSchema>) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: values.email,
            password: values.password,
        })
        console.log(data, error)
    }

    const formFields = (
        <>
            <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input
                                placeholder="me@example.com"
                                type="email"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                            <Input
                                placeholder="********"
                                type="password"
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
                    Log In
                </Button>
            </form>
        </Form>
    )
}

export { LoginForm }
