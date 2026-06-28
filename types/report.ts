// types/report.ts

export type Report = {
  id: string;
  title: string;
  description: string;
  photoUrl: string;
  latitude: number;
  longitude: number;
  createdAt: string;
  updatedAt: string;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  errors?: Record<string, string[]>;
};

export type SelectedPhoto = {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
};