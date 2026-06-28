// lib/imageUrl.ts

import { API_BASE_URL } from "../constants/config";

export function getImageUrl(photoUrl: string) {
  if (photoUrl.startsWith("http")) {
    return photoUrl;
  }

  return `${API_BASE_URL}${photoUrl}`;
}