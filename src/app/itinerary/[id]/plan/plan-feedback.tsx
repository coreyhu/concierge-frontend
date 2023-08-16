'use client'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { H4, Muted } from '@/components/ui/typography'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { IconSend } from '@tabler/icons-react'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'

type Message = {
  role: string
  content: string
}

export default function PlanFeedback() {
  const [messages, setMessages] = useState<Message[]>([])
  return (
    <div className="flex w-1/2 flex-col">
      <Card>
        <CardHeader>
          <H4>Chat with Feedback</H4>
          <Separator />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {messages.length > 0 ? (
              messages.map((message: Message, index: number) => (
                <div
                  key={index}
                  className={cn(
                    'flex w-max max-w-[75%] flex-col gap-2 rounded-lg px-3 py-2 text-sm',
                    message.role === 'user'
                      ? 'ml-auto bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  {message.content}
                </div>
              ))
            ) : (
              <Muted className="text-center">Nothing here yet</Muted>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              setMessages([
                ...messages,
                {
                  role: 'user',
                  content: event.currentTarget.message.value,
                },
              ])

              event.currentTarget.message.value = ''
            }}
            className="flex w-full items-center space-x-2"
          >
            <Textarea
              id="message"
              placeholder="Add your feedback here"
              className="flex-1 resize-none"
              rows={1}
            />
            <Button type="submit" size="icon">
              <IconSend className="h-4 w-4" />
              <span className="sr-only w-full">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  )
}
