import { StitchesLogoIcon } from '@radix-ui/react-icons'


interface LogoProps {
    hw: number
}

export function Logo(props: LogoProps) {
    return <StitchesLogoIcon height={props.hw} width={props.hw} />
}
