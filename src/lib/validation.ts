import { type UseFormReturn } from 'react-hook-form'

type actionFn = (data: object) => Promise<boolean>

export function withValidate(action: actionFn, processFn, form: UseFormReturn) {
    return async (formData: FormData) => {
        'use server'

        await form.handleSubmit(formData)

        const data = processFn(formData)
        return action(data)
    }
}
