import {z} from "zod";

export const IssueSchema = z.object({
    title: z.string().min(1, 'Title is Required').max(255),
    description: z.string().min(1, 'Description is Required'),
        status:z.enum(['OPEN', 'IN_PROGRESS', 'CLOSED']).optional(),
});

export const PatchIssueSchema = z.object({
    title: z.string().min(1, 'Title is Required').max(255).optional(),
    description: z.string().min(1, 'Description is Required').max(65535).optional(),
    status:z.enum(['OPEN', 'IN_PROGRESS', 'CLOSED']).optional(),
    assignedToUserId: z.string().min(1, "AssignedToUserId id required").max(255).optional().nullable()
});