import { z } from 'zod';

export const agentConfigSchema = z.object({
  name: z.string().min(1, 'Agent name is required'),
  profileId: z.string().min(1, 'Please select an agent profile'),
  provider: z.string().min(1, 'Please select an AI Provider'),
  skillIds: z
    .array(z.string())
    .min(1, 'At least one skill is required for high performance'),
  layerIds: z
    .array(z.string())
    .min(1, 'At least one cognition layer is required for stability')
});

export type AgentConfig = z.infer<typeof agentConfigSchema>;
