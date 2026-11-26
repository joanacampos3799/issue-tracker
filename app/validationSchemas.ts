import {z} from "zod";

export const IssueSchema = z.object({
    title: z.string().min(1, 'Title is Required').max(255),
    description: z.string().min(1, 'Description is Required'),
    status:z.enum(['OPEN', 'IN_PROGRESS', 'CLOSED']).optional()
});
