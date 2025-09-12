// Common type definitions to replace 'any' types throughout the application

// API Response types
export interface ApiResponse<T = unknown> {
  data?: T;
  message?: string;
  success?: boolean;
  error?: string;
}

export interface ApiError {
  message: string;
  code?: string | number;
  details?: Record<string, unknown>;
  response?: {
    data?: {
      message?: string;
      error?: string;
    };
    status?: number;
  };
}