import {z} from 'zod'

export const createTaskSchema = z.object({
    titulo: z.string({
        required_error: 'se requiere titulo'
    }),
    descripcion: z.string({
        required_error: 'se requiere descripcion'
    }),
    fecha: z.string().datetime().optional(),
})
