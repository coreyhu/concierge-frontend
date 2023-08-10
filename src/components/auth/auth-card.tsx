import { OauthOptions } from './oauth-options'
import * as React from 'react'
import { CardLayout } from '../card-layout'

type AuthCardProps = {
  title: string
  description: string
  children: React.ReactNode
  footer?: React.ReactNode
}

function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <CardLayout title={title} description={description} footer={footer}>
      <OauthOptions />
      {children}
    </CardLayout>
  )
}

export { AuthCard }
