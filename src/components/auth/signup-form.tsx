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

const signupFormSchema = z
    .object({
        email: z
            .string({ required_error: 'An email is required.' })
            .email({ message: 'Must use a valid email.' }),
        password: z
            .string({
                required_error: 'A password is required.',
            })
            .min(8, {
                message: 'Password must be at least 8 characters long.',
            }),
        password_confirm: z.string({
            required_error: 'Confirm your password.',
        }),
    })
    .refine((data) => data.password === data.password_confirm, {
        message: 'Passwords must match.',
        path: ['password_confirm'],
    })

const defaultValues: Partial<z.infer<typeof signupFormSchema>> = {
    email: undefined,
    password: undefined,
    password_confirm: undefined,
}

function SignupForm() {
    const supabase = createClientComponentClient()
    const form = useForm<z.infer<typeof signupFormSchema>>({
        resolver: zodResolver(signupFormSchema),
        defaultValues: defaultValues,
    })

    async function onSubmit(values: z.infer<typeof signupFormSchema>) {
        console.log(values)
        const { data, error } = await supabase.auth.signUp({
            email: values.email,
            password: values.password,
        })
        console.log('DATA: ', data)
        console.log('ERROR:', error)

        let authError = null
        if (
            data.user &&
            data.user.identities &&
            data.user.identities.length === 0
        ) {
            authError = {
                name: 'AuthApiError',
                message: 'User already exists',
            }
        } else if (error)
            authError = {
                name: error.name,
                message: error.message,
            }
        if (authError) {
            console.log(authError)
            throw new Error(authError?.message)
        }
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
            <FormField
                control={form.control}
                name="password_confirm"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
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
                    Sign Up
                </Button>
            </form>
        </Form>
    )
}

export { SignupForm }
