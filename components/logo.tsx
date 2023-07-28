import { Codesandbox } from 'lucide-react'


interface LogoProps {
    hw: number
}

export function Logo(props: LogoProps) {
    return <Codesandbox height={props.hw} width={props.hw} />
}
