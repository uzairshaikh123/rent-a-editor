export interface ApiErrorBody {
  message: string;
  code?: string;
  details?: Record<string, string[] | undefined>;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  error?: ApiErrorBody;
}
