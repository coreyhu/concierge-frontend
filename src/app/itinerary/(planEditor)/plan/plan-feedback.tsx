'use client'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Muted } from '@/components/ui/typography'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { IconSend } from '@tabler/icons-react'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'

type Message = {
  role: string
  content: string
}

export default function PlanFeedback() {
  const [messages, setMessages] = useState<Message[]>([])
  return (
    <div className="sticky bottom-0 z-30 h-fit w-full place-self-end md:bottom-4">
      <div className="flex flex-col px-2 drop-shadow-md">
        <Card>
          <CardHeader className="pt-3 md:p-6">
            <div className="text-md scroll-m-20 font-semibold tracking-tight md:mb-2 md:text-xl">
              Amend Plan
            </div>
            <Separator />
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[10vh] md:h-[30vh]">
              <div className="space-y-1">
                {messages.length > 0 ? (
                  messages.map((message: Message, index: number) => (
                    <div
                      key={index}
                      className={cn(
                        'w-max max-w-[50vw] gap-2 break-words rounded-lg px-3 py-2 text-sm md:max-w-[20vw]',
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
            </ScrollArea>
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
    </div>
  )
}
