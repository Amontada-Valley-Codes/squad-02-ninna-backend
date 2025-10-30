export class ChallengeTimelineMonthDto {
  month: number;
  monthName: string;
  totalChallenges: number;
}

export class ChallengeTimelineDto {
  year: number;
  totalChallenges: number;
  monthly: ChallengeTimelineMonthDto[];
}
