import {
    Card,
    CardHeader,
    CardContent,
    CardDescription,
    CardFooter,
    CardTitle,
} from '@/components/ui/card'

import { OauthOptions } from './oauth-options'
import * as React from 'react'

type AuthCardProps = {
    title: string
    description: string
    children: React.ReactNode
    footer?: React.ReactNode
}

function AuthCard({ title, description, children, footer }: AuthCardProps) {
    return (
        <Card className="m-auto w-4/5 md:w-3/5 xl:w-2/5">
            <CardHeader className="space-y-1">
                <CardTitle className="text-2xl">{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="grid w-full gap-4">
                <OauthOptions />
                {children}
            </CardContent>
            {footer && (
                <CardFooter className="flex flex-col content-stretch space-y-2">
                    {footer}
                </CardFooter>
            )}
        </Card>
    )
}

export { AuthCard }
