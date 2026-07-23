import {z} from 'zod'

export const registerSchema = z.object({
username: z.string({
    required_error: 'usernaem es requerido'
}),
email: z.string({
    required_error: 'email requerido'
}).email({
    required_error: 'email invalido'
}),
password: z.string({
    required_error: 'contraseña requerida'
}).min(6, {
    messaege: 'minimo de 6'
}),
})

export const loginSchema = z.object({
    email: z.string({
        required_error: 'email requerido'
    }).email({
        message: 'invalido email'
    }),
    password: z.string({
        required_error: 'contraseña requerida'
    }).min(6, {
        message: 'minimo de contraseña es 6'
    })
})

