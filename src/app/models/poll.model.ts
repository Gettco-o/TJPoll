import { ApiResponse } from './response.model'

export type PollStatus = 'ACTIVE' | 'CLOSED';

export interface PollOption {
  id: number;
  pollId: string;
  optionText: number;
}

export interface CreatedBy {
  id: number;
  name: string;
  email: string;
  password: string;
  state: string;
  role: string;
  createdAt: string;
  updatedAt: string; 
}

export interface Poll {
  id: number;
  title: string;
  description: string;
  status: PollStatus;
  createdBy: CreatedBy;
  options: PollOption[];
}

export interface PollResponse extends ApiResponse<Poll[]> {}
export interface SinglePollResponse extends ApiResponse<Poll> {}

export interface CreatePollRequest {
  title: string;
  description: string;
  options: string[];
}

export interface Result {
  pollId: number;
  title: string;
  status: PollStatus;
  state: string;
  totalVotes: number;
  results: {
    optionId: number;
    optionText: string;
    votes: number;
  }[];
}

export interface ResultResponse extends ApiResponse<Result> {}