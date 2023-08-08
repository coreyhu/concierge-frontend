import {
    GithubSignInButton,
    GoogleSignInButton,
} from '@/components/auth/oauth-signin-buttons'

function OauthOptions() {
    return (
        <>
            <div className="grid grid-cols-1 space-y-2 md:grid-cols-2 md:space-x-2 md:space-y-0">
                <GithubSignInButton />
                <GoogleSignInButton />
            </div>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="px-2">Or continue with</span>
                </div>
            </div>
        </>
    )
}

export { OauthOptions }
