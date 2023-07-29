import { IconBrandEnvato } from '@tabler/icons-react'


type LogoProps = {
    hw: number
}

export function Logo(props: LogoProps) {
    return <IconBrandEnvato height={props.hw} width={props.hw} />
}
