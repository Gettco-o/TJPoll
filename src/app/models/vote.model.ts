import { Poll } from "./poll.model";
import { ApiResponse } from "./response.model";

export interface Vote {
      id: number;
      userId: number;
      poll: Poll;
      pollId: number;
      optionId: number;
      state: string;
      createdAt: string;
}

export interface voteResponse extends ApiResponse<Vote> {}
export interface myVotesResponse extends ApiResponse<Vote[]> {}