export interface MeasurementResult {
  category: string;
  lengthMm: number | null;
  widthMm: number | null;
  heightMm: number | null;
  confidence: number | null;
  uncertaintyMm: number | null;
  calibrationVerified: boolean;
}

export interface CapturedImage {
  url: string;
  blob: Blob;
  width: number;
  height: number;
}
