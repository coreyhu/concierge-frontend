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

const createProfileFormSchema = z.object({
  username: z.string({ required_error: 'A username is required.' }),
  first_name: z.string({
    required_error: 'Please input your first name.',
  }),
  last_name: z.string({
    required_error: 'Please input your last name.',
  }),
  interests: z.string({
    required_error:
      'Tell us a little about what interests you (comma-seperated).',
  }),
})

const defaultValues: Partial<z.infer<typeof createProfileFormSchema>> = {
  username: undefined,
  first_name: undefined,
  last_name: undefined,
  interests: '',
}

function CreateProfileForm() {
  const supabase = createClientComponentClient()
  const form = useForm<z.infer<typeof createProfileFormSchema>>({
    resolver: zodResolver(createProfileFormSchema),
    defaultValues: defaultValues,
  })

  async function onSubmit(values: z.infer<typeof createProfileFormSchema>) {
    console.log(values)
    const interestsList = values.interests.split(/,\s+/)
    const { error } = await supabase.from('profiles').insert({
      username: values.username,
      first_name: values.first_name,
      last_name: values.last_name,
      interests: interestsList,
    })
    console.log(error)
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
        name="first_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>First Name</FormLabel>
            <FormControl>
              <Input {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="last_name"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Last Name</FormLabel>
            <FormControl>
              <Input {...field} />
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
          Create Profile
        </Button>
      </form>
    </Form>
  )
}

export { CreateProfileForm }
