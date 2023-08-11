import {
  Card,
  CardHeader,
  CardContent,
  CardDescription,
  CardFooter,
  CardTitle,
} from '@/components/ui/card'

import * as React from 'react'

type AuthCardProps = {
  title: string
  description: string | React.ReactNode
  children: React.ReactNode
  footer?: React.ReactNode
  className?: string
}

function CardLayout({
  title,
  description,
  children,
  footer,
  className = 'm-auto w-4/5 md:w-3/5 xl:w-2/5',
}: AuthCardProps) {
  return (
    <Card className={className}>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid w-full gap-4">{children}</CardContent>
      {footer && (
        <CardFooter className="flex flex-col content-stretch space-y-2">
          {footer}
        </CardFooter>
      )}
    </Card>
  )
}

export { CardLayout }
