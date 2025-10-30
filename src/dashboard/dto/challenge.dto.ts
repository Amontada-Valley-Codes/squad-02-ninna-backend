export class ChallengeDto {
  id: number;
  title?: string;
  description?: string;
  visibility?: 'PUBLIC' | 'INTERNAL';
  funnelStage?: string;
  createdAt?: Date;
}
