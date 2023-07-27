interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthPage({ children }: AuthLayoutProps) {
  return (
    <div className="mt-6 flex h-[80vh] flex-row content-center justify-center">
      {children}
    </div>
  )
}
