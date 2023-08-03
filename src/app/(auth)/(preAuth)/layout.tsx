import { Fragment } from 'react'
import { getServerSession } from 'next-auth/next'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'
import { redirect } from 'next/navigation'

type PreAuthLayoutProps = {
  children: React.ReactNode
}

export default async function PreAuthLayout({ children }: PreAuthLayoutProps) {
  const session = await getServerSession(authOptions)
  if (session) {
    console.log(session)
    redirect('/')
  }

  return <Fragment>{children}</Fragment>
}
